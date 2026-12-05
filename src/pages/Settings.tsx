import React, { useEffect, useState } from 'react';
import { LuTrash2, LuCopy, LuShieldCheck, LuCloud, LuCpu } from 'react-icons/lu';
import { useStore, syncPayload } from '../state/store';
import { QUESTIONS, INDIAN_STATES, INTAKE } from '../../shared/questions';
import { Button, Notice, PageHeader, Toggle } from '../components/ui';
import { LANGS, optionLabel } from '../i18n';
import type { Lang, ProfileField } from '../../shared/types';

const ORDER: ProfileField[] = [...INTAKE, 'educationLevel', 'courseType', 'aicteInstitution', 'yearOfStudy', 'regularCourse', 'class12Top20', 'otherScholarship', 'incomeBand', 'category', 'incomeTaxPayer', 'landOwner', 'excludedPost', 'pregnancy', 'childOrder', 'bplCard', 'rationHead', 'gstFiler', 'disability', 'unemployed180', 'savingsAccount', 'girlsLe2'];

export default function Settings() {
  const { t, data, update, resetAll, syncState } = useStore();
  const [restoreCode, setRestoreCode] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [engine, setEngine] = useState<'gemini' | 'rules' | null>(null);
  const lang = data.settings.lang;

  useEffect(() => {
    fetch('/api/health').then((r) => r.json()).then((j) => setEngine(j.engine)).catch(() => setEngine('rules'));
  }, []);

  const setSetting = (k: keyof typeof data.settings, v: boolean | Lang) => update((d) => ({ ...d, settings: { ...d.settings, [k]: v } }));
  const setField = (f: ProfileField, v: string) =>
    update((d) => ({ ...d, profile: { ...d.profile, [f]: v === '' ? undefined : f === 'age' ? Number(v) : v }, asked: v === '' ? d.asked : Array.from(new Set([...d.asked, f])) }));

  const setConsent = (on: boolean) =>
    update((d) => ({ ...d, consent: on, syncId: on ? d.syncId ?? (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`.replace('.', '')) : d.syncId }));

  async function restore() {
    const code = restoreCode.trim();
    if (!/^[0-9a-f-]{20,64}$/i.test(code)) { setMsg(t('common.error')); return; }
    try {
      const res = await fetch(`/api/progress/${code}`);
      if (!res.ok) throw new Error();
      const json = await res.json();
      update((d) => ({ ...d, ...json.data, consent: true, syncId: code }));
      setMsg(t('set.saved'));
    } catch {
      setMsg(t('common.error'));
    }
  }

  async function deleteAll() {
    if (data.syncId) { try { await fetch(`/api/progress/${data.syncId}`, { method: 'DELETE' }); } catch {} }
    resetAll();
    setMsg(t('set.cleared'));
  }

  return (
    <div className="container-page py-10">
      <PageHeader title={t('set.title')} />
      {msg && <Notice tone="success" className="mb-6">{msg}</Notice>}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section id="profile" className="card scroll-mt-24 p-5" aria-labelledby="profile-h">
          <h2 id="profile-h" className="text-lg font-semibold">{t('set.profile')}</h2>
          <p className="text-sm text-muted">{t('set.profileD')}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {ORDER.map((f) => {
              const q = QUESTIONS[f];
              const val = data.profile[f];
              return (
                <label key={f} className="block text-sm">
                  <span className="mb-1 block font-medium text-navy-900">{t(`f.${f}`)}{q.sensitive && <span className="ml-1 text-xs font-normal text-muted">({t('as.sensitive')})</span>}</span>
                  {q.kind === 'number' ? (
                    <input type="number" min={1} max={120} value={typeof val === 'number' ? val : ''} onChange={(e) => setField(f, e.target.value)} className="h-10 w-full rounded-lg border border-line bg-white px-3" />
                  ) : (
                    <select value={f === 'need' && String(val ?? '').includes(',') ? String(val).split(',')[0] : ((val as string) ?? '')} onChange={(e) => setField(f, e.target.value)} className="h-10 w-full rounded-lg border border-line bg-white px-2">
                      <option value="">{t('set.notAnswered')}</option>
                      {q.kind === 'state'
                        ? INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)
                        : q.options!.map((o) => <option key={o} value={o}>{optionLabel(lang, f, o)}</option>)}
                      <option value="skip">{q.sensitive ? t('as.preferNot') : t('as.skip')}</option>
                    </select>
                  )}
                </label>
              );
            })}
          </div>
        </section>

        <div className="space-y-6">
          <section className="card p-5" aria-labelledby="a11y-h">
            <h2 id="a11y-h" className="text-lg font-semibold">{t('set.access')}</h2>
            <label className="mt-3 block text-sm">
              <span className="mb-1 block font-medium text-navy-900">{t('nav.language')}</span>
              <select value={lang} onChange={(e) => setSetting('lang', e.target.value as Lang)} className="h-10 w-full rounded-lg border border-line bg-white px-2">
                {LANGS.map((l) => <option key={l.code} value={l.code}>{l.native} ({l.english})</option>)}
              </select>
            </label>
            <div className="mt-2 divide-y divide-line">
              <Toggle id="t-large" checked={data.settings.largeText} onChange={(v) => setSetting('largeText', v)} label={t('set.largeText')} />
              <Toggle id="t-contrast" checked={data.settings.contrast} onChange={(v) => setSetting('contrast', v)} label={t('set.contrast')} />
              <Toggle id="t-lowbw" checked={data.settings.lowBw} onChange={(v) => setSetting('lowBw', v)} label={t('set.lowBw')} description={t('set.lowBwD')} />
            </div>
          </section>

          <section className="card p-5" aria-labelledby="priv-h">
            <h2 id="priv-h" className="flex items-center gap-2 text-lg font-semibold"><LuShieldCheck aria-hidden className="text-brand" /> {t('set.privacy')}</h2>
            <Toggle id="t-consent" checked={data.consent} onChange={setConsent} label={t('set.consent')} description={t('set.consentD')} />
            {data.consent && data.syncId && (
              <div className="mt-2 rounded-xl bg-surface/70 p-3 text-sm">
                <p className="flex items-center gap-1.5 font-medium text-navy-900"><LuCloud aria-hidden /> {t('set.syncId')} <span className="text-xs font-normal text-muted">({syncState})</span></p>
                <div className="mt-1 flex gap-2">
                  <code className="min-w-0 flex-1 truncate rounded-lg border border-line bg-white px-2 py-1.5 text-xs">{data.syncId}</code>
                  <button onClick={() => navigator.clipboard?.writeText(data.syncId!)} className="cursor-pointer rounded-lg border border-line bg-white px-2" aria-label="Copy"><LuCopy aria-hidden /></button>
                </div>
                <p className="mt-1 text-xs text-muted">{t('set.syncIdD')}</p>
              </div>
            )}
            <div className="mt-3 flex gap-2">
              <input value={restoreCode} onChange={(e) => setRestoreCode(e.target.value)} placeholder={t('set.restorePh')} aria-label={t('set.restorePh')} className="h-10 min-w-0 flex-1 rounded-lg border border-line bg-white px-3 text-sm" />
              <Button variant="secondary" size="sm" className="h-10" onClick={restore} disabled={!restoreCode.trim()}>{t('set.restore')}</Button>
            </div>
            <Button variant="secondary" className="mt-4 w-full border-rose-200 text-rose-700 hover:bg-rose-50" icon={<LuTrash2 aria-hidden />} onClick={deleteAll}>{t('set.clear')}</Button>
            <p className="mt-2 text-xs text-muted">{Object.keys(syncPayload(data)).join(', ')}</p>
          </section>

          <section className="card p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold"><LuCpu aria-hidden className="text-brand" /> {t('set.engine')}</h2>
            <p className="mt-1 text-sm text-muted">{engine === null ? t('common.loading') : engine === 'gemini' ? t('set.engineAi') : t('set.engineRules')}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
