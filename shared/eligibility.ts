import type {
  Bucket,
  Criterion,
  CriterionEvaluation,
  CriterionResult,
  Profile,
  ProfileField,
  Rule,
  Scheme,
  SchemeEvaluation,
} from './types';
import { INCOME_BANDS } from './types';

/**
 * Deterministic eligibility engine.
 * It never declares anyone "eligible": the best possible outcome is "potentially applicable",
 * and only when every checkable criterion is met AND every criterion is backed by a verified source.
 */

export function isUnknown(v: unknown): boolean {
  return v === undefined || v === null || v === '' || v === 'skip';
}

export function evaluateRule(rule: Rule, profile: Profile): CriterionResult {
  const raw = profile[rule.field as ProfileField];
  if (isUnknown(raw)) return 'unknown';

  switch (rule.op) {
    case 'eq':
      return raw === rule.value ? 'met' : 'unmet';
    case 'neq':
      return raw !== rule.value ? 'met' : 'unmet';
    case 'in':
      return (rule.value as (string | number)[]).includes(raw as string | number) ? 'met' : 'unmet';
    case 'nin':
      return (rule.value as (string | number)[]).includes(raw as string | number) ? 'unmet' : 'met';
    case 'gte':
      return Number(raw) >= rule.value ? 'met' : 'unmet';
    case 'lte':
      return Number(raw) <= rule.value ? 'met' : 'unmet';
    case 'incomeLte': {
      const band = INCOME_BANDS[raw as keyof typeof INCOME_BANDS];
      if (!band) return 'unknown';
      const [lo, hi] = band;
      if (hi <= rule.value) return 'met';
      if (lo >= rule.value) return 'unmet';
      return 'unknown'; // the band straddles the limit
    }
    default:
      return 'unknown';
  }
}

export function evaluateCriterion(c: Criterion, profile: Profile): CriterionEvaluation {
  if (!c.rule) return { id: c.id, result: 'unknown' };
  let result = evaluateRule(c.rule, profile);
  if (result === 'unmet' && c.soft) result = 'unknown';
  const missingField = result === 'unknown' && isUnknown(profile[c.rule.field as ProfileField]) ? (c.rule.field as ProfileField) : undefined;
  return { id: c.id, result, missingField };
}

/** Criteria that are informational ("no income limit") are always counted as met. */
const INFORMATIONAL = new Set(['ab-pmjay-vay-vandana:income']);

export function evaluateScheme(scheme: Scheme, profile: Profile): SchemeEvaluation {
  const relevant =
    scheme.relevance.some((r) => evaluateRule(r, profile) === 'met') &&
    (scheme.relevanceRequires ?? []).every((r) => evaluateRule(r, profile) !== 'unmet');
  const criteria = scheme.criteria.map((c) =>
    INFORMATIONAL.has(`${scheme.id}:${c.id}`) ? { id: c.id, result: 'met' as const } : evaluateCriterion(c, profile),
  );

  // State schemes: a citizen from another state is clearly not covered.
  if (scheme.level === 'state' && scheme.state && !isUnknown(profile.state) && profile.state !== scheme.state) {
    const stateCrit = scheme.criteria.find((c) => c.rule?.field === 'state');
    if (!stateCrit) criteria.push({ id: '_state', result: 'unmet' });
  }

  const unmet = criteria.some((c) => c.result === 'unmet');
  const unknown = criteria.some((c) => c.result === 'unknown');
  const unverified = scheme.criteria.some((c) => c.status !== 'verified');

  let bucket: Bucket;
  if (unmet) bucket = 'not_applicable';
  else if (unknown || unverified) bucket = 'needs_info';
  else bucket = 'applicable';

  const missingFields = Array.from(
    new Set(criteria.map((c) => c.missingField).filter(Boolean) as ProfileField[]),
  );

  return {
    schemeId: scheme.id,
    bucket,
    relevant,
    focus: matchesNeed(scheme, profile),
    criteria,
    met: criteria.filter((c) => c.result === 'met').length,
    total: criteria.length,
    missingFields,
  };
}

/** Does the scheme belong to what the citizen asked for? No stated need = everything is in focus. */
export function matchesNeed(scheme: Scheme, profile: Profile): boolean {
  const need = profile.need;
  if (isUnknown(need) || need === 'any') return true;
  return String(need).split(',').includes(scheme.category);
}

export function evaluateAll(schemes: Scheme[], profile: Profile): SchemeEvaluation[] {
  return schemes.map((s) => evaluateScheme(s, profile));
}

export const BUCKET_ORDER: Bucket[] = ['applicable', 'needs_info', 'not_applicable'];
