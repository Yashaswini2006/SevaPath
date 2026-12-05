import React, { useMemo, useState } from 'react';
import {
  LuBaby, LuGraduationCap, LuBriefcaseBusiness, LuArmchair, LuArrowLeft, LuArrowRight, LuCheck, LuUndo2, LuExternalLink,
  LuPrinter, LuChevronDown, LuCalendarClock, LuTriangleAlert, LuFileText, LuListOrdered, LuIdCard, LuSyringe, LuBus,
  LuLandmark, LuHandCoins, LuPhone, LuClipboardList, LuMapPin, LuInfo, LuPiggyBank, LuBriefcase, LuBadgeCheck, LuPencil, LuCircleCheck,
} from 'react-icons/lu';
import { useStore } from '../state/store';
import { Link } from '../lib/router';
import { Badge, Button, ButtonLink, Notice, PageHeader, Progress, VerificationBadge, cn } from '../components/ui';
import { kindLabel } from '../components/SchemeParts';
import { StatusBadge, useSchemeStatus } from '../components/Status';
import { BucketBadge } from '../components/SchemeCard';
import { formatDate } from '../lib/display';
import { optionLabel } from '../i18n';
import { INDIAN_STATES } from '../../shared/questions';
import { SCHEME_MAP } from '../../shared/schemes';
import { evaluateScheme, isUnknown } from '../../shared/eligibility';
import {
  ACTION_ORDER, LIFE_EVENTS, LIFE_EVENT_MAP, SERVICES, evaluateLifeEvent, eventProfile, serviceLink,
  type EventItemResult, type EventQuestion, type ItemAction, type LifeEventId, type PublicService, type ServiceKind, type TimingResult,
} from '../../shared/lifeEvents';
import type { Profile, ProfileField } from '../../shared/types';

export const EVENT_META: Record<LifeEventId, { icon: React.ReactNode; tint: string }> = {
  baby: { icon: <LuBaby />, tint: 'bg-rose-50 text-rose-700' },
  college: { icon: <LuGraduationCap />, tint: 'bg-sky-50 text-sky-700' },
  job_loss: { icon: <LuBriefcaseBusiness />, tint: 'bg-amber-50 text-amber-800' },
  retirement: { icon: <LuArmchair />, tint: 'bg-indigo-50 text-indigo-700' },
};

const KIND_ICON: Record<ServiceKind | 'scheme', React.ReactNode> = {
  registration: <LuClipboardList />,
  id: <LuIdCard />,
  health: <LuSyringe />,
  transport: <LuBus />,
  loan: <LuHandCoins />,
  employment: <LuBriefcase />,
  pension: <LuPiggyBank />,
  helpline: <LuPhone />,
  scheme: <LuLandmark />,
};

/** Which life event a public service belongs to (first match). */
export const SERVICE_EVENT: Record<string, LifeEventId> = Object.fromEntries(
  LIFE_EVENTS.flatMap((e) => e.items.filter((i): i is { service: string } => 'service' in i).map((i) => [i.service, e.id])).reverse(),
);

/** Read the citizen's progress through one life event. */
export function useLifeEvent(id: LifeEventId) {
  const { data, update, setProfileField } = useStore();
  const state = data.lifeEvents?.[id] ?? { answers: {}, done: {} };
  const items = useMemo(() => evaluateLifeEvent(id, data.profile, state.answers, state.done), [id, data.profile, state]);
  const setAnswer = (key: string, value: string | number | null) => {
    if (key.startsWith('ev.')) {
      update((d) => {
        const cur = d.lifeEvents?.[id] ?? { answers: {}, done: {} };
        return { ...d, lifeEvents: { ...d.lifeEvents, [id]: { ...cur, answers: { ...cur.answers, [key]: value } } } };
      });
    } else {
      // Profile facts are shared with the assistant and results, so they are never asked twice.
      setProfileField(key as ProfileField, value ?? undefined);
      update((d) => (d.lifeEvents?.[id] ? d : { ...d, lifeEvents: { ...d.lifeEvents, [id]: { answers: {}, done: {} } } }));
    }
  };
  const toggleDone = (key: string) =>
    update((d) => {
      const cur = d.lifeEvents?.[id] ?? { answers: {}, done: {} };
      return { ...d, lifeEvents: { ...d.lifeEvents, [id]: { ...cur, done: { ...cur.done, [key]: !cur.done[key] } } } };
    });
  const relevant = items.filter((i) => i.action !== 'not_for_you');
  const doneCount = relevant.filter((i) => i.action === 'done').length;
  return { state, items, setAnswer, toggleDone, started: Boolean(data.lifeEvents?.[id]), doneCount, total: relevant.length };
}

// ───────────── Hub ─────────────

export function LifeEventTiles({ compact }: { compact?: boolean }) {
  const { t, data } = useStore();
  return (
    <div className={cn('grid gap-3', compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4')}>
      {LIFE_EVENTS.map((e) => {
        const meta = EVENT_META[e.id];
        const started = Boolean(data.lifeEvents?.[e.id]);
        return (
          <Link key={e.id} to={`/life-events/${e.id}`} className="card card-hover group flex flex-col gap-3 p-5 no-underline" data-testid={`le-tile-${e.id}`}>
            <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl text-2xl', meta.tint)} aria-hidden>{meta.icon}</span>
            <span className="text-lg font-semibold leading-snug text-navy-900">{t(`le.${e.id}`)}</span>
            <span className="text-sm text-muted">{t(`le.${e.id}.d`)}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-semibold text-brand">
              {started ? t('le.continue') : t('le.open')}
              <LuArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function LifeEventsHub() {
  const { t } = useStore();
  const byKind = useMemo(() => {
    const m = new Map<ServiceKind, PublicService[]>();
    SERVICES.forEach((s) => m.set(s.kind, [...(m.get(s.kind) ?? []), s]));
    return [...m.entries()];
  }, []);
  return (
    <div className="container-page py-10">
      <PageHeader eyebrow={t('le.eyebrow')} title={t('le.title')} sub={t('le.subShort')} />
      <LifeEventTiles />

      <details className="group mt-12 rounded-2xl border border-line bg-white" data-testid="le-browse-all">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4">
          <span>
            <span className="block font-semibold text-navy-900">{t('le.browseAll', { n: SERVICES.length })}</span>
            <span className="block text-sm text-muted">{t('le.exploreSub')}</span>
          </span>
          <LuChevronDown aria-hidden className="shrink-0 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="grid gap-4 border-t border-line p-5 md:grid-cols-2 lg:grid-cols-3">
          {byKind.map(([kind, list]) => (
            <div key={kind}>
              <p className="flex items-center gap-2 text-sm font-semibold text-navy-900"><span className="text-brand" aria-hidden>{KIND_ICON[kind]}</span>{t(`le.kind.${kind}`)}</p>
              <ul className="mt-1.5 space-y-1">
                {list.map((s) => (
                  <li key={s.id}>
                    <Link to={`/life-events/${SERVICE_EVENT[s.id]}#svc-${s.id}`} className="text-sm text-navy-800 hover:text-brand">{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

// ───────────── Questions: one at a time ─────────────

const answeredValue = (v: unknown) => v !== undefined && v !== null && v !== '';

function questionLabel(t: (k: string) => string, eventId: LifeEventId, key: string) {
  return [`le.q.${eventId}.${key}`, `le.q.${key}`, `q.${key}`].find((k) => t(k) !== k) ?? key;
}

function answerText(t: (k: string, v?: Record<string, string | number>) => string, lang: Parameters<typeof optionLabel>[0], q: EventQuestion, v: unknown) {
  if (v === 'skip') return t('le.skipped');
  if (q.kind === 'date') return formatDate(String(v), lang);
  if (q.kind === 'number' || q.kind === 'state') return String(v);
  return optionLabel(lang, q.key, String(v));
}

function QuestionInput({ eventId, q, value, onChange }: { eventId: LifeEventId; q: EventQuestion; value: unknown; onChange: (v: string | number | null) => void }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  const [draft, setDraft] = useState(value === undefined || value === null || value === 'skip' ? '' : String(value));
  const id = `leq-${q.key.replace('.', '-')}`;
  const label = t(questionLabel(t, eventId, q.key));
  const today = new Date().toISOString().slice(0, 10);

  if (q.kind === 'choice') {
    return (
      <fieldset>
        <legend className="mb-3 text-lg font-semibold text-navy-900">{label}</legend>
        <div className="grid gap-2">
          {q.options!.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={value === o}
              onClick={() => onChange(o)}
              className={cn('min-h-12 cursor-pointer rounded-xl border px-4 py-2 text-left font-medium transition-colors', value === o ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-white text-navy-900 hover:border-brand/50 hover:bg-brand-soft/40')}
            >
              {optionLabel(lang, q.key, o)}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    if (q.kind === 'number') {
      const n = Number(draft);
      if (Number.isFinite(n) && n >= 1 && n <= 120) onChange(n);
    } else onChange(draft);
  };
  return (
    <form onSubmit={submit}>
      <label htmlFor={id} className="mb-3 block text-lg font-semibold text-navy-900">{label}</label>
      {q.kind === 'state' ? (
        <select id={id} value={draft} onChange={(e) => { setDraft(e.target.value); if (e.target.value) onChange(e.target.value); }} className="h-12 w-full rounded-xl border border-line bg-white px-3">
          <option value="">{t('le.choose')}</option>
          {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ) : (
        <div className="flex gap-2">
          <input
            id={id}
            type={q.kind === 'date' ? 'date' : 'number'}
            inputMode={q.kind === 'number' ? 'numeric' : undefined}
            min={q.kind === 'number' ? 1 : undefined}
            max={q.kind === 'number' ? 120 : today}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-white px-3"
          />
          <Button type="submit" variant="primary" disabled={!draft}>{t('le.next')}</Button>
        </div>
      )}
    </form>
  );
}

function QuestionsCard({ eventId, ctx, setAnswer }: { eventId: LifeEventId; ctx: Record<string, unknown>; setAnswer: (k: string, v: string | number | null) => void }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  const ev = LIFE_EVENT_MAP[eventId];
  const [editing, setEditing] = useState<string | null>(null);
  const visible = ev.questions.filter((q) => !q.showIf || q.showIf(ctx));
  const answered = visible.filter((q) => answeredValue(ctx[q.key]));
  const current = editing ? visible.find((q) => q.key === editing) : visible.find((q) => !answeredValue(ctx[q.key]));
  const step = current ? visible.indexOf(current) + 1 : visible.length;

  const answer = (k: string, v: string | number | null) => {
    setAnswer(k, v);
    setEditing(null);
  };

  return (
    <div className="card p-5" data-testid="le-questions">
      {current ? (
        <>
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted">{t('le.qOf', { n: step, total: visible.length })}</p>
            <div className="flex gap-1" aria-hidden>
              {visible.map((q) => (
                <span key={q.key} className={cn('h-1.5 w-5 rounded-full', q === current ? 'bg-brand' : answeredValue(ctx[q.key]) ? 'bg-brand/40' : 'bg-surface')} />
              ))}
            </div>
          </div>
          <QuestionInput key={current.key} eventId={eventId} q={current} value={ctx[current.key]} onChange={(v) => answer(current.key, v)} />
          <div className="mt-3 flex justify-between gap-2">
            <button type="button" onClick={() => answer(current.key, 'skip')} className="cursor-pointer text-sm font-medium text-muted underline-offset-4 hover:text-navy-900 hover:underline">
              {t('le.skip')}
            </button>
            {editing && (
              <button type="button" onClick={() => setEditing(null)} className="cursor-pointer text-sm font-medium text-muted hover:text-navy-900">{t('common.close')}</button>
            )}
          </div>
        </>
      ) : (
        <p className="flex items-center gap-2 font-medium text-emerald-800"><LuCircleCheck aria-hidden /> {t('le.allSet')}</p>
      )}

      {answered.length > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{t('le.yourAnswers')}</p>
          <div className="flex flex-wrap gap-2">
            {answered.map((q) => (
              <button
                key={q.key}
                type="button"
                onClick={() => setEditing(q.key)}
                title={t(questionLabel(t, eventId, q.key))}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface/50 px-3 py-1 text-sm text-navy-900 hover:border-brand"
              >
                {answerText(t, lang, q, ctx[q.key])} <LuPencil aria-hidden className="h-3 w-3 text-muted" />
                <span className="sr-only">{t('le.change')}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ───────────── To-do cards ─────────────

export function timingText(t: (k: string, v?: Record<string, string | number>) => string, lang: Parameters<typeof formatDate>[1], timing: TimingResult): { text: string; tone: 'red' | 'amber' | 'green' | 'neutral' } {
  const f = (d: string) => formatDate(d, lang);
  switch (timing.kind) {
    case 'due':
      return { text: timing.daysLeft === 0 ? t('le.t.dueToday', { d: f(timing.date) }) : t('le.t.due', { d: f(timing.date), n: timing.daysLeft }), tone: timing.daysLeft <= 7 ? 'red' : 'amber' };
    case 'overdue':
      return { text: t('le.t.overdueShort', { d: f(timing.date) }), tone: 'red' };
    case 'needsDate':
      return { text: t('le.t.needsDate'), tone: 'neutral' };
    case 'epf':
      return { text: t('le.t.epfShort'), tone: 'amber' };
    case 'window':
      return timing.open ? { text: t('le.t.windowOpen', { d: f(timing.end) }), tone: 'green' } : { text: t('le.t.windowNext', { s: f(timing.start), e: f(timing.end) }), tone: 'neutral' };
    case 'validUntil':
      return { text: t('le.t.validUntil', { d: f(timing.date) }), tone: 'neutral' };
  }
}

const TONE_TEXT = { red: 'text-rose-800', amber: 'text-amber-900', green: 'text-emerald-800', neutral: 'text-navy-800' };

function TrustMark({ status }: { status: PublicService['status'] }) {
  const { t } = useStore();
  return status === 'verified' ? (
    <span className="inline-flex items-center gap-1 text-xs text-emerald-700"><LuBadgeCheck aria-hidden /> {t('le.trustVerified')}</span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs text-amber-800"><LuTriangleAlert aria-hidden /> {t('le.checkOffice')}</span>
  );
}

function DoneToggle({ done, onClick }: { done: boolean; onClick: () => void }) {
  const { t } = useStore();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      className={cn('inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-sm font-medium no-print', done ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-line bg-white text-navy-800 hover:bg-navy-50')}
    >
      {done ? <><LuUndo2 aria-hidden /> {t('le.undo')}</> : <><LuCheck aria-hidden /> {t('le.markDone')}</>}
    </button>
  );
}

function CardShell({ id, kindKey, kindIcon, title, done, urgent, children }: { id: string; kindKey: string; kindIcon: React.ReactNode; title: string; done?: boolean; urgent?: boolean; children: React.ReactNode }) {
  const { t } = useStore();
  return (
    <article id={id} className={cn('card scroll-mt-24 p-4 sm:p-5 fade-in', urgent && 'border-rose-200 ring-1 ring-rose-100', done && 'opacity-70')}>
      <div className="flex gap-3">
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg', done ? 'bg-emerald-50 text-emerald-700' : 'bg-navy-50 text-navy-800')} aria-hidden>
          {done ? <LuCircleCheck /> : kindIcon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted">{t(kindKey)}</p>
          <h3 className={cn('font-semibold leading-snug text-navy-900', done && 'line-through decoration-1')}>{title}</h3>
          {children}
        </div>
      </div>
    </article>
  );
}

function ServiceCard({ item, onToggle }: { item: EventItemResult; onToggle: () => void }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  const s = item.service!;
  const [open, setOpen] = useState(false);
  const done = item.action === 'done';
  const timing = item.timing ? timingText(t, lang, item.timing) : null;
  const link = serviceLink(s, data.profile.state);

  return (
    <CardShell id={`svc-${s.id}`} kindKey={`le.kind.${s.kind}`} kindIcon={KIND_ICON[s.kind]} title={s.name} done={done} urgent={item.action === 'do_now'}>
      <div data-testid={`item-${s.id}`}>
        {!done && timing && <p className={cn('mt-1 text-sm font-medium', TONE_TEXT[timing.tone])} data-testid={`timing-${s.id}`}><LuCalendarClock aria-hidden className="mr-1 inline" />{timing.text}</p>}
        {!done && <p className="mt-1 line-clamp-2 text-sm text-muted">{s.summary}</p>}
        <MissingLine item={item} />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!done && (
            <ButtonLink to={link.url} size="sm" variant={item.action === 'do_now' ? 'action' : 'primary'} iconRight={<LuExternalLink aria-hidden />} className="h-9">
              {link.label}
            </ButtonLink>
          )}
          <DoneToggle done={done} onClick={onToggle} />
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={`det-${s.id}`} className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg px-2 text-sm font-medium text-brand hover:bg-brand-soft/50 no-print">
            {open ? t('le.hideDetails') : t('le.details')} <LuChevronDown aria-hidden className={cn('transition-transform', open && 'rotate-180')} />
          </button>
        </div>

        {open && <ServiceDetails s={s} item={item} />}
      </div>
    </CardShell>
  );
}

function ServiceDetails({ s, item }: { s: PublicService; item: EventItemResult }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  const f = (d: string) => formatDate(d, lang);
  return (
    <div id={`det-${s.id}`} className="mt-4 space-y-4 rounded-xl bg-surface/50 p-4 text-sm fade-in">
      {item.timing?.kind === 'epf' && (
        <Notice tone="warn" icon={<LuTriangleAlert aria-hidden />}>
          <p className="font-medium">{t('le.transition')}</p>
          <p className="mt-1">{t('le.t.epf', {
            d1: f(item.timing.fullCurrent) + (item.timing.fullCurrentReached ? ` – ${t('le.t.epfReached')}` : ''),
            d2: f(item.timing.fullProposed) + (item.timing.fullProposedReached ? ` – ${t('le.t.epfReached')}` : ''),
          })}</p>
        </Notice>
      )}
      {item.timing?.kind === 'overdue' && <p className="text-rose-800">{t('le.t.overdue', { d: f(item.timing.date) })}</p>}
      <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
        <dt className="font-medium text-navy-900">{t('le.when')}</dt>
        <dd>{s.whenText}</dd>
        {s.cost && <><dt className="font-medium text-navy-900">{t('le.cost')}</dt><dd>{s.cost}</dd></>}
        <dt className="font-medium text-navy-900">{t('le.provider')}</dt>
        <dd>{s.provider}</dd>
      </dl>
      <div>
        <p className="mb-1 flex items-center gap-1.5 font-medium text-navy-900"><LuListOrdered aria-hidden /> {t('le.steps')}</p>
        <ol className="list-decimal space-y-1 pl-5">{s.steps.map((st, i) => <li key={i}>{st}</li>)}</ol>
      </div>
      {s.documents.length > 0 && (
        <div>
          <p className="mb-1 flex items-center gap-1.5 font-medium text-navy-900"><LuFileText aria-hidden /> {t('le.docs')}</p>
          <ul className="list-disc space-y-1 pl-5">{s.documents.map((d) => <li key={d.name}>{d.name}{d.status !== 'verified' && <span className="text-xs text-amber-800"> · {t('le.checkOffice')}</span>}</li>)}</ul>
        </div>
      )}
      {s.note && <p className="flex gap-1.5 text-amber-900"><LuInfo aria-hidden className="mt-0.5 shrink-0" />{s.note}</p>}
      <div>
        <p className="mb-1 font-medium text-navy-900">{t('le.sources')}</p>
        <ol className="space-y-1.5">
          {s.sources.map((src, i) => (
            <li key={src.id} className="flex gap-2">
              <span className="text-xs font-bold text-muted">[{i + 1}]</span>
              <span>
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-navy-900 hover:text-brand">{src.title} <LuExternalLink aria-hidden className="inline h-3 w-3" /></a>
                <span className={cn('block text-xs', src.kind === 'secondary' ? 'text-amber-800' : 'text-muted')}>{src.publisher} · {kindLabel[src.kind]}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
        <TrustMark status={s.status} />
        <span className="text-xs text-muted">{t('le.checked', { d: f(s.lastVerified) })}</span>
      </div>
    </div>
  );
}

function SchemeItem({ item, profile, onToggle }: { item: EventItemResult; profile: Profile; onToggle: () => void }) {
  const { t, data } = useStore();
  const s = SCHEME_MAP[item.schemeId!];
  const st = useSchemeStatus(s, profile);
  const done = item.action === 'done';
  return (
    <CardShell id={`sch-${s.id}`} kindKey="le.kind.scheme" kindIcon={KIND_ICON.scheme} title={s.shortName} done={done}>
      <div data-testid={`item-${s.id}`}>
        {!done && (
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
            <StatusBadge status={st.status} closingSoon={st.closingSoon} />
            {st.status === 'ongoing' && st.keyDate && <span className="text-muted">{t('st.closes', { d: formatDate(st.keyDate, data.settings.lang) })}</span>}
          </div>
        )}
        {!done && <p className="mt-1 line-clamp-2 text-sm text-muted">{s.description}</p>}
        <MissingLine item={item} />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!done && <ButtonLink to={`/services/${s.id}`} size="sm" variant="secondary" iconRight={<LuArrowRight aria-hidden />} className="h-9">{t('le.openScheme')}</ButtonLink>}
          <DoneToggle done={done} onClick={onToggle} />
        </div>
      </div>
    </CardShell>
  );
}

function MissingLine({ item }: { item: EventItemResult }) {
  const { t } = useStore();
  if (!item.missing.length || item.action === 'not_for_you' || item.action === 'done') return null;
  const asked = new Set(LIFE_EVENTS.flatMap((e) => e.questions.map((q) => q.key)));
  const answerHere = item.missing.some((m) => asked.has(m));
  return <p className="mt-1.5 text-xs text-amber-800">{answerHere ? t('le.answerHere') : t('le.checkGuide')}</p>;
}

function NotForYouRow({ item }: { item: EventItemResult }) {
  const name = item.service?.name ?? SCHEME_MAP[item.schemeId!]?.shortName;
  return (
    <li className="py-2.5" data-testid={`item-${item.service?.id ?? item.schemeId}`}>
      <p className="font-medium text-navy-900">{name}</p>
      {item.service?.notForYou && <p className="text-sm text-muted">{item.service.notForYou}</p>}
    </li>
  );
}

// ───────────── Event page ─────────────

export function LifeEventPage({ id }: { id: string }) {
  const { t } = useStore();
  const ev = LIFE_EVENT_MAP[id as LifeEventId];
  if (!ev) {
    return (
      <div className="container-page py-16">
        <p className="text-muted">{t('common.notFound')}</p>
        <ButtonLink to="/life-events" variant="secondary" className="mt-4">{t('le.back')}</ButtonLink>
      </div>
    );
  }
  return <EventView id={ev.id} key={ev.id} />;
}

function EventView({ id }: { id: LifeEventId }) {
  const { t, data } = useStore();
  const { state, items, setAnswer, toggleDone, doneCount, total } = useLifeEvent(id);
  const ctx: Record<string, unknown> = { ...(data.profile as Record<string, unknown>), ...state.answers };
  const merged = eventProfile(id, data.profile, state.answers);

  const by = (a: ItemAction) => items.filter((i) => i.action === a);
  const doNow = by('do_now');
  const rec = by('recommended');
  const check = by('check');
  const done = by('done');
  const notForYou = by('not_for_you');
  const render = (i: EventItemResult) =>
    i.service ? <ServiceCard key={i.key} item={i} onToggle={() => toggleDone(i.key)} /> : <SchemeItem key={i.key} item={i} profile={merged} onToggle={() => toggleDone(i.key)} />;

  const [showAllCheck, setShowAllCheck] = useState(false);
  const section = (action: ItemAction, list: EventItemResult[], tone?: string) =>
    list.length ? (
      <section aria-labelledby={`g-${action}`} data-testid={`group-${action}`}>
        <h3 id={`g-${action}`} className={cn('mb-3 text-base font-semibold', tone ?? 'text-navy-900')}>
          {t(`le.group.${action}`)} <span className="font-normal text-muted">({list.length})</span>
        </h3>
        <div className="space-y-3">{(action === 'check' && !showAllCheck ? list.slice(0, 3) : list).map(render)}</div>
        {action === 'check' && !showAllCheck && list.length > 3 && (
          <button type="button" onClick={() => setShowAllCheck(true)} className="mt-3 cursor-pointer text-sm font-semibold text-brand hover:underline">
            {t('le.showMore', { n: list.length - 3 })}
          </button>
        )}
      </section>
    ) : null;

  return (
    <div className="container-page max-w-5xl py-8 sm:py-10">
      <Link to="/life-events" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted no-underline hover:text-navy-900 no-print"><LuArrowLeft aria-hidden /> {t('le.back')}</Link>
      <div className="mb-6 flex items-center gap-4">
        <span className={cn('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl', EVENT_META[id].tint)} aria-hidden>{EVENT_META[id].icon}</span>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold sm:text-3xl">{t(`le.${id}`)}</h1>
          <p className="mt-0.5 text-muted">{t(`le.${id}.d`)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-8">
        <aside className="no-print lg:sticky lg:top-24 lg:self-start">
          <QuestionsCard eventId={id} ctx={ctx} setAnswer={setAnswer} />
        </aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">{t('le.todo')}</h2>
            <span className="text-sm text-muted" data-testid="le-progress">{t('le.progress', { done: doneCount, total })}</span>
          </div>
          {doneCount > 0 && <Progress value={(doneCount / Math.max(1, total)) * 100} className="mb-6" label={t('le.progress', { done: doneCount, total })} />}

          <div className="space-y-8">
            {section('do_now', doNow, 'text-rose-800')}
            {section('recommended', rec)}
            {section('check', check)}
            {section('done', done, 'text-emerald-800')}
            {notForYou.length > 0 && (
              <details className="group rounded-2xl border border-line bg-white" data-testid="group-not_for_you">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-muted">
                  {t('le.group.not_for_you')} ({notForYou.length})
                  <LuChevronDown aria-hidden className="transition-transform group-open:rotate-180" />
                </summary>
                <ul className="divide-y divide-line border-t border-line px-4">{notForYou.map((i) => <NotForYouRow key={i.key} item={i} />)}</ul>
              </details>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="max-w-xl text-xs text-muted">{t('le.notAdvice')}</p>
            <Button variant="ghost" size="sm" icon={<LuPrinter aria-hidden />} onClick={() => window.print()} className="no-print">{t('le.print')}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
