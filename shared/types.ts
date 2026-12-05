// Shared domain types used by both the browser app and the Node API server.

export type Lang = 'en' | 'hi' | 'kn' | 'ta' | 'te' | 'ml';

export type CategoryId =
  | 'education'
  | 'women'
  | 'agriculture'
  | 'employment'
  | 'healthcare'
  | 'housing'
  | 'senior'
  | 'disability';

/** How strongly a claim is backed. Shown on every criterion, document and benefit. */
export type VerificationStatus = 'verified' | 'reverify' | 'unavailable';

export type SourceKind =
  | 'primary' // guideline, notification, FAQ or press release issued by the department/ministry
  | 'official-portal' // the government application portal itself
  | 'official-listing' // myScheme (Government of India) listing
  | 'gov-hosted-copy' // a copy of an official document hosted by a government body (university, institute, Vikaspedia)
  | 'secondary'; // news report or non-government guide: never enough on its own for "verified"

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  kind: SourceKind;
  /** What this source was used to support, in plain words. */
  supports: string;
}

/** Citizen profile. Every field is optional; undefined or 'skip' means unknown. */
export interface Profile {
  /** What the citizen is looking for: comma-separated CategoryIds, or 'any'. Focuses results and questions. */
  need?: string;
  state?: string;
  age?: number;
  gender?: 'female' | 'male' | 'other' | 'skip';
  occupation?:
    | 'student'
    | 'farmer'
    | 'unemployed'
    | 'unorganised'
    | 'salaried'
    | 'homemaker'
    | 'retired'
    | 'skip';
  educationLevel?:
    | 'school'
    | 'class12'
    | 'diploma'
    | 'ug'
    | 'pg'
    | 'graduate_done'
    | 'diploma_done'
    | 'none'
    | 'skip';
  courseType?: 'technical' | 'general' | 'medical' | 'other' | 'skip';
  aicteInstitution?: YesNo;
  yearOfStudy?: 'first' | 'lateral_second' | 'later' | 'skip';
  regularCourse?: YesNo;
  class12Top20?: YesNo;
  otherScholarship?: YesNo;
  incomeBand?: IncomeBand;
  category?: 'sc' | 'st' | 'obc' | 'general' | 'minority' | 'skip';
  incomeTaxPayer?: YesNo;
  landOwner?: YesNo;
  excludedPost?: YesNo;
  pregnancy?: 'pregnant' | 'recent_birth' | 'no' | 'skip';
  childOrder?: 'first' | 'second_girl' | 'other' | 'skip';
  bplCard?: YesNo;
  rationHead?: YesNo;
  gstFiler?: YesNo;
  disability?: 'none' | 'lt40' | '40to79' | '80plus' | 'skip';
  unemployed180?: YesNo;
  savingsAccount?: YesNo;
  girlsLe2?: YesNo;
}

export type YesNo = 'yes' | 'no' | 'skip';
export type IncomeBand = 'lt1' | '1to2.5' | '2.5to4.5' | '4.5to8' | 'gt8' | 'skip';
export type ProfileField = keyof Profile;

/** Lower/upper bounds (in lakh ₹ per year) for each income band. */
export const INCOME_BANDS: Record<Exclude<IncomeBand, 'skip'>, [number, number]> = {
  lt1: [0, 1],
  '1to2.5': [1, 2.5],
  '2.5to4.5': [2.5, 4.5],
  '4.5to8': [4.5, 8],
  gt8: [8, Infinity],
};

/** A declarative rule, so criteria stay serialisable and auditable. */
export type Rule =
  | { field: ProfileField; op: 'eq' | 'neq'; value: string | number }
  | { field: ProfileField; op: 'in' | 'nin'; value: (string | number)[] }
  | { field: ProfileField; op: 'gte' | 'lte'; value: number }
  | { field: 'incomeBand'; op: 'incomeLte'; value: number };

export interface Criterion {
  id: string;
  /** The requirement as stated by the official source (paraphrased faithfully, English). */
  label: string;
  /** Machine-checkable rule. Absent = cannot be checked from a profile, always "check yourself". */
  rule?: Rule;
  /**
   * If true, failing the rule makes the result "unknown" rather than "unmet"
   * (e.g. a BPL card is one of several possible ways to qualify).
   */
  soft?: boolean;
  sourceId: string;
  status: VerificationStatus;
}

export interface DocItem {
  id: string;
  name: string;
  why: string;
  /** mandatory = official source says it is required; conditional = only in some cases; unconfirmed = commonly asked but not confirmed */
  requirement: 'mandatory' | 'conditional' | 'unconfirmed';
  condition?: string;
  sourceId: string;
  status: VerificationStatus;
}

export interface JourneyStep {
  id: string;
  title: string;
  detail: string;
  link?: { label: string; url: string };
  warning?: string;
  sourceId?: string;
  status?: VerificationStatus;
}

/** One application round, tied to the department/category and round (fresh/renewal) it applies to. */
export interface ApplicationWindow {
  id: string;
  label: string; // e.g. "Fresh applications, 2026-27"
  round: 'fresh' | 'renewal' | 'all';
  academicYear?: string;
  department?: string;
  categories?: string[]; // profile category values this window is for; absent = everyone
  opens?: string; // YYYY-MM-DD, start of day IST, only if an official source states it
  closes?: string; // YYYY-MM-DD, END of day IST (23:59:59), only if an official source states it
  sourceId?: string;
  checkedOn: string; // YYYY-MM-DD when SevaPath last checked this window
  note?: string;
}

export interface ApplicationInfo {
  /** Portal the citizen applies on. */
  portal?: { code: 'NSP' | 'SSP' | 'OTHER'; name: string; url: string };
  windows: ApplicationWindow[];
  /** Official source says applications are accepted all year. */
  rolling?: { sourceId: string; checkedOn: string; note: string };
  /** Past pattern only (never shown as a confirmed date). */
  pastPattern?: { text: string; sourceId: string };
  help?: string;
}

export type AppStatus = 'ongoing' | 'upcoming' | 'closed' | 'not_announced' | 'stale';

export interface Scheme {
  id: string;
  name: string;
  shortName: string;
  level: 'central' | 'state';
  state?: string;
  department: string;
  category: CategoryId;
  description: string;
  intendedFor: string;
  benefit: { text: string; sourceId: string; status: VerificationStatus };
  /** Scheme is shown for a profile when ANY of these rules is met. */
  relevance: Rule[];
  /** Optional: every one of these must not be clearly unmet for the scheme to be shown (unknown is fine). */
  relevanceRequires?: Rule[];
  criteria: Criterion[];
  documents: DocItem[];
  steps: JourneyStep[];
  applyUrl: string;
  sources: Source[];
  lastVerified: string; // ISO date the demo entry was checked against its sources
  verificationNote: string;
  deadlineNote: string;
  application: ApplicationInfo;
}

export type CriterionResult = 'met' | 'unmet' | 'unknown';
export type Bucket = 'applicable' | 'needs_info' | 'not_applicable';

export interface CriterionEvaluation {
  id: string;
  result: CriterionResult;
  /** Field that would resolve an unknown, if any. */
  missingField?: ProfileField;
}

export interface SchemeEvaluation {
  schemeId: string;
  bucket: Bucket;
  relevant: boolean;
  /** True when the scheme's category matches what the citizen asked for (or they did not say). */
  focus: boolean;
  criteria: CriterionEvaluation[];
  met: number;
  total: number;
  missingFields: ProfileField[];
}
