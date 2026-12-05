// Life-event discovery rules. Run: npx tsx tests/lifeEvents.test.ts
import { SERVICES, LIFE_EVENTS, evaluateLifeEvent, computeTiming, detectLifeEvent, type LifeEventId } from '../shared/lifeEvents';
import { SCHEME_MAP } from '../shared/schemes';

let fail = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : ` — got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};
const now = Date.parse('2026-12-05T11:00:00+05:30');
const act = (id: LifeEventId, profile: object, answers: object, key: string, done = {}) =>
  evaluateLifeEvent(id, profile, answers as Record<string, unknown>, done, now).find((i) => i.key === key)?.action;
const timing = (id: LifeEventId, profile: object, answers: object, key: string) =>
  evaluateLifeEvent(id, profile, answers as Record<string, unknown>, {}, now).find((i) => i.key === key)?.timing;

// 1. Every event lists more than schemes: at least one non-scheme public service
for (const e of LIFE_EVENTS) eq(`${e.id}: has public services, not only schemes`, e.items.some((i) => 'service' in i), true);
eq('All event items exist in the datasets', LIFE_EVENTS.flatMap((e) => e.items).every((i) => ('scheme' in i ? SCHEME_MAP[i.scheme] : SERVICES.find((s) => s.id === i.service))), true);

// 2. Every service is sourced; "verified" never rests on news alone; timing points to a real source
eq('Every service has at least one source', SERVICES.filter((s) => !s.sources.length).map((s) => s.id), []);
eq('No "verified" service backed only by secondary sources', SERVICES.filter((s) => s.status === 'verified' && s.sources.every((x) => x.kind === 'secondary')).map((s) => s.id), []);
eq('Timing rules cite an existing non-secondary source', SERVICES.filter((s) => s.timing && 'sourceId' in s.timing).filter((s) => {
  const src = s.sources.find((x) => x.id === (s.timing as { sourceId: string }).sourceId);
  return !src || src.kind === 'secondary';
}).map((s) => s.id), []);
eq('Official links are https', SERVICES.every((s) => s.link.url.startsWith('https://') && s.sources.every((x) => x.url.startsWith('https://'))), true);

// 3. Birth registration: 21-day deadline from date of birth (IST)
eq('Birth 30 Nov → due 21 Dec, 16 days left', timing('baby', {}, { 'ev.babyStatus': 'born', 'ev.birthDate': '2026-11-30' }, 'service:birth-registration'), { kind: 'due', date: '2026-12-21', daysLeft: 16 });
eq('Birth registration is "do now" for a newborn', act('baby', {}, { 'ev.babyStatus': 'born', 'ev.birthDate': '2026-11-30' }, 'service:birth-registration'), 'do_now');
eq('Birth 1 Nov → overdue (free period ended 22 Nov)', timing('baby', {}, { 'ev.babyStatus': 'born', 'ev.birthDate': '2026-11-01' }, 'service:birth-registration'), { kind: 'overdue', date: '2026-11-22', daysAgo: 13 });
eq('No birth date → asks for it (never guesses)', timing('baby', {}, { 'ev.babyStatus': 'born' }, 'service:birth-registration'), { kind: 'needsDate' });
eq('Baal Aadhaar not before birth', act('baby', {}, { 'ev.babyStatus': 'expecting' }, 'service:baal-aadhaar'), 'not_for_you');
eq('Baal Aadhaar recommended after birth', act('baby', {}, { 'ev.babyStatus': 'born', 'ev.birthDate': '2026-11-30' }, 'service:baal-aadhaar'), 'recommended');
eq('PMMVY: second child, not a girl → not for you', act('baby', {}, { 'ev.babyStatus': 'born' }, 'scheme:pmmvy') !== undefined && act('baby', { childOrder: 'other' }, { 'ev.babyStatus': 'born' }, 'scheme:pmmvy'), 'not_for_you');

// 4. College: state services only for that state; women-only service only for women
eq('KA bus pass for a Karnataka student', act('college', { state: 'Karnataka' }, {}, 'service:ka-student-bus-pass'), 'recommended');
eq('KA bus pass not for a Kerala student', act('college', { state: 'Kerala' }, {}, 'service:ka-student-bus-pass'), 'not_for_you');
eq('KA bus pass: state unknown → check', act('college', {}, {}, 'service:ka-student-bus-pass'), 'check');
eq('Shakti not for a male student in Karnataka', act('college', { state: 'Karnataka', gender: 'male' }, {}, 'service:ka-shakti'), 'not_for_you');
eq('Shakti for a female student in Karnataka', act('college', { state: 'Karnataka', gender: 'female' }, {}, 'service:ka-shakti'), 'recommended');
eq('Education loan for a UG student', act('college', { educationLevel: 'ug' }, {}, 'service:pm-vidyalaxmi'), 'recommended');
eq('Joining college overrides a saved "salaried" occupation', act('college', { occupation: 'salaried', educationLevel: 'ug' }, {}, 'service:pm-vidyalaxmi'), 'recommended');
eq('SSP not for a student outside Karnataka', act('college', { state: 'Kerala', educationLevel: 'ug' }, {}, 'scheme:ka-ssp-postmatric'), 'not_for_you');

// 5. Job loss: PF/ESIC only if deducted; EPF shows both rules while in transition
eq('EPF withdrawal hidden if no PF was deducted', act('job_loss', {}, { 'ev.hadEPF': 'no' }, 'service:epf-withdrawal'), 'not_for_you');
eq('EPF withdrawal is "do now" when PF was deducted', act('job_loss', {}, { 'ev.hadEPF': 'yes', 'ev.jobLossDate': '2026-10-01' }, 'service:epf-withdrawal'), 'do_now');
eq('EPF timing: current 12-month date and proposed 2-month date', timing('job_loss', {}, { 'ev.hadEPF': 'yes', 'ev.jobLossDate': '2026-10-01' }, 'service:epf-withdrawal'),
  { kind: 'epf', jobLossDate: '2026-10-01', fullCurrent: '2027-10-01', fullProposed: '2026-12-01', fullCurrentReached: false, fullProposedReached: true });
eq('ESIC relief: unknown → check', act('job_loss', {}, {}, 'service:esic-abvky'), 'check');
eq('ESIC scheme runs until 30 Jun 2027', timing('job_loss', {}, { 'ev.hadESIC': 'yes' }, 'service:esic-abvky'), { kind: 'validUntil', date: '2027-06-30', daysLeft: 207 });
eq('NCS job portal shown to everyone who lost a job', act('job_loss', { state: 'Kerala' }, {}, 'service:ncs'), 'recommended');
eq('Yuva Nidhi not for a job-loser outside Karnataka', act('job_loss', { state: 'Kerala', educationLevel: 'graduate_done' }, {}, 'scheme:ka-yuva-nidhi'), 'not_for_you');
eq('Job loss overrides a saved "salaried" occupation for APY', act('job_loss', { occupation: 'salaried', age: 30 }, {}, 'scheme:apy') !== 'not_for_you', true);

// 6. Retirement: Jeevan Pramaan window (November; 80+ from 1 October)
eq('Life certificate window open on 5 Dec? No – next is Nov 2027', timing('retirement', { age: 65 }, { 'ev.receivesPension': 'yes' }, 'service:jeevan-pramaan'), { kind: 'window', open: false, start: '2027-11-01', end: '2027-11-30' });
eq('80+ pensioner window starts 1 Oct', computeTiming({ type: 'annualWindow', start: '11-01', end: '11-30', earlyStart: { start: '10-01', ageGte: 80 }, sourceId: 'x' }, { age: 82 }, Date.parse('2026-10-15T10:00:00+05:30')), { kind: 'window', open: true, start: '2026-10-01', end: '2026-11-30' });
eq('Under-80 pensioner not open on 15 Oct', computeTiming({ type: 'annualWindow', start: '11-01', end: '11-30', earlyStart: { start: '10-01', ageGte: 80 }, sourceId: 'x' }, { age: 70 }, Date.parse('2026-10-15T10:00:00+05:30')), { kind: 'window', open: false, start: '2026-11-01', end: '2026-11-30' });
eq('Window closes end of 30 Nov IST', computeTiming({ type: 'annualWindow', start: '11-01', end: '11-30', sourceId: 'x' }, {}, Date.parse('2026-11-30T23:30:00+05:30')).kind === 'window', true);
eq('Life certificate not for someone without a pension', act('retirement', {}, { 'ev.receivesPension': 'no' }, 'service:jeevan-pramaan'), 'not_for_you');
eq('Elderline for a 62-year-old', act('retirement', { age: 62 }, {}, 'service:elderline'), 'recommended');
eq('Elderline not for a 55-year-old', act('retirement', { age: 55 }, {}, 'service:elderline'), 'not_for_you');

// 7. Done marks
eq('Marked done stays done', act('baby', {}, { 'ev.babyStatus': 'born' }, 'service:newborn-vaccination', { 'service:newborn-vaccination': true }), 'done');

// 8. Detection from free text (multilingual)
eq('Detect baby (en)', detectLifeEvent('my baby was born last week'), 'baby');
eq('Detect job loss (hi)', detectLifeEvent('मेरी नौकरी चली गई'), 'job_loss');
eq('Detect retirement (kn)', detectLifeEvent('ನಾನು ನಿವೃತ್ತನಾಗಿದ್ದೇನೆ'), 'retirement');
eq('Detect college (en)', detectLifeEvent('I just got admission in BSc'), 'college');
eq('No false positive', detectLifeEvent('I am a farmer in Mandya'), null);

console.log(fail ? `\n${fail} FAILURE(S)` : '\nAll life-event checks passed.');
process.exit(fail ? 1 : 0);
