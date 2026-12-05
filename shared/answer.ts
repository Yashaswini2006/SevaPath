import type { Profile, ProfileField } from './types';
import { QUESTIONS, INDIAN_STATES } from './questions';

/**
 * When a question is waiting and the citizen types instead of tapping a chip,
 * try to read the text as the answer to THAT question (e.g. "19" for age, "haan" for yes).
 * `labelsFor(value)` returns the visible option labels (all languages) for matching.
 */
const YES = ['yes', 'y', 'yeah', 'yep', 'haan', 'ha', 'han', 'ji', 'हाँ', 'हां', 'जी', 'ಹೌದು', 'ಹೂಂ', 'ஆம்', 'ஆமா', 'అవును', 'ఔను', 'അതെ', 'ഉണ്ട്'];
const NO = ['no', 'n', 'nope', 'nahi', 'nahin', 'नहीं', 'ना', 'ಇಲ್ಲ', 'இல்லை', 'లేదు', 'కాదు', 'ഇല്ല'];

export function interpretAnswer(field: ProfileField, text: string, labelsFor: (value: string) => string[]): Profile | null {
  const q = QUESTIONS[field];
  const t = text.trim().toLowerCase().replace(/[.!?]+$/, '');
  if (!t) return null;
  if (q.kind === 'number') {
    const m = t.match(/\b(\d{1,3})\b/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n >= 1 && n <= 120) return { [field]: n } as Profile;
    }
    return null;
  }
  if (q.kind === 'state') {
    const st = INDIAN_STATES.find((s) => t.includes(s.toLowerCase()));
    return st ? ({ [field]: st } as Profile) : null;
  }
  const opts = q.options ?? [];
  if (opts.includes('yes')) {
    const first = t.split(/[\s,]+/)[0];
    if (YES.includes(t) || YES.includes(first)) return { [field]: 'yes' } as Profile;
    if (NO.includes(t) || NO.includes(first)) return { [field]: 'no' } as Profile;
  }
  for (const o of opts) {
    const labels = [o, ...labelsFor(o)].map((l) => l.toLowerCase());
    if (labels.some((l) => l.length > 1 && (t === l || t.includes(l)))) return { [field]: o } as Profile;
  }
  return null;
}
