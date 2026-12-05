import React, { useEffect, useState } from 'react';
import { LuInfo, LuListChecks, LuFileCheck, LuRoute, LuExternalLink, LuRefreshCw, LuCalendar } from 'react-icons/lu';
import type { Scheme, Source } from '../../shared/types';
import { useStore } from '../state/store';
import { Link, useRouter } from '../lib/router';
import { Badge, Button, VerificationBadge, cn } from './ui';
import { LevelBadge, SaveButton } from './SchemeCard';
import { formatDate } from '../lib/display';

export function SchemeHeader({ scheme }: { scheme: Scheme }) {
  const { t, data, markViewed, update } = useStore();
  const { path } = useRouter();
  useEffect(() => {
    markViewed(scheme.id);
    update((d) => ({ ...d, lastPath: path }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scheme.id, path]);

  const tabs = [
    { to: `/services/${scheme.id}`, label: t('common.details'), icon: <LuInfo aria-hidden /> },
    { to: `/eligibility/${scheme.id}`, label: t('common.eligibility'), icon: <LuListChecks aria-hidden /> },
    { to: `/checklist/${scheme.id}`, label: t('common.checklist'), icon: <LuFileCheck aria-hidden /> },
    { to: `/journey/${scheme.id}`, label: t('common.journey'), icon: <LuRoute aria-hidden /> },
  ];

  return (
    <div className="mb-8">
      <nav className="mb-4 text-sm text-muted no-print" aria-label="Breadcrumb">
        <Link to="/explore" className="hover:text-brand">{t('nav.explore')}</Link> <span aria-hidden>/</span>{' '}
        <span className="text-navy-800">{scheme.shortName}</span>
      </nav>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <div className="mb-2 flex flex-wrap gap-1.5">
            <LevelBadge scheme={scheme} />
            <Badge>{t(`cat.${scheme.category}`)}</Badge>
          </div>
          <h1 className="text-2xl font-bold sm:text-3xl">{scheme.name}</h1>
          <p className="mt-1.5 text-sm text-muted">{t('common.department')}: {scheme.department}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <LuCalendar aria-hidden /> {t('common.lastChecked', { d: formatDate(scheme.lastVerified, data.settings.lang) })} · {t('app.demo').split(':')[0]}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 no-print">
          <SaveButton id={scheme.id} />
          <a href={scheme.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-action px-3 text-sm font-semibold text-white no-underline hover:bg-action-dark">
            {t('common.applyOfficial')} <LuExternalLink aria-hidden />
          </a>
        </div>
      </div>
      <div className="mt-6 flex gap-1 overflow-x-auto border-b border-line no-print" role="tablist">
        {tabs.map((tab) => (
          <Link key={tab.to} to={tab.to} role="tab" aria-selected={path === tab.to} className={cn('-mb-px inline-flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-medium no-underline', path === tab.to ? 'border-brand text-navy-900' : 'border-transparent text-muted hover:text-navy-900')}>
            {tab.icon} {tab.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export const kindLabel: Record<Source['kind'], string> = {
  primary: 'Primary government source',
  'official-portal': 'Official portal',
  'official-listing': 'Official listing (myScheme)',
  'gov-hosted-copy': 'Copy or summary hosted by a government body',
  secondary: 'News or non-government guide (not enough on its own)',
};

export function SourceList({ scheme }: { scheme: Scheme }) {
  const { t } = useStore();
  const [checks, setChecks] = useState<Record<string, { ok: boolean; status: number | null; checkedAt: string }> | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  async function check() {
    setLoading(true);
    setErr(false);
    try {
      const res = await fetch(`/api/verify/${scheme.id}`);
      if (!res.ok) throw new Error();
      const json = await res.json();
      setChecks(json.results);
    } catch {
      setErr(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card p-5" aria-labelledby="sources-h">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="sources-h" className="text-lg font-semibold">{t('common.sources')}</h2>
        <Button variant="secondary" size="sm" onClick={check} disabled={loading} icon={<LuRefreshCw aria-hidden className={loading ? 'animate-spin' : ''} />} className="no-print">
          {loading ? t('ver.checking') : t('ver.checkLink')}
        </Button>
      </div>
      <p className="mt-1 text-xs text-muted">{scheme.verificationNote}</p>
      {err && <p className="mt-2 text-sm text-rose-700">{t('common.error')}</p>}
      <ol className="mt-4 space-y-3">
        {scheme.sources.map((s, i) => {
          const c = checks?.[s.id];
          return (
            <li key={s.id} id={`src-${s.id}`} className="flex gap-3 rounded-xl border border-line p-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-navy-50 text-xs font-bold text-navy-800">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-navy-900 hover:text-brand">
                  {s.title} <LuExternalLink aria-hidden className="inline h-3.5 w-3.5" />
                </a>
                <p className="text-xs text-muted">{s.publisher} · {kindLabel[s.kind]}</p>
                <p className="mt-1 text-sm">{s.supports}</p>
                <p className="mt-1 break-all text-xs text-muted">{s.url}</p>
                {c && (
                  <p className={cn('mt-1.5 text-xs font-medium', c.ok ? 'text-emerald-700' : 'text-amber-800')}>
                    {c.ok ? t('ver.reachable') : t('ver.unreachable')} {c.status ? `(HTTP ${c.status})` : ''} · {new Date(c.checkedAt).toLocaleString()}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {checks && <p className="mt-3 text-xs text-muted">{t('ver.linkNote')}</p>}
    </section>
  );
}

export function ClaimRow({ scheme, sourceId, status, children }: { scheme: Scheme; sourceId?: string; status: Scheme['benefit']['status']; children: React.ReactNode }) {
  const idx = scheme.sources.findIndex((s) => s.id === sourceId);
  const src = scheme.sources[idx];
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div className="flex-1">{children}</div>
      <div className="flex shrink-0 items-center gap-1.5">
        <VerificationBadge status={src ? status : 'unavailable'} compact />
        {src ? (
          <a href={src.url} target="_blank" rel="noopener noreferrer" title={`${src.title} — ${src.publisher}`} className="inline-flex items-center gap-1 rounded-md border border-line bg-white px-1.5 py-0.5 text-[0.72rem] font-medium text-navy-700 no-underline hover:border-brand hover:text-brand">
            [{idx + 1}] <LuExternalLink aria-hidden className="h-3 w-3" />
            <span className="sr-only">Official source: {src.title}</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
