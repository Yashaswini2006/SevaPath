import React, { useMemo } from 'react';
import { LuBookmark } from 'react-icons/lu';
import { useStore } from '../state/store';
import { SCHEME_MAP } from '../../shared/schemes';
import { evaluateScheme, isUnknown } from '../../shared/eligibility';
import { SchemeCard } from '../components/SchemeCard';
import { ButtonLink, EmptyState, PageHeader } from '../components/ui';

export default function Saved() {
  const { t, data } = useStore();
  const hasProfile = Object.values(data.profile).some((v) => !isUnknown(v));
  const list = useMemo(() => data.saved.map((id) => SCHEME_MAP[id]).filter(Boolean), [data.saved]);
  return (
    <div className="container-page py-10">
      <PageHeader title={t('saved.title')} actions={list.length >= 2 ? <ButtonLink to={`/compare?ids=${list.slice(0, 3).map((s) => s.id).join(',')}`} variant="secondary" size="sm">{t('common.compare')}</ButtonLink> : undefined} />
      {list.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => <SchemeCard key={s.id} scheme={s} evaluation={hasProfile ? evaluateScheme(s, data.profile) : undefined} />)}
        </div>
      ) : (
        <EmptyState icon={<LuBookmark />} title={t('saved.empty')} body={t('saved.emptyD')} action={<ButtonLink to="/explore" variant="primary">{t('nav.explore')}</ButtonLink>} />
      )}
    </div>
  );
}
