import type { CategoryId, Profile, Rule, Source, VerificationStatus } from './types';
import { evaluateRule, evaluateScheme, isUnknown } from './eligibility';
import { SCHEME_MAP } from './schemes';
import { istToday, istDaysUntil } from './applicationStatus';

/**
 * Life-event based discovery.
 * A life event ("a child is born") maps to everything a citizen typically needs to do: registrations, ID,
 * health, transport, loans, employment and pension services, plus welfare schemes from the scheme dataset.
 *
 * Every public service below was checked by hand on 5 Dec 2026 against the sources listed with it.
 * Personalisation is deterministic: answers + rules + dates. No AI decides what applies.
 */

const CHECKED = '2026-12-05';

export type ServiceKind = 'registration' | 'id' | 'health' | 'transport' | 'loan' | 'employment' | 'pension' | 'helpline';

export type Timing =
  | { type: 'deadlineFromDate'; dateField: string; days: number; sourceId: string }
  | { type: 'epfUnemployment'; dateField: string }
  | { type: 'annualWindow'; start: string; end: string; earlyStart?: { start: string; ageGte: number }; sourceId: string }
  | { type: 'validUntil'; date: string; sourceId: string };

export interface PublicService {
  id: string;
  name: string;
  kind: ServiceKind;
  provider: string;
  level: 'central' | 'state';
  state?: string;
  category: CategoryId;
  summary: string;
  whenText: string;
  cost?: string;
  /** Shown when ANY rule is met. Absent = relevant to everyone in the event. */
  relevance?: Rule[];
  /** Every rule must not be clearly unmet. */
  requires?: Rule[];
  notForYou?: string;
  timing?: Timing;
  documents: { name: string; sourceId?: string; status: VerificationStatus }[];
  steps: string[];
  /** Official website. `linkByState` overrides it where a state runs its own portal. */
  link: { label: string; url: string };
  linkByState?: Record<string, { label: string; url: string }>;
  sources: Source[];
  status: VerificationStatus;
  note?: string;
  lastVerified: string;
}

// Rules may reference event answers ("ev.*") as well as profile fields.
const r = (field: string, op: 'eq' | 'neq' | 'in' | 'nin' | 'gte' | 'lte', value: unknown) => ({ field, op, value }) as unknown as Rule;

export const SERVICES: PublicService[] = [
  // ───────────── A child is born ─────────────
  {
    id: 'birth-registration',
    name: 'Birth registration and birth certificate',
    kind: 'registration',
    provider: 'Registrar of Births and Deaths (local body) · Civil Registration System, Office of the Registrar General of India',
    level: 'central',
    category: 'women',
    summary: 'Every birth must be registered. The birth certificate is the child’s first official record and is needed for Aadhaar, school admission and many services.',
    whenText: 'Within 21 days of birth (free). Later registration is still possible, with a late fee and extra steps.',
    cost: 'Free if reported within 21 days',
    timing: { type: 'deadlineFromDate', dateField: 'ev.birthDate', days: 21, sourceId: 'crs-faq' },
    documents: [],
    steps: [
      'Hospital births: the hospital reports the birth to the Registrar. Confirm with the hospital that it has been reported and ask when to collect the certificate.',
      'Home births: the head of the family reports the birth to the local Registrar (municipality, gram panchayat or the designated health/revenue official).',
      'In Karnataka, births are registered in eJanma.',
      'Check every spelling on the certificate before you leave. Corrections later take more time.',
    ],
    link: { label: 'Civil Registration System (crsorgi.gov.in)', url: 'https://crsorgi.gov.in/' },
    linkByState: { Karnataka: { label: 'Open eJanma (Karnataka)', url: 'https://www.ejanma.karnataka.gov.in/' } },
    sources: [
      { id: 'crs-faq', title: 'FAQ – Civil Registration System', publisher: 'Office of the Registrar General, India', url: 'https://dc.crsorgi.gov.in/assets/download/FAQ_of_CRS_Latest.pdf', kind: 'primary', supports: 'A normal period of 21 days from the date of occurrence is prescribed for reporting births.' },
      { id: 'crs-faq-delayed', title: 'CRS FAQ – delayed registration', publisher: 'Office of the Registrar General, India (Census)', url: 'https://new.census.gov.in/nada/index.php/catalog/42543/download/46169/CRS_FAQ.pdf', kind: 'primary', supports: 'Births not reported within 21 days can be registered any time under delayed-registration provisions, with the prescribed fee.' },
      { id: 'delhi-rbd-faq', title: 'Registration of Births & Deaths – FAQ', publisher: 'Directorate of Economics & Statistics, Govt of NCT of Delhi', url: 'https://des.delhi.gov.in/hi/node/6551', kind: 'primary', supports: 'Hospital births are reported by the head of the institution; home births by the head of the family, within 21 days.' },
      { id: 'vikaspedia-birth', title: 'Birth registration', publisher: 'Vikaspedia (Government of India, MeitY / C-DAC)', url: 'https://en.vikaspedia.in/viewcontent/social-welfare/important-documents-for-indian-citizens/birth-registration', kind: 'gov-hosted-copy', supports: 'Certificates are issued free for events reported within 21 days.' },
      { id: 'crs-portal', title: 'Civil Registration System', publisher: 'Office of the Registrar General, India', url: 'https://crsorgi.gov.in/', kind: 'official-portal', supports: 'National online system for registering births and deaths.' },
      { id: 'ejanma', title: 'eJanma – Births & Deaths, Karnataka', publisher: 'Government of Karnataka (listed by Mandya district administration)', url: 'https://www.ejanma.karnataka.gov.in/', kind: 'official-portal', supports: 'Karnataka’s birth and death registration system.' },
    ],
    status: 'verified',
    note: 'Late-fee amounts are set by each state and are not shown here.',
    lastVerified: CHECKED,
  },
  {
    id: 'newborn-vaccination',
    name: 'Newborn vaccination and U-WIN vaccination record',
    kind: 'health',
    provider: 'Ministry of Health and Family Welfare – Universal Immunization Programme (UIP)',
    level: 'central',
    category: 'healthcare',
    summary: 'Free vaccines for children under the Universal Immunization Programme. U-WIN keeps a digital record of every dose and sends reminders.',
    whenText: 'Birth-dose vaccines are given at birth, in the hospital. Later doses follow the schedule on the Mother and Child Protection (MCP) card.',
    cost: 'Free at government vaccination centres',
    documents: [],
    steps: [
      'Ask the hospital which birth-dose vaccines were given and make sure they are written on the MCP card.',
      'Register the child on the U-WIN portal or app (or ask the ANM / health worker to do it) so every dose is recorded.',
      'Keep the MCP card safe and follow the next due dates. Download the QR-based e-vaccination certificate from U-WIN when needed.',
    ],
    link: { label: 'About U-WIN (india.gov.in)', url: 'https://www.india.gov.in/website-u-win-platform' },
    sources: [
      { id: 'uwin-mohfw', title: 'Update on U-WIN portal (29 Nov 2024)', publisher: 'Ministry of Health and Family Welfare', url: 'https://mohfw.gov.in/press-info/7896', kind: 'primary', supports: 'U-WIN digitises all vaccinations under the UIP for pregnant women and children from birth to 16 years.' },
      { id: 'uwin-vikaspedia', title: 'U-WIN portal', publisher: 'Vikaspedia (Government of India, MeitY / C-DAC)', url: 'https://en.vikaspedia.in/viewcontent/health/health-care-innovations/u-win-portal?lgn=en', kind: 'gov-hosted-copy', supports: 'Self-registration by citizens; vaccines against 12 diseases; search for nearest vaccination centre.' },
      { id: 'gavi-birthdose', title: 'Birth-dose vaccination in Uttar Pradesh', publisher: 'Gavi (international vaccine alliance, not a government source)', url: 'https://www.gavi.org/vaccineswork/how-uttar-pradeshs-health-system-making-sure-babies-born-private-facilities-get', kind: 'secondary', supports: 'Under UIP every newborn should receive BCG, OPV-0 and the Hepatitis B birth dose.' },
    ],
    status: 'verified',
    note: 'SevaPath does not give medical advice. Follow the schedule given by your health worker.',
    lastVerified: CHECKED,
  },
  {
    id: 'baal-aadhaar',
    name: 'Baal Aadhaar (Aadhaar for a child under 5)',
    kind: 'id',
    provider: 'Unique Identification Authority of India (UIDAI)',
    level: 'central',
    category: 'women',
    summary: 'Aadhaar for young children. No fingerprints or iris scan are taken below age 5; a parent’s Aadhaar is used to authenticate.',
    whenText: 'After you have the birth certificate. Biometrics must be updated when the child turns 5.',
    relevance: [r('ev.babyStatus', 'eq', 'born')],
    notForYou: 'You can apply only after the baby is born and has a birth certificate.',
    documents: [
      { name: 'Child’s birth certificate (mandatory for children born after 1 Oct 2023)', sourceId: 'uidai-child', status: 'verified' },
      { name: 'Aadhaar of one parent', sourceId: 'vikaspedia-baal', status: 'verified' },
    ],
    steps: [
      'Get the birth certificate first.',
      'Visit an Aadhaar enrolment centre with the child and one parent (you can book an appointment on the UIDAI website).',
      'The parent authenticates with their own Aadhaar; only the child’s photo is taken.',
      'Keep the enrolment slip to track the Baal Aadhaar.',
    ],
    link: { label: 'UIDAI – enrolling children', url: 'https://uidai.gov.in/en/299-english-uk/faqs/enrolment-update/enrolling-children/12811-what-is-the-enrolment-procedure-for-children-below-the-age-of-5-years.html' },
    sources: [
      { id: 'uidai-child', title: 'Enrolment procedure for children below 5 years', publisher: 'UIDAI', url: 'https://uidai.gov.in/en/299-english-uk/faqs/enrolment-update/enrolling-children/12811-what-is-the-enrolment-procedure-for-children-below-the-age-of-5-years.html', kind: 'primary', supports: 'Birth certificate is mandatory for a child born after 01-10-2023.' },
      { id: 'vikaspedia-baal', title: 'Bal Aadhaar', publisher: 'Vikaspedia (Government of India, MeitY / C-DAC)', url: 'https://en.vikaspedia.in/viewcontent/e-governance/online-citizen-services/government-to-citizen-services-g2c/all-about-aadhaar/bal-aadhaar', kind: 'gov-hosted-copy', supports: 'Aadhaar authentication by one parent is required; biometrics of children below 5 are not captured.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },

  // ───────────── A student joins college ─────────────
  {
    id: 'ka-student-bus-pass',
    name: 'Free student bus pass (Karnataka)',
    kind: 'transport',
    provider: 'KSRTC and other Karnataka state transport corporations, via Seva Sindhu',
    level: 'state',
    state: 'Karnataka',
    category: 'education',
    summary: 'Free bus passes for students in Karnataka, from school up to postgraduate level, for travel to their institution.',
    whenText: 'At the start of each academic year. Passes for 2026-27 are being issued.',
    cost: 'Free (Seva Sindhu has no application fee; cyber centres may charge a service fee)',
    requires: [r('state', 'eq', 'Karnataka')],
    notForYou: 'This pass is for students in Karnataka. Check your own state’s transport corporation.',
    documents: [],
    steps: [
      'Apply online on Seva Sindhu (Student Bus Pass).',
      'Choose the pass-issuing counter nearest to you while applying.',
      'Collect the pass from that counter after approval.',
    ],
    link: { label: 'Open Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in/' },
    sources: [
      { id: 'ka-buspass-vikaspedia', title: 'Free bus pass scheme for students in Karnataka', publisher: 'Vikaspedia (Government of India, MeitY / C-DAC)', url: 'https://en.vikaspedia.in/viewcontent/schemesall/state-specific-schemes/welfare-schemes-of-karnataka/free-bus-pass-scheme-for-students-in-karnataka?lgn=en', kind: 'gov-hosted-copy', supports: 'Administered by KSRTC; apply online through Seva Sindhu; 123 pass-issuing counters for 2026-27.' },
      { id: 'ka-buspass-southfirst', title: 'KSRTC begins issuing free bus passes (June 2026)', publisher: 'The South First (news, not a government source)', url: 'https://thesouthfirst.com/karnataka/from-school-to-pg-level-ksrtc-begins-issuing-free-bus-passes-refunds-for-paid-passes/', kind: 'secondary', supports: 'Free travel extended from school to postgraduate level for 2026-27, from 12 June.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },
  {
    id: 'ka-shakti',
    name: 'Shakti – free bus travel for women (Karnataka)',
    kind: 'transport',
    provider: 'Transport Department, Government of Karnataka',
    level: 'state',
    state: 'Karnataka',
    category: 'women',
    summary: 'Free travel for women and girl students on non-premium state-run buses within Karnataka.',
    whenText: 'Any time. Show a valid government photo ID with a Karnataka address when travelling.',
    cost: 'Free',
    relevance: [r('gender', 'eq', 'female')],
    requires: [r('state', 'eq', 'Karnataka'), r('gender', 'eq', 'female')],
    notForYou: 'Shakti is for women with Karnataka domicile.',
    documents: [],
    steps: [
      'Carry a valid government photo ID with a Karnataka address when you travel.',
      'Premium services (for example Airavat, Vajra, Flybus) are not covered.',
      'Smart cards for Shakti have been announced; check Seva Sindhu for whether you need one now.',
    ],
    link: { label: 'Open Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in/' },
    sources: [
      { id: 'shakti-dh', title: 'Guidelines released for free travel bus scheme for women', publisher: 'Deccan Herald (news report on the government order, not a government source)', url: 'https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fguidelines-released-for-free-travel-bus-scheme-for-women-in-karnataka-1225093.html', kind: 'secondary', supports: 'Covers women with Karnataka domicile; girl students included.' },
      { id: 'shakti-goodreturns', title: 'Shakti scheme update: smart cards', publisher: 'Goodreturns (news, not a government source)', url: 'https://www.goodreturns.in/news/karnataka-shakti-scheme-goes-digital-smart-cards-for-free-bus-travel-soon-check-benefits-seva-si-1500631.html', kind: 'secondary', supports: 'NCMC-based Shakti smart cards proposed; apply through Seva Sindhu when rolled out.' },
    ],
    status: 'reverify',
    note: 'Only news reports of the government order were found, so details are marked for re-verification.',
    lastVerified: CHECKED,
  },
  {
    id: 'pm-vidyalaxmi',
    name: 'PM-Vidyalaxmi education loan',
    kind: 'loan',
    provider: 'Department of Higher Education, Ministry of Education (through banks)',
    level: 'central',
    category: 'education',
    summary: 'Collateral-free and guarantor-free education loans for students admitted on merit to designated Quality Higher Educational Institutions (QHEIs), with interest support for lower-income families.',
    whenText: 'After you get admission to a listed institution, before fees are due.',
    relevance: [r('educationLevel', 'in', ['ug', 'pg', 'diploma'])],
    requires: [r('occupation', 'eq', 'student')],
    notForYou: 'For students admitted to a listed higher-education institution.',
    documents: [],
    steps: [
      'Check whether your institution is on the QHEI list (about 1,425 institutions as of July 2026).',
      'Apply through the PM-Vidyalaxmi portal, which routes the application to banks.',
      'If family income is up to ₹8 lakh, ask for the 3% interest subvention; up to ₹4.5 lakh in technical/professional courses, full interest subvention applies under PM-USP CSIS.',
    ],
    link: { label: 'PM-Vidyalaxmi on myScheme', url: 'https://www.myscheme.gov.in/schemes/pmvs' },
    sources: [
      { id: 'pmvl-guidelines', title: 'PM-Vidyalaxmi Scheme Guidelines', publisher: 'Department of Higher Education, Ministry of Education', url: 'https://education.gov.in/sites/upload_files/mhrd/files/document-reports/PM_Vidyalaxmi_Scheme_Guidelines.pdf', kind: 'primary', supports: 'Collateral-free, guarantor-free loans; 3% interest subvention up to ₹10 lakh (income up to ₹8 lakh); 100% subvention under PM-USP CSIS up to ₹4.5 lakh for technical/professional courses.' },
      { id: 'pmvl-pib', title: 'PM-Vidyalaxmi backgrounder (July 2026)', publisher: 'Press Information Bureau', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc2026729936401.pdf', kind: 'primary', supports: 'Loans for students admitted on merit to designated QHEIs; currently 1,425 QHEIs.' },
      { id: 'pmvl-myscheme', title: 'PM-Vidyalaxmi', publisher: 'myScheme, Government of India', url: 'https://www.myscheme.gov.in/schemes/pmvs', kind: 'official-listing', supports: 'Scheme listing and application guidance.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },

  // ───────────── A person loses a job ─────────────
  {
    id: 'ncs',
    name: 'National Career Service (job search and career counselling)',
    kind: 'employment',
    provider: 'Ministry of Labour and Employment',
    level: 'central',
    category: 'employment',
    summary: 'The government’s free job portal: search public and private jobs, job fairs, counselling and training information. Employment exchanges now work as career centres.',
    whenText: 'As soon as you start looking for work.',
    cost: 'Free – no fee at any stage',
    documents: [{ name: 'Mobile number and an ID (Aadhaar-based registration)', sourceId: 'ncs-brochure', status: 'verified' }],
    steps: ['Register as a job seeker on ncs.gov.in (or at a Career Centre / Common Service Centre).', 'Complete your profile with education and skills.', 'Apply for jobs and check job-fair dates. Never pay anyone for an NCS job.'],
    link: { label: 'Open ncs.gov.in', url: 'https://www.ncs.gov.in/' },
    sources: [
      { id: 'ncs-brochure', title: 'National Career Service brochure', publisher: 'Ministry of Labour and Employment', url: 'https://labour.gov.in/sites/default/files/55ae221915352NCSBrochure.pdf', kind: 'primary', supports: 'Links job-seekers, employers and counsellors through Aadhaar-based authentication; registration is online and free; CSCs as access points.' },
      { id: 'ncs-labour', title: 'National Career Service', publisher: 'Ministry of Labour and Employment', url: 'https://labour.gov.in/ncs', kind: 'primary', supports: 'National ICT portal www.ncs.gov.in; career centres and job fairs.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },
  {
    id: 'epf-withdrawal',
    name: 'Withdraw your Provident Fund (EPF) after job loss',
    kind: 'pension',
    provider: 'Employees’ Provident Fund Organisation (EPFO)',
    level: 'central',
    category: 'employment',
    summary: 'If you were an EPF member, you can withdraw part of your PF balance when unemployed, and the rest after a waiting period.',
    whenText: 'Part immediately; the rest after a waiting period (the rule is changing – see below).',
    relevance: [r('ev.hadEPF', 'eq', 'yes')],
    requires: [r('ev.hadEPF', 'neq', 'no')],
    notForYou: 'Only for people whose employer deducted EPF (you have a UAN).',
    timing: { type: 'epfUnemployment', dateField: 'ev.jobLossDate' },
    documents: [],
    steps: [
      'Log in to the EPFO member portal with your UAN and check that Aadhaar, bank and KYC are verified.',
      'Submit the claim online; the date you left the job must be updated by your employer.',
      'Think before withdrawing everything: your PF is also your retirement savings.',
    ],
    link: { label: 'Open epfindia.gov.in', url: 'https://www.epfindia.gov.in/' },
    sources: [
      { id: 'epf-oct2025', title: 'MoL&E emphasises benefits of EPFO reforms (15 Oct 2025)', publisher: 'EPFO / Ministry of Labour and Employment', url: 'https://www.epfindia.gov.in/site_docs/PDFs/EPFO_PRESS_RELEASES/PressBrief_MOL&EEmphasizesBenefitsOfEPFOReforms_15102025.pdf', kind: 'primary', supports: 'On unemployment, 75% of the PF balance can be withdrawn immediately; the remaining 25% after one year.' },
      { id: 'epf-nov2026', title: 'EPFO approves systematic withdrawal plan (CBT, 19 Nov 2026)', publisher: 'Moneylife (news, not a government source)', url: 'https://www.moneylife.in/article/epfo-approves-systematic-withdrawal-plan-allowing-retirees-to-draw-pf-savings-in-instalments/82248.html', kind: 'secondary', supports: 'CBT approved cutting the wait for final settlement after unemployment from 12 months to two months.' },
      { id: 'epf-gazette', title: 'EPF 90% withdrawal and 2-month final settlement: approved', publisher: 'Kustodian (non-government explainer)', url: 'https://kustodian.life/provident-fund/epfo-latest-news/epf-90-percent-withdrawal-approved', kind: 'secondary', supports: 'The changes start only from the date in a Gazette notification; none had been announced.' },
    ],
    status: 'reverify',
    note: 'Rule in transition: a shorter 2-month wait was approved on 19 Nov 2026 but applies only once notified. SevaPath shows both and does not pick one.',
    lastVerified: CHECKED,
  },
  {
    id: 'esic-abvky',
    name: 'Atal Beemit Vyakti Kalyan Yojana – ESIC unemployment allowance',
    kind: 'employment',
    provider: 'Employees’ State Insurance Corporation (ESIC)',
    level: 'central',
    category: 'employment',
    summary: 'Cash relief for workers insured under ESI who become unemployed. It is separate from PF.',
    whenText: 'After you become unemployed. The scheme currently runs until 30 June 2027.',
    relevance: [r('ev.hadESIC', 'eq', 'yes')],
    requires: [r('ev.hadESIC', 'neq', 'no')],
    notForYou: 'Only for workers who were insured under ESI (ESIC was deducted from salary).',
    timing: { type: 'validUntil', date: '2027-06-30', sourceId: 'abvky-air' },
    documents: [],
    steps: ['Ask your ESIC branch office, or check esic.gov.in, for the conditions and how to claim.'],
    link: { label: 'Open esic.gov.in', url: 'https://www.esic.gov.in/' },
    sources: [
      { id: 'abvky-air', title: 'Union Minister chairs 198th ESIC meeting (1 July 2026)', publisher: 'All India Radio News (Prasar Bharati)', url: 'https://newsonair.gov.in/union-minister-dr-mansukh-mandaviya-chairs-198th-esic-meeting-in-new-delhi/', kind: 'primary', supports: 'ABVKY, the unemployment allowance scheme for insured persons, extended till 30 June 2027.' },
      { id: 'abvky-pib2024', title: 'ESIC extends ABVKY (2024)', publisher: 'Press Information Bureau (via labour.gov.in)', url: 'https://labour.gov.in/sites/default/files/pib2063239.pdf', kind: 'primary', supports: 'Scheme provides relief to insured persons rendered unemployed.' },
    ],
    status: 'verified',
    note: 'Benefit amount and detailed conditions were not verified; ask your ESIC branch.',
    lastVerified: CHECKED,
  },

  // ───────────── Retirement ─────────────
  {
    id: 'eps-pension-claim',
    name: 'Claim your EPS pension (Form 10D)',
    kind: 'pension',
    provider: 'Employees’ Provident Fund Organisation (EPFO)',
    level: 'central',
    category: 'senior',
    summary: 'If you worked in an EPF-covered job, the Employees’ Pension Scheme (EPS-95) can pay a monthly pension after retirement.',
    whenText: 'On retirement. Confirm the age and service conditions with EPFO.',
    relevance: [r('ev.hadEPF', 'eq', 'yes')],
    requires: [r('ev.hadEPF', 'neq', 'no')],
    notForYou: 'Only for people who were members of EPF/EPS through an employer.',
    documents: [{ name: 'Form 10D', sourceId: 'form10d', status: 'verified' }],
    steps: [
      'Log in to the EPFO member portal with your UAN and check KYC.',
      'Submit Form 10D (pension claim) online, or offline through your last employer / EPFO regional office.',
    ],
    link: { label: 'Download Form 10D (EPFO)', url: 'https://www.epfindia.gov.in/site_docs/PDFs/Downloads_PDFs/Form10D.pdf' },
    sources: [
      { id: 'form10d', title: 'Form 10D – EPS pension claim', publisher: 'EPFO', url: 'https://www.epfindia.gov.in/site_docs/PDFs/Downloads_PDFs/Form10D.pdf', kind: 'primary', supports: 'Official pension claim form.' },
      { id: 'eps-bt', title: 'I’m 58 and need pension income – how to claim EPS', publisher: 'Business Today (news, not a government source)', url: 'https://www.businesstoday.in/personal-finance/retirement-planning/story/im-58-and-need-pension-income-i-want-to-know-how-can-i-claim-eps-from-epfo-441564-2024-08-15', kind: 'secondary', supports: 'Form 10D can be submitted online from the unified portal; bank account must be linked with UAN.' },
    ],
    status: 'reverify',
    note: 'Age and service conditions were found only in non-government guides, so they are marked for re-verification.',
    lastVerified: CHECKED,
  },
  {
    id: 'jeevan-pramaan',
    name: 'Annual life certificate (Jeevan Pramaan)',
    kind: 'pension',
    provider: 'Department of Pension & Pensioners’ Welfare / your pension disbursing agency',
    level: 'central',
    category: 'senior',
    summary: 'Pensioners must prove every year that they are alive to keep receiving pension. Jeevan Pramaan does this digitally with Aadhaar (including face authentication on a phone).',
    whenText: 'Every November. Pensioners aged 80 and above can submit from 1 October.',
    relevance: [r('ev.receivesPension', 'eq', 'yes')],
    requires: [r('ev.receivesPension', 'neq', 'no')],
    notForYou: 'Only for people who already receive a pension.',
    timing: { type: 'annualWindow', start: '11-01', end: '11-30', earlyStart: { start: '10-01', ageGte: 80 }, sourceId: 'dlc-uidai' },
    documents: [
      { name: 'Aadhaar', status: 'verified', sourceId: 'dlc-uidai' },
    ],
    steps: ['Submit it digitally with Aadhaar on jeevanpramaan.gov.in.'],
    link: { label: 'Open jeevanpramaan.gov.in', url: 'https://jeevanpramaan.gov.in/' },
    sources: [
      { id: 'dlc-uidai', title: 'FAQs – Digital Life Certificate', publisher: 'UIDAI', url: 'https://www.uidai.gov.in/images/FAQs_Digital_Life_Certificate.pdf', kind: 'primary', supports: 'Life certificate to be submitted in November every year; pensioners aged 80 and above from 1 October.' },
      { id: 'dlc-dot', title: 'DoP&PW OM on face authentication for super-senior pensioners', publisher: 'Department of Telecommunications (circulating DoP&PW OM)', url: 'https://dotws.cdot.in/sites/default/files/DoT%20OM%20dated.pdf', kind: 'primary', supports: 'Digital life certificate through face authentication for pensioners aged 80+ from 1 October every year.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },
  {
    id: 'rashtriya-vayoshri',
    name: 'Rashtriya Vayoshri Yojana – free aids for senior citizens',
    kind: 'health',
    provider: 'Ministry of Social Justice and Empowerment (implemented with ALIMCO)',
    level: 'central',
    category: 'senior',
    summary: 'Free physical aids and assisted-living devices (such as walking sticks, hearing aids, spectacles, dentures) for senior citizens with age-related disabilities.',
    whenText: 'Any time; devices are distributed through assessment camps.',
    cost: 'Free',
    requires: [r('age', 'gte', 60)],
    notForYou: 'For senior citizens aged 60 and above.',
    documents: [
      { name: 'BPL card, or income certificate showing monthly income up to ₹15,000', sourceId: 'rvy-adip', status: 'verified' },
    ],
    steps: ['Ask at your district social welfare office or a Common Service Centre about the next assessment camp.', 'Attend the camp for assessment; devices are handed over at a later distribution camp.'],
    link: { label: 'Rashtriya Vayoshri Yojana (india.gov.in)', url: 'https://www.india.gov.in/spotlight/rashtriya-vayoshri-yojana' },
    sources: [
      { id: 'rvy-india', title: 'Rashtriya Vayoshri Yojana', publisher: 'National Portal of India', url: 'https://www.india.gov.in/spotlight/rashtriya-vayoshri-yojana', kind: 'primary', supports: 'Scheme for BPL senior citizens; valid BPL card required for full benefits.' },
      { id: 'rvy-adip', title: 'FAQ – ADIP and Rashtriya Vayoshri Yojana', publisher: 'Department of Empowerment of Persons with Disabilities', url: 'https://adip.depwd.gov.in/files/FAQ_English.pdf', kind: 'primary', supports: 'Senior citizens other than BPL with monthly income up to ₹15,000 are also eligible; income certificate, BPL card or MGNREGA card accepted.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },
  {
    id: 'elderline',
    name: 'Elderline 14567 – national helpline for senior citizens',
    kind: 'helpline',
    provider: 'Ministry of Social Justice and Empowerment',
    level: 'central',
    category: 'senior',
    summary: 'A toll-free helpline that gives senior citizens information, guidance, emotional support and help with problems. It coordinates services and referrals.',
    whenText: 'Any time you need help or information.',
    cost: 'Toll-free: 14567',
    requires: [r('age', 'gte', 60)],
    notForYou: 'For senior citizens (60+) and their families.',
    documents: [],
    steps: ['Dial 14567 from any phone.', 'The helpline does not give money directly; it connects you to the right service.'],
    link: { label: 'PIB: Elderline 14567', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163' },
    sources: [
      { id: 'elderline-pib', title: 'ELDERLINE 14567 provides information, guidance and support', publisher: 'Press Information Bureau (Ministry of Social Justice & Empowerment)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163', kind: 'primary', supports: 'Toll-free 14567; information, guidance, emotional support; coordinates services and referrals; no direct financial assistance.' },
    ],
    status: 'verified',
    lastVerified: CHECKED,
  },
];

/** The official link to show: the citizen's state portal where one exists, otherwise the national one. */
export function serviceLink(s: PublicService, state?: string) {
  return (state && s.linkByState?.[state]) || s.link;
}

export const SERVICE_MAP: Record<string, PublicService> = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

// ───────────── Life events ─────────────

export type LifeEventId = 'baby' | 'college' | 'job_loss' | 'retirement';

export interface EventQuestion {
  key: string; // profile field, or "ev.<name>" for an event-only answer
  kind: 'choice' | 'date' | 'number' | 'state';
  options?: string[];
  showIf?: (ctx: Record<string, unknown>) => boolean;
}

export interface LifeEvent {
  id: LifeEventId;
  questions: EventQuestion[];
  items: ({ service: string } | { scheme: string })[];
}

export const LIFE_EVENTS: LifeEvent[] = [
  {
    id: 'baby',
    questions: [
      { key: 'ev.babyStatus', kind: 'choice', options: ['expecting', 'born'] },
      { key: 'ev.birthDate', kind: 'date', showIf: (c) => c['ev.babyStatus'] === 'born' },
      { key: 'ev.birthPlace', kind: 'choice', options: ['hospital', 'home'], showIf: (c) => c['ev.babyStatus'] === 'born' },
      { key: 'state', kind: 'state' },
      { key: 'childOrder', kind: 'choice', options: ['first', 'second_girl', 'other'] },
      { key: 'bplCard', kind: 'choice', options: ['yes', 'no'] },
    ],
    items: [{ service: 'birth-registration' }, { service: 'newborn-vaccination' }, { service: 'baal-aadhaar' }, { scheme: 'pmmvy' }],
  },
  {
    id: 'college',
    questions: [
      { key: 'state', kind: 'state' },
      { key: 'gender', kind: 'choice', options: ['female', 'male', 'other'] },
      { key: 'educationLevel', kind: 'choice', options: ['class12', 'diploma', 'ug', 'pg'] },
      { key: 'courseType', kind: 'choice', options: ['technical', 'general', 'medical', 'other'] },
      { key: 'incomeBand', kind: 'choice', options: ['lt1', '1to2.5', '2.5to4.5', '4.5to8', 'gt8'] },
      // Only Karnataka's SSP uses category, so it is not asked elsewhere.
      { key: 'category', kind: 'choice', options: ['sc', 'st', 'obc', 'general', 'minority'], showIf: (c) => c['state'] === 'Karnataka' },
    ],
    items: [{ scheme: 'pm-usp-csss' }, { scheme: 'aicte-pragati-degree' }, { scheme: 'ka-ssp-postmatric' }, { service: 'ka-student-bus-pass' }, { service: 'ka-shakti' }, { service: 'pm-vidyalaxmi' }],
  },
  {
    id: 'job_loss',
    questions: [
      { key: 'ev.jobLossDate', kind: 'date' },
      { key: 'ev.hadEPF', kind: 'choice', options: ['yes', 'no'] },
      { key: 'ev.hadESIC', kind: 'choice', options: ['yes', 'no'] },
      { key: 'state', kind: 'state' },
      { key: 'age', kind: 'number' },
      // Only Karnataka's Yuva Nidhi depends on qualification.
      { key: 'educationLevel', kind: 'choice', options: ['graduate_done', 'diploma_done', 'none'], showIf: (c) => c['state'] === 'Karnataka' },
    ],
    items: [{ service: 'ncs' }, { service: 'epf-withdrawal' }, { service: 'esic-abvky' }, { scheme: 'ka-yuva-nidhi' }, { scheme: 'apy' }],
  },
  {
    id: 'retirement',
    questions: [
      { key: 'age', kind: 'number' },
      { key: 'ev.hadEPF', kind: 'choice', options: ['yes', 'no'] },
      { key: 'ev.receivesPension', kind: 'choice', options: ['yes', 'no'] },
      { key: 'bplCard', kind: 'choice', options: ['yes', 'no'] },
    ],
    items: [{ service: 'eps-pension-claim' }, { service: 'jeevan-pramaan' }, { scheme: 'nsap-ignoaps' }, { scheme: 'ab-pmjay-vay-vandana' }, { service: 'rashtriya-vayoshri' }, { service: 'elderline' }],
  },
];

export const LIFE_EVENT_MAP = Object.fromEntries(LIFE_EVENTS.map((e) => [e.id, e])) as Record<LifeEventId, LifeEvent>;

/**
 * Facts implied by choosing an event. `force` facts describe the event itself (someone who lost a job is
 * unemployed now, whatever their saved profile says); `fill` facts are used only when the citizen has not said.
 */
export function eventDefaults(id: LifeEventId, answers: Record<string, unknown>): { force: Profile; fill: Profile } {
  if (id === 'college') return { force: { occupation: 'student' }, fill: {} };
  if (id === 'job_loss') return { force: { occupation: 'unemployed' }, fill: {} };
  if (id === 'retirement') return { force: { occupation: 'retired' }, fill: {} };
  if (id === 'baby') {
    const st = answers['ev.babyStatus'];
    return { force: st === 'born' ? { pregnancy: 'recent_birth' } : st === 'expecting' ? { pregnancy: 'pregnant' } : {}, fill: {} };
  }
  return { force: {}, fill: {} };
}

/** The profile the rules see for this event. */
export function eventProfile(id: LifeEventId, profile: Profile, answers: Record<string, unknown>): Profile {
  const { force, fill } = eventDefaults(id, answers);
  const known = Object.fromEntries(Object.entries(profile).filter(([, v]) => !isUnknown(v)));
  return { ...fill, ...known, ...force } as Profile;
}

// ───────────── Engine ─────────────

export type ItemAction = 'do_now' | 'recommended' | 'check' | 'not_for_you' | 'done';

export type TimingResult =
  | { kind: 'due'; date: string; daysLeft: number }
  | { kind: 'overdue'; date: string; daysAgo: number }
  | { kind: 'needsDate' }
  | { kind: 'epf'; jobLossDate: string; fullCurrent: string; fullProposed: string; fullCurrentReached: boolean; fullProposedReached: boolean }
  | { kind: 'window'; open: boolean; start: string; end: string }
  | { kind: 'validUntil'; date: string; daysLeft: number };

export interface EventItemResult {
  key: string; // "service:<id>" or "scheme:<id>"
  service?: PublicService;
  schemeId?: string;
  action: ItemAction;
  timing?: TimingResult;
  missing: string[]; // answer keys that would decide this item
}

function addDays(date: string, days: number): string {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function addMonths(date: string, months: number): string {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function computeTiming(t: Timing, ctx: Record<string, unknown>, now = Date.now()): TimingResult {
  const today = istToday(now);
  if (t.type === 'deadlineFromDate') {
    const base = ctx[t.dateField];
    if (typeof base !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(base)) return { kind: 'needsDate' };
    const due = addDays(base, t.days);
    const left = istDaysUntil(due, now);
    return left >= 0 ? { kind: 'due', date: due, daysLeft: left } : { kind: 'overdue', date: due, daysAgo: -left };
  }
  if (t.type === 'epfUnemployment') {
    const base = ctx[t.dateField];
    if (typeof base !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(base)) return { kind: 'needsDate' };
    const fullCurrent = addMonths(base, 12);
    const fullProposed = addMonths(base, 2);
    return { kind: 'epf', jobLossDate: base, fullCurrent, fullProposed, fullCurrentReached: istDaysUntil(fullCurrent, now) <= 0, fullProposedReached: istDaysUntil(fullProposed, now) <= 0 };
  }
  if (t.type === 'annualWindow') {
    const age = Number(ctx['age']);
    const startMD = t.earlyStart && age >= t.earlyStart.ageGte ? t.earlyStart.start : t.start;
    const year = Number(today.slice(0, 4));
    let start = `${year}-${startMD}`;
    let end = `${year}-${t.end}`;
    if (istDaysUntil(end, now) < 0) {
      start = `${year + 1}-${startMD}`;
      end = `${year + 1}-${t.end}`;
    }
    const open = istDaysUntil(start, now) <= 0 && istDaysUntil(end, now) >= 0;
    return { kind: 'window', open, start, end };
  }
  return { kind: 'validUntil', date: t.date, daysLeft: istDaysUntil(t.date, now) };
}

const DUE_SOON_DAYS = 30;

export function evaluateLifeEvent(
  id: LifeEventId,
  profile: Profile,
  answers: Record<string, unknown>,
  done: Record<string, boolean> = {},
  now = Date.now(),
): EventItemResult[] {
  const ev = LIFE_EVENT_MAP[id];
  const merged = eventProfile(id, profile, answers);
  const ctx: Record<string, unknown> = { ...merged, ...answers };

  return ev.items.map((item) => {
    if ('scheme' in item) {
      const s = SCHEME_MAP[item.scheme];
      const e = evaluateScheme(s, merged);
      const key = `scheme:${s.id}`;
      const rel = s.relevance.map((rule) => evaluateRule(rule, merged));
      const reqUnmet = (s.relevanceRequires ?? []).some((rule) => evaluateRule(rule, merged) === 'unmet');
      const notRelevant = reqUnmet || (!rel.includes('met') && !rel.includes('unknown'));
      let action: ItemAction;
      if (done[key]) action = 'done';
      else if (e.bucket === 'not_applicable' || notRelevant) action = 'not_for_you';
      else if (e.bucket === 'applicable') action = 'recommended';
      else action = 'check';
      return { key, schemeId: s.id, action, missing: e.missingFields as string[] };
    }
    const svc = SERVICE_MAP[item.service];
    const key = `service:${svc.id}`;
    const missing = new Set<string>();
    const reqResults = (svc.requires ?? []).map((rule) => evaluateRule(rule, ctx as Profile));
    (svc.requires ?? []).forEach((rule, i) => reqResults[i] === 'unknown' && missing.add(rule.field as string));
    const relResults = (svc.relevance ?? []).map((rule) => evaluateRule(rule, ctx as Profile));
    (svc.relevance ?? []).forEach((rule, i) => relResults[i] === 'unknown' && missing.add(rule.field as string));
    const timing = svc.timing ? computeTiming(svc.timing, ctx, now) : undefined;
    if (timing?.kind === 'needsDate' && svc.timing && 'dateField' in svc.timing) missing.add(svc.timing.dateField);

    let action: ItemAction;
    if (done[key]) action = 'done';
    else if (reqResults.includes('unmet')) action = 'not_for_you';
    else if (svc.relevance && !relResults.includes('met')) action = relResults.includes('unknown') ? 'check' : 'not_for_you';
    else if (reqResults.includes('unknown')) action = 'check';
    else action = 'recommended';

    if (action === 'recommended' && timing) {
      if (timing.kind === 'due' && timing.daysLeft <= DUE_SOON_DAYS) action = 'do_now';
      if (timing.kind === 'overdue') action = 'do_now';
      if (timing.kind === 'window' && timing.open) action = 'do_now';
      if (timing.kind === 'epf') action = 'do_now';
    }
    // A newborn's registration matters even before we know the date.
    if (action === 'recommended' && svc.id === 'birth-registration' && answers['ev.babyStatus'] === 'born') action = 'do_now';
    return { key, service: svc, action, timing, missing: [...missing] };
  });
}

export const ACTION_ORDER: ItemAction[] = ['do_now', 'recommended', 'check', 'done', 'not_for_you'];

/** Detect a life event from free text, in six languages. Conservative: only clear phrases. */
export function detectLifeEvent(text: string): LifeEventId | null {
  const t = ` ${text.toLowerCase()} `;
  const has = (w: string[]) => w.some((x) => t.includes(x));
  if (has(['baby was born', 'baby is born', 'child was born', 'child is born', 'gave birth', 'delivered a baby', 'new born', 'newborn', 'birth certificate', 'बच्चा हुआ', 'बच्चे का जन्म', 'जन्म प्रमाण', 'ಮಗು ಹುಟ್ಟಿದೆ', 'ಮಗು ಜನಿಸಿದೆ', 'ಜನನ ಪ್ರಮಾಣ', 'குழந்தை பிறந்த', 'బిడ్డ పుట్టింది', 'കുഞ്ഞ് ജനിച്ചു'])) return 'baby';
  if (has(['lost my job', 'lost job', 'laid off', 'job loss', 'fired from', 'retrenched', 'नौकरी चली गई', 'नौकरी छूट', 'ಕೆಲಸ ಕಳೆದುಕೊಂಡ', 'ఉద్యోగం పోయింది', 'ఉద్యోగం కోల్పోయ', 'ജോലി നഷ്ടപ്പെട്ടു', 'வேலையை இழந்'])) return 'job_loss';
  if (has(['retired', 'retiring', 'retirement', 'सेवानिवृत्त', 'रिटायर', 'ನಿವೃತ್ತ', 'ஓய்வு பெற்ற', 'పదవీ విరమణ', 'വിരമിച്ച'])) return 'retirement';
  if (has(['joined college', 'joining college', 'got admission', 'got admitted', 'admission in', 'first year of college', 'starting college', 'कॉलेज में दाखिला', 'प्रवेश मिला', 'ಕಾಲೇಜಿಗೆ ಸೇರ', 'ಪ್ರವೇಶ ಪಡೆದ', 'கல்லூரியில் சேர்ந்த', 'కాలేజీలో చేరా', 'കോളേജിൽ ചേർന്നു'])) return 'college';
  return null;
}
