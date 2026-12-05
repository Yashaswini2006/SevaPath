import type { Profile, ProfileField, Scheme } from './types';
import { QUESTIONS } from './questions';
import { SCHEMES, SCHEME_MAP } from './schemes';
import { evaluateScheme, evaluateAll, isUnknown, evaluateRule } from './eligibility';
import { schemeStatus } from './applicationStatus';
import { SERVICES, SERVICE_MAP, LIFE_EVENT_MAP, computeTiming, serviceLink, detectLifeEvent, evaluateLifeEvent, type LifeEventId, type PublicService, type TimingResult } from './lifeEvents';

/**
 * Grounded question answering for the assistant.
 * Answers come ONLY from the verified dataset (schemes + public services); nothing is generated.
 * The result is structured, so the browser renders it in the citizen's language and the official text stays as published.
 * Each answer ends with follow-up questions that fit what was just asked.
 */

export type Intent = 'about' | 'eligibility' | 'documents' | 'deadline' | 'apply' | 'benefit' | 'helpline' | 'portal' | 'list' | 'event' | 'report' | 'chat';
export type Topic = { kind: 'scheme' | 'service'; id: string } | { kind: 'event'; id: LifeEventId } | { kind: 'portals' } | { kind: 'about-app' };

export type QABlock =
  | { k: 'p'; key?: string; vars?: Record<string, string | number>; text?: string }
  | { k: 'list'; items: { text: string; mark?: 'met' | 'unmet' | 'unknown' | 'required' | 'conditional' | 'unconfirmed' | 'check'; note?: string; to?: string }[] }
  | { k: 'steps'; items: { title: string; detail?: string; url?: string; urlLabel?: string }[] }
  | { k: 'status'; schemeId: string }
  | { k: 'timing'; serviceId: string; timing: TimingResult }
  | { k: 'urgent'; key: string }
  | { k: 'channels'; items: { name: string; phone?: string; phoneNote?: string; url?: string; email?: string; note?: string }[] }
  | { k: 'draft'; text: string }
  | { k: 'warn'; key?: string; text?: string };

export type FollowUp =
  | { type: 'ask'; intent: Intent; topic?: Topic }
  | { type: 'field'; field: ProfileField }
  | { type: 'continue' }
  | { type: 'report'; category?: string }
  | { type: 'draft'; category: string }
  | { type: 'escalate'; category: string };

export interface QAResult {
  intent: Intent;
  topic?: Topic;
  titleKey: string;
  titleVars?: Record<string, string>;
  blocks: QABlock[];
  sources: { title: string; publisher: string; url: string }[];
  links: { labelKey: string; labelVars?: Record<string, string>; to: string }[];
  followUps: FollowUp[];
  /** Profile fields that would settle an eligibility answer. */
  askFields?: ProfileField[];
  /** The official website for this answer (government domain). */
  official?: { url: string; host: string };
  /** Part of this service rests on non-government reports: tell the citizen to confirm with the office. */
  unverified?: boolean;
  /** Grievance category this answer is about (complaint flow). */
  grievance?: string;
  /** Everyday conversation reply (no title, no sources). */
  chat?: boolean;
  /** Show all chips (category chooser) instead of the usual three. */
  manyChips?: boolean;
}

// ───────────── Understanding the question ─────────────

const norm = (s: string) => ` ${s.toLowerCase().replace(/[“”"'’‘?!.,:;()]/g, ' ').replace(/\s+/g, ' ')} `;

/** Extra names people use. Matched as whole phrases. */
const SCHEME_ALIASES: Record<string, string[]> = {
  'pm-usp-csss': ['csss', 'central sector scholarship', 'central sector', 'pm usp', 'pm-usp', 'college and university students scholarship'],
  'aicte-pragati-degree': ['pragati', 'aicte pragati', 'aicte scholarship', 'प्रगति', 'ಪ್ರಗತಿ'],
  'ka-ssp-postmatric': ['ssp scholarship', 'ssp post matric', 'post matric', 'post-matric', 'karnataka scholarship', 'state scholarship', 'ssp'],
  'pm-kisan': ['pm kisan', 'pm-kisan', 'pmkisan', 'kisan samman', 'पीएम किसान', 'पीएम-किसान', 'किसान सम्मान', 'ಪಿಎಂ ಕಿಸಾನ್', 'ಕಿಸಾನ್ ಸಮ್ಮಾನ್'],
  pmmvy: ['pmmvy', 'matru vandana', 'maternity benefit', 'मातृ वंदना', 'मातृत्व', 'ಮಾತೃ ವಂದನಾ', 'ಹೆರಿಗೆ ಭತ್ಯೆ'],
  'ka-gruha-lakshmi': ['gruha lakshmi', 'gruhalakshmi', 'griha lakshmi', 'गृह लक्ष्मी', 'ಗೃಹ ಲಕ್ಷ್ಮಿ', 'ಗೃಹಲಕ್ಷ್ಮಿ'],
  'ka-yuva-nidhi': ['yuva nidhi', 'yuvanidhi', 'unemployment allowance karnataka', 'युवा निधि', 'ಯುವ ನಿಧಿ', 'ಯುವನಿಧಿ'],
  apy: ['apy', 'atal pension', 'अटल पेंशन', 'ಅಟಲ್ ಪಿಂಚಣಿ'],
  'nsap-ignoaps': ['old age pension', 'ignoaps', 'vridha pension', 'वृद्धावस्था पेंशन', 'बुढ़ापा पेंशन', 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ'],
  'ab-pmjay-vay-vandana': ['vay vandana', 'ayushman', 'pmjay', 'pm-jay', 'health card 70', 'आयुष्मान', 'ವಯ ವಂದನಾ', 'ಆಯುಷ್ಮಾನ್'],
  'nsap-igndps': ['disability pension', 'igndps', 'विकलांग पेंशन', 'दिव्यांग पेंशन', 'ಅಂಗವಿಕಲ ಪಿಂಚಣಿ'],
};

const SERVICE_ALIASES: Record<string, string[]> = {
  'birth-registration': ['birth certificate', 'birth registration', 'register birth', 'register a birth', 'register my baby', 'ejanma', 'जन्म प्रमाण', 'जन्म पंजीकरण', 'ಜನನ ಪ್ರಮಾಣ', 'ಜನನ ನೋಂದಣಿ'],
  'newborn-vaccination': ['vaccination', 'vaccine', 'vaccines', 'u-win', 'uwin', 'immunization', 'immunisation', 'टीका', 'टीकाकरण', 'ಲಸಿಕೆ'],
  'baal-aadhaar': ['baal aadhaar', 'bal aadhaar', 'baby aadhaar', 'child aadhaar', 'aadhaar for my child', 'aadhaar for child', 'बाल आधार', 'ಬಾಲ ಆಧಾರ್'],
  'ka-student-bus-pass': ['bus pass', 'student pass', 'ksrtc pass', 'बस पास', 'ಬಸ್ ಪಾಸ್'],
  'ka-shakti': ['shakti', 'free bus', 'free travel', 'शक्ति', 'ಶಕ್ತಿ', 'ಉಚಿತ ಬಸ್'],
  'pm-vidyalaxmi': ['education loan', 'student loan', 'vidyalaxmi', 'vidya lakshmi', 'vidyalakshmi', 'शिक्षा ऋण', 'एजुकेशन लोन', 'ಶಿಕ್ಷಣ ಸಾಲ'],
  ncs: ['ncs', 'national career service', 'job portal', 'find a job', 'find job', 'job search', 'नौकरी खोज', 'ಉದ್ಯೋಗ ಹುಡುಕ'],
  'epf-withdrawal': ['pf withdrawal', 'withdraw pf', 'withdraw my pf', 'provident fund', 'epf', ' pf ', 'पीएफ', 'भविष्य निधि', 'ಪಿಎಫ್'],
  'esic-abvky': ['esic', 'esi ', 'abvky', 'atal beemit', 'unemployment allowance', 'बेरोजगारी भत्ता', 'ನಿರುದ್ಯೋಗ ಭತ್ಯೆ'],
  'eps-pension-claim': ['eps pension', 'eps', 'form 10d', 'pension claim', 'epfo pension', 'claim pension'],
  'jeevan-pramaan': ['life certificate', 'jeevan pramaan', 'jeevan praman', 'digital life certificate', 'जीवन प्रमाण', 'ಜೀವನ ಪ್ರಮಾಣ'],
  'rashtriya-vayoshri': ['vayoshri', 'hearing aid', 'walking stick', 'wheelchair for senior', 'spectacles for senior', 'aids for senior', 'वयोश्री', 'ವಯೋಶ್ರೀ'],
  elderline: ['elderline', '14567', 'senior citizen helpline', 'elder helpline', 'एल्डरलाइन'],
};

const INTENT_WORDS: [Intent, string[]][] = [
  ['documents', ['document', 'documents', 'papers', 'paper', 'proof', 'what do i need', 'what should i carry', 'what to carry', 'certificates needed', 'दस्तावेज', 'दस्तावेज़', 'कागज', 'ದಾಖಲೆ', 'ದಾಖಲಾತಿ']],
  ['list', ['which schemes', 'what schemes', 'which scholarships', 'what scholarships', 'any scheme', 'any scholarship', 'schemes for me', 'scholarships for me', 'what can i get', 'what am i eligible', 'which services', 'कौन सी योजना', 'कौन सी योजनाएं', 'कौनसी योजना', 'कौन सी छात्रवृत्ति', 'ಯಾವ ಯೋಜನೆ', 'ಯಾವ ವಿದ್ಯಾರ್ಥಿವೇತನ']],
  ['benefit', ['how much', 'amount', 'benefit', 'money', 'rupees', 'what will i get', 'what do i get', 'कितना', 'कितने', 'राशि', 'पैसा', 'लाभ', 'ಎಷ್ಟು', 'ಮೊತ್ತ', 'ಸೌಲಭ್ಯ', 'ಹಣ']],
  ['deadline', ['last date', 'deadline', 'due date', 'closing date', 'when can i apply', 'when to apply', 'is it open', 'still open', 'open now', 'dates', 'by when', 'when', 'अंतिम तिथि', 'आखिरी तारीख', 'तारीख', 'कब', 'ಕೊನೆಯ ದಿನಾಂಕ', 'ದಿನಾಂಕ', 'ಯಾವಾಗ']],
  ['eligibility', ['eligible', 'eligibility', 'qualify', 'who can', 'can i get', 'can i apply', 'am i', 'conditions', 'criteria', 'पात्र', 'पात्रता', 'योग्य', 'ಅರ್ಹ', 'ಅರ್ಹತೆ']],
  ['apply', ['how to', 'how do i', 'how can i', 'how should i', 'apply', 'register', 'registration process', 'process', 'steps', 'procedure', 'where to', 'withdraw', 'claim', 'submit', 'get it', 'कैसे', 'आवेदन', 'ಹೇಗೆ', 'ಅರ್ಜಿ']],
  ['helpline', ['helpline', 'help line', 'contact', 'phone number', 'call', 'toll free', 'help centre', 'help center', 'हेल्पलाइन', 'संपर्क', 'ಸಹಾಯವಾಣಿ', 'ಸಂಪರ್ಕ']],
  ['about', ['what is', 'what are', 'tell me about', 'explain', 'about', 'details of', 'क्या है', 'बताइए', 'बताओ', 'ಏನು', 'ಬಗ್ಗೆ']],
];

const QUESTION_START = /^(what|which|how|when|where|who|why|can|could|do|does|did|is|are|will|should|tell|explain|kya|kaise|kab|kaun|kahan)\b/i;
const QUESTION_WORDS = ['क्या', 'कैसे', 'कब', 'कौन', 'कहाँ', 'कहां', 'कितना', 'कितने', 'ಏನು', 'ಹೇಗೆ', 'ಯಾವಾಗ', 'ಯಾವ', 'ಎಲ್ಲಿ', 'ಯಾರು', 'ಎಷ್ಟು', 'ಬೇಕು?'];
const GENERIC_WORDS = ['scholarship', 'scholarships', 'scheme', 'schemes', 'yojana', 'pension', 'benefits', 'योजना', 'योजनाएं', 'योजनाएँ', 'छात्रवृत्ति', 'पेंशन', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಯೋಜನೆ', 'ಪಿಂಚಣಿ'];

const has = (t: string, words: string[]) => words.some((w) => t.includes(w.startsWith(' ') || w.endsWith(' ') ? w : ` ${w} `) || (/[^\x00-\x7F]/.test(w) && t.includes(w)));

export function findTopic(text: string): Topic | undefined {
  const t = norm(text);
  if (/\b(nsp|ssp)\b/.test(t) && /(difference|vs|versus|which portal|nsp or ssp|ssp or nsp|what is nsp|what is ssp|portal)/.test(t)) return { kind: 'portals' };
  if (/(national scholarship portal|state scholarship portal)/.test(t) && !/(csss|pragati|post matric)/.test(t)) return { kind: 'portals' };
  if (/(sevapath|seva path|this app|this website|is this government|is my data|my data safe|privacy)/.test(t)) return { kind: 'about-app' };
  // Longest alias wins, so "eps pension" beats "pension".
  let best: { topic: Topic; len: number } | undefined;
  const consider = (topic: Topic, names: string[]) => {
    for (const n of names) {
      const nn = n.toLowerCase();
      if (has(t, [nn]) && (!best || nn.length > best.len)) best = { topic, len: nn.length };
    }
  };
  for (const s of SCHEMES) consider({ kind: 'scheme', id: s.id }, [s.shortName, s.name, ...(SCHEME_ALIASES[s.id] ?? [])]);
  for (const s of SERVICES) consider({ kind: 'service', id: s.id }, [s.name, ...(SERVICE_ALIASES[s.id] ?? [])]);
  if (best) return best.topic;
  const ev = detectLifeEvent(text);
  if (ev) return { kind: 'event', id: ev };
  return undefined;
}

export function findIntent(text: string): Intent | undefined {
  const t = norm(text);
  for (const [intent, words] of INTENT_WORDS) if (has(t, words)) return intent;
  return undefined;
}

/** Is the message a question (rather than a description of the citizen's situation)? */
export function looksLikeQuestion(text: string): boolean {
  const s = text.trim();
  const intent = findIntent(s);
  return s.includes('?') || QUESTION_START.test(s) || QUESTION_WORDS.some((w) => s.includes(w)) || (intent !== undefined && ['list', 'documents', 'deadline', 'helpline', 'benefit'].includes(intent));
}

// ───────────── Building answers ─────────────

/** Only government sources are shown in answers. News or private guides never appear as a source. */
const srcOf = (list: { id: string; title: string; publisher: string; url: string; kind?: string }[], ids: (string | undefined)[]) =>
  Array.from(new Set(ids.filter(Boolean) as string[]))
    .map((id) => list.find((s) => s.id === id))
    .filter((s) => s && s.kind !== 'secondary')
    .slice(0, 2)
    .map((s) => ({ title: s!.title, publisher: s!.publisher, url: s!.url }));

const nameOf = (topic?: Topic): string => {
  if (!topic) return '';
  if (topic.kind === 'scheme') return SCHEME_MAP[topic.id]?.shortName ?? '';
  if (topic.kind === 'service') return SERVICE_MAP[topic.id]?.name ?? '';
  return '';
};

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};
const official = (url: string) => ({ url, host: hostOf(url) });

/** What the dataset can actually answer for a topic: follow-ups are offered only for these. */
function answerable(topic: Topic, profile: Profile): Intent[] {
  if (topic.kind === 'scheme') {
    const s = SCHEME_MAP[topic.id];
    const out: Intent[] = ['eligibility', 'documents', 'deadline', 'apply'];
    if (s.benefit.status === 'verified') out.push('benefit');
    if (s.application.help) out.push('helpline');
    return out;
  }
  if (topic.kind === 'service') {
    const s = SERVICE_MAP[topic.id];
    const out: Intent[] = [];
    if (s.requires?.length || s.relevance?.length) out.push('eligibility');
    if (s.documents.length) out.push('documents');
    out.push('apply');
    if (s.timing) out.push('deadline');
    void profile;
    return out;
  }
  return [];
}

/** Follow-ups that fit what was just asked, limited to what we can answer from official data. At most 3. */
function followUpsFor(topic: Topic, intent: Intent, profile: Profile, extra: FollowUp[] = [], ruledOut = false): FollowUp[] {
  // If the citizen clearly does not qualify, do not push documents or steps for it.
  if (ruledOut) return dedupe([...extra, { type: 'ask', intent: 'list' }]).slice(0, 3);
  const next: Partial<Record<Intent, Intent[]>> = {
    about: ['eligibility', 'documents', 'apply'],
    eligibility: ['documents', 'apply', 'deadline'],
    documents: ['apply', 'deadline'],
    deadline: ['documents', 'apply'],
    apply: ['documents', 'deadline'],
    benefit: ['eligibility', 'apply'],
    helpline: ['apply'],
  };
  const can = answerable(topic, profile);
  const asks = (next[intent] ?? ['eligibility', 'documents', 'apply']).filter((i) => i !== intent && can.includes(i));
  return dedupe([...extra, ...asks.map((i) => ({ type: 'ask' as const, intent: i, topic }))]).slice(0, 3);
}

function dedupe(list: FollowUp[]) {
  const seen = new Set<string>();
  return list.filter((f) => {
    const k = JSON.stringify(f);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Profile questions worth asking for an eligibility answer: only those that are relevant to this person. */
function relevantMissing(fields: ProfileField[], profile: Profile): ProfileField[] {
  return fields.filter((f) => {
    const q = QUESTIONS[f];
    return q && (!q.askIf || q.askIf(profile));
  });
}

function schemeAnswer(s: Scheme, intent: Intent, profile: Profile, now: number): QAResult {
  const topic = { kind: 'scheme' as const, id: s.id };
  const base = { topic, titleVars: { name: s.shortName }, official: official(s.application.portal?.url ?? s.applyUrl) };
  const guide = { labelKey: 'qa.fullGuide', to: `/services/${s.id}` };
  switch (intent) {
    case 'eligibility': {
      const ev = evaluateScheme(s, profile);
      const ruledOut = ev.bucket === 'not_applicable';
      const items = s.criteria
        .map((c) => ({ c, r: ev.criteria.find((x) => x.id === c.id)?.result ?? 'unknown' }))
        // When ruled out, show only the condition(s) that are not met.
        .filter(({ r }) => !ruledOut || r === 'unmet')
        .map(({ c, r }) => ({ text: c.label, mark: r, note: c.status !== 'verified' ? 'reverify' : undefined }));
      const lead = ev.bucket === 'applicable' ? 'qa.elig.applicable' : ruledOut ? 'qa.elig.not' : 'qa.elig.needs';
      const ask = ruledOut ? [] : relevantMissing(ev.missingFields, profile).slice(0, 1);
      return {
        ...base, intent, titleKey: 'qa.t.eligibility',
        blocks: [{ k: 'p', key: lead }, { k: 'list', items }],
        sources: srcOf(s.sources, s.criteria.map((c) => c.sourceId)),
        links: ruledOut ? [] : [{ labelKey: 'qa.checkFull', to: `/eligibility/${s.id}` }],
        askFields: ask,
        followUps: followUpsFor(topic, intent, profile, ask.map((f) => ({ type: 'field' as const, field: f })), ruledOut),
      };
    }
    case 'documents': {
      const confirmed = s.documents.filter((d) => d.requirement !== 'unconfirmed');
      const hidden = s.documents.length - confirmed.length;
      return {
        ...base, intent, titleKey: 'qa.t.documents',
        blocks: [
          { k: 'list', items: confirmed.map((d) => ({ text: d.name, mark: d.requirement === 'mandatory' ? 'required' : 'conditional', note: d.requirement === 'conditional' ? d.condition : undefined })) },
          ...(hidden ? [{ k: 'p' as const, key: 'qa.docs.more' }] : []),
        ],
        sources: srcOf(s.sources, confirmed.map((d) => d.sourceId)),
        links: [{ labelKey: 'qa.openChecklist', to: `/checklist/${s.id}` }],
        followUps: followUpsFor(topic, intent, profile),
      };
    }
    case 'deadline': {
      void schemeStatus(s, profile, now);
      return {
        ...base, intent, titleKey: 'qa.t.deadline',
        blocks: [{ k: 'status', schemeId: s.id }],
        sources: [], // the status line already links its official source

        links: [],
        followUps: followUpsFor(topic, intent, profile),
      };
    }
    case 'apply':
      return {
        ...base, intent, titleKey: 'qa.t.apply',
        blocks: [{ k: 'steps', items: s.steps.slice(0, 5).map((st) => ({ title: st.title })) }],
        sources: srcOf(s.sources, s.steps.map((x) => x.sourceId)),
        links: [{ labelKey: 'qa.openJourney', to: `/journey/${s.id}` }],
        followUps: followUpsFor(topic, intent, profile),
      };
    case 'benefit':
      // An amount is stated only when an official source confirms it.
      return {
        ...base, intent, titleKey: 'qa.t.benefit',
        blocks: s.benefit.status === 'verified' ? [{ k: 'p', text: s.benefit.text }] : [{ k: 'p', key: 'qa.benefit.unconfirmed' }],
        sources: s.benefit.status === 'verified' ? srcOf(s.sources, [s.benefit.sourceId]) : [],
        links: [],
        followUps: followUpsFor(topic, intent, profile),
      };
    case 'helpline':
      return {
        ...base, intent, titleKey: 'qa.t.helpline',
        blocks: [{ k: 'p', text: s.application.help ?? '' }].filter((b) => b.text) as QABlock[],
        sources: srcOf(s.sources, [s.application.windows[0]?.sourceId]),
        links: [],
        followUps: followUpsFor(topic, intent, profile),
      };
    default:
      return {
        ...base, intent: 'about', titleKey: 'qa.t.about',
        blocks: [{ k: 'p', text: s.description }],
        sources: srcOf(s.sources, [s.sources.find((x) => x.kind === 'primary')?.id ?? s.sources[0]?.id]),
        links: [guide],
        followUps: followUpsFor(topic, 'about', profile),
      };
  }
}

function serviceAnswer(s: PublicService, intent: Intent, profile: Profile): QAResult {
  const topic = { kind: 'service' as const, id: s.id };
  const link = serviceLink(s, profile.state);
  const base = { topic, titleVars: { name: s.name }, official: official(link.url), unverified: s.status !== 'verified' };
  const firstOfficial = s.sources.find((x) => x.kind !== 'secondary')?.id;
  const ev = eventLink(s.id);
  switch (intent) {
    case 'eligibility': {
      const req = [...(s.requires ?? []), ...(s.relevance ?? [])].map((r) => evaluateRule(r, profile as Profile));
      const lead = req.includes('unmet') ? 'qa.svc.not' : req.includes('unknown') ? 'qa.svc.maybe' : 'qa.svc.yes';
      return {
        ...base, intent, titleKey: 'qa.t.eligibility',
        blocks: [{ k: 'p', key: lead }, ...(s.notForYou ? [{ k: 'p' as const, text: s.notForYou }] : [])],
        sources: srcOf(s.sources, [firstOfficial]), links: [],
        followUps: followUpsFor(topic, intent, profile, [], req.includes('unmet')),
      };
    }
    case 'documents':
      return {
        ...base, intent, titleKey: 'qa.t.documents',
        blocks: [{ k: 'list', items: s.documents.map((d) => ({ text: d.name, mark: d.status === 'verified' ? 'required' : 'check' })) }],
        sources: srcOf(s.sources, s.documents.map((d) => d.sourceId)), links: [],
        followUps: followUpsFor(topic, intent, profile),
      };
    case 'deadline': {
      const tm = s.timing && (s.timing.type === 'annualWindow' || s.timing.type === 'validUntil') ? computeTiming(s.timing, profile as Record<string, unknown>) : undefined;
      return {
        ...base, intent, titleKey: 'qa.t.deadline',
        blocks: [{ k: 'p', text: s.whenText }, ...(tm ? [{ k: 'timing' as const, serviceId: s.id, timing: tm }] : [])],
        sources: srcOf(s.sources, [s.timing && 'sourceId' in s.timing ? s.timing.sourceId : firstOfficial]),
        links: s.timing?.type === 'deadlineFromDate' || s.timing?.type === 'epfUnemployment' ? ev.map((l) => ({ ...l, labelKey: 'qa.myDeadline' })) : [],
        followUps: followUpsFor(topic, intent, profile),
      };
    }
    case 'apply':
      return {
        ...base, intent, titleKey: 'qa.t.apply',
        blocks: [{ k: 'steps', items: s.steps.map((x) => ({ title: x })) }],
        sources: srcOf(s.sources, [firstOfficial]), links: [],
        followUps: followUpsFor(topic, intent, profile, ev.length ? [{ type: 'ask', intent: 'event', topic: { kind: 'event', id: ev[0].event } }] : []),
      };
    default:
      return {
        ...base, intent: 'about', titleKey: 'qa.t.about',
        blocks: [{ k: 'p', text: s.summary }, ...(s.cost ? [{ k: 'p' as const, key: 'qa.svc.cost', vars: { cost: s.cost } }] : [])],
        sources: srcOf(s.sources, [firstOfficial]), links: [],
        followUps: followUpsFor(topic, 'about', profile),
      };
  }
}

function eventLink(serviceId: string): { labelKey: string; labelVars: Record<string, string>; to: string; event: LifeEventId }[] {
  const ev = Object.entries(LIFE_EVENT_MAP).find(([, e]) => e.items.some((i) => 'service' in i && i.service === serviceId));
  return ev ? [{ labelKey: 'qa.openEvent', labelVars: { event: ev[0] }, to: `/life-events/${ev[0]}#svc-${serviceId}`, event: ev[0] as LifeEventId }] : [];
}

function eventAnswer(id: LifeEventId, profile: Profile): QAResult {
  const items = evaluateLifeEvent(id, profile, {}, {}).filter((i) => i.action !== 'not_for_you');
  return {
    intent: 'event', topic: { kind: 'event', id }, titleKey: 'qa.t.event', titleVars: { event: id },
    blocks: [{ k: 'list', items: items.map((i) => ({ text: i.service?.name ?? SCHEME_MAP[i.schemeId!].shortName, to: i.service ? `/life-events/${id}#svc-${i.service.id}` : `/services/${i.schemeId}` })) }],
    sources: [],
    links: [{ labelKey: 'qa.openEvent', labelVars: { event: id }, to: `/life-events/${id}` }],
    followUps: [],
  };
}

const GENERIC_TOPICS: [string[], Topic[]][] = [
  [['pension', 'पेंशन', 'ಪಿಂಚಣಿ'], [{ kind: 'scheme', id: 'nsap-ignoaps' }, { kind: 'scheme', id: 'apy' }, { kind: 'service', id: 'eps-pension-claim' }]],
  [['scholarship', 'scholarships', 'छात्रवृत्ति', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'], [{ kind: 'scheme', id: 'pm-usp-csss' }, { kind: 'scheme', id: 'aicte-pragati-degree' }, { kind: 'scheme', id: 'ka-ssp-postmatric' }]],
];

function listAnswer(profile: Profile, text = ''): QAResult {
  const suggestions = GENERIC_TOPICS.find(([w]) => has(norm(text), w))?.[1] ?? [];
  const extra: FollowUp[] = suggestions.map((topic) => ({ type: 'ask', intent: 'about', topic }));
  const evals = evaluateAll(SCHEMES, profile).filter((e) => e.relevant && e.focus && e.bucket !== 'not_applicable');
  const known = Object.values(profile).filter((v) => !isUnknown(v)).length;
  if (!evals.length) {
    return {
      intent: 'list', titleKey: 'qa.t.list', blocks: [{ k: 'p', key: known ? 'qa.list.none' : 'qa.list.needProfile' }],
      sources: [], links: [], followUps: [{ type: 'continue' } as FollowUp, ...extra].slice(0, 3),
    };
  }
  return {
    intent: 'list', titleKey: 'qa.t.list',
    blocks: [
      { k: 'p', key: known < 3 ? 'qa.list.rough' : 'qa.list.lead', vars: { n: evals.length } },
      { k: 'list', items: evals.slice(0, 5).map((e) => ({ text: SCHEME_MAP[e.schemeId].shortName, to: `/services/${e.schemeId}` })) },
    ],
    sources: [],
    links: [{ labelKey: 'qa.seeResults', to: '/results' }],
    followUps: known < 3 ? [{ type: 'continue' }] : evals.slice(0, 2).map((e) => ({ type: 'ask' as const, intent: 'eligibility' as Intent, topic: { kind: 'scheme' as const, id: e.schemeId } })),
  };
}

/**
 * Answer a citizen's question from the dataset.
 * `lastTopic` lets short follow-ups work ("and the documents?" after asking about PM-KISAN).
 * Returns null when the message is not a question we can place (the caller then treats it as a description).
 */
export function answerQuestion(text: string, profile: Profile, lastTopic?: Topic, now = Date.now()): QAResult | null {
  const topicHere = findTopic(text);
  const intent = findIntent(text);
  const question = looksLikeQuestion(text);
  if (!question && !(topicHere && intent)) return null;
  if (intent === 'list') return listAnswer(profile, text);
  const generic = has(norm(text), GENERIC_WORDS);
  // A short follow-up ("and the documents?", "last date?") continues the previous topic.
  const shortFollowUp = text.trim().split(/\s+/).length <= 6 && !generic;
  const topic = topicHere ?? (intent && intent !== 'about' && shortFollowUp ? lastTopic : undefined);
  if (!topic && generic) return listAnswer(profile, text);
  return answerFor(intent ?? 'about', topic, profile, now);
}

/** Answer a structured follow-up (also used by answerQuestion). */
export function answerFor(intent: Intent, topic: Topic | undefined, profile: Profile, now = Date.now()): QAResult {
  if (topic?.kind === 'portals') {
    return { intent: 'portal', topic, titleKey: 'qa.t.portals', blocks: [{ k: 'p', key: 'portal.nsp' }, { k: 'p', key: 'portal.ssp' }], sources: srcOf(SCHEME_MAP['ka-ssp-postmatric'].sources, ['ssp-portal']).concat(srcOf(SCHEME_MAP['pm-usp-csss'].sources, ['nsp-announce'])), links: [], followUps: [{ type: 'ask', intent: 'list' }] };
  }
  if (topic?.kind === 'about-app') {
    return { intent: 'about', topic, titleKey: 'qa.t.app', blocks: [{ k: 'p', key: 'app.independent' }, { k: 'p', key: 'qa.app.data' }], sources: [], links: [{ labelKey: 'qa.privacy', to: '/privacy' }], followUps: [] };
  }
  if (topic?.kind === 'event') return eventAnswer(topic.id, profile);
  if (topic?.kind === 'scheme' && SCHEME_MAP[topic.id]) return schemeAnswer(SCHEME_MAP[topic.id], intent, profile, now);
  if (topic?.kind === 'service' && SERVICE_MAP[topic.id]) return serviceAnswer(SERVICE_MAP[topic.id], intent, profile);
  if (intent === 'list' || intent === 'eligibility') return listAnswer(profile);
  // Nothing in our dataset matches: say so plainly, never guess.
  return {
    intent: 'about', titleKey: 'qa.t.unknown',
    blocks: [{ k: 'p', key: 'qa.unknown' }],
    sources: [],
    links: [],
    official: official('https://www.myscheme.gov.in/'),
    followUps: [{ type: 'continue' }],
  };
}

/** Short label for a follow-up chip: an i18n key plus the topic name. */
export function followUpLabel(f: FollowUp): { key: string; vars?: Record<string, string> } {
  if (f.type === 'continue') return { key: 'qa.fu.continue' };
  if (f.type === 'report') return f.category ? { key: `gr.cat.${f.category}` } : { key: 'gr.fu.report' };
  if (f.type === 'draft') return { key: 'gr.fu.draft' };
  if (f.type === 'escalate') return { key: 'gr.fu.escalate' };
  if (f.type === 'field') return { key: 'qa.fu.field', vars: { field: f.field } };
  if (f.intent === 'event' && f.topic?.kind === 'event') return { key: 'qa.fu.event', vars: { event: f.topic.id } };
  if (f.intent === 'list') return { key: 'qa.fu.list' };
  const svc = f.topic?.kind === 'service';
  return { key: `qa.fu.${f.intent}${svc && (f.intent === 'eligibility') ? '.svc' : ''}`, vars: { name: nameOf(f.topic) } };
}
