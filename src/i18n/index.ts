import type { Lang } from '../../shared/types';
import { en, type DictKey } from './en';

/**
 * Translation architecture: one flat dictionary per language, English as the fallback.
 * To add a language: create `xx.ts` exporting Partial<Record<DictKey, string>>, then add it to LANGS and DICTS.
 * Official scheme text (names, eligibility wording, document names) is intentionally NOT translated.
 */
export const LANGS: { code: Lang; native: string; english: string; speech: string }[] = [
  { code: 'en', native: 'English', english: 'English', speech: 'en-IN' },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi', speech: 'hi-IN' },
  { code: 'kn', native: 'ಕನ್ನಡ', english: 'Kannada', speech: 'kn-IN' },
  { code: 'ta', native: 'தமிழ்', english: 'Tamil', speech: 'ta-IN' },
  { code: 'te', native: 'తెలుగు', english: 'Telugu', speech: 'te-IN' },
  { code: 'ml', native: 'മലയാളം', english: 'Malayalam', speech: 'ml-IN' },
];

// Only English ships in the main bundle; other languages are fetched on demand (smaller first load on slow networks).
const DICTS: Partial<Record<Lang, Partial<Record<DictKey, string>>>> = { en };

export function isLangLoaded(lang: Lang) {
  return Boolean(DICTS[lang]);
}

export async function loadLang(lang: Lang): Promise<void> {
  if (DICTS[lang]) return;
  const mod =
    lang === 'hi' ? (await import('./hi')).hi :
    lang === 'kn' ? (await import('./kn')).kn :
    lang === 'ta' ? (await import('./ta')).ta :
    lang === 'te' ? (await import('./te')).te :
    lang === 'ml' ? (await import('./ml')).ml : en;
  DICTS[lang] = mod;
}

export type TFn = (key: DictKey | string, vars?: Record<string, string | number>) => string;

export function translate(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  const d = DICTS[lang] as Record<string, string>;
  let s = d?.[key] ?? (en as Record<string, string>)[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Label for a profile option value: tries `opt.<field>.<value>`, then `opt.<value>`. */
export function optionLabel(lang: Lang, field: string, value: string): string {
  const specific = `opt.${field}.${value}`;
  const t1 = translate(lang, specific);
  if (t1 !== specific) return t1;
  const generic = `opt.${value}`;
  const t2 = translate(lang, generic);
  return t2 !== generic ? t2 : value;
}

export type { DictKey };
