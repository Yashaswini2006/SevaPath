// Application-status rules. Run: npx tsx tests/status.test.ts
import { SCHEME_MAP, SCHEMES } from '../shared/schemes';
import { schemeStatus, windowStatus, istEndOfDay, istStartOfDay, compareByStatus, FRESHNESS_DAYS } from '../shared/applicationStatus';
import type { Scheme } from '../shared/types';

let fail = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : ` — got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};
const at = (iso: string) => Date.parse(iso);
const csss = SCHEME_MAP['pm-usp-csss'];

// 1. Day boundaries (IST, closing date inclusive to 23:59:59)
eq('CSSS open at 30 Nov 23:59:59 IST', schemeStatus(csss, {}, istEndOfDay('2026-11-30')).status, 'ongoing');
eq('CSSS closed at 1 Dec 00:00:00 IST', schemeStatus(csss, {}, istStartOfDay('2026-12-01')).status, 'closed');
eq('Boundary independent of server timezone (30 Nov 20:00 UTC = 1 Dec 01:30 IST → closed)', schemeStatus(csss, {}, at('2026-11-30T20:00:00Z')).status, 'closed');
eq('Last day shows 0 days left', schemeStatus(csss, {}, at('2026-11-30T09:00:00+05:30')).daysLeft, 0);
eq('Closing-soon within 14 days', schemeStatus(csss, {}, at('2026-11-20T10:00:00+05:30')).closingSoon, true);
eq('Not closing-soon 30 days out', schemeStatus(csss, {}, at('2026-10-31T10:00:00+05:30')).closingSoon, false);

// 2. Today (4 Dec 2026): CSSS recently closed, unannounced items stay "not announced" (never guessed)
const today = at('2026-12-04T15:00:00+05:30');
eq('CSSS recently closed on 4 Dec', [schemeStatus(csss, {}, today).status, schemeStatus(csss, {}, today).recentlyClosed], ['closed', true]);
eq('Pragati has no official date → not_announced', schemeStatus(SCHEME_MAP['aicte-pragati-degree'], {}, today).status, 'not_announced');
eq('SSP has no official date → not_announced', schemeStatus(SCHEME_MAP['ka-ssp-postmatric'], { category: 'sc' }, today).status, 'not_announced');
eq('Vay Vandana rolling → ongoing, no deadline', [schemeStatus(SCHEME_MAP['ab-pmjay-vay-vandana'], {}, today).status, schemeStatus(SCHEME_MAP['ab-pmjay-vay-vandana'], {}, today).keyDate], ['ongoing', undefined]);

// 3. Fresh vs renewal: renewal window does not decide the headline status
eq('Headline uses the fresh window', schemeStatus(csss, {}, today).window?.round, 'fresh');

// 4. Department/category-specific windows
const ssp = SCHEME_MAP['ka-ssp-postmatric'];
eq('SC student sees only Social Welfare window', schemeStatus(ssp, { category: 'sc' }, today).windows.map((w) => w.window.id), ['sw']);
eq('General student sees general-category window', schemeStatus(ssp, { category: 'general' }, today).windows.map((w) => w.window.id), ['gen']);
eq('Unknown category sees all department windows', schemeStatus(ssp, {}, today).windows.length, 5);

// 5. Synthetic scheme: upcoming, ongoing per department, sorting
const fake: Scheme = JSON.parse(JSON.stringify(ssp));
fake.application.windows = [
  { id: 'a', label: 'SC', round: 'all', categories: ['sc'], opens: '2026-12-10', closes: '2027-01-31', checkedOn: '2026-12-04' },
  { id: 'b', label: 'OBC', round: 'all', categories: ['obc'], opens: '2026-11-01', closes: '2026-12-12', checkedOn: '2026-12-04' },
];
eq('SC window opening 10 Dec → upcoming', schemeStatus(fake, { category: 'sc' }, today).status, 'upcoming');
eq('Upcoming shows days until opening', schemeStatus(fake, { category: 'sc' }, today).daysLeft, 6);
eq('OBC window same scheme → ongoing (dates tied to department)', schemeStatus(fake, { category: 'obc' }, today).status, 'ongoing');
eq('Unknown category → ongoing wins over upcoming', schemeStatus(fake, {}, today).status, 'ongoing');
eq('Opening date without closing date → ongoing', windowStatus({ id: 'x', label: '', round: 'all', opens: '2026-12-01', checkedOn: '2026-12-04' }, today), 'ongoing');

// 6. Stale data: never show a confident status from old checks
const staleAt = at('2026-12-04T10:00:00+05:30') + (FRESHNESS_DAYS + 2) * 86400000;
eq('Old checks → stale (not closed/open)', schemeStatus(csss, {}, staleAt).status, 'stale');
eq('Rolling schemes also go stale', schemeStatus(SCHEME_MAP['apy'], {}, staleAt).status, 'stale');

// 7. Sorting: ongoing (nearest deadline) → upcoming → not announced → closed
const sorted = SCHEMES.map((s) => ({ id: s.id, st: schemeStatus(s, { category: 'obc' }, today) })).sort((a, b) => compareByStatus(a.st, b.st)).map((x) => x.st.status);
const order = ['ongoing', 'upcoming', 'not_announced', 'stale', 'closed'];
eq('Sorted by status order', sorted.every((s, i) => i === 0 || order.indexOf(sorted[i - 1]) <= order.indexOf(s)), true);

// 8. No scheme has a date without a source
const unsourced = SCHEMES.flatMap((s) => s.application.windows.filter((w) => (w.opens || w.closes) && !s.sources.some((src) => src.id === w.sourceId)).map((w) => `${s.id}/${w.id}`));
eq('Every stored date has an official source', unsourced, []);

console.log(fail ? `\n${fail} FAILURE(S)` : '\nAll status checks passed.');
process.exit(fail ? 1 : 0);
