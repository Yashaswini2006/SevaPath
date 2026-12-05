import React, { useState } from 'react';
import { LuPrinter, LuPartyPopper, LuArrowRight, LuInfo } from 'react-icons/lu';
import { useStore } from '../state/store';
import { SCHEME_MAP } from '../../shared/schemes';
import { SchemeHeader, ClaimRow } from '../components/SchemeParts';
import { Badge, Button, ButtonLink, Notice, Progress, Toggle, cn } from '../components/ui';
import NotFound from './NotFound';
import { StatusLine, useSchemeStatus } from '../components/Status';

export default function Checklist({ id }: { id: string }) {
  const { t, data, update } = useStore();
  const [pendingOnly, setPendingOnly] = useState(false);
  const s = SCHEME_MAP[id];
  if (!s) return <NotFound />;

  const st = useSchemeStatus(s);
  const ticks = data.checklists[s.id] ?? {};
  const done = s.documents.filter((d) => ticks[d.id]).length;
  const total = s.documents.length;
  const pct = total ? (done / total) * 100 : 0;
  const list = pendingOnly ? s.documents.filter((d) => !ticks[d.id]) : s.documents;
  const req = { mandatory: t('doc.mandatory'), conditional: t('doc.conditional'), unconfirmed: t('doc.unconfirmed') };

  const toggle = (docId: string) =>
    update((d) => ({ ...d, checklists: { ...d.checklists, [s.id]: { ...(d.checklists[s.id] ?? {}), [docId]: !(d.checklists[s.id] ?? {})[docId] } } }));

  return (
    <div className="container-page py-8">
      <SchemeHeader scheme={s} />
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">{t('doc.title')}</h2>
          <p className="text-sm text-muted">{t('doc.sub')}</p>
        </div>
        <Button variant="secondary" size="sm" icon={<LuPrinter aria-hidden />} onClick={() => window.print()} className="no-print">
          {t('common.print')}
        </Button>
      </div>

      <div className="mb-4"><StatusLine scheme={s} st={st} /></div>
      <div className="card mb-4 p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-navy-900">{t('doc.progress', { a: done, b: total })}</span>
          <span className="text-muted">{Math.round(pct)}%</span>
        </div>
        <Progress value={pct} className="mt-2" label={t('doc.progress', { a: done, b: total })} />
        <div className="mt-2 no-print">
          <Toggle id="pending-only" checked={pendingOnly} onChange={setPendingOnly} label={t('doc.showPending')} />
        </div>
      </div>

      {done === total && total > 0 && (
        <Notice tone="success" icon={<LuPartyPopper />} className="mb-4">
          {t('doc.done')}{' '}
          <ButtonLink to={`/journey/${s.id}`} variant="link" size="sm" className="h-auto">{t('common.journey')} →</ButtonLink>
        </Notice>
      )}

      <ul className="space-y-3">
        {list.map((d) => {
          const checked = !!ticks[d.id];
          return (
            <li key={d.id} className={cn('card p-4 transition-colors', checked && 'bg-emerald-50/40')}>
              <div className="flex gap-3">
                <input id={`doc-${d.id}`} type="checkbox" checked={checked} onChange={() => toggle(d.id)} className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#0f766e]" />
                <div className="min-w-0 flex-1">
                  <ClaimRow scheme={s} sourceId={d.sourceId} status={d.status}>
                    <label htmlFor={`doc-${d.id}`} className={cn('cursor-pointer font-medium text-navy-900', checked && 'line-through decoration-emerald-600/60')}>
                      {d.name}
                    </label>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <Badge tone={d.requirement === 'mandatory' ? 'navy' : d.requirement === 'conditional' ? 'teal' : 'neutral'}>{req[d.requirement]}</Badge>
                      <Badge tone={checked ? 'green' : 'neutral'}>{checked ? t('doc.collected') : t('doc.pending')}</Badge>
                    </div>
                  </ClaimRow>
                  <p className="mt-2 text-sm text-muted"><span className="font-medium text-navy-800">{t('doc.why')}:</span> {d.why}</p>
                  {d.condition && <p className="mt-1 text-sm text-muted">{d.condition}</p>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Notice icon={<LuInfo />} className="mt-6">{t('doc.note')}</Notice>
      <div className="mt-6 no-print">
        <ButtonLink to={`/journey/${s.id}`} variant="primary" iconRight={<LuArrowRight aria-hidden />}>{t('common.journey')}</ButtonLink>
      </div>
      <p className="print-only mt-6 text-xs">SevaPath · {s.name} · {new Date().toLocaleDateString()} · {t('app.independent')}</p>
    </div>
  );
}
