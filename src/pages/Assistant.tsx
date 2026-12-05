import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LuSend, LuMic, LuMicOff, LuRotateCcw, LuInfo, LuArrowRight, LuSparkles, LuShieldCheck, LuPencil, LuCircleCheck, LuCircleX, LuCircle, LuExternalLink, LuTriangleAlert, LuMessageCircleQuestion, LuPhone, LuCopy, LuCheck, LuMail, LuSiren } from 'react-icons/lu';
import { useStore, type ChatMessage } from '../state/store';
import { useRouter } from '../lib/router';
import { Button, ButtonLink, Badge, cn } from '../components/ui';
import { QUESTIONS, INDIAN_STATES, nextQuestion } from '../../shared/questions';
import { parseSituation } from '../../shared/parser';
import { detectLifeEvent } from '../../shared/lifeEvents';
import { detectGrievance, grievanceAnswer, grievanceChooser, draftComplaint, escalationAnswer, type GrievanceId } from '../../shared/grievance';
import { detectSmallTalk, smallTalkAnswer } from '../../shared/smalltalk';
import { answerQuestion, answerFor, followUpLabel, findTopic, findIntent, looksLikeQuestion, type FollowUp, type QAResult, type QABlock, type Topic } from '../../shared/qa';
import { SCHEME_MAP } from '../../shared/schemes';
import { StatusLine, useSchemeStatus } from '../components/Status';
import { Link } from '../lib/router';
import { timingText } from './LifeEvents';
import { formatDate } from '../lib/display';
import { interpretAnswer } from '../../shared/answer';
import { evaluateAll, isUnknown } from '../../shared/eligibility';
import { SCHEMES } from '../../shared/schemes';
import { LANGS, optionLabel } from '../i18n';
import { formatValue } from '../lib/display';

const lastTopicIn = (chat: ChatMessage[]): Topic | undefined => [...chat].reverse().find((m) => m.qa?.topic)?.qa?.topic;
import type { Profile, ProfileField } from '../../shared/types';

const uid = () => Math.random().toString(36).slice(2, 10);

const EXAMPLES: { key: string; f: FollowUp }[] = [
  { key: 'as.ex.report', f: { type: 'report' } },
  { key: 'as.ex.docs', f: { type: 'ask', intent: 'documents', topic: { kind: 'scheme', id: 'pm-kisan' } } },
  { key: 'as.ex.deadline', f: { type: 'ask', intent: 'deadline', topic: { kind: 'scheme', id: 'pm-usp-csss' } } },
  { key: 'as.ex.birth', f: { type: 'ask', intent: 'apply', topic: { kind: 'service', id: 'birth-registration' } } },
  { key: 'as.ex.portals', f: { type: 'ask', intent: 'portal', topic: { kind: 'portals' } } },
];

type ExtractResult = { patch: Profile; mentionsDisability: boolean; engine: 'gemini' | 'rules' };

async function extract(text: string, lang: string): Promise<ExtractResult> {
  try {
    const res = await fetch('/api/assistant/extract', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, lang }) });
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } catch {
    const r = parseSituation(text);
    return { patch: r.patch, mentionsDisability: r.mentionsDisability, engine: 'rules' };
  }
}

async function chatReply(text: string): Promise<string | null> {
  try {
    const res = await fetch('/api/assistant/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text.slice(0, 500) }) });
    if (!res.ok) return null;
    const j = await res.json();
    return typeof j.reply === 'string' ? j.reply : null;
  } catch {
    return null;
  }
}

const chatAnswer = (reply: string | null): QAResult => ({
  intent: 'chat', titleKey: '', chat: true, sources: [], links: [],
  blocks: [reply ? { k: 'p', text: reply } : { k: 'p', key: 'chat.fallback' }],
  followUps: [{ type: 'continue' }, { type: 'report' }, { type: 'ask', intent: 'list' }],
});

export default function Assistant() {
  const { data, update, t } = useStore();
  const { query } = useRouter();
  const lang = data.settings.lang;
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMsg, setVoiceMsg] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<any>(null);

  const chat = data.chat;
  const pending = [...chat].reverse().find((m) => m.from === 'bot' && m.field && !m.meta?.includes('answered'));
  const evals = useMemo(() => evaluateAll(SCHEMES, data.profile).filter((e) => e.relevant && e.focus), [data.profile]);
  const counts = { a: evals.filter((e) => e.bucket === 'applicable').length, b: evals.filter((e) => e.bucket === 'needs_info').length };
  const finished = chat.some((m) => m.key === 'as.done') && !pending;

  // greeting
  useEffect(() => {
    if (chat.length === 0) {
      update((d) => ({ ...d, chat: [{ id: uid(), from: 'bot', key: 'as.greeting' }], askDisability: d.askDisability || query.get('category') === 'disability' }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [chat.length, busy]);

  /** Append bot follow-up: the next useful question, or the completion message. */
  function withNextStep(d: typeof data, extra: ChatMessage[] = []): typeof data {
    const f = nextQuestion(d.profile, d.asked, { askDisability: d.askDisability });
    const msgs: ChatMessage[] = [...extra];
    if (f) msgs.push({ id: uid(), from: 'bot', field: f, vars: { n: d.asked.length + 1 } });
    else if (!d.chat.some((m) => m.key === 'as.done')) msgs.push({ id: uid(), from: 'bot', key: 'as.done' });
    return { ...d, chat: [...d.chat, ...msgs] };
  }

  async function sendText(text: string) {
    const clean = text.trim().slice(0, 1000);
    if (!clean || busy) return;
    setInput('');
    // If a question is waiting, first try to read the text as the answer to it ("19", "yes", "haan", an option name).
    const isQuestion = looksLikeQuestion(clean) && Boolean(findTopic(clean) || findIntent(clean) || clean.includes('?'));
    if (pending?.field && !isQuestion) {
      const f = pending.field;
      const direct = interpretAnswer(f, clean, (v) => [optionLabel(lang, f, v), optionLabel('en', f, v)]);
      const extra = parseSituation(clean).patch;
      if (direct) {
        const value = direct[f] as string | number;
        update((d) => {
          const chatMarked = d.chat.map((m) => (m.field === f && !m.meta?.includes('answered') ? { ...m, meta: 'answered' } : m));
          const known = Object.fromEntries(Object.entries(extra).filter(([k, v]) => k !== f && !isUnknown(v) && isUnknown((d.profile as any)[k])));
          const next = { ...d, profile: { ...d.profile, ...known, [f]: value }, asked: Array.from(new Set([...d.asked, f])), chat: [...chatMarked, { id: uid(), from: 'user' as const, text: clean }] };
          return afterFieldAnswer(next, pending.qaTopic);
        });
        return;
      }
    }
    // 1) Distress or a problem to report comes first, then everyday conversation.
    const talk = detectSmallTalk(clean);
    const griev = talk === 'distress' ? null : detectGrievance(clean);
    if (talk === 'distress' || griev || talk) {
      update((d) => {
        const closePending = Boolean(griev) || talk === 'distress';
        const base = closePending ? d.chat.map((m) => (m.field && !m.meta?.includes('answered') ? { ...m, meta: 'answered-by-text' } : m)) : d.chat;
        const qa = griev ? (griev.category ? grievanceAnswer(griev.category, d.profile) : grievanceChooser()) : smallTalkAnswer(talk!);
        return { ...d, chat: [...base, { id: uid(), from: 'user' as const, text: clean }, { id: uid(), from: 'bot' as const, qa, userText: clean }] };
      });
      return;
    }

    setBusy(true);
    update((d) => ({ ...d, chat: [...d.chat.map((m) => (m.field && !m.meta?.includes('answered') ? { ...m, meta: 'answered-by-text' } : m)), { id: uid(), from: 'user', text: clean }] }));
    const r = await extract(clean, lang);
    const patchNow = Object.fromEntries(Object.entries(r.patch).filter(([, v]) => !isUnknown(v))) as Profile;
    const aboutSelf = /(\bi am\b|\bi'm\b|\bim\b|\bmy\b|\bwe are\b|मैं|मेरा|मेरी|मेरे|हम |ನಾನು|ನನ್ನ|ನಾವು)/i.test(clean);
    let qaNow = answerQuestion(clean, aboutSelf ? { ...data.profile, ...patchNow } : data.profile, lastTopicIn(data.chat));
    // An off-topic question ("what is your favourite colour?") is conversation, not a missing government fact.
    const offTopic = qaNow?.titleKey === 'qa.t.unknown' && !/(scheme|yojana|scholarship|pension|certificate|card|portal|government|govt|sarkari|subsidy|loan|licen[cs]e|passport|ration|tax|benefit|office|योजना|सरकार|प्रमाण|ಯೋಜನೆ|ಸರ್ಕಾರ|ಪ್ರಮಾಣ)/i.test(clean);
    if (offTopic) qaNow = null;
    const lifeNow = detectLifeEvent(clean);
    // 2) Nothing to act on: reply like a person would, without pushing another form question.
    const casual = !qaNow && !lifeNow && Object.keys(patchNow).length === 0 ? await chatReply(clean) : undefined;
    setBusy(false);
    update((d) => {
      const patch = patchNow;
      const profile = { ...d.profile, ...patch };
      const facts = (Object.keys(patch) as ProfileField[]).map((f) => `${t(`f.${f}`)}: ${formatValue(lang, f, patch[f])}`).join(', ');
      const ack: ChatMessage = { id: uid(), from: 'bot', key: 'as.understood', vars: { facts }, meta: r.engine === 'gemini' ? 'engine-ai' : 'engine-rules' };
      const next = { ...d, profile, askDisability: d.askDisability || r.mentionsDisability, chat: d.chat.filter((m) => m.key !== 'as.done') };
      // 3) A question gets a grounded answer and follow-up suggestions, not the next intake question.
      //    Facts are taken from a question only when the citizen talks about themselves ("I am…", "my…").
      const qProfile = aboutSelf ? profile : d.profile;
      const qa = offTopic ? null : answerQuestion(clean, qProfile, lastTopicIn(d.chat));
      if (qa) {
        const msgs: ChatMessage[] = facts && aboutSelf ? [ack] : [];
        msgs.push({ id: uid(), from: 'bot', qa, userText: clean });
        return { ...next, profile: qProfile, askDisability: aboutSelf ? next.askDisability : d.askDisability, chat: [...next.chat, ...msgs] };
      }
      const life = detectLifeEvent(clean);
      const hint: ChatMessage[] = life ? [{ id: uid(), from: 'bot', key: 'le.assistantHint', meta: `life:${life}` }] : [];
      if (!facts && !life) return { ...d, chat: [...d.chat, { id: uid(), from: 'bot', qa: chatAnswer(casual ?? null), userText: clean }] };
      // 4) A description of the citizen's situation: note the facts and ask the next useful question.
      return withNextStep(next, [...(facts ? [ack] : []), ...hint]);
    });
  }

  function answer(field: ProfileField, value: string | number, label: string) {
    update((d) => {
      const asking = [...d.chat].reverse().find((m) => m.field === field && !m.meta?.includes('answered'));
      const chatMarked = d.chat.map((m) => (m.field === field && !m.meta?.includes('answered') ? { ...m, meta: 'answered' } : m));
      const next = {
        ...d,
        profile: { ...d.profile, [field]: value },
        asked: Array.from(new Set([...d.asked, field])),
        chat: [...chatMarked, { id: uid(), from: 'user' as const, text: label }],
      };
      return afterFieldAnswer(next, asking?.qaTopic);
    });
  }

  /** After a profile answer: re-check the eligibility question that asked for it, or continue the intake. */
  function afterFieldAnswer(d: typeof data, topic?: Topic): typeof data {
    if (!topic) return withNextStep(d);
    const qa = answerFor('eligibility', topic, d.profile);
    const nextField = qa.askFields?.find((f) => !d.asked.includes(f));
    const msgs: ChatMessage[] = [{ id: uid(), from: 'bot', qa: { ...qa, followUps: qa.followUps.filter((f) => f.type !== 'field') } }];
    if (nextField) msgs.push({ id: uid(), from: 'bot', field: nextField, qaTopic: topic });
    return { ...d, chat: [...d.chat, ...msgs] };
  }

  /** A follow-up chip was tapped. */
  function followUp(f: FollowUp, label: string, topic?: Topic, userText?: string) {
    update((d) => {
      const closed = d.chat.map((m) => (m.field && !m.meta?.includes('answered') ? { ...m, meta: 'answered-by-text' } : m));
      // Asking for a missing fact: just ask the question (no echo of the chip).
      if (f.type === 'field') return { ...d, chat: [...closed, { id: uid(), from: 'bot' as const, field: f.field, qaTopic: topic }] };
      const chat = [...closed, { id: uid(), from: 'user' as const, text: label }];
      if (f.type === 'continue') return withNextStep({ ...d, chat });
      let qa: QAResult;
      if (f.type === 'report') qa = f.category ? grievanceAnswer(f.category as GrievanceId, d.profile) : grievanceChooser();
      else if (f.type === 'draft') qa = draftComplaint(f.category as GrievanceId, userText ?? '');
      else if (f.type === 'escalate') qa = escalationAnswer(f.category as GrievanceId, d.profile);
      else qa = answerFor(f.intent, f.topic, d.profile);
      return { ...d, chat: [...chat, { id: uid(), from: 'bot' as const, qa, userText }] };
    });
  }

  /** Example question tapped on the welcome screen. */
  function askExample(f: FollowUp, label: string) {
    followUp(f, label);
  }

  function startOver() {
    update((d) => ({ ...d, profile: {}, asked: [], askDisability: false, chat: [{ id: uid(), from: 'bot', key: 'as.greeting' }] }));
  }

  function toggleVoice() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setVoiceMsg(t('as.voiceUnsupported'));
      return;
    }
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const rec = new SR();
    rec.lang = LANGS.find((l) => l.code === lang)?.speech ?? 'en-IN';
    rec.interimResults = true;
    rec.onresult = (e: any) => setInput(Array.from(e.results).map((r: any) => r[0].transcript).join(' '));
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setVoiceMsg('');
    setListening(true);
    rec.start();
  }

  const showDemos = chat.length <= 1;
  const demos = ['student', 'farmer', 'senior', 'mother'];

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow mb-1">{t('nav.assistant')}</p>
          <h1 className="text-2xl font-bold sm:text-3xl">{t('as.title')}</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<LuRotateCcw aria-hidden />} onClick={startOver}>
            {t('as.startOver')}
          </Button>
          <ButtonLink to="/results" variant="primary" size="sm" iconRight={<LuArrowRight aria-hidden />}>
            {t('as.viewResults')}
          </ButtonLink>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Conversation */}
        <section className="card flex h-[calc(100dvh-12rem)] min-h-[480px] flex-col overflow-hidden" aria-label={t('as.title')}>
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite" aria-relevant="additions">
            {chat.map((m, i) => (
              <Bubble key={m.id} m={m} isPending={pending?.id === m.id} index={i} onAnswer={answer} isLatest={i === chat.length - 1} onFollowUp={followUp} />
            ))}
            {busy && (
              <div className="flex items-center gap-1.5 pl-2" aria-label={t('common.loading')}>
                <span className="typing-dot h-2 w-2 rounded-full bg-navy-600" />
                <span className="typing-dot h-2 w-2 rounded-full bg-navy-600 [animation-delay:150ms]" />
                <span className="typing-dot h-2 w-2 rounded-full bg-navy-600 [animation-delay:300ms]" />
              </div>
            )}
            {finished && (
              <div className="fade-in rounded-2xl border border-teal-200 bg-brand-soft p-4">
                <p className="text-sm text-navy-900">{t('as.summary', counts)}</p>
                <ButtonLink to="/results" variant="action" className="mt-3" iconRight={<LuArrowRight aria-hidden />}>
                  {t('as.viewResults')}
                </ButtonLink>
              </div>
            )}
            {showDemos && (
              <div className="fade-in pt-2" data-testid="as-examples">
                <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-muted"><LuMessageCircleQuestion aria-hidden /> {t('as.askExamples')}</p>
                <div className="flex flex-wrap gap-2">
                  {EXAMPLES.map((ex) => (
                    <button key={ex.key} onClick={() => askExample(ex.f, t(ex.key))} className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-line bg-white px-4 py-1.5 text-left text-sm font-medium text-navy-900 hover:border-brand hover:bg-brand-soft">
                      {t(ex.key)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {showDemos && (
              <div className="fade-in flex flex-wrap items-center gap-2 pt-1">
                <span className="text-sm text-muted">{t('as.orTry')}</span>
                {demos.map((d) => (
                  <button key={d} onClick={() => sendText(t(`demo.${d}.text`))} title={t(`demo.${d}.text`)} className="inline-flex min-h-9 cursor-pointer items-center rounded-full border border-dashed border-line bg-white px-3 py-1 text-sm text-navy-800 hover:border-brand">
                    {t(`demo.${d}`)}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="border-t border-line bg-paper/60 p-3 sm:p-4"
            onSubmit={(e) => {
              e.preventDefault();
              sendText(input);
            }}
          >
            {voiceMsg && <p className="mb-2 text-xs text-amber-800">{voiceMsg}</p>}
            <div className="flex items-end gap-2">
              <label className="flex-1">
                <span className="sr-only">{t('as.placeholder')}</span>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendText(input);
                    }
                  }}
                  rows={1}
                  maxLength={1000}
                  placeholder={listening ? t('as.listening') : t('as.placeholder')}
                  className="max-h-40 min-h-12 w-full resize-y rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-brand"
                />
              </label>
              <button type="button" onClick={toggleVoice} aria-pressed={listening} aria-label={listening ? t('as.listening') : t('as.voice')} title={t('as.voice')} className={cn('inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border text-lg', listening ? 'border-action bg-orange-50 text-action' : 'border-line bg-white text-navy-800 hover:bg-navy-50')}>
                {listening ? <LuMicOff /> : <LuMic />}
              </button>
              <Button type="submit" variant="primary" className="h-12" disabled={!input.trim() || busy} icon={<LuSend aria-hidden />}>
                <span className="hidden sm:inline">{t('as.send')}</span>
              </Button>
            </div>
          </form>
        </section>

        {/* What we know */}
        <aside className="space-y-4">
          <KnownFacts />
          <div className="card p-4">
            <p className="text-sm font-semibold text-navy-900">{t('res.title')}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-emerald-50 p-3">
                <dt className="text-xs text-emerald-800">{t('bucket.applicable')}</dt>
                <dd className="text-2xl font-bold text-emerald-900">{counts.a}</dd>
              </div>
              <div className="rounded-xl bg-amber-50 p-3">
                <dt className="text-xs text-amber-900">{t('bucket.needs_info')}</dt>
                <dd className="text-2xl font-bold text-amber-900">{counts.b}</dd>
              </div>
            </dl>
          </div>
          <div className="flex gap-2 rounded-xl border border-line bg-white p-3 text-xs text-muted">
            <LuShieldCheck aria-hidden className="mt-0.5 shrink-0 text-brand" />
            <p>{t('set.consentD')}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Bubble({ m, isPending, onAnswer, isLatest, onFollowUp }: { m: ChatMessage; isPending: boolean; index: number; onAnswer: (f: ProfileField, v: string | number, label: string) => void; isLatest: boolean; onFollowUp: (f: FollowUp, label: string, topic?: Topic, userText?: string) => void }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  if (m.from === 'bot' && m.qa) return <AnswerBubble qa={m.qa} userText={m.userText} showFollowUps={isLatest} onFollowUp={onFollowUp} />;
  if (m.from === 'user') {
    return (
      <div className="flex justify-end fade-in">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-navy-900 px-4 py-2.5 text-white">{m.text}</p>
      </div>
    );
  }
  const lifeId = m.meta?.startsWith('life:') ? m.meta.slice(5) : null;
  const text = m.field ? t(`q.${m.field}`) : m.key ? t(m.key, lifeId ? { event: t(`le.${lifeId}`) } : m.vars) : m.text;
  return (
    <div className="flex gap-3 fade-in">
      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand" aria-hidden>S</span>
      <div className="max-w-[90%] flex-1">
        <div className="rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3">
          {m.field && m.vars?.n && <p className="mb-1 text-xs font-medium text-muted">{t('as.progress', { n: m.vars.n })}</p>}
          <p className="text-navy-900">{text}</p>
          {m.field && (
            <details className="mt-1.5 text-sm text-muted">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-medium hover:text-navy-900"><LuInfo aria-hidden /> {t('as.why')}</summary>
              <p className="mt-1">{t(`q.${m.field}.why`)}{QUESTIONS[m.field].sensitive ? ` ${t('as.sensitive')}` : ''}</p>
            </details>
          )}
          {lifeId && (
            <ButtonLink to={`/life-events/${lifeId}`} size="sm" variant="action" className="mt-3" data-testid="as-life-link">
              {t('le.open')} · {t(`le.${lifeId}`)}
            </ButtonLink>
          )}
          {m.meta?.startsWith('engine') && <p className="mt-1.5 text-[0.72rem] text-muted">{m.meta === 'engine-ai' ? t('as.engineAi') : t('as.engineRules')}</p>}
        </div>
        {m.field && isPending && <AnswerControls field={m.field} onAnswer={onAnswer} lang={lang} />}
      </div>
    </div>
  );
}

function AnswerControls({ field, onAnswer, lang }: { field: ProfileField; onAnswer: (f: ProfileField, v: string | number, label: string) => void; lang: any }) {
  const { t } = useStore();
  const q = QUESTIONS[field];
  const [num, setNum] = useState('');
  const [st, setSt] = useState('');
  const chip = 'inline-flex min-h-10 cursor-pointer items-center rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-navy-900 hover:border-brand hover:bg-brand-soft';
  const skipLabel = q.sensitive ? t('as.preferNot') : q.options?.includes('yes') ? t('as.notSure') : t('as.skip');

  return (
    <div className="mt-2 flex flex-wrap gap-2 fade-in" role="group" aria-label={t(`q.${field}`)}>
      {q.kind === 'choice' &&
        q.options!.map((o) => (
          <button key={o} className={chip} onClick={() => onAnswer(field, o, optionLabel(lang, field, o))}>
            {optionLabel(lang, field, o)}
          </button>
        ))}
      {q.kind === 'number' && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const n = parseInt(num, 10);
            if (n >= 1 && n <= 120) onAnswer(field, n, String(n));
          }}
        >
          <input type="number" inputMode="numeric" min={1} max={120} value={num} onChange={(e) => setNum(e.target.value)} placeholder={t('as.enterAge')} aria-label={t('as.enterAge')} className="h-10 w-40 rounded-xl border border-line bg-white px-3 outline-none focus:border-brand" />
          <Button type="submit" size="sm" className="h-10" disabled={!(parseInt(num, 10) >= 1 && parseInt(num, 10) <= 120)}>{t('common.continue')}</Button>
        </form>
      )}
      {q.kind === 'state' && (
        <>
          <button className={chip} onClick={() => onAnswer(field, 'Karnataka', 'Karnataka')}>Karnataka</button>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (st) onAnswer(field, st, st); }}>
            <select value={st} onChange={(e) => setSt(e.target.value)} aria-label={t('as.selectState')} className="h-10 rounded-xl border border-line bg-white px-3 text-sm">
              <option value="">{t('as.selectState')}</option>
              {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <Button type="submit" size="sm" className="h-10" disabled={!st}>{t('common.continue')}</Button>
          </form>
        </>
      )}
      <button className={cn(chip, 'border-dashed text-muted')} onClick={() => onAnswer(field, 'skip', skipLabel)}>
        {skipLabel}
      </button>
    </div>
  );
}

function KnownFacts() {
  const { t, data, update } = useStore();
  const known = (Object.keys(data.profile) as ProfileField[]).filter((f) => !isUnknown(data.profile[f]));
  const change = (f: ProfileField) =>
    update((d) => {
      const profile = { ...d.profile };
      delete profile[f];
      return { ...d, profile, asked: d.asked.filter((x) => x !== f), chat: [...d.chat.map((m) => (m.field && !m.meta?.includes('answered') ? { ...m, meta: 'answered-replaced' } : m)), { id: uid(), from: 'bot', field: f }] };
    });
  return (
    <div className="card p-4">
      <p className="text-sm font-semibold text-navy-900">{t('set.profile')}</p>
      {known.length === 0 ? (
        <p className="mt-2 text-sm text-muted">{t('dash.empty')}</p>
      ) : (
        <ul className="mt-2 divide-y divide-line text-sm">
          {known.map((f) => (
            <li key={f} className="flex items-center justify-between gap-2 py-2">
              <span>
                <span className="block text-xs text-muted">{t(`f.${f}`)}</span>
                <span className="font-medium text-navy-900">{formatValue(data.settings.lang, f, data.profile[f])}</span>
              </span>
              <button onClick={() => change(f)} className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-brand hover:bg-brand-soft" aria-label={`${t('as.change')} ${t(`f.${f}`)}`}>
                <LuPencil aria-hidden /> {t('as.change')}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ───────────── Grounded answers ─────────────

const MARK: Record<string, { icon: React.ReactNode; label?: string; tone?: string }> = {
  met: { icon: <LuCircleCheck className="text-emerald-600" aria-hidden />, label: 'qa.m.met' },
  unmet: { icon: <LuCircleX className="text-rose-600" aria-hidden />, label: 'qa.m.unmet' },
  unknown: { icon: <LuCircle className="text-amber-500" aria-hidden />, label: 'qa.m.unknown' },
  required: { icon: <LuCircleCheck className="text-navy-700" aria-hidden />, label: 'qa.m.required', tone: 'navy' },
  conditional: { icon: <LuCircle className="text-navy-500" aria-hidden />, label: 'qa.m.conditional', tone: 'neutral' },
  unconfirmed: { icon: <LuCircle className="text-amber-500" aria-hidden />, label: 'qa.m.unconfirmed', tone: 'amber' },
  check: { icon: <LuCircle className="text-amber-500" aria-hidden />, label: 'qa.m.check', tone: 'amber' },
};

function useQaT() {
  const { t } = useStore();
  // Event ids inside vars are shown by their translated name.
  return (key: string, vars?: Record<string, string | number>) => {
    const v = vars ? { ...vars } : undefined;
    if (v?.event) v.event = t(`le.${v.event}`);
    if (v?.field) v.field = t(`f.${v.field}`);
    if (typeof v?.what === 'string') v.what = t(v.what);
    return t(key, v);
  };
}

function StatusBlock({ schemeId }: { schemeId: string }) {
  const s = SCHEME_MAP[schemeId];
  const st = useSchemeStatus(s);
  return <StatusLine scheme={s} st={st} />;
}

function Block({ b }: { b: QABlock }) {
  const { data } = useStore();
  const tq = useQaT();
  const lang = data.settings.lang;
  switch (b.k) {
    case 'p':
      return <p className="text-navy-900">{b.key ? tq(b.key, b.vars) : b.text}</p>;
    case 'warn':
      return <p className="flex gap-1.5 text-xs text-amber-900"><LuTriangleAlert aria-hidden className="mt-0.5 shrink-0" />{b.key ? tq(b.key) : b.text}</p>;
    case 'status':
      return <StatusBlock schemeId={b.schemeId} />;
    case 'urgent':
      return <p className="flex gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-900"><LuSiren aria-hidden className="mt-0.5 shrink-0" />{tq(b.key)}</p>;
    case 'channels':
      return (
        <ul className="space-y-2" data-testid="qa-channels">
          {b.items.map((c, i) => (
            <li key={i} className="rounded-xl border border-line bg-surface/40 px-3 py-2">
              <p className="text-sm font-semibold text-navy-900">{c.name}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
                {c.phone && (
                  <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy-900 px-3 font-semibold text-white no-underline hover:bg-navy-800">
                    <LuPhone aria-hidden /> {c.phone}
                  </a>
                )}
                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 font-medium text-navy-900 no-underline hover:border-brand">
                    {new URL(c.url).hostname.replace(/^www\./, '')} <LuExternalLink aria-hidden />
                  </a>
                )}
                {c.email && (
                  <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1 text-navy-700 hover:text-brand"><LuMail aria-hidden /> {c.email}</a>
                )}
              </div>
              {(c.phoneNote || c.note) && <p className="mt-1 text-xs text-muted">{[c.phoneNote, c.note].filter(Boolean).join(' · ')}</p>}
            </li>
          ))}
        </ul>
      );
    case 'draft':
      return <DraftBox text={b.text} />;
    case 'timing': {
      const tt = timingText(tq, lang, b.timing);
      return <p className="rounded-lg bg-surface/60 px-3 py-2 text-sm font-medium text-navy-900">{tt.text}</p>;
    }
    case 'steps':
      return (
        <ol className="list-decimal space-y-1.5 pl-5 text-sm">
          {b.items.map((st, i) => (
            <li key={i}>
              <span className="font-medium text-navy-900">{st.title}</span>
              {st.detail && <span className="block text-muted">{st.detail}</span>}
              {st.url && <a href={st.url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{st.urlLabel ?? st.url} <LuExternalLink aria-hidden className="inline h-3 w-3" /></a>}
            </li>
          ))}
        </ol>
      );
    case 'list':
      return (
        <ul className="space-y-1.5 text-sm">
          {b.items.map((it, i) => {
            const mk = it.mark ? MARK[it.mark] : undefined;
            return (
              <li key={i} className="flex gap-2">
                <span className="mt-0.5 shrink-0">{mk?.icon ?? <span className="text-muted">•</span>}</span>
                <span className="min-w-0">
                  {it.to ? <Link to={it.to} className="font-medium text-navy-900 hover:text-brand">{it.text}</Link> : <span className="text-navy-900">{it.text}</span>}
                  {mk?.label && mk.tone && <span className="ml-1.5 text-xs text-muted">({tq(mk.label)})</span>}
                  {mk?.label && !mk.tone && <span className="sr-only"> ({tq(mk.label)})</span>}
                  {it.note === 'reverify' ? <span className="ml-1.5 text-xs text-amber-800">({tq('qa.m.check')})</span> : it.note && <span className="block text-xs text-muted">{it.note}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      );
  }
}

function DraftBox({ text }: { text: string }) {
  const { t } = useStore();
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl border border-line bg-surface/40">
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap p-3 font-sans text-sm text-navy-900" data-testid="qa-draft">{text}</pre>
      <div className="border-t border-line p-2 text-right">
        <Button
          size="sm"
          variant="secondary"
          icon={copied ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />}
          onClick={() => {
            navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => {});
          }}
        >
          {copied ? t('gr.copied') : t('gr.copy')}
        </Button>
      </div>
    </div>
  );
}

function AnswerBubble({ qa, userText, showFollowUps, onFollowUp }: { qa: QAResult; userText?: string; showFollowUps: boolean; onFollowUp: (f: FollowUp, label: string, topic?: Topic, userText?: string) => void }) {
  const { t } = useStore();
  const tq = useQaT();
  return (
    <div className="flex gap-3 fade-in" data-testid="qa-answer">
      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand" aria-hidden>S</span>
      <div className="max-w-[90%] flex-1">
        <div className="space-y-3 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3">
          {qa.titleKey && <p className="font-semibold text-navy-900">{tq(qa.titleKey, qa.titleVars)}</p>}
          {qa.blocks.map((b, i) => <Block key={i} b={b} />)}
          {qa.unverified && <p className="flex gap-1.5 text-xs text-amber-900"><LuTriangleAlert aria-hidden className="mt-0.5 shrink-0" />{t('qa.unverified')}</p>}
          {/* The official site is already shown inside the list of channels, so it is not repeated. */}
          {((qa.official && !qa.blocks.some((b) => b.k === 'channels')) || qa.links.length > 0) && (
            <div className="flex flex-wrap gap-2">
              {qa.official && !qa.blocks.some((b) => b.k === 'channels') && (
                <a href={qa.official.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3 text-sm font-semibold text-white no-underline hover:bg-navy-800" data-testid="qa-official">
                  {t('qa.official')}: {qa.official.host} <LuExternalLink aria-hidden />
                </a>
              )}
              {qa.links.map((l) => (
                <ButtonLink key={l.to} to={l.to} size="sm" variant="secondary" className="h-9" iconRight={<LuArrowRight aria-hidden />}>
                  {tq(l.labelKey, l.labelVars)}
                </ButtonLink>
              ))}
            </div>
          )}
          {qa.sources.length > 0 && (
            <p className="text-xs text-muted">
              {t('qa.sources')}{' '}
              {qa.sources.map((s, i) => (
                <React.Fragment key={s.url + i}>
                  {i > 0 && ' · '}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-navy-700 underline-offset-2 hover:text-brand hover:underline">{s.publisher}</a>
                </React.Fragment>
              ))}
            </p>
          )}
        </div>
        {showFollowUps && qa.followUps.length > 0 && (
          <div className="mt-2 fade-in" data-testid="qa-followups">
            <p className="mb-1.5 text-xs font-medium text-muted">{t('qa.alsoAsk')}</p>
            <div className="flex flex-wrap gap-2">
              {qa.followUps.slice(0, qa.manyChips ? 12 : 3).map((f, i) => {
                const l = followUpLabel(f);
                const label = tq(l.key, l.vars);
                return (
                  <button key={i} onClick={() => onFollowUp(f, label, qa.topic, userText)} className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-teal-200 bg-brand-soft/60 px-4 py-1.5 text-left text-sm font-medium text-navy-900 hover:border-brand hover:bg-brand-soft">
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
