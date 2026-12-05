import React from 'react';
import { LuArrowRight, LuUsers, LuHandCoins, LuLanguages } from 'react-icons/lu';
import { useStore } from '../state/store';
import { SCHEME_MAP } from '../../shared/schemes';
import { evaluateScheme } from '../../shared/eligibility';
import { SchemeHeader, SourceList, ClaimRow } from '../components/SchemeParts';
import { BucketBadge } from '../components/SchemeCard';
import { ButtonLink, Notice, Badge } from '../components/ui';
import NotFound from './NotFound';
import { ApplicationPanel, StatusBadge, useSchemeStatus } from '../components/Status';

export default function SchemeDetail({ id }: { id: string }) {
  const { t, data } = useStore();
  const s = SCHEME_MAP[id];
  if (!s) return <NotFound />;
  const ev = evaluateScheme(s, data.profile);
  const st = useSchemeStatus(s);
  const docReq = { mandatory: t('doc.mandatory'), conditional: t('doc.conditional'), unconfirmed: t('doc.unconfirmed') };

  return (
    <div className="container-page py-8">
      <SchemeHeader scheme={s} />
      {data.settings.lang !== 'en' && (
        <Notice icon={<LuLanguages />} className="mb-6">{t('common.originalEnglish')}</Notice>
      )}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-5">
            <p className="text-[1.02rem]">{s.description}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-surface/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted"><LuUsers aria-hidden /> {t('common.for')}</p>
                <p className="mt-1 text-sm text-navy-900">{s.intendedFor}</p>
              </div>
              <div className="rounded-xl bg-surface/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted"><LuHandCoins aria-hidden /> {t('common.benefit')}</p>
                <ClaimRow scheme={s} sourceId={s.benefit.sourceId} status={s.benefit.status}>
                  <p className="mt-1 text-sm text-navy-900">{s.benefit.text}</p>
                </ClaimRow>
              </div>
            </div>
          </section>

          <ApplicationPanel scheme={s} />

          <section className="card p-5" aria-labelledby="crit-h">
            <div className="flex items-center justify-between gap-2">
              <h2 id="crit-h" className="text-lg font-semibold">{t('elig.title')}</h2>
              <ButtonLink to={`/eligibility/${s.id}`} variant="link" size="sm" iconRight={<LuArrowRight aria-hidden />}>{t('common.eligibility')}</ButtonLink>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {s.criteria.map((c) => (
                <li key={c.id} className="py-3">
                  <ClaimRow scheme={s} sourceId={c.sourceId} status={c.status}>
                    <p className="text-sm">{c.label}</p>
                  </ClaimRow>
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5" aria-labelledby="docs-h">
            <div className="flex items-center justify-between gap-2">
              <h2 id="docs-h" className="text-lg font-semibold">{t('common.checklist')}</h2>
              <ButtonLink to={`/checklist/${s.id}`} variant="link" size="sm" iconRight={<LuArrowRight aria-hidden />}>{t('common.checklist')}</ButtonLink>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {s.documents.map((d) => (
                <li key={d.id} className="py-3">
                  <ClaimRow scheme={s} sourceId={d.sourceId} status={d.status}>
                    <p className="text-sm font-medium text-navy-900">{d.name} <Badge tone={d.requirement === 'mandatory' ? 'navy' : 'neutral'} className="ml-1 align-middle">{docReq[d.requirement]}</Badge></p>
                    <p className="text-xs text-muted">{d.why}</p>
                  </ClaimRow>
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5" aria-labelledby="apply-h">
            <div className="flex items-center justify-between gap-2">
              <h2 id="apply-h" className="text-lg font-semibold">{t('cmp.apply')}</h2>
              <ButtonLink to={`/journey/${s.id}`} variant="link" size="sm" iconRight={<LuArrowRight aria-hidden />}>{t('common.journey')}</ButtonLink>
            </div>
            <ol className="mt-3 space-y-2 text-sm">
              {s.steps.map((st, i) => (
                <li key={st.id} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-50 text-xs font-bold text-navy-800">{i + 1}</span>
                  <span><span className="font-medium text-navy-900">{st.title}.</span> <span className="text-muted">{st.detail}</span></span>
                </li>
              ))}
            </ol>
          </section>

          <SourceList scheme={s} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="text-sm font-semibold text-navy-900">{t('res.status')}</p>
            <div className="mt-2 mb-4"><StatusBadge status={st.status} closingSoon={st.closingSoon} /></div>
            <p className="text-sm font-semibold text-navy-900">{t('cmp.yourFit')}</p>
            {ev.relevant || Object.keys(data.profile).length ? (
              <>
                <div className="mt-2"><BucketBadge bucket={ev.bucket} /></div>
                <p className="mt-2 text-sm text-muted">{t(`bucket.${ev.bucket}.d`)}</p>
                <p className="mt-2 text-xs font-medium text-muted">{t('res.metOf', { a: ev.met, b: ev.total })}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-muted">{t('res.noneD')}</p>
            )}
            <div className="mt-4 grid gap-2">
              <ButtonLink to={`/eligibility/${s.id}`} variant="primary">{t('common.eligibility')}</ButtonLink>
              <ButtonLink to={`/checklist/${s.id}`} variant="secondary">{t('common.checklist')}</ButtonLink>
              <ButtonLink to={`/journey/${s.id}`} variant="secondary">{t('common.journey')}</ButtonLink>
            </div>
          </div>
          <p className="px-1 text-xs text-muted">{t('elig.disclaimer')}</p>
        </aside>
      </div>
    </div>
  );
}
