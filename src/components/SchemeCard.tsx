import React, { useState } from 'react';
import { LuBookmark, LuBookmarkCheck, LuChevronDown, LuArrowRight, LuMapPin, LuLandmark } from 'react-icons/lu';
import type { Scheme, SchemeEvaluation, ProfileField } from '../../shared/types';
import { useStore } from '../state/store';
import { Link } from '../lib/router';
import { Badge, ResultIcon, cn } from './ui';
import { categoryMeta, factsSummary } from '../lib/display';
import { StatusLine, PortalBadge, ReminderButton, useSchemeStatus } from './Status';

export function BucketBadge({ bucket }: { bucket: SchemeEvaluation['bucket'] }) {
  const { t } = useStore();
  const tone = bucket === 'applicable' ? 'green' : bucket === 'needs_info' ? 'amber' : 'neutral';
  return <Badge tone={tone}>{t(`bucket.${bucket}`)}</Badge>;
}

export function LevelBadge({ scheme }: { scheme: Scheme }) {
  const { t } = useStore();
  return scheme.level === 'central' ? (
    <Badge tone="navy"><LuLandmark aria-hidden /> {t('common.central')}</Badge>
  ) : (
    <Badge tone="teal"><LuMapPin aria-hidden /> {t('common.state')} · {scheme.state}</Badge>
  );
}

export function SaveButton({ id, className }: { id: string; className?: string }) {
  const { data, toggleSaved, t } = useStore();
  const saved = data.saved.includes(id);
  return (
    <button
      onClick={() => toggleSaved(id)}
      aria-pressed={saved}
      title={saved ? t('common.unsave') : t('common.save')}
      className={cn('inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium transition-colors cursor-pointer', saved ? 'border-brand/40 bg-brand-soft text-brand' : 'border-line bg-white text-navy-800 hover:bg-navy-50', className)}
    >
      {saved ? <LuBookmarkCheck aria-hidden /> : <LuBookmark aria-hidden />}
      <span>{saved ? t('common.saved') : t('common.save')}</span>
    </button>
  );
}

export function SchemeCard({ scheme, evaluation, showWhy = true }: { scheme: Scheme; evaluation?: SchemeEvaluation; showWhy?: boolean }) {
  const { t, data, toggleCompare } = useStore();
  const st = useSchemeStatus(scheme);
  const [open, setOpen] = useState(false);
  const cat = categoryMeta(scheme.category);
  const inCompare = data.compare.includes(scheme.id);

  const relevanceFields = Array.from(new Set(scheme.relevance.map((r) => r.field as ProfileField)));
  const metCriteria = evaluation ? scheme.criteria.filter((c) => evaluation.criteria.find((e) => e.id === c.id)?.result === 'met') : [];

  return (
    <article className="card card-hover flex flex-col p-5 fade-in">
      <div className="flex items-start gap-3">
        <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg', cat.tint)} aria-hidden>
          {cat.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <LevelBadge scheme={scheme} />
            <PortalBadge scheme={scheme} />
          </div>
          <h3 className="text-[1.05rem] font-semibold leading-snug">
            <Link to={`/services/${scheme.id}`} className="text-navy-900 no-underline hover:text-brand">
              {scheme.shortName}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs text-muted">{scheme.department}</p>
        </div>
      </div>

      <p className="mt-3 text-sm text-ink/90">{scheme.description}</p>

      <div className="mt-3"><StatusLine scheme={scheme} st={st} compact /></div>

      {evaluation && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-muted">{t('res.fit')}:</span>
          <BucketBadge bucket={evaluation.bucket} />
          <span className="font-medium text-muted">{t('res.metOf', { a: evaluation.met, b: evaluation.total })}</span>
        </div>
      )}
      {evaluation && evaluation.missingFields.length > 0 && evaluation.bucket !== 'not_applicable' && (
        <p className="mt-1.5 text-xs text-amber-800">{t('res.need', { fields: evaluation.missingFields.map((f) => t(`f.${f}`)).join(', ') })}</p>
      )}

      {evaluation && showWhy && (
        <div className="mt-3 rounded-xl bg-surface/70">
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium text-navy-800 cursor-pointer">
            {t('res.why')}
            <LuChevronDown aria-hidden className={cn('transition-transform', open && 'rotate-180')} />
          </button>
          {open && (
            <div className="space-y-2 px-3 pb-3 text-sm fade-in">
              <p className="text-muted">{t('res.whyMet', { facts: factsSummary(data.settings.lang, data.profile, relevanceFields) || '—' })}</p>
              <ul className="space-y-1.5">
                {scheme.criteria.map((c) => {
                  const r = evaluation.criteria.find((e) => e.id === c.id)?.result ?? 'unknown';
                  return (
                    <li key={c.id} className="flex gap-2">
                      <ResultIcon result={r} className="mt-0.5 shrink-0" />
                      <span>{c.label}</span>
                    </li>
                  );
                })}
              </ul>
              {metCriteria.length === 0 && <p className="text-xs text-muted">{t('bucket.needs_info.d')}</p>}
            </div>
          )}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <Link to={`/services/${scheme.id}`} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy-900 px-3 text-sm font-semibold text-white no-underline hover:bg-navy-800">
          {t('common.details')} <LuArrowRight aria-hidden />
        </Link>
        <SaveButton id={scheme.id} />
        <ReminderButton scheme={scheme} st={st} />
        <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={inCompare} onChange={() => toggleCompare(scheme.id)} className="h-4 w-4 accent-[#0f766e]" />
          {t('common.compare')}
        </label>
      </div>
    </article>
  );
}

export function SchemeCardSkeleton() {
  return (
    <div className="card p-5">
      <div className="flex gap-3">
        <div className="skeleton h-10 w-10" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-5 w-3/4" />
        </div>
      </div>
      <div className="skeleton mt-4 h-12 w-full" />
      <div className="skeleton mt-4 h-9 w-40" />
    </div>
  );
}
