// Assistant question answering. Run: npx tsx tests/qa.test.ts
import { answerQuestion, answerFor, followUpLabel, looksLikeQuestion } from '../shared/qa';

let fail = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : ` — got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};
const q = (text: string, profile = {}, last?: any) => answerQuestion(text, profile, last);
const sig = (r: ReturnType<typeof q>) => (r ? [r.intent, r.topic && 'id' in r.topic ? r.topic.id : r.topic?.kind ?? null] : null);
const now = Date.parse('2026-12-05T11:00:00+05:30');

// 1. Intent + topic understanding (English, Hindi, Kannada)
eq('Documents for PM-KISAN', sig(q('What documents do I need for PM-KISAN?')), ['documents', 'pm-kisan']);
eq('Last date for CSSS', sig(q('When is the last date for CSSS?')), ['deadline', 'pm-usp-csss']);
eq('Eligibility for Pragati', sig(q('Am I eligible for AICTE Pragati?')), ['eligibility', 'aicte-pragati-degree']);
eq('Amount of Gruha Lakshmi', sig(q('how much money does gruha lakshmi give')), ['benefit', 'ka-gruha-lakshmi']);
eq('Birth certificate how-to (public service)', sig(q('How do I get a birth certificate?')), ['apply', 'birth-registration']);
eq('PF withdrawal', sig(q('how to withdraw my pf after losing job')), ['apply', 'epf-withdrawal']);
eq('Life certificate timing', sig(q('when should I submit life certificate')), ['deadline', 'jeevan-pramaan']);
eq('NSP vs SSP', sig(q('what is the difference between NSP and SSP')), ['portal', 'portals']);
eq('Which scholarships → list', sig(q('which scholarships can I get?')), ['list', null]);
eq('Hindi: PM-KISAN documents', sig(q('पीएम किसान के लिए कौन से दस्तावेज़ चाहिए?')), ['documents', 'pm-kisan']);
eq('Kannada: Yuva Nidhi how to apply', sig(q('ಯುವ ನಿಧಿ ಗೆ ಅರ್ಜಿ ಹೇಗೆ?')), ['apply', 'ka-yuva-nidhi']);
eq('About SevaPath', sig(q('is sevapath a government website?')), ['about', 'about-app']);

// 2. Statements are not treated as questions (the intake continues)
eq('Statement → not a question', q('I am a student in Karnataka studying BE'), null);
eq('Hindi statement "I am a farmer" → not a question', q('मैं कर्नाटक का किसान हूँ'), null);
eq('looksLikeQuestion("I am 45 years old")', looksLikeQuestion('I am 45 years old'), false);

// 3. Follow-ups: context carries over for short follow-ups only
eq('"and the documents?" continues the previous topic', sig(q('and the documents?', {}, { kind: 'scheme', id: 'pm-kisan' })), ['documents', 'pm-kisan']);
eq('A long new question does not inherit the old topic', sig(q('how can I get a pension for my mother', {}, { kind: 'scheme', id: 'pm-kisan' })), ['list', null]);
const docs = q('What documents do I need for PM-KISAN?')!;
eq('Follow-ups skip the question just asked', docs.followUps.some((f) => f.type === 'ask' && f.intent === 'documents'), false);
eq('Follow-ups offered (2–4)', docs.followUps.length >= 2 && docs.followUps.length <= 4, true);
const elig = q('Am I eligible for AICTE Pragati?')!;
eq('Eligibility with unknown facts asks for them first', elig.followUps[0]?.type, 'field');
eq('Field follow-up label', followUpLabel(elig.followUps[0]).key, 'qa.fu.field');
const birth = q('How do I get a birth certificate?')!;
eq('Public service offers its life event', birth.followUps.some((f) => f.type === 'ask' && f.intent === 'event'), true);

// 4. Grounding: every answer cites sources from the dataset, and unknown topics are not guessed
eq('Docs answer cites a source', docs.sources.length > 0 && docs.sources.every((s) => s.url.startsWith('https://')), true);
eq('Unknown question → honest fallback', q('what is the weather today?')?.titleKey, 'qa.t.unknown');
eq('CSSS deadline answer uses stored status (no AI)', answerFor('deadline', { kind: 'scheme', id: 'pm-usp-csss' }, {}, now).blocks[0], { k: 'status', schemeId: 'pm-usp-csss' });
eq('Eligibility uses the rule engine: male → Pragati not applicable', answerFor('eligibility', { kind: 'scheme', id: 'aicte-pragati-degree' }, { gender: 'male' }).blocks[0], { k: 'p', key: 'qa.elig.not' });
eq('Jeevan Pramaan window for an 82-year-old opens 1 Oct', (answerFor('deadline', { kind: 'service', id: 'jeevan-pramaan' }, { age: 82 }).blocks.find((b) => b.k === 'timing') as any)?.timing.start.slice(5), '10-01');

// 5. Trust and focus
import { SERVICES } from '../shared/lifeEvents';
import { SCHEMES } from '../shared/schemes';
const allTopics = [...SCHEMES.map((x) => ({ kind: 'scheme' as const, id: x.id })), ...SERVICES.map((x) => ({ kind: 'service' as const, id: x.id }))];
const intents = ['about', 'eligibility', 'documents', 'deadline', 'apply', 'benefit', 'helpline'] as const;
const all = allTopics.flatMap((tp) => intents.map((i) => answerFor(i, tp, {}, now)));
const gov = (u: string) => /\.(gov|nic)\.in$|^pfrda\.org\.in$/.test(new URL(u).hostname);
eq('Every answer links an official government website', all.every((r) => r.official && gov(r.official.url)), true);
eq('No answer cites a news or private source', all.every((r) => r.sources.every((x) => gov(x.url) || /vikaspedia\.in|\.ac\.in\//.test(x.url))), true);
eq('At most 3 follow-ups per answer', all.every((r) => r.followUps.length <= 3), true);
eq('Unverified amount is never stated (Pragati)', answerFor('benefit', { kind: 'scheme', id: 'aicte-pragati-degree' }, {}).blocks, [{ k: 'p', key: 'qa.benefit.unconfirmed' }]);
eq('Documents answer hides "commonly asked, not confirmed" items', answerFor('documents', { kind: 'scheme', id: 'pm-kisan' }, {}).blocks[0].k === 'list' && (answerFor('documents', { kind: 'scheme', id: 'pm-kisan' }, {}).blocks[0] as any).items.every((i: any) => i.mark !== 'unconfirmed'), true);
const out = answerFor('eligibility', { kind: 'scheme', id: 'aicte-pragati-degree' }, { gender: 'male' });
eq('Ruled out → only the failed condition is shown', (out.blocks[1] as any).items.every((i: any) => i.mark === 'unmet'), true);
eq('Ruled out → no documents/apply follow-ups', out.followUps.some((f) => f.type === 'ask' && ['documents', 'apply', 'deadline'].includes(f.intent)), false);
eq('Eligibility asks at most one relevant question at a time', (answerFor('eligibility', { kind: 'scheme', id: 'aicte-pragati-degree' }, {}).followUps.filter((f) => f.type === 'field')).length, 1);
eq('Follow-ups only for what the data can answer (no "documents" for Elderline)', answerFor('about', { kind: 'service', id: 'elderline' }, {}).followUps.some((f) => f.type === 'ask' && f.intent === 'documents'), false);
eq('Public services: no unsourced document is listed', SERVICES.flatMap((x) => x.documents).every((d) => d.status === 'verified' && d.sourceId), true);
eq('Birth registration: national CRS link by default', answerFor('apply', { kind: 'service', id: 'birth-registration' }, {}).official?.host, 'crsorgi.gov.in');
eq('Birth registration: eJanma for Karnataka', answerFor('apply', { kind: 'service', id: 'birth-registration' }, { state: 'Karnataka' }).official?.host, 'ejanma.karnataka.gov.in');

console.log(fail ? `\n${fail} FAILURE(S)` : '\nAll assistant Q&A checks passed.');
process.exit(fail ? 1 : 0);
