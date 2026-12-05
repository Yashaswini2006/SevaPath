import React, { useMemo } from 'react';
import { LuArrowRight, LuMessageCircle, LuBookmark, LuRoute, LuFileCheck, LuHistory, LuCircleCheck, LuCircle, LuSparkles } from 'react-icons/lu';
import { useStore } from '../state/store';
import { Link } from '../lib/router';
import { SCHEMES, SCHEME_MAP } from '../../shared/schemes';
import { evaluateAll, isUnknown } from '../../shared/eligibility';
import { profileCompletion } from '../../shared/questions';
import { ButtonLink, Progress, ProgressRing, cn } from '../components/ui';
import { BucketBadge } from '../components/SchemeCard';
import { categoryMeta } from '../lib/display';
import { schemeStatus } from '../../shared/applicationStatus';
import { LIFE_EVENT_MAP, evaluateLifeEvent, type LifeEventId } from '../../shared/lifeEvents';
import { EVENT_META, LifeEventTiles } from './LifeEvents';

export default function Dashboard() {
  const { t, data } = useStore();
  const hasProfile = Object.values(data.profile).some((v) => !isUnknown(v));
  const completion = profileCompletion(data.profile);
  const evals = useMemo(() => evaluateAll(SCHEMES, data.profile).filter((e) => e.relevant && e.focus && e.bucket !== 'not_applicable'), [data.profile]);
  const recommended = [...evals].sort((a, b) => (a.bucket === b.bucket ? b.met - a.met : a.bucket === 'applicable' ? -1 : 1)).slice(0, 3);

  const journeyIds = Array.from(new Set([...Object.keys(data.journeys), ...Object.keys(data.checklists)])).filter((id) => SCHEME_MAP[id]);
  const journeyStats = journeyIds.map((id) => {
    const s = SCHEME_MAP[id];
    const docTicks = data.checklists[id] ?? {};
    const docsDone = s.documents.filter((d) => docTicks[d.id]).length;
    const allDocs = docsDone === s.documents.length;
    const stepsDone = s.steps.filter((st) => (data.journeys[id] ?? {})[st.id] || (st.id === 'docs' && allDocs)).length;
    const next = s.steps.find((st) => !((data.journeys[id] ?? {})[st.id] || (st.id === 'docs' && allDocs)));
    return { s, docsDone, stepsDone, next };
  });

  const tasksDone = journeyStats.reduce((a, j) => a + j.stepsDone, 0) + (hasProfile ? 1 : 0);
  const tasksTotal = journeyStats.reduce((a, j) => a + j.s.steps.length, 0) + 1;

  const lifeStats = Object.entries(data.lifeEvents ?? {})
    .filter(([id]) => id in LIFE_EVENT_MAP)
    .map(([id, st]) => {
      const items = evaluateLifeEvent(id as LifeEventId, data.profile, st.answers, st.done);
      const relevant = items.filter((i) => i.action !== 'not_for_you');
      const nowItem = items.find((i) => i.action === 'do_now') ?? items.find((i) => i.action === 'recommended');
      const name = (k: typeof nowItem) => (k ? k.service?.name ?? SCHEME_MAP[k.schemeId!]?.shortName : undefined);
      return { id: id as LifeEventId, done: relevant.filter((i) => i.action === 'done').length, total: relevant.length, now: nowItem, nowName: name(nowItem) };
    });

  // Next recommended action
  let next: { label: string; to: string } = { label: t('dash.completeProfile'), to: '/assistant' };
  const activeWithNext = journeyStats.find((j) => j.next);
  if (hasProfile && completion >= 60 && activeWithNext) next = { label: `${activeWithNext.s.shortName}: ${activeWithNext.next!.title}`, to: activeWithNext.next!.id === 'docs' ? `/checklist/${activeWithNext.s.id}` : `/journey/${activeWithNext.s.id}` };
  const urgent = [...evals, ...data.saved.map((id) => ({ schemeId: id }))]
    .map((e) => ({ id: e.schemeId, st: schemeStatus(SCHEME_MAP[e.schemeId], data.profile) }))
    .filter((x) => x.st.status === 'ongoing' && x.st.closingSoon)
    .sort((a, b) => (a.st.daysLeft ?? 99) - (b.st.daysLeft ?? 99))[0];
  const lifeNow = lifeStats.find((l) => l.now?.action === 'do_now');
  if (lifeNow) next = { label: `${t(`le.${lifeNow.id}`)}: ${lifeNow.nowName}`, to: `/life-events/${lifeNow.id}` };
  else if (urgent) next = { label: `${SCHEME_MAP[urgent.id].shortName}: ${t('st.closingSoon')} · ${t('st.daysLeft', { n: urgent.st.daysLeft ?? 0 })}`, to: `/services/${urgent.id}` };
  else if (hasProfile && completion >= 60 && recommended[0]) next = { label: `${t('common.eligibility')}: ${SCHEME_MAP[recommended[0].schemeId].shortName}`, to: `/eligibility/${recommended[0].schemeId}` };

  return (
    <div className="container-page py-10">
      <div className="mb-8">
        <p className="eyebrow mb-1">{t('nav.dashboard')}</p>
        <h1 className="text-2xl font-bold sm:text-3xl">{hasProfile ? t('dash.welcome') : t('dash.welcomeNew')}</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Next action */}
        <Link to={next.to} className="card card-hover flex items-center gap-4 bg-navy-900 p-5 text-white no-underline lg:col-span-2">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-teal-300" aria-hidden><LuSparkles /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold uppercase tracking-wide text-teal-200">{t('dash.next')}</span>
            <span className="mt-0.5 block text-lg font-semibold text-white">{next.label}</span>
          </span>
          <LuArrowRight aria-hidden className="shrink-0 text-xl" />
        </Link>

        {/* Profile */}
        <div className="card flex items-center gap-4 p-5">
          <ProgressRing value={completion} label={t('dash.profile')} />
          <div>
            <p className="font-semibold text-navy-900">{t('dash.profile')}</p>
            <Link to={completion < 100 ? '/assistant' : '/settings#profile'} className="text-sm text-brand hover:underline">
              {completion < 100 ? t('dash.completeProfile') : t('res.editProfile')} →
            </Link>
          </div>
        </div>

        {/* Overall progress */}
        <section className="card p-5 lg:col-span-3" aria-labelledby="tasks-h">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="tasks-h" className="font-semibold">{t('dash.tasks')}</h2>
            <p className="text-sm text-muted">
              <span className="font-semibold text-emerald-700">{tasksDone} {t('dash.done')}</span> · {tasksTotal - tasksDone} {t('dash.pending')}
            </p>
          </div>
          <Progress value={(tasksDone / tasksTotal) * 100} className="mt-3" />
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <li className="flex items-center gap-2">{hasProfile ? <LuCircleCheck className="text-emerald-600" aria-hidden /> : <LuCircle className="text-muted" aria-hidden />} {t('how.1')}</li>
            {journeyStats.map((j) => (
              <li key={j.s.id} className="flex items-center gap-2">
                {j.next ? <LuCircle className="text-amber-500" aria-hidden /> : <LuCircleCheck className="text-emerald-600" aria-hidden />}
                {j.s.shortName} — {t('common.of', { a: j.stepsDone, b: j.s.steps.length })}
              </li>
            ))}
          </ul>
        </section>

        {/* Life events */}
        <Panel title={t('le.dashTitle')} icon={<LuSparkles />} to="/life-events" className="lg:col-span-3">
          {lifeStats.length ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {lifeStats.map((l) => (
                <li key={l.id} className="flex gap-3 rounded-xl border border-line p-3">
                  <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl', EVENT_META[l.id].tint)} aria-hidden>{EVENT_META[l.id].icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <Link to={`/life-events/${l.id}`} className="font-medium text-navy-900 hover:text-brand">{t(`le.${l.id}`)}</Link>
                      <span className="shrink-0 text-muted">{t('le.progress', { done: l.done, total: l.total })}</span>
                    </div>
                    <Progress value={(l.done / Math.max(1, l.total)) * 100} className="mt-1.5" />
                    {l.nowName && <p className={cn('mt-1 truncate text-xs', l.now?.action === 'do_now' ? 'font-medium text-rose-800' : 'text-muted')}>{t(`le.group.${l.now!.action}`)}: {l.nowName}</p>}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <p className="mb-3 text-sm text-muted">{t('le.dashEmpty')}</p>
              <LifeEventTiles />
            </div>
          )}
        </Panel>

        {/* Recommended */}
        <Panel title={t('dash.recommended')} icon={<LuMessageCircle />} to="/results" className="lg:col-span-2">
          {recommended.length ? (
            <ul className="divide-y divide-line">
              {recommended.map((e) => {
                const s = SCHEME_MAP[e.schemeId];
                const c = categoryMeta(s.category);
                return (
                  <li key={e.schemeId} className="flex items-center gap-3 py-3">
                    <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', c.tint)} aria-hidden>{c.icon}</span>
                    <Link to={`/services/${s.id}`} className="min-w-0 flex-1 font-medium text-navy-900 hover:text-brand">{s.shortName}</Link>
                    <BucketBadge bucket={e.bucket} />
                  </li>
                );
              })}
            </ul>
          ) : (
            <Empty text={t('res.noneD')} cta={<ButtonLink to="/assistant" size="sm" variant="action">{t('res.startAssistant')}</ButtonLink>} />
          )}
        </Panel>

        {/* Saved */}
        <Panel title={t('dash.saved')} icon={<LuBookmark />} to="/saved">
          {data.saved.length ? (
            <ul className="space-y-2 text-sm">
              {data.saved.slice(0, 5).map((id) => SCHEME_MAP[id] && (
                <li key={id}><Link to={`/services/${id}`} className="font-medium text-navy-900 hover:text-brand">{SCHEME_MAP[id].shortName}</Link></li>
              ))}
            </ul>
          ) : (
            <Empty text={t('saved.emptyD')} />
          )}
        </Panel>

        {/* Active journeys */}
        <Panel title={t('dash.active')} icon={<LuRoute />} className="lg:col-span-2">
          {journeyStats.length ? (
            <ul className="space-y-4">
              {journeyStats.map((j) => (
                <li key={j.s.id}>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <Link to={`/journey/${j.s.id}`} className="font-medium text-navy-900 hover:text-brand">{j.s.shortName}</Link>
                    <span className="text-muted">{t('common.of', { a: j.stepsDone, b: j.s.steps.length })}</span>
                  </div>
                  <Progress value={(j.stepsDone / j.s.steps.length) * 100} className="mt-1.5" />
                  {j.next && <p className="mt-1 text-xs text-muted">{t('jr.next')}: {j.next.title}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <Empty text={t('dash.empty')} />
          )}
        </Panel>

        {/* Docs */}
        <Panel title={t('dash.docs')} icon={<LuFileCheck />}>
          {journeyStats.length ? (
            <ul className="space-y-3 text-sm">
              {journeyStats.map((j) => (
                <li key={j.s.id}>
                  <Link to={`/checklist/${j.s.id}`} className="flex justify-between gap-2 text-navy-900 hover:text-brand">
                    <span className="truncate">{j.s.shortName}</span>
                    <span className="shrink-0 text-muted">{j.docsDone}/{j.s.documents.length}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty text={t('dash.empty')} />
          )}
        </Panel>

        {/* Recent / continue */}
        <Panel title={t('dash.recent')} icon={<LuHistory />} className="lg:col-span-3">
          {data.lastPath && (
            <ButtonLink to={data.lastPath} variant="secondary" size="sm" className="mb-3" iconRight={<LuArrowRight aria-hidden />}>
              {t('dash.continue')}
            </ButtonLink>
          )}
          {data.recent.length ? (
            <div className="flex flex-wrap gap-2">
              {data.recent.map((id) => SCHEME_MAP[id] && (
                <Link key={id} to={`/services/${id}`} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy-900 no-underline hover:border-brand">{SCHEME_MAP[id].shortName}</Link>
              ))}
            </div>
          ) : (
            <Empty text={t('dash.empty')} />
          )}
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, icon, to, className, children }: { title: string; icon: React.ReactNode; to?: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn('card p-5', className)} aria-label={title}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold"><span className="text-brand" aria-hidden>{icon}</span>{title}</h2>
        {to && <Link to={to} className="text-sm text-brand hover:underline" aria-label={title}><LuArrowRight aria-hidden /></Link>}
      </div>
      {children}
    </section>
  );
}

function Empty({ text, cta }: { text: string; cta?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-line p-4 text-sm text-muted">
      <p>{text}</p>
      {cta && <div className="mt-3">{cta}</div>}
    </div>
  );
}
