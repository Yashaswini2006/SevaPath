import type { AppStatus, ApplicationWindow, Profile, Scheme } from './types';

/**
 * Application status is computed from stored official dates and today's date. Never from AI.
 *
 * Day boundaries are defined once, in India Standard Time (UTC+05:30):
 *   - an opening date starts at 00:00:00 IST on that day
 *   - a closing date ("last date") ends at 23:59:59 IST on that day
 */
export const FRESHNESS_DAYS = 30; // older checks → "Dates may have changed, please verify on the portal"
export const CLOSING_SOON_DAYS = 14; // highlight deadlines this close
export const RECENTLY_CLOSED_DAYS = 120; // closed rounds shown in "Recently closed"

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;

function ymd(s: string): [number, number, number] {
  const [y, m, d] = s.split('-').map(Number);
  return [y, m - 1, d];
}
/** Instant at which an IST calendar day starts. */
export function istStartOfDay(date: string): number {
  const [y, m, d] = ymd(date);
  return Date.UTC(y, m, d, 0, 0, 0) - IST_OFFSET_MS;
}
/** Instant at which an IST calendar day ends (inclusive deadline). */
export function istEndOfDay(date: string): number {
  return istStartOfDay(date) + DAY - 1000;
}
/** Today's date in IST as YYYY-MM-DD. */
export function istToday(now = Date.now()): string {
  return new Date(now + IST_OFFSET_MS).toISOString().slice(0, 10);
}
/** Whole IST calendar days from today until a date (0 = today). */
export function istDaysUntil(date: string, now = Date.now()): number {
  return Math.round((istStartOfDay(date) - istStartOfDay(istToday(now))) / DAY);
}

export function windowStatus(w: ApplicationWindow, now = Date.now()): Exclude<AppStatus, 'stale'> {
  const opens = w.opens ? istStartOfDay(w.opens) : null;
  const closes = w.closes ? istEndOfDay(w.closes) : null;
  if (opens !== null && now < opens) return 'upcoming';
  if (closes !== null && now > closes) return 'closed';
  if (closes !== null) return 'ongoing'; // deadline in the future and (opening date passed or the source says it is open)
  if (opens !== null) return 'ongoing'; // opened, no closing date announced
  return 'not_announced';
}

export interface SchemeStatus {
  status: AppStatus;
  /** The window the status is based on (nearest relevant one). */
  window?: ApplicationWindow;
  keyDate?: string;
  daysLeft?: number; // until closing (ongoing) or opening (upcoming)
  closingSoon: boolean;
  recentlyClosed: boolean;
  rolling: boolean;
  checkedOn?: string;
  sourceId?: string;
  /** All windows that apply to this citizen, with their own status (fresh and renewal kept separate). */
  windows: { window: ApplicationWindow; status: AppStatus }[];
}

/** Windows that apply to the citizen: category-specific windows only when the category matches. */
export function applicableWindows(scheme: Scheme, profile: Profile): ApplicationWindow[] {
  return scheme.application.windows.filter((w) => !w.categories || !profile.category || profile.category === 'skip' || w.categories.includes(profile.category));
}

function isStale(checkedOn: string, now: number) {
  return istDaysUntil(checkedOn, now) < -FRESHNESS_DAYS;
}

export function schemeStatus(scheme: Scheme, profile: Profile = {}, now = Date.now()): SchemeStatus {
  const app = scheme.application;
  const base = { closingSoon: false, recentlyClosed: false, rolling: false };

  if (app.rolling) {
    if (isStale(app.rolling.checkedOn, now)) return { ...base, status: 'stale', rolling: true, checkedOn: app.rolling.checkedOn, sourceId: app.rolling.sourceId, windows: [] };
    return { ...base, status: 'ongoing', rolling: true, checkedOn: app.rolling.checkedOn, sourceId: app.rolling.sourceId, windows: [] };
  }

  const ws = applicableWindows(scheme, profile).map((w) => ({
    window: w,
    status: (isStale(w.checkedOn, now) ? 'stale' : windowStatus(w, now)) as AppStatus,
  }));
  // Fresh applications decide the headline status; renewals are listed separately.
  const primary = ws.filter((x) => x.window.round !== 'renewal');
  const pool = primary.length ? primary : ws;

  const pick = (st: AppStatus, by: (w: ApplicationWindow) => number) =>
    pool.filter((x) => x.status === st).sort((a, b) => by(a.window) - by(b.window))[0];

  const ongoing = pick('ongoing', (w) => (w.closes ? istEndOfDay(w.closes) : Infinity));
  if (ongoing) {
    const daysLeft = ongoing.window.closes ? istDaysUntil(ongoing.window.closes, now) : undefined;
    return { ...base, status: 'ongoing', window: ongoing.window, keyDate: ongoing.window.closes, daysLeft, closingSoon: daysLeft !== undefined && daysLeft <= CLOSING_SOON_DAYS, checkedOn: ongoing.window.checkedOn, sourceId: ongoing.window.sourceId, windows: ws };
  }
  const upcoming = pick('upcoming', (w) => istStartOfDay(w.opens!));
  if (upcoming) {
    return { ...base, status: 'upcoming', window: upcoming.window, keyDate: upcoming.window.opens, daysLeft: istDaysUntil(upcoming.window.opens!, now), checkedOn: upcoming.window.checkedOn, sourceId: upcoming.window.sourceId, windows: ws };
  }
  const stale = pool.find((x) => x.status === 'stale');
  if (stale) return { ...base, status: 'stale', window: stale.window, checkedOn: stale.window.checkedOn, sourceId: stale.window.sourceId, windows: ws };
  const closed = pick('closed', (w) => -istEndOfDay(w.closes!));
  if (closed) {
    const ago = -istDaysUntil(closed.window.closes!, now);
    return { ...base, status: 'closed', window: closed.window, keyDate: closed.window.closes, recentlyClosed: ago <= RECENTLY_CLOSED_DAYS, checkedOn: closed.window.checkedOn, sourceId: closed.window.sourceId, windows: ws };
  }
  const na = pool[0];
  return { ...base, status: 'not_announced', window: na?.window, checkedOn: na?.window.checkedOn ?? scheme.lastVerified, sourceId: na?.window.sourceId, windows: ws };
}

export const STATUS_ORDER: AppStatus[] = ['ongoing', 'upcoming', 'not_announced', 'stale', 'closed'];

/** Sort: ongoing by nearest deadline, upcoming by nearest opening, then the rest. */
export function compareByStatus(a: SchemeStatus, b: SchemeStatus): number {
  const oa = STATUS_ORDER.indexOf(a.status);
  const ob = STATUS_ORDER.indexOf(b.status);
  if (oa !== ob) return oa - ob;
  const da = a.daysLeft ?? (a.rolling ? 100000 : 99999);
  const db = b.daysLeft ?? (b.rolling ? 100000 : 99999);
  return da - db;
}
