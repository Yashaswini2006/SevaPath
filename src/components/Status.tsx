import React from 'react';
import { LuCircleDot, LuCalendarClock, LuCalendarX, LuCircleHelp, LuTriangleAlert, LuBellRing, LuExternalLink, LuClock, LuListChecks } from 'react-icons/lu';
import type { AppStatus, Profile, Scheme } from '../../shared/types';
import { schemeStatus, type SchemeStatus, istToday } from '../../shared/applicationStatus';
import { useStore } from '../state/store';
import { formatDate } from '../lib/display';
import { Badge, cn } from './ui';

export function useSchemeStatus(scheme: Scheme, profile?: Profile): SchemeStatus {
  const { data } = useStore();
  return schemeStatus(scheme, profile ?? data.profile);
}

export function StatusBadge({ status, closingSoon }: { status: AppStatus; closingSoon?: boolean }) {
  const { t } = useStore();
  const map: Record<AppStatus, { tone: 'green' | 'navy' | 'neutral' | 'amber'; icon: React.ReactNode }> = {
    ongoing: { tone: 'green', icon: <LuCircleDot aria-hidden /> },
    upcoming: { tone: 'navy', icon: <LuCalendarClock aria-hidden /> },
    closed: { tone: 'neutral', icon: <LuCalendarX aria-hidden /> },
    not_announced: { tone: 'amber', icon: <LuCircleHelp aria-hidden /> },
    stale: { tone: 'amber', icon: <LuTriangleAlert aria-hidden /> },
  };
  const m = map[status];
  return (
    <span className="inline-flex flex-wrap gap-1">
      <Badge tone={m.tone}>{m.icon} {t(`st.${status}`)}</Badge>
      {closingSoon && <Badge tone="red"><LuClock aria-hidden /> {t('st.closingSoon')}</Badge>}
    </span>
  );
}

/** One line: key date + last checked + source. Used on cards and detail pages. */
export function StatusLine({ scheme, st, compact }: { scheme: Scheme; st: SchemeStatus; compact?: boolean }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  const src = scheme.sources.find((s) => s.id === st.sourceId);
  let main: string;
  if (st.status === 'stale') main = t('st.staleText');
  else if (st.rolling) main = t('st.rolling');
  else if (st.status === 'ongoing' && st.keyDate) main = `${t('st.closes', { d: formatDate(st.keyDate, lang) })} · ${st.daysLeft === 0 ? t('st.lastDay') : t('st.daysLeft', { n: st.daysLeft ?? 0 })}`;
  else if (st.status === 'ongoing') main = t('st.openNoDeadline');
  else if (st.status === 'upcoming' && st.keyDate) main = `${t('st.opens', { d: formatDate(st.keyDate, lang) })} · ${t('st.opensIn', { n: st.daysLeft ?? 0 })}`;
  else if (st.status === 'closed' && st.keyDate) main = t('st.closedOn', { d: formatDate(st.keyDate, lang) });
  else main = t('st.naText');

  return (
    <div className={cn('rounded-xl border px-3 py-2 text-sm', st.closingSoon ? 'border-rose-200 bg-rose-50/60' : st.status === 'ongoing' ? 'border-emerald-200 bg-emerald-50/50' : 'border-line bg-surface/50')}>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={st.status} closingSoon={st.closingSoon} />
        {st.window?.department && !compact && scheme.application.windows.length > 1 && <span className="text-xs text-muted">{st.window.department}</span>}
      </div>
      <p className="mt-1 font-medium text-navy-900">{main}</p>
      {!st.rolling && st.status === 'not_announced' && scheme.application.pastPattern && (
        <p className="mt-1 text-xs text-muted">{t('st.pattern', { text: scheme.application.pastPattern.text })}</p>
      )}
      <p className="mt-1 text-xs text-muted">
        {t('st.checked', { d: formatDate(st.checkedOn ?? scheme.lastVerified, lang) })}
        {src && (
          <>
            {' · '}
            <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-navy-700 underline-offset-2 hover:text-brand hover:underline">
              {t('st.source')} <LuExternalLink aria-hidden className="inline h-3 w-3" />
            </a>
          </>
        )}
      </p>
    </div>
  );
}

/** Calendar reminder (.ics) – works offline, no account, no server. */
export function ReminderButton({ scheme, st, className }: { scheme: Scheme; st: SchemeStatus; className?: string }) {
  const { t } = useStore();
  const date = st.status === 'ongoing' && st.keyDate ? st.keyDate : st.status === 'upcoming' ? st.keyDate : undefined;
  if (!date || st.rolling) return null;
  const isClose = st.status === 'ongoing';
  const download = () => {
    const d = date.replace(/-/g, '');
    const next = new Date(date + 'T00:00:00Z');
    next.setUTCDate(next.getUTCDate() + 1);
    const d2 = next.toISOString().slice(0, 10).replace(/-/g, '');
    const title = `${isClose ? 'Last day' : 'Opens'}: ${scheme.shortName}`;
    const desc = `${isClose ? 'Application deadline (end of day IST)' : 'Applications open'} for ${scheme.name}. Apply on ${scheme.applyUrl} . Dates can change: verify on the official portal. Reminder from SevaPath (independent, not a government site).`;
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SevaPath//EN', 'BEGIN:VEVENT',
      `UID:${scheme.id}-${d}@sevapath`, `DTSTAMP:${istToday().replace(/-/g, '')}T000000Z`,
      `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${d2}`,
      `SUMMARY:${title}`, `DESCRIPTION:${desc.replace(/,/g, '\\,')}`, `URL:${scheme.applyUrl}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, `TRIGGER:${isClose ? '-P3D' : '-P1D'}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `sevapath-${scheme.id}-${isClose ? 'deadline' : 'opens'}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <button onClick={download} title={t('st.remindD')} className={cn('inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-sm font-medium text-navy-800 hover:bg-navy-50', className)}>
      <LuBellRing aria-hidden /> {isClose ? t('st.remindClose') : t('st.remindOpen')}
    </button>
  );
}

export function PortalBadge({ scheme }: { scheme: Scheme }) {
  const { t } = useStore();
  const p = scheme.application.portal;
  if (!p || p.code === 'OTHER') return null;
  return <Badge tone={p.code === 'NSP' ? 'navy' : 'teal'}>{t('portal.applyOn', { p: p.code })}</Badge>;
}

/** "Prepare now": the documents still unticked, for anything that is not open yet. */
export function PrepareNow({ scheme, st }: { scheme: Scheme; st: SchemeStatus }) {
  const { t, data } = useStore();
  if (st.status === 'ongoing' && !st.closingSoon) return null;
  const ticks = data.checklists[scheme.id] ?? {};
  const todo = scheme.documents.filter((d) => d.requirement !== 'unconfirmed' && !ticks[d.id]);
  if (!todo.length) return null;
  const hasCert = todo.some((d) => /certificate/i.test(d.name));
  return (
    <div className="rounded-xl border border-navy-100 bg-navy-50/60 p-3 text-sm">
      <p className="flex items-center gap-1.5 font-semibold text-navy-900"><LuListChecks aria-hidden /> {t('st.prepare')}</p>
      <p className="mt-0.5 text-muted">{st.status === 'ongoing' ? t('st.prepareSoon') : t('st.prepareD')}</p>
      <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-navy-900">
        {todo.map((d) => <li key={d.id}>{d.name}</li>)}
      </ul>
      {hasCert && <p className="mt-1.5 text-xs text-muted">{t('st.certTip')}</p>}
    </div>
  );
}

/** Full list of application windows on a scheme page (fresh / renewal / department kept separate). */
export function ApplicationPanel({ scheme }: { scheme: Scheme }) {
  const { t, data } = useStore();
  const lang = data.settings.lang;
  const st = useSchemeStatus(scheme);
  const all = schemeStatus(scheme, {}); // every window, regardless of category
  const applies = new Set(st.windows.map((w) => w.window.id));
  return (
    <section className="card p-5" aria-labelledby="app-h">
      <h2 id="app-h" className="text-lg font-semibold">{t('st.windows')}</h2>
      <div className="mt-3"><StatusLine scheme={scheme} st={st} /></div>
      <div className="mt-3 flex flex-wrap gap-2">
        <ReminderButton scheme={scheme} st={st} />
        {scheme.application.portal && (
          <a href={scheme.application.portal.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-action px-3 text-sm font-semibold text-white no-underline hover:bg-action-dark">
            {scheme.application.portal.name} <LuExternalLink aria-hidden />
          </a>
        )}
      </div>
      {all.windows.length > 0 && (
        <ul className="mt-4 divide-y divide-line text-sm">
          {all.windows.map(({ window: w, status }) => {
            const src = scheme.sources.find((s) => s.id === w.sourceId);
            return (
              <li key={w.id} className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium text-navy-900">{w.label}</span>
                  <span className="flex flex-wrap gap-1">
                    <Badge>{t(`st.round.${w.round}`)}</Badge>
                    {applies.has(w.id) && data.profile.category && w.categories && <Badge tone="teal">{t('st.forYou')}</Badge>}
                    <StatusBadge status={status} />
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {w.opens && <>{t('st.opens', { d: formatDate(w.opens, lang) })} · </>}
                  {w.closes ? t('st.closes', { d: formatDate(w.closes, lang) }) + ' (23:59 IST)' : t('st.noDate')}
                  {' · '}{t('st.checked', { d: formatDate(w.checkedOn, lang) })}
                  {src && <> · <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-navy-700 hover:text-brand">{t('st.source')} ↗</a></>}
                </p>
                {w.note && <p className="mt-1 text-xs text-muted">{w.note}</p>}
              </li>
            );
          })}
        </ul>
      )}
      {scheme.application.rolling && <p className="mt-3 text-xs text-muted">{scheme.application.rolling.note}</p>}
      <div className="mt-3"><PrepareNow scheme={scheme} st={st} /></div>
      {scheme.application.help && <p className="mt-3 text-xs text-muted">{scheme.application.help}</p>}
    </section>
  );
}
