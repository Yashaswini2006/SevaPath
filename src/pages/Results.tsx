import React, { useEffect, useMemo, useState } from 'react';
import { LuMessageCircle, LuWifiOff, LuPencil, LuChevronDown, LuCircleDot, LuCalendarClock, LuCircleHelp, LuTriangleAlert, LuCalendarX, LuLifeBuoy, LuExternalLink, LuLandmark } from 'react-icons/lu';
import { useStore } from '../state/store';
import { SCHEME_MAP, SCHEMES } from '../../shared/schemes';
import { evaluateAll, isUnknown } from '../../shared/eligibility';
import { schemeStatus, compareByStatus, type SchemeStatus } from '../../shared/applicationStatus';
import type { AppStatus, SchemeEvaluation } from '../../shared/types';
import { SchemeCard, SchemeCardSkeleton } from '../components/SchemeCard';
import { ButtonLink, EmptyState, Notice, PageHeader } from '../components/ui';
import { formatValue } from '../lib/display';

type Item = { e: SchemeEvaluation; st: SchemeStatus };

/**
 * Results pipeline (in this order):
 *   1. Filter by type   – only categories the citizen asked for ("need"), e.g. scholarships, not pensions
 *   2. Filter by who it's for – relevance gates (course level, category, state, gender …) + eligibility rules
 *   3. Group by application status – Open now (nearest deadline first) → Upcoming → Not announced → Recently closed
 * Status comes only from stored official dates compared with today's date (IST), never from AI.
 */
export default function Results() {
  const { data, t } = useStore();
  const lang = data.settings.lang;
  const [evals, setEvals] = useState<SchemeEvaluation[] | null>(null);
  const [offline, setOffline] = useState(false);
  const hasProfile = Object.values(data.profile).some((v) => !isUnknown(v));

  useEffect(() => {
    let cancelled = false;
    setEvals(null);
    (async () => {
      try {
        const res = await fetch('/api/eligibility', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ profile: data.profile }) });
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (!cancelled) {
          setEvals(json.evaluations);
          setOffline(false);
        }
      } catch {
        if (!cancelled) {
          setEvals(evaluateAll(SCHEMES, data.profile));
          setOffline(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [data.profile]);

  const groups = useMemo(() => {
    const items: Item[] = (evals ?? []).filter((e) => e.relevant).map((e) => ({ e, st: schemeStatus(SCHEME_MAP[e.schemeId], data.profile) }));
    const focused = items.filter((x) => x.e.focus);
    // Recommended = nothing ruled out AND every question we can ask has been answered.
    const recommended = focused.filter((x) => x.e.bucket === 'applicable' || (x.e.bucket === 'needs_info' && x.e.missingFields.length === 0)).sort((a, b) => compareByStatus(a.st, b.st));
    const incomplete = focused.filter((x) => x.e.bucket === 'needs_info' && x.e.missingFields.length > 0);
    const ruledOut = focused.filter((x) => x.e.bucket === 'not_applicable');
    const others = items.filter((x) => !x.e.focus && x.e.bucket !== 'not_applicable');
    const byStatus = (s: AppStatus) => recommended.filter((x) => x.st.status === s);
    return { recommended, incomplete, ruledOut, others, byStatus };
  }, [evals, data.profile]);

  if (!hasProfile) {
    return (
      <div className="container-page py-10">
        <PageHeader title={t('res.title')} />
        <EmptyState icon={<LuMessageCircle />} title={t('res.none')} body={t('res.noneD')} action={<ButtonLink to="/assistant" variant="action">{t('res.startAssistant')}</ButtonLink>} />
      </div>
    );
  }

  const educationOnly = data.profile.need === 'education';
  const factBits = (['category', 'educationLevel', 'courseType', 'state'] as const).filter((f) => !isUnknown(data.profile[f])).map((f) => formatValue(lang, f, data.profile[f]));
  const title = `${educationOnly ? t('res.scholarshipsFor') : t('res.servicesFor')}${factBits.length ? ` (${factBits.join(', ')})` : ''}`;

  const shown = [...groups.recommended, ...groups.incomplete];
  const portals = new Set(shown.map((x) => SCHEME_MAP[x.e.schemeId].application.portal?.code));
  const helps = Array.from(new Set(shown.map((x) => SCHEME_MAP[x.e.schemeId].application.help).filter(Boolean))) as string[];

  const sections: { s: AppStatus; icon: React.ReactNode; alwaysShow?: boolean }[] = [
    { s: 'ongoing', icon: <LuCircleDot className="text-emerald-600" aria-hidden /> },
    { s: 'upcoming', icon: <LuCalendarClock className="text-navy-700" aria-hidden />, alwaysShow: true },
    { s: 'not_announced', icon: <LuCircleHelp className="text-amber-600" aria-hidden /> },
    { s: 'stale', icon: <LuTriangleAlert className="text-amber-600" aria-hidden /> },
    { s: 'closed', icon: <LuCalendarX className="text-slate-500" aria-hidden /> },
  ];

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow={t('res.title')}
        title={title}
        sub={t('res.sub')}
        actions={
          <>
            <ButtonLink to="/settings#profile" variant="secondary" size="sm" icon={<LuPencil aria-hidden />}>{t('res.editProfile')}</ButtonLink>
            <ButtonLink to="/assistant" variant="primary" size="sm" icon={<LuMessageCircle aria-hidden />}>{t('nav.assistant')}</ButtonLink>
          </>
        }
      />
      {offline && <Notice tone="warn" icon={<LuWifiOff />} className="mb-6">{t('res.offline')}</Notice>}

      {!evals ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => <SchemeCardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="space-y-10">
          {groups.recommended.length === 0 && <Notice icon={<LuMessageCircle />}>{t('res.noFocus')}</Notice>}

          {groups.recommended.length > 0 &&
            sections.map(({ s, icon, alwaysShow }) => {
              const list = groups.byStatus(s);
              if (!list.length && !alwaysShow) return null;
              return (
                <section key={s} aria-labelledby={`g-${s}`}>
                  <div className="mb-4 flex items-start gap-3">
                    <span className="mt-1 text-xl">{icon}</span>
                    <div>
                      <h2 id={`g-${s}`} className="text-xl font-bold">
                        {t(`res.group.${s}`)} <span className="text-base font-medium text-muted">({list.length})</span>
                      </h2>
                      <p className="text-sm text-muted">{list.length ? t(`res.group.${s}.d`) : t('res.group.upcomingNone')}</p>
                    </div>
                  </div>
                  {list.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {list.map((x) => <SchemeCard key={x.e.schemeId} scheme={SCHEME_MAP[x.e.schemeId]} evaluation={x.e} />)}
                    </div>
                  )}
                </section>
              );
            })}

          {groups.incomplete.length > 0 && (
            <Collapsible title={t('res.incomplete', { n: groups.incomplete.length })} sub={t('res.incompleteD')} defaultOpen={groups.recommended.length === 0}>
              <div className="mb-4"><ButtonLink to="/assistant" size="sm" variant="primary" icon={<LuMessageCircle aria-hidden />}>{t('res.continue')}</ButtonLink></div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {groups.incomplete.map((x) => <SchemeCard key={x.e.schemeId} scheme={SCHEME_MAP[x.e.schemeId]} evaluation={x.e} />)}
              </div>
            </Collapsible>
          )}

          {(portals.has('NSP') || portals.has('SSP')) && (
            <section className="card p-5" aria-labelledby="portal-h">
              <h2 id="portal-h" className="flex items-center gap-2 text-lg font-semibold"><LuLandmark aria-hidden className="text-brand" /> {t('portal.title')}</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {portals.has('NSP') && (
                  <a href="https://scholarships.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line p-4 text-sm no-underline hover:border-brand">
                    <span className="font-semibold text-navy-900">NSP <LuExternalLink aria-hidden className="inline h-3.5 w-3.5" /></span>
                    <span className="mt-1 block text-muted">{t('portal.nsp')}</span>
                  </a>
                )}
                {portals.has('SSP') && (
                  <a href="https://ssp.postmatric.karnataka.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line p-4 text-sm no-underline hover:border-brand">
                    <span className="font-semibold text-navy-900">SSP <LuExternalLink aria-hidden className="inline h-3.5 w-3.5" /></span>
                    <span className="mt-1 block text-muted">{t('portal.ssp')}</span>
                  </a>
                )}
              </div>
            </section>
          )}

          {groups.others.length > 0 && (
            <Collapsible title={t('res.other', { n: groups.others.length })} sub={t('res.otherD')}>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {groups.others.map((x) => <SchemeCard key={x.e.schemeId} scheme={SCHEME_MAP[x.e.schemeId]} evaluation={x.e} />)}
              </div>
            </Collapsible>
          )}
          {groups.ruledOut.length > 0 && (
            <Collapsible title={t('res.ruledOut', { n: groups.ruledOut.length })} sub={t('bucket.not_applicable.d')}>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {groups.ruledOut.map((x) => <SchemeCard key={x.e.schemeId} scheme={SCHEME_MAP[x.e.schemeId]} evaluation={x.e} />)}
              </div>
            </Collapsible>
          )}

          <section className="flex gap-3 rounded-2xl border border-line bg-white p-5 text-sm">
            <LuLifeBuoy aria-hidden className="mt-0.5 shrink-0 text-lg text-brand" />
            <div>
              <p className="font-semibold text-navy-900">{t('res.help')}</p>
              <p className="mt-0.5 text-muted">{t('res.helpD')}</p>
              {helps.map((h) => <p key={h} className="mt-1 text-muted">{h}</p>)}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function Collapsible({ title, sub, children, defaultOpen = false }: { title: string; sub: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="rounded-2xl border border-dashed border-line">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left">
        <span>
          <span className="block font-semibold text-navy-900">{title}</span>
          <span className="block text-sm text-muted">{sub}</span>
        </span>
        <LuChevronDown aria-hidden className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-4 pb-4 fade-in">{children}</div>}
    </section>
  );
}
