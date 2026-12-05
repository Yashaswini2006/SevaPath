import React from 'react';
import { LuColumns3, LuX, LuExternalLink } from 'react-icons/lu';
import { useStore } from '../state/store';
import { useRouter, Link } from '../lib/router';
import { SCHEMES, SCHEME_MAP } from '../../shared/schemes';
import { evaluateScheme, isUnknown } from '../../shared/eligibility';
import { EmptyState, PageHeader, ResultIcon, VerificationBadge } from '../components/ui';
import { BucketBadge, LevelBadge } from '../components/SchemeCard';
import { StatusLine } from '../components/Status';
import { schemeStatus } from '../../shared/applicationStatus';

export default function Compare() {
  const { t, data, update } = useStore();
  const { query, navigate } = useRouter();
  const fromQuery = (query.get('ids') ?? '').split(',').filter((id) => SCHEME_MAP[id]);
  const ids = (fromQuery.length ? fromQuery : data.compare).slice(0, 3);
  const schemes = ids.map((id) => SCHEME_MAP[id]);
  const hasProfile = Object.values(data.profile).some((v) => !isUnknown(v));

  const setIds = (next: string[]) => {
    update((d) => ({ ...d, compare: next }));
    navigate(next.length ? `/compare?ids=${next.join(',')}` : '/compare', { replace: true });
  };

  const rows: { label: string; render: (s: (typeof schemes)[number]) => React.ReactNode }[] = [
    { label: t('cmp.level'), render: (s) => <LevelBadge scheme={s} /> },
    { label: t('res.status'), render: (s) => <StatusLine scheme={s} st={schemeStatus(s, data.profile)} compact /> },
    { label: t('common.department'), render: (s) => <span className="text-sm">{s.department}</span> },
    { label: t('common.for'), render: (s) => <span className="text-sm">{s.intendedFor}</span> },
    { label: t('common.benefit'), render: (s) => <div className="space-y-1.5 text-sm"><p>{s.benefit.text}</p><VerificationBadge status={s.benefit.status} /></div> },
    ...(hasProfile ? [{ label: t('cmp.yourFit'), render: (s: (typeof schemes)[number]) => { const e = evaluateScheme(s, data.profile); return <div className="space-y-1"><BucketBadge bucket={e.bucket} /><p className="text-xs text-muted">{t('res.metOf', { a: e.met, b: e.total })}</p></div>; } }] : []),
    {
      label: t('cmp.criteria'),
      render: (s) => {
        const e = hasProfile ? evaluateScheme(s, data.profile) : null;
        return (
          <ul className="space-y-1.5 text-sm">
            {s.criteria.map((c) => (
              <li key={c.id} className="flex gap-1.5">
                {e ? <ResultIcon result={e.criteria.find((x) => x.id === c.id)!.result} className="mt-0.5 shrink-0" /> : <span aria-hidden>•</span>}
                <span>{c.label}</span>
              </li>
            ))}
          </ul>
        );
      },
    },
    {
      label: t('cmp.docs'),
      render: (s) => (
        <ul className="space-y-1 text-sm">
          {s.documents.map((d) => (
            <li key={d.id}>
              {d.name} {d.requirement === 'mandatory' ? <span className="text-xs font-medium text-navy-700">({t('doc.mandatory')})</span> : <span className="text-xs text-muted">({d.requirement === 'conditional' ? t('doc.conditional') : t('doc.unconfirmed')})</span>}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: t('cmp.apply'),
      render: (s) => (
        <div className="space-y-2 text-sm">
          <a href={s.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand hover:underline">{new URL(s.applyUrl).hostname} <LuExternalLink aria-hidden /></a>
          {s.application.portal && <p className="text-xs text-muted">{s.application.portal.name}</p>}
        </div>
      ),
    },
  ];

  const available = SCHEMES.filter((s) => !ids.includes(s.id));

  return (
    <div className="container-page py-10">
      <PageHeader title={t('cmp.title')} sub={t('cmp.sub')} />
      <div className="card mb-6 flex flex-wrap items-center gap-2 p-4">
        {schemes.map((s) => (
          <span key={s.id} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium">
            {s.shortName}
            <button onClick={() => setIds(ids.filter((x) => x !== s.id))} aria-label={`${t('cmp.remove')} ${s.shortName}`} className="cursor-pointer rounded-full p-0.5 hover:bg-white"><LuX aria-hidden /></button>
          </span>
        ))}
        {ids.length < 3 && (
          <select value="" onChange={(e) => e.target.value && setIds([...ids, e.target.value])} aria-label={t('cmp.add')} className="h-9 rounded-full border border-dashed border-line bg-white px-3 text-sm">
            <option value="">+ {t('cmp.add')}</option>
            {available.map((s) => <option key={s.id} value={s.id}>{s.shortName}</option>)}
          </select>
        )}
      </div>

      {schemes.length < 2 ? (
        <EmptyState icon={<LuColumns3 />} title={t('cmp.pick')} action={<Link to="/explore" className="font-medium text-brand hover:underline">{t('nav.explore')} →</Link>} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-44 p-4 text-xs font-semibold uppercase tracking-wide text-muted"><span className="sr-only">Attribute</span></th>
                {schemes.map((s) => (
                  <th key={s.id} scope="col" className="p-4 align-top">
                    <Link to={`/services/${s.id}`} className="font-semibold text-navy-900 hover:text-brand">{s.shortName}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-line last:border-0">
                  <th scope="row" className="bg-surface/40 p-4 align-top text-sm font-semibold text-navy-800">{r.label}</th>
                  {schemes.map((s) => <td key={s.id} className="p-4 align-top">{r.render(s)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
