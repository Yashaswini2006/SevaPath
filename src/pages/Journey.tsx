import React from 'react';
import { LuPrinter, LuExternalLink, LuTriangleAlert, LuCheck, LuPartyPopper, LuInfo } from 'react-icons/lu';
import { useStore } from '../state/store';
import { SCHEME_MAP } from '../../shared/schemes';
import { SchemeHeader } from '../components/SchemeParts';
import { Button, Notice, Progress, VerificationBadge, cn } from '../components/ui';
import NotFound from './NotFound';
import { Link } from '../lib/router';
import { StatusLine, ReminderButton, useSchemeStatus } from '../components/Status';

export default function Journey({ id }: { id: string }) {
  const { t, data, update } = useStore();
  const s = SCHEME_MAP[id];
  if (!s) return <NotFound />;

  const st = useSchemeStatus(s);
  const doneMap = data.journeys[s.id] ?? {};
  // Step 2 ("collect documents") completes automatically when every document is ticked.
  const docTicks = data.checklists[s.id] ?? {};
  const docsDone = s.documents.length > 0 && s.documents.every((d) => docTicks[d.id]);
  const isDone = (stepId: string) => !!doneMap[stepId] || (stepId === 'docs' && docsDone);
  const done = s.steps.filter((st) => isDone(st.id)).length;
  const nextIdx = s.steps.findIndex((st) => !isDone(st.id));

  const toggle = (stepId: string) =>
    update((d) => ({ ...d, journeys: { ...d.journeys, [s.id]: { ...(d.journeys[s.id] ?? {}), [stepId]: !(d.journeys[s.id] ?? {})[stepId] } } }));

  const sourceIdx = (sid?: string) => s.sources.findIndex((x) => x.id === sid);

  return (
    <div className="container-page py-8">
      <SchemeHeader scheme={s} />
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">{t('jr.title')}</h2>
          <p className="max-w-2xl text-sm text-muted">{t('jr.sub')}</p>
        </div>
        <Button variant="secondary" size="sm" icon={<LuPrinter aria-hidden />} onClick={() => window.print()} className="no-print">{t('common.print')}</Button>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
        <StatusLine scheme={s} st={st} />
        <ReminderButton scheme={s} st={st} className="no-print" />
      </div>
      <div className="card mb-6 p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-navy-900">{t('common.of', { a: done, b: s.steps.length })}</span>
          {nextIdx >= 0 && <span className="text-muted">{t('jr.next')}: <span className="font-medium text-navy-900">{s.steps[nextIdx].title}</span></span>}
        </div>
        <Progress value={(done / s.steps.length) * 100} className="mt-2" />
      </div>

      {nextIdx === -1 && (
        <Notice tone="success" icon={<LuPartyPopper />} className="mb-6">{t('jr.complete')}</Notice>
      )}

      <ol className="relative space-y-4">
        {s.steps.map((st, i) => {
          const d = isDone(st.id);
          const current = i === nextIdx;
          const si = sourceIdx(st.sourceId);
          return (
            <li key={st.id} className={cn('card relative p-5 transition-colors', current && 'ring-2 ring-brand/40', d && 'bg-emerald-50/40')}>
              <div className="flex gap-4">
                <button
                  onClick={() => toggle(st.id)}
                  aria-pressed={d}
                  aria-label={`${t('jr.step', { n: i + 1 })}: ${d ? t('jr.markUndone') : t('jr.markDone')}`}
                  className={cn('flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 text-sm font-bold transition-colors no-print', d ? 'border-emerald-600 bg-emerald-600 text-white' : current ? 'border-brand text-brand' : 'border-line text-muted')}
                >
                  {d ? <LuCheck /> : i + 1}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t('jr.step', { n: i + 1 })}</p>
                  <h3 className="font-semibold">{st.title}</h3>
                  <p className="mt-1 text-sm text-ink/90">{st.detail}</p>
                  {st.warning && (
                    <div className="mt-3 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                      <LuTriangleAlert aria-hidden className="mt-0.5 shrink-0" />
                      <span><span className="font-semibold">{t('jr.warning')}:</span> {st.warning}</span>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {st.link && (
                      <a href={st.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-action px-3 text-sm font-semibold text-white no-underline hover:bg-action-dark">
                        {st.link.label} <LuExternalLink aria-hidden />
                      </a>
                    )}
                    {st.status && <VerificationBadge status={st.status} />}
                    {si >= 0 && (
                      <a href={s.sources[si].url} target="_blank" rel="noopener noreferrer" className="text-xs text-navy-700 hover:text-brand">[{si + 1}] {s.sources[si].publisher}</a>
                    )}
                    {st.id === 'docs' && (
                      <Link to={`/checklist/${s.id}`} className="text-sm font-medium text-brand hover:underline no-print">
                        {t('common.checklist')} →
                      </Link>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => toggle(st.id)} className="ml-auto no-print">
                      {d ? t('jr.markUndone') : t('jr.markDone')}
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <Notice icon={<LuInfo />} className="mt-6">{t('jr.simulated')}</Notice>
      <p className="print-only mt-6 text-xs">SevaPath · {s.name} · {new Date().toLocaleDateString()} · {t('app.independent')}</p>
    </div>
  );
}
