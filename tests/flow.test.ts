// Simulates the assistant for the demo scenarios: parse → follow-up questions → buckets.
// Run: npx tsx tests/flow.test.ts
import { parseSituation } from '../shared/parser';
import { nextQuestion } from '../shared/questions';
import { evaluateAll } from '../shared/eligibility';
import { SCHEMES } from '../shared/schemes';
import type { Profile, ProfileField } from '../shared/types';

type Scenario = { name: string; text: string; answers: Partial<Record<ProfileField, any>>; expect: Record<string, string>; mustNotShow?: string[]; mustNotAsk?: string[] };

const scenarios: Scenario[] = [
  {
    name: 'Engineering student (Karnataka, girl)',
    text: "I'm a girl from Mysuru, Karnataka, in the first year of engineering. My family has a low annual income and I need financial help for my education.",
    answers: { age: 18, incomeBand: '2.5to4.5', aicteInstitution: 'yes', class12Top20: 'yes', regularCourse: 'yes', girlsLe2: 'yes', otherScholarship: 'no', category: 'skip', savingsAccount: 'yes', incomeTaxPayer: 'no', pregnancy: 'no' },
    expect: { 'aicte-pragati-degree': 'applicable', 'pm-usp-csss': 'applicable', 'ka-ssp-postmatric': 'needs_info' },
    mustNotShow: ['apy', 'ka-gruha-lakshmi'],
    mustNotAsk: ['savingsAccount', 'incomeTaxPayer', 'pregnancy'],
  },
  {
    name: 'Farmer with land (Hindi)',
    text: 'मैं कर्नाटक का 45 साल का किसान हूँ और मेरे पास 2 एकड़ जमीन है।',
    answers: { gender: 'male', incomeTaxPayer: 'no', excludedPost: 'no', incomeBand: 'lt1', bplCard: 'yes' },
    expect: { 'pm-kisan': 'applicable', apy: 'not_applicable' },
  },
  {
    name: 'Senior citizen 72 (Kannada)',
    text: 'ನನ್ನ ತಾಯಿಗೆ 72 ವರ್ಷ, ಕರ್ನಾಟಕದಲ್ಲಿ ವಾಸ, ನಮ್ಮ ಬಳಿ ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ ಇದೆ.',
    answers: { occupation: 'retired', gender: 'female', rationHead: 'no', incomeBand: 'lt1' },
    expect: { 'nsap-ignoaps': 'applicable', 'ab-pmjay-vay-vandana': 'applicable' },
  },
  {
    name: 'Pregnant homemaker',
    text: 'I am 26, pregnant with my first child, living in Bengaluru. I am a homemaker and the head of family on our ration card.',
    answers: { bplCard: 'yes', incomeTaxPayer: 'no', gstFiler: 'no', savingsAccount: 'yes', incomeBand: '1to2.5' },
    expect: { pmmvy: 'needs_info', 'ka-gruha-lakshmi': 'needs_info' },
    mustNotShow: ['pm-usp-csss'],
  },
  {
    name: 'Student from Tamil Nadu (state schemes must not appear)',
    text: 'I am a student from Chennai, Tamil Nadu doing engineering.',
    answers: { age: 19, gender: 'male', incomeBand: 'lt1', class12Top20: 'yes', regularCourse: 'yes', otherScholarship: 'no' },
    expect: { 'pm-usp-csss': 'applicable' },
    mustNotShow: ['apy', 'aicte-pragati-degree'],
  },
  {
    name: 'Diploma student (technical, girl) – degree-only scholarships must not appear',
    text: 'I am a girl doing a polytechnic diploma in Hubli, Karnataka and need help with fees.',
    answers: { age: 17, category: 'obc', incomeBand: 'lt1' },
    expect: { 'ka-ssp-postmatric': 'needs_info' },
    mustNotShow: ['aicte-pragati-degree', 'pm-usp-csss', 'apy'],
  },
  {
    name: 'General-category PUC student – SSP yes (some departments cover general), college scholarships no',
    text: 'I am a 2nd PUC student in Bengaluru looking for a scholarship.',
    answers: { age: 17, gender: 'male', category: 'general', incomeBand: '1to2.5' },
    expect: { 'ka-ssp-postmatric': 'needs_info' },
    mustNotShow: ['pm-usp-csss', 'aicte-pragati-degree'],
  },
  {
    name: 'Details given up front are never asked again',
    text: 'I am 19 years old, 2nd year B.E student at an AICTE approved college in Mysuru, Karnataka. SC category, family income 2 lakh per year. Need a scholarship.',
    answers: { gender: 'male', class12Top20: 'yes', regularCourse: 'yes', otherScholarship: 'no' },
    expect: { 'pm-usp-csss': 'applicable', 'ka-ssp-postmatric': 'needs_info' },
    mustNotAsk: ['age', 'yearOfStudy', 'educationLevel', 'courseType', 'category', 'incomeBand', 'state', 'occupation', 'need', 'aicteInstitution'],
  },
];

let failures = 0;
for (const sc of scenarios) {
  const parsed = parseSituation(sc.text);
  let profile: Profile = { ...parsed.patch };
  const asked: ProfileField[] = [];
  const order: string[] = [];
  for (let i = 0; i < 30; i++) {
    const f = nextQuestion(profile, asked, { askDisability: parsed.mentionsDisability });
    if (!f) break;
    order.push(f);
    asked.push(f);
    profile = { ...profile, [f]: f in sc.answers ? sc.answers[f] : 'skip' };
  }
  const evals = evaluateAll(SCHEMES, profile).filter((e) => e.relevant && e.focus && e.bucket !== 'not_applicable');
  for (const id of sc.mustNotShow ?? []) if (evals.some((e) => e.schemeId === id)) { failures++; console.log(`  ✗ irrelevant service shown: ${id}`); }
  for (const f of sc.mustNotAsk ?? []) if (order.includes(f)) { failures++; console.log(`  ✗ irrelevant question asked: ${f}`); }
  console.log(`\n▶ ${sc.name}\n  parsed: ${JSON.stringify(parsed.patch)}\n  asked (${order.length}): ${order.join(', ')}`);
  for (const e of evals) console.log(`  ${e.bucket.padEnd(15)} ${e.schemeId} (${e.met}/${e.total})`);
  for (const [id, b] of Object.entries(sc.expect)) {
    const got = evaluateAll(SCHEMES, profile).find((e) => e.schemeId === id)!;
    const ok = got.bucket === b && (b === 'not_applicable' || (got.relevant && got.focus));
    if (!ok) { failures++; console.log(`  ✗ expected ${id} → ${b}, got ${got.bucket} (relevant=${got.relevant})`); }
  }
  if (sc.name.includes('Tamil')) {
    const leaked = evals.filter((e) => SCHEMES.find((s) => s.id === e.schemeId)!.level === 'state');
    if (leaked.length) { failures++; console.log('  ✗ Karnataka schemes shown to Tamil Nadu resident:', leaked.map((e) => e.schemeId)); }
  }
}
// Engine safety checks
const reverifyOnly = evaluateAll(SCHEMES, { occupation: 'student', state: 'Karnataka', educationLevel: 'ug', category: 'sc', incomeBand: 'lt1' }).find((e) => e.schemeId === 'ka-ssp-postmatric')!;
if (reverifyOnly.bucket === 'applicable') { failures++; console.log('✗ unverified scheme marked applicable'); }
const straddle = evaluateAll(SCHEMES, { incomeBand: '4.5to8' }).find((e) => e.schemeId === 'pm-usp-csss')!;
if (straddle.criteria.find((c) => c.id === 'income')!.result !== 'unmet') { failures++; console.log('✗ income 4.5–8L should be unmet for ₹4.5L limit'); }
console.log(failures ? `\n${failures} FAILURE(S)` : '\nAll scenario checks passed.');
process.exit(failures ? 1 : 0);
