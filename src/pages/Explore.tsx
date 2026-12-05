import React, { useMemo, useState } from 'react';
import { LuSearch, LuSearchX, LuExternalLink } from 'react-icons/lu';
import { useStore } from '../state/store';
import { useRouter } from '../lib/router';
import { SCHEMES } from '../../shared/schemes';
import { SchemeCard } from '../components/SchemeCard';
import { Button, EmptyState, PageHeader, cn } from '../components/ui';
import { CATEGORIES } from '../lib/display';
import type { CategoryId } from '../../shared/types';
import { SERVICES } from '../../shared/lifeEvents';
import { SERVICE_EVENT } from './LifeEvents';
import { Link } from '../lib/router';
import { Badge, VerificationBadge } from '../components/ui';

export default function Explore() {
  const { t } = useStore();
  const { query, navigate } = useRouter();
  const cat = (query.get('category') as CategoryId | null) ?? null;
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<'all' | 'central' | 'state'>('all');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return SCHEMES.filter((s) => (!cat || s.category === cat) && (level === 'all' || s.level === level) && (!term || [s.name, s.shortName, s.description, s.department, s.intendedFor].join(' ').toLowerCase().includes(term)));
  }, [q, cat, level]);

  const services = useMemo(() => {
    const term = q.trim().toLowerCase();
    return SERVICES.filter((s) => (!cat || s.category === cat) && (level === 'all' || s.level === level) && (!term || [s.name, s.summary, s.provider].join(' ').toLowerCase().includes(term)));
  }, [q, cat, level]);

  const setCat = (c: CategoryId | null) => navigate(c ? `/explore?category=${c}` : '/explore', { replace: true });

  return (
    <div className="container-page py-10">
      <PageHeader title={t('exp.title')} sub={t('exp.sub')} />

      <div className="card mb-6 p-4">
        <label className="relative block">
          <span className="sr-only">{t('common.search')}</span>
          <LuSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('common.search')} className="h-12 w-full rounded-xl border border-line bg-paper pl-10 pr-3 outline-none focus:border-brand" type="search" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Category">
          <Chip active={!cat} onClick={() => setCat(null)}>{t('common.all')}</Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
              <span aria-hidden>{c.icon}</span> {t(`cat.${c.id}`)}
            </Chip>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Level">
          {(['all', 'central', 'state'] as const).map((l) => (
            <Chip key={l} active={level === l} onClick={() => setLevel(l)} small>
              {l === 'all' ? t('common.all') : t(`common.${l}`)}
            </Chip>
          ))}
        </div>
      </div>

      {list.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <SchemeCard key={s.id} scheme={s} />
          ))}
        </div>
      ) : services.length ? null : (
        <EmptyState
          icon={<LuSearchX />}
          title={cat === 'housing' ? t('cat.none') : t('exp.empty')}
          body={t('exp.findMore')}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="secondary" onClick={() => { setQ(''); setLevel('all'); setCat(null); }}>{t('exp.clear')}</Button>
              <a href="https://www.myscheme.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-900 px-4 font-semibold text-white no-underline">
                myScheme.gov.in <LuExternalLink aria-hidden />
              </a>
            </div>
          }
        />
      )}

      {services.length > 0 && (
        <section className="mt-12" aria-labelledby="ps-title" data-testid="explore-services">
          <h2 id="ps-title" className="text-xl font-bold">{t('le.explore')}</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">{t('le.exploreSub')}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.id} to={`/life-events/${SERVICE_EVENT[s.id]}#svc-${s.id}`} className="card card-hover flex flex-col gap-2 p-4 no-underline">
                <span className="flex flex-wrap gap-1.5">
                  <Badge tone="navy">{t(`le.kind.${s.kind}`)}</Badge>
                  {s.state && <Badge tone="teal">{s.state}</Badge>}
                  <VerificationBadge status={s.status} compact />
                </span>
                <span className="font-semibold text-navy-900">{s.name}</span>
                <span className="line-clamp-2 text-sm text-muted">{s.summary}</span>
                <span className="mt-auto text-xs font-medium text-brand">{t(`le.${SERVICE_EVENT[s.id]}`)} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {list.length > 0 && (
        <p className="mt-8 text-center text-sm text-muted">
          <a href="https://www.myscheme.gov.in/" target="_blank" rel="noopener noreferrer" className="text-brand underline-offset-4 hover:underline">{t('exp.findMore')} ↗</a>
        </p>
      )}
    </div>
  );
}

function Chip({ active, onClick, children, small }: { active: boolean; onClick: () => void; children: React.ReactNode; small?: boolean }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={cn('inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors cursor-pointer', small ? 'h-8 px-3 text-xs' : 'h-9 px-3.5 text-sm', active ? 'border-navy-900 bg-navy-900 text-white' : 'border-line bg-white text-navy-800 hover:bg-navy-50')}>
      {children}
    </button>
  );
}
