import React from 'react';
import { LuGraduationCap, LuHeartHandshake, LuSprout, LuBriefcase, LuStethoscope, LuHouse, LuUsers, LuAccessibility } from 'react-icons/lu';
import type { CategoryId, Lang, Profile, ProfileField, Scheme } from '../../shared/types';
import { isUnknown } from '../../shared/eligibility';
import { optionLabel, translate } from '../i18n';

export const CATEGORIES: { id: CategoryId; icon: React.ReactNode; tint: string }[] = [
  { id: 'education', icon: <LuGraduationCap />, tint: 'bg-sky-50 text-sky-700' },
  { id: 'women', icon: <LuHeartHandshake />, tint: 'bg-rose-50 text-rose-700' },
  { id: 'agriculture', icon: <LuSprout />, tint: 'bg-emerald-50 text-emerald-700' },
  { id: 'employment', icon: <LuBriefcase />, tint: 'bg-amber-50 text-amber-800' },
  { id: 'healthcare', icon: <LuStethoscope />, tint: 'bg-teal-50 text-teal-700' },
  { id: 'housing', icon: <LuHouse />, tint: 'bg-orange-50 text-orange-700' },
  { id: 'senior', icon: <LuUsers />, tint: 'bg-indigo-50 text-indigo-700' },
  { id: 'disability', icon: <LuAccessibility />, tint: 'bg-violet-50 text-violet-700' },
];

export const categoryMeta = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;

export function formatValue(lang: Lang, field: ProfileField, value: unknown): string {
  if (isUnknown(value)) return translate(lang, 'set.notAnswered');
  if (field === 'age') return String(value);
  if (field === 'state') return String(value);
  if (field === 'need') return String(value).split(',').map((v) => optionLabel(lang, 'need', v)).join(', ');
  return optionLabel(lang, field, String(value));
}

/** "Student, Karnataka, 19" style summary of known facts, for "Why am I seeing this?". */
export function factsSummary(lang: Lang, profile: Profile, fields: ProfileField[]): string {
  return fields
    .filter((f) => !isUnknown(profile[f]))
    .map((f) => `${translate(lang, `f.${f}`)}: ${formatValue(lang, f, profile[f])}`)
    .join(' · ');
}

export const sourceOf = (s: Scheme, id?: string) => s.sources.find((x) => x.id === id);
export const sourceIndex = (s: Scheme, id?: string) => s.sources.findIndex((x) => x.id === id) + 1;

export function formatDate(iso: string, lang: Lang) {
  try {
    return new Date(iso + 'T00:00:00').toLocaleDateString(lang === 'en' ? 'en-IN' : `${lang}-IN`, { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}
