import type { Profile, ProfileField } from './types';
import { evaluateAll, isUnknown } from './eligibility';
import { SCHEMES } from './schemes';

export interface QuestionDef {
  field: ProfileField;
  kind: 'choice' | 'number' | 'state';
  options?: string[]; // option values; labels come from i18n `opt.<field>.<value>` or `opt.<value>`
  sensitive?: boolean; // optional, extra explanation shown
  askIf?: (p: Profile) => boolean;
}

export const INDIAN_STATES = [
  'Karnataka', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

const YN = ['yes', 'no'];
const female = (p: Profile) => p.gender === 'female';
const studying = (p: Profile) => p.occupation === 'student' || isUnknown(p.occupation);

export const QUESTIONS: Record<ProfileField, QuestionDef> = {
  need: { field: 'need', kind: 'choice', options: ['education', 'women', 'agriculture', 'employment', 'healthcare', 'senior', 'disability', 'any'] },
  occupation: { field: 'occupation', kind: 'choice', options: ['student', 'farmer', 'unemployed', 'unorganised', 'salaried', 'homemaker', 'retired'] },
  state: { field: 'state', kind: 'state' },
  age: { field: 'age', kind: 'number' },
  gender: { field: 'gender', kind: 'choice', options: ['female', 'male', 'other'] },
  educationLevel: {
    field: 'educationLevel', kind: 'choice',
    options: ['school', 'class12', 'diploma', 'ug', 'pg', 'graduate_done', 'diploma_done', 'none'],
    askIf: (p) => studying(p) || p.occupation === 'unemployed',
  },
  courseType: { field: 'courseType', kind: 'choice', options: ['technical', 'general', 'medical', 'other'], askIf: (p) => ['diploma', 'ug', 'pg'].includes(p.educationLevel ?? '') },
  aicteInstitution: { field: 'aicteInstitution', kind: 'choice', options: YN, askIf: (p) => p.courseType === 'technical' },
  yearOfStudy: { field: 'yearOfStudy', kind: 'choice', options: ['first', 'lateral_second', 'later'], askIf: (p) => p.courseType === 'technical' },
  regularCourse: { field: 'regularCourse', kind: 'choice', options: YN, askIf: (p) => ['ug', 'pg'].includes(p.educationLevel ?? '') },
  class12Top20: { field: 'class12Top20', kind: 'choice', options: YN, askIf: (p) => ['ug', 'pg'].includes(p.educationLevel ?? '') },
  otherScholarship: { field: 'otherScholarship', kind: 'choice', options: YN, askIf: (p) => p.occupation === 'student' },
  incomeBand: { field: 'incomeBand', kind: 'choice', options: ['lt1', '1to2.5', '2.5to4.5', '4.5to8', 'gt8'] },
  category: { field: 'category', kind: 'choice', options: ['sc', 'st', 'obc', 'general', 'minority'], sensitive: true },
  incomeTaxPayer: { field: 'incomeTaxPayer', kind: 'choice', options: YN },
  landOwner: { field: 'landOwner', kind: 'choice', options: YN, askIf: (p) => p.occupation === 'farmer' || isUnknown(p.occupation) },
  excludedPost: { field: 'excludedPost', kind: 'choice', options: YN, askIf: (p) => p.landOwner === 'yes' },
  pregnancy: { field: 'pregnancy', kind: 'choice', options: ['pregnant', 'recent_birth', 'no'], askIf: (p) => female(p) && p.occupation !== 'student' && (isUnknown(p.age) || (p.age! >= 18 && p.age! <= 50)) },
  childOrder: { field: 'childOrder', kind: 'choice', options: ['first', 'second_girl', 'other'], askIf: (p) => ['pregnant', 'recent_birth'].includes(p.pregnancy ?? '') },
  bplCard: { field: 'bplCard', kind: 'choice', options: YN },
  rationHead: { field: 'rationHead', kind: 'choice', options: YN, askIf: (p) => female(p) && p.state === 'Karnataka' },
  gstFiler: { field: 'gstFiler', kind: 'choice', options: YN, askIf: (p) => p.rationHead === 'yes' },
  disability: { field: 'disability', kind: 'choice', options: ['none', 'lt40', '40to79', '80plus'], sensitive: true },
  unemployed180: { field: 'unemployed180', kind: 'choice', options: YN, askIf: (p) => p.occupation === 'unemployed' },
  savingsAccount: { field: 'savingsAccount', kind: 'choice', options: YN, askIf: (p) => !isUnknown(p.age) && p.age! >= 18 && p.age! <= 40 },
  girlsLe2: { field: 'girlsLe2', kind: 'choice', options: YN, askIf: (p) => female(p) && p.courseType === 'technical' },
};

/** Basic facts that decide which services are relevant at all. Asked first, in this order. */
export const INTAKE: ProfileField[] = ['need', 'occupation', 'state', 'age', 'gender'];

/** Tie-break order for follow-up questions (earlier = asked first). */
const PRIORITY: ProfileField[] = [
  'educationLevel', 'courseType', 'incomeBand', 'landOwner', 'pregnancy', 'childOrder', 'aicteInstitution', 'yearOfStudy',
  'class12Top20', 'regularCourse', 'girlsLe2', 'unemployed180', 'rationHead', 'bplCard', 'incomeTaxPayer', 'excludedPost',
  'savingsAccount', 'otherScholarship', 'gstFiler', 'category', 'disability',
];

/**
 * Smart missing-information detector.
 * Returns the single most useful unanswered question, or null when nothing more would change the results.
 * A question is useful only if it resolves an "unknown" criterion of a service that is relevant and not already ruled out.
 */
export function nextQuestion(profile: Profile, asked: ProfileField[], opts: { askDisability?: boolean } = {}): ProfileField | null {
  for (const f of INTAKE) {
    if (isUnknown(profile[f]) && !asked.includes(f)) return f;
  }
  if (opts.askDisability && isUnknown(profile.disability) && !asked.includes('disability')) return 'disability';

  const counts = new Map<ProfileField, number>();
  for (const ev of evaluateAll(SCHEMES, profile)) {
    // Only ask about services that match what the citizen is looking for.
    if (!ev.relevant || !ev.focus || ev.bucket === 'not_applicable') continue;
    for (const f of ev.missingFields) counts.set(f, (counts.get(f) ?? 0) + 1);
  }
  // Fields that gate relevance itself (e.g. a student's education level) are also useful.
  const wants = (c: string) => isUnknown(profile.need) || profile.need === 'any' || String(profile.need).split(',').includes(c);
  if (profile.occupation === 'student' && isUnknown(profile.educationLevel)) counts.set('educationLevel', (counts.get('educationLevel') ?? 0) + 2);
  if (['diploma', 'ug', 'pg'].includes(profile.educationLevel ?? '') && isUnknown(profile.courseType)) counts.set('courseType', (counts.get('courseType') ?? 0) + 1);
  if (wants('women') && profile.gender === 'female' && profile.occupation !== 'student' && isUnknown(profile.pregnancy)) counts.set('pregnancy', (counts.get('pregnancy') ?? 0) + 1);
  if (wants('agriculture') && profile.occupation === 'farmer' && isUnknown(profile.landOwner)) counts.set('landOwner', (counts.get('landOwner') ?? 0) + 2);

  const candidates = [...counts.entries()]
    .filter(([f]) => !asked.includes(f) && isUnknown(profile[f]))
    .filter(([f]) => (QUESTIONS[f].askIf ? QUESTIONS[f].askIf!(profile) : true))
    .sort((a, b) => b[1] - a[1] || PRIORITY.indexOf(a[0]) - PRIORITY.indexOf(b[0]));

  return candidates.length ? candidates[0][0] : null;
}

/** How many of the questions that matter for this profile are answered (for the profile-completion meter). */
export function profileCompletion(profile: Profile): number {
  const relevantFields = new Set<ProfileField>(INTAKE.filter((f) => f !== 'need'));
  for (const ev of evaluateAll(SCHEMES, profile)) {
    if (!ev.relevant || !ev.focus) continue;
    const s = SCHEMES.find((x) => x.id === ev.schemeId)!;
    for (const c of s.criteria) if (c.rule) relevantFields.add(c.rule.field as ProfileField);
  }
  const fields = [...relevantFields].filter((f) => (QUESTIONS[f].askIf ? QUESTIONS[f].askIf!(profile) || !isUnknown(profile[f]) : true));
  const answered = fields.filter((f) => !isUnknown(profile[f])).length;
  return fields.length ? Math.round((answered / fields.length) * 100) : 0;
}
