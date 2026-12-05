import React, { useState } from 'react';
import { LuScale, LuArrowRight, LuLanguages } from 'react-icons/lu';
import { useStore } from '../state/store';
import { SCHEME_MAP } from '../../shared/schemes';
import { evaluateScheme } from '../../shared/eligibility';
import { QUESTIONS, INDIAN_STATES } from '../../shared/questions';
import { SchemeHeader, ClaimRow } from '../components/SchemeParts';
import { BucketBadge } from '../components/SchemeCard';
import { Button, ButtonLink, Notice, ResultIcon, cn } from '../components/ui';
import { formatValue } from '../lib/display';
import { optionLabel } from '../i18n';
import type { ProfileField } from '../../shared/types';
import NotFound from './NotFound';

export default function Eligibility({ id }: { id: string }) {
  const { t, data } = useStore();
  const s = SCHEME_MAP[id];
  if (!s) return <NotFound />;
  const ev = evaluateScheme(s, data.profile);
  const lang = data.settings.lang;
  const resultLabel = { met: t('res.met'), unmet: t('res.unmet'), unknown: t('res.unknown') };

  const groups = (['met', 'unknown', 'unmet'] as const).map((r) => ({ r, n: ev.criteria.filter((c) => c.result === r).length }));

  return (
    <div className="container-page py-8">
      <SchemeHeader scheme={s} />
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">{t('elig.title')}</h2>
          <p className="text-sm text-muted">{t('elig.sub')}</p>
        </div>
        <div className="flex items-center gap-3">
          <BucketBadge bucket={ev.bucket} />
        </div>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3">
        {groups.map((g) => (
          <div key={g.r} className={cn('rounded-xl border p-3 text-center', g.r === 'met' ? 'border-emerald-200 bg-emerald-50' : g.r === 'unmet' ? 'border-rose-200 bg-rose-50' : 'border-amber-200 bg-amber-50')}>
            <p className="text-2xl font-bold text-navy-900">{g.n}</p>
            <p className="text-xs font-medium text-muted">{resultLabel[g.r]}</p>
          </div>
        ))}
      </div>

      {lang !== 'en' && <Notice icon={<LuLanguages />} className="mb-4">{t('common.originalEnglish')}</Notice>}

      <ul className="space-y-3">
        {s.criteria.map((c) => {
          const e = ev.criteria.find((x) => x.id === c.id)!;
          const field = c.rule?.field as ProfileField | undefined;
          return (
            <li key={c.id} className="card p-4">
              <div className="flex gap-3">
                <ResultIcon result={e.result} className="mt-0.5 shrink-0 text-xl" />
                <div className="min-w-0 flex-1">
                  <ClaimRow scheme={s} sourceId={c.sourceId} status={c.status}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t('elig.criterion')}</p>
                    <p className="font-medium text-navy-900">{c.label}</p>
                  </ClaimRow>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className={cn('font-medium', e.result === 'met' ? 'text-emerald-700' : e.result === 'unmet' ? 'text-rose-700' : 'text-amber-800')}>{resultLabel[e.result]}</span>
                    {field && (
                      <span className="text-muted">
                        {t('elig.yourAnswer')}: <span className="text-navy-900">{t(`f.${field}`)} — {formatValue(lang, field, data.profile[field])}</span>
                      </span>
                    )}
                  </div>
                  {!c.rule && <p className="mt-1 text-sm text-muted">{t('elig.checkYourself')}</p>}
                  {e.missingField && <InlineAnswer field={e.missingField} />}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Notice icon={<LuScale />} className="mt-6">{t('elig.disclaimer')}</Notice>
      <div className="mt-6 flex flex-wrap gap-2 no-print">
        <ButtonLink to={`/checklist/${s.id}`} variant="primary" iconRight={<LuArrowRight aria-hidden />}>{t('common.checklist')}</ButtonLink>
        <ButtonLink to="/results" variant="secondary">{t('res.title')}</ButtonLink>
      </div>
    </div>
  );
}

/** Lets the citizen fill in a missing fact right where it matters (no need to go back to the chat). */
function InlineAnswer({ field }: { field: ProfileField }) {
  const { t, data, update } = useStore();
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState('');
  const q = QUESTIONS[field];
  const set = (v: string | number) => update((d) => ({ ...d, profile: { ...d.profile, [field]: v }, asked: Array.from(new Set([...d.asked, field])) }));
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="mt-2 cursor-pointer text-sm font-medium text-brand hover:underline">
        {t('elig.answer')} →
      </button>
    );
  }
  return (
    <div className="mt-3 rounded-xl bg-surface/70 p-3 fade-in">
      <p className="text-sm font-medium text-navy-900">{t(`q.${field}`)}</p>
      <p className="mt-0.5 text-xs text-muted">{t(`q.${field}.why`)}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {q.kind === 'choice' &&
          q.options!.map((o) => (
            <button key={o} onClick={() => set(o)} className="cursor-pointer rounded-full border border-line bg-white px-3 py-1.5 text-sm hover:border-brand">
              {optionLabel(data.settings.lang, field, o)}
            </button>
          ))}
        {q.kind === 'number' && (
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const n = parseInt(val, 10); if (n > 0 && n < 121) set(n); }}>
            <input type="number" min={1} max={120} value={val} onChange={(e) => setVal(e.target.value)} aria-label={t('as.enterAge')} className="h-9 w-28 rounded-lg border border-line px-2" />
            <Button size="sm" type="submit">{t('common.save')}</Button>
          </form>
        )}
        {q.kind === 'state' && (
          <select onChange={(e) => e.target.value && set(e.target.value)} defaultValue="" aria-label={t('as.selectState')} className="h-9 rounded-lg border border-line bg-white px-2 text-sm">
            <option value="">{t('as.selectState')}</option>
            {INDIAN_STATES.map((st) => <option key={st}>{st}</option>)}
          </select>
        )}
      </div>
    </div>
  );
}
