import type { Profile } from './types';
import type { QAResult, QABlock, FollowUp } from './qa';

/**
 * Reporting a problem ("grievance") to the right official channel.
 * Every channel, number and website below was checked on 5 Dec 2026 against the government source listed with it.
 * Nothing here is generated: the assistant only picks the category and shows these entries.
 */

const CHECKED = '2026-12-05';

export type GrievanceId =
  | 'emergency' | 'cyber' | 'bank' | 'consumer' | 'aadhaar' | 'pmkisan' | 'scholarship'
  | 'epfo' | 'health' | 'railway' | 'corruption' | 'govt' | 'elderly';

export interface Channel {
  name: string;
  phone?: string; // dialable, e.g. "1930"
  phoneNote?: string;
  url?: string;
  email?: string;
  note?: string;
}

export interface GrievanceCategory {
  id: GrievanceId;
  urgent?: boolean;
  /** Steps before / while filing. Plain, short, sourced. */
  channels: Channel[];
  keepReady?: string[];
  steps: string[];
  escalate?: string;
  /** For state-run channels: replaces the channels for a given state. */
  stateChannels?: Record<string, Channel[]>;
  sources: { title: string; publisher: string; url: string }[];
  keywords: string[];
}

export const GRIEVANCES: GrievanceCategory[] = [
  {
    id: 'emergency',
    urgent: true,
    channels: [
      { name: 'Emergency Response Support System (police, fire, ambulance)', phone: '112' },
      { name: 'Women Helpline', phone: '181' },
      { name: 'Child Helpline', phone: '1098' },
    ],
    steps: ['If anyone is in danger right now, call 112 first.', 'The 112 India mobile app also connects to the same emergency service.'],
    sources: [
      { title: 'Emergency and helpline numbers', publisher: 'National Portal of India', url: 'https://india.gov.in/directory/helpline' },
      { title: 'Pan-India Emergency Number 112 launched', publisher: 'Press Information Bureau (Ministry of Home Affairs)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1565197' },
      { title: 'Other useful helplines', publisher: 'National Commission for Women', url: 'https://www.ncw.gov.in/other-useful-helplines/' },
    ],
    keywords: ['emergency', 'danger', 'accident', '=fire', 'on fire', 'ambulance', 'attack', 'violence', 'threat', 'harass', 'harassment', 'abuse', 'kidnap', 'missing child', 'domestic violence', 'unsafe', 'आपातकाल', 'खतरा', 'हिंसा', 'उत्पीड़न', 'ತುರ್ತು', 'ಅಪಾಯ', 'ಹಿಂಸೆ', 'ಕಿರುಕುಳ'],
  },
  {
    id: 'cyber',
    urgent: true,
    channels: [
      { name: 'National Cyber Crime Helpline (financial fraud)', phone: '1930', phoneNote: '24 hours' },
      { name: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in/' },
    ],
    keepReady: ['Transaction ID / UTR, date, time and amount', 'Screenshots of messages, calls or links'],
    steps: ['If money was taken, call 1930 as soon as possible: quick reporting helps stop the money.', 'Tell your bank at once.', 'File the full complaint on cybercrime.gov.in and note the acknowledgement number.'],
    sources: [
      { title: 'Rajya Sabha reply on helpline 1930', publisher: 'Ministry of Home Affairs', url: 'https://www.mha.gov.in/MHA1/Par2017/pdfs/par2022-pdfs/RS06042022/3908.pdf' },
      { title: 'Cybercrime Reporting Portal', publisher: 'Vikaspedia (Government of India)', url: 'https://en.vikaspedia.in/viewcontent/e-governance/online-citizen-services/government-to-citizen-services-g2c/cybercrime-reporting-portal' },
    ],
    keywords: ['fraud', 'scam', 'cheated', 'cheat', 'otp', 'hacked', 'hack', 'phishing', 'fake call', 'cyber', 'money deducted', 'money stolen', 'online fraud', 'upi fraud', 'धोखाधड़ी', 'ठगी', 'साइबर', 'फ्रॉड', 'ವಂಚನೆ', 'ಮೋಸ', 'ಸೈಬರ್'],
  },
  {
    id: 'bank',
    channels: [
      { name: 'Your bank’s own complaint channel (first step)', note: 'Complain to the bank in writing first and keep the reference number.' },
      { name: 'RBI Ombudsman – Complaint Management System', url: 'https://cms.rbi.org.in/', email: 'crpc@rbi.org.in' },
    ],
    steps: ['Complain to your bank first and keep the complaint number.', 'If the bank does not reply in 30 days, or you are not satisfied with the reply, file with the RBI Ombudsman on cms.rbi.org.in. It is free.'],
    escalate: 'RBI Ombudsman (cms.rbi.org.in) after 30 days or an unsatisfactory reply from the bank.',
    sources: [
      { title: 'FAQs – Reserve Bank – Integrated Ombudsman Scheme, 2026', publisher: 'Reserve Bank of India', url: 'https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/RBIOS01072026.pdf' },
      { title: 'Resolve complaints with Banking Ombudsman', publisher: 'Reserve Bank of India', url: 'https://website.rbi.org.in/web/rbi/rbi-kehta-hai/resolve-complaints-with-banking-ombudsman' },
    ],
    keywords: ['bank', 'atm', 'loan', 'credit card', 'debit card', 'account blocked', 'account frozen', 'nbfc', 'upi', 'cheque', 'बैंक', 'खाता', 'ಬ್ಯಾಂಕ್', 'ಖಾತೆ'],
  },
  {
    id: 'consumer',
    channels: [
      { name: 'National Consumer Helpline', phone: '1915', phoneNote: 'or 1800-11-4000 · 8 AM–8 PM, except national holidays', url: 'https://consumerhelpline.gov.in/', note: 'Also on WhatsApp: +91 88000 01915' },
    ],
    keepReady: ['Bill or receipt', 'Order or warranty details', 'Messages with the seller'],
    steps: ['Register on consumerhelpline.gov.in, call 1915, or WhatsApp +91 88000 01915.', 'Note the docket number to track the complaint.'],
    sources: [
      { title: 'Contact details', publisher: 'National Consumer Helpline, Department of Consumer Affairs', url: 'https://consumerhelpline.gov.in/public/contact' },
    ],
    keywords: ['consumer', 'shop', 'shopkeeper', 'product', 'defective', 'refund', 'warranty', 'online order', 'delivery', 'overcharged', 'overcharge', 'mrp', 'telecom', 'mobile network', 'gas cylinder', 'उपभोक्ता', 'दुकान', 'रिफंड', 'ಗ್ರಾಹಕ', 'ಅಂಗಡಿ', 'ಮರುಪಾವತಿ'],
  },
  {
    id: 'aadhaar',
    channels: [
      { name: 'UIDAI toll-free', phone: '1947' },
      { name: 'myAadhaar – file a complaint', url: 'https://myaadhaar.uidai.gov.in/file-complaint', email: 'help@uidai.gov.in' },
    ],
    keepReady: ['Enrolment ID (EID), URN or SRN'],
    steps: ['Call 1947 or file the complaint on myAadhaar.', 'Keep the complaint number to check its status on myAadhaar.'],
    sources: [
      { title: 'Grievance redressal', publisher: 'UIDAI', url: 'https://uidai.gov.in/en/contact-support/grievance-redressal.html' },
      { title: 'Aadhaar complaints: call 1947', publisher: 'Press Information Bureau (MeitY)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1925404' },
    ],
    keywords: ['aadhaar', 'aadhar', 'uidai', 'biometric', 'आधार', 'ಆಧಾರ್'],
  },
  {
    id: 'pmkisan',
    channels: [
      { name: 'PM-KISAN Helpline', phone: '155261', phoneNote: 'or 011-24300606', url: 'https://pmkisan.gov.in/' },
    ],
    keepReady: ['PM-KISAN registration number or Aadhaar'],
    steps: ['Check your beneficiary status and eKYC on pmkisan.gov.in first.', 'If the problem remains, call the helpline.'],
    escalate: 'CPGRAMS (pgportal.gov.in) if the helpline does not resolve it.',
    sources: [
      { title: 'PM-KISAN portal (helpline on home page)', publisher: 'Department of Agriculture and Farmers Welfare', url: 'https://pmkisan.gov.in/' },
    ],
    keywords: ['pm kisan', 'pm-kisan', 'kisan', 'instalment', 'installment', 'किसान', 'किस्त', 'ಕಿಸಾನ್', 'ಕಂತು'],
  },
  {
    id: 'scholarship',
    channels: [
      { name: 'NSP Helpdesk (central scholarships)', phone: '0120-6619540', phoneNote: '8 AM–8 PM, all days except holidays', email: 'helpdesk@nsp.gov.in', url: 'https://scholarships.gov.in/' },
      { name: 'PFMS Helpdesk (scholarship payment)', phone: '1800-118-111', email: 'helpdesk-pfms@gov.in' },
    ],
    stateChannels: {
      Karnataka: [
        { name: 'SSP – State Scholarship Portal (Karnataka)', url: 'https://ssp.postmatric.karnataka.gov.in/' },
        { name: 'Janaspandana (Karnataka grievance helpline)', phone: '1902', url: 'https://ipgrs.karnataka.gov.in/' },
      ],
    },
    keepReady: ['Application ID', 'Institute name and academic year'],
    steps: ['Central scholarship (NSP): contact the NSP helpdesk.', 'Payment problem: check “Track NSP Payments” and contact the PFMS helpdesk.', 'Not solved: file on CPGRAMS (pgportal.gov.in).'],
    escalate: 'CPGRAMS (pgportal.gov.in).',
    sources: [
      { title: 'Contact us', publisher: 'National Scholarship Portal', url: 'https://scholarships.gov.in/public/ContactUs' },
      { title: 'PFMS helpdesk for NSP', publisher: 'National Scholarship Portal', url: 'https://scholarships.gov.in/public/pfmsnodalofficerHindi' },
      { title: 'Lok Sabha reply: scholarship grievances', publisher: 'Ministry of Education (Parliament)', url: 'https://eparlib.nic.in/bitstream/123456789/1058525/1/AU3670.pdf' },
    ],
    keywords: ['scholarship', 'nsp', 'ssp', 'छात्रवृत्ति', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  },
  {
    id: 'epfo',
    channels: [{ name: 'EPFiGMS – EPFO grievance portal', url: 'https://epfigms.gov.in/' }],
    keepReady: ['UAN or PPO number'],
    steps: ['Click “Register Grievance” on epfigms.gov.in.', 'Note the registration number to check status or send a reminder.'],
    sources: [{ title: 'EPFiGMS', publisher: 'National Portal of India', url: 'https://www.india.gov.in/website-epfi-grievance-management-system-epfigms' }],
    keywords: ['pf', 'epf', 'epfo', 'provident fund', 'uan', 'pf claim', 'pf withdrawal', 'eps pension', 'पीएफ', 'ಪಿಎಫ್'],
  },
  {
    id: 'health',
    channels: [
      { name: 'Ayushman Bharat PM-JAY call centre', phone: '14555' },
      { name: 'PM-JAY grievance portal (CGRMS)', url: 'https://cgrms.pmjay.gov.in/GRMS/loginnew.htm' },
    ],
    steps: ['Call 14555 or file on the CGRMS portal for problems with Ayushman card treatment (for example, being asked to pay).'],
    sources: [
      { title: 'Update on AB PM-JAY (grievance channels)', publisher: 'Press Information Bureau (MoHFW)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2116209' },
      { title: 'Adhikar Patra', publisher: 'National Health Authority', url: 'https://nha.gov.in/img/resources/Adhikar-Patra.pdf' },
    ],
    keywords: ['ayushman', 'pmjay', 'pm-jay', 'hospital', 'treatment', 'health card', 'asked to pay', 'आयुष्मान', 'अस्पताल', 'ಆಯುಷ್ಮಾನ್', 'ಆಸ್ಪತ್ರೆ'],
  },
  {
    id: 'railway',
    channels: [{ name: 'RailMadad', phone: '139', url: 'https://railmadad.indianrailways.gov.in/' }],
    keepReady: ['PNR or train number'],
    steps: ['Call 139 or file on RailMadad (web or app). Keep the complaint reference number.'],
    sources: [{ title: 'Integrated Rail Madad Helpline 139', publisher: 'Press Information Bureau (Ministry of Railways)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1703201' }],
    keywords: ['train', 'railway', 'rail', 'station', 'pnr', 'tte', 'coach', 'रेल', 'ट्रेन', 'ರೈಲು'],
  },
  {
    id: 'corruption',
    channels: [{ name: 'Central Vigilance Commission – lodge complaint', url: 'https://portal.cvc.gov.in/' }],
    steps: ['CVC handles corruption complaints against Central Government officials (including public sector banks and PSUs).', 'For State Government officials, complain to your state’s designated anti-corruption authority.', 'Give specific, verifiable facts.'],
    sources: [{ title: 'How to file a complaint with the CVC', publisher: 'Vikaspedia (Government of India)', url: 'https://en.vikaspedia.in/viewcontent/e-governance/online-citizen-services/government-to-citizen-services-g2c/grievance-redressal-1/central-vigilance-commission-cvc?lgn=en' }],
    keywords: ['bribe', 'bribery', 'corruption', 'corrupt', 'asked for money', 'demanding money', 'रिश्वत', 'भ्रष्टाचार', 'ಲಂಚ', 'ಭ್ರಷ್ಟಾಚಾರ'],
  },
  {
    id: 'elderly',
    channels: [{ name: 'Elderline – national helpline for senior citizens', phone: '14567' }],
    steps: ['Call 14567 for guidance and help with problems faced by senior citizens.'],
    sources: [{ title: 'ELDERLINE 14567', publisher: 'Press Information Bureau (MoSJE)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163' }],
    keywords: ['senior citizen', 'elderly', 'old age', 'my parents', 'वरिष्ठ नागरिक', 'बुजुर्ग', 'ಹಿರಿಯ ನಾಗರಿಕ'],
  },
  {
    id: 'govt',
    channels: [{ name: 'CPGRAMS – Centralised Public Grievance portal (all Central Ministries; also connects to States)', url: 'https://pgportal.gov.in/' }],
    stateChannels: {
      Karnataka: [
        { name: 'Janaspandana – Karnataka grievance portal', phone: '1902', url: 'https://ipgrs.karnataka.gov.in/' },
        { name: 'CPGRAMS (central government matters)', url: 'https://pgportal.gov.in/' },
      ],
    },
    steps: ['Register once and lodge the grievance online. You get a unique registration number to track it.', 'If you rate the reply “Poor”, you can file an appeal.', 'RTI matters are not handled here.'],
    sources: [
      { title: 'CPGRAMS', publisher: 'DARPG, Government of India', url: 'https://pgportal.gov.in/' },
      { title: 'CPGRAMS backgrounder (Aug 2026)', publisher: 'Press Information Bureau', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc2026821966201.pdf' },
      { title: 'Allotment of 1902 as iPGRS helpline, Karnataka', publisher: 'Department of Telecommunications', url: 'https://dot.gov.in/node/18433' },
    ],
    keywords: ['government office', 'govt office', 'office', 'officer', 'official', 'delay', 'pending', 'not received', 'no response', 'road', 'pothole', 'water supply', 'garbage', 'drainage', 'street light', 'electricity', 'ration', 'certificate', 'panchayat', 'municipality', 'सरकारी', 'दफ्तर', 'कार्यालय', 'सड़क', 'पानी', 'बिजली', 'कचरा', 'राशन', 'ಸರ್ಕಾರಿ', 'ಕಚೇರಿ', 'ರಸ್ತೆ', 'ನೀರು', 'ವಿದ್ಯುತ್', 'ಕಸ', 'ಪಡಿತರ'],
  },
];

export const GRIEVANCE_MAP = Object.fromEntries(GRIEVANCES.map((g) => [g.id, g])) as Record<GrievanceId, GrievanceCategory>;
export const GRIEVANCE_CHECKED = CHECKED;

// ───────────── Detection ─────────────

const REPORT_WORDS = [
  'complain', 'complaint', 'report', 'grievance', 'raise an issue', 'raise issue', 'file a case', 'not working', 'problem with', 'issue with',
  'not received', 'not getting', 'did not get', "didn't get", 'not paid', 'no response', 'refuse', 'denied', 'rejected', 'asked me to pay', 'asked to pay', 'charged me', 'demanding', 'harass', 'fraud', 'scam', 'cheated', 'bribe', 'stuck', 'delay', 'delayed', 'pending for',
  'शिकायत', 'समस्या', 'परेशानी', 'नहीं मिला', 'नहीं मिली', 'रिपोर्ट', 'ದೂರು', 'ಸಮಸ್ಯೆ', 'ಸಿಕ್ಕಿಲ್ಲ', 'ತೊಂದರೆ', 'புகார்', 'ఫిర్యాదు', 'പരാതി',
];

const norm = (s: string) => ` ${s.toLowerCase().replace(/[“”"'’‘?!.,:;()]/g, ' ').replace(/\s+/g, ' ')} `;
// ASCII words match at a word start ("report" matches "reported"); "=word" must match the whole word.
const hasAny = (t: string, words: string[]) =>
  words.some((w) => (/[^\x00-\x7F]/.test(w) ? t.includes(w) : w.startsWith('=') ? t.includes(` ${w.slice(1)} `) : t.includes(` ${w}`)));

/** Does the citizen want to report a problem? Returns the category when it is clear. */
export function detectGrievance(text: string): { category?: GrievanceId } | null {
  const t = norm(text);
  const reporting = hasAny(t, REPORT_WORDS);
  // Urgent categories count even without the word "complaint".
  for (const id of ['emergency', 'cyber'] as GrievanceId[]) {
    if (hasAny(t, GRIEVANCE_MAP[id].keywords) && (reporting || id === 'cyber' || /\b(help|now|urgent)\b/.test(t))) return { category: id };
  }
  if (!reporting) return null;
  // Most specific category wins: check everything except the generic government one first.
  const specificFirst: GrievanceId[] = ['corruption', 'scholarship', 'pmkisan', 'aadhaar', 'epfo', 'health', 'railway', 'elderly', 'consumer', 'bank'];
  for (const id of specificFirst) if (hasAny(t, GRIEVANCE_MAP[id].keywords)) return { category: id };
  if (hasAny(t, GRIEVANCE_MAP.govt.keywords)) return { category: 'govt' };
  return {};
}

// ───────────── Answers ─────────────

export function grievanceAnswer(id: GrievanceId, profile: Profile): QAResult {
  const g = GRIEVANCE_MAP[id];
  const channels = (profile.state && g.stateChannels?.[profile.state]) ? [...g.stateChannels[profile.state], ...(id === 'scholarship' ? g.channels : [])] : g.channels;
  const blocks: QABlock[] = [];
  if (g.urgent) blocks.push({ k: 'urgent', key: `gr.urgent.${id}` });
  blocks.push({ k: 'channels', items: channels });
  if (g.keepReady?.length) blocks.push({ k: 'p', key: 'gr.keepReady', vars: { items: g.keepReady.join(' · ') } });
  blocks.push({ k: 'steps', items: g.steps.map((s) => ({ title: s })) });
  const first = channels.find((c) => c.url);
  const followUps: FollowUp[] = [{ type: 'draft', category: id }];
  if (id !== 'emergency') followUps.push({ type: 'escalate', category: id });
  followUps.push({ type: 'report' });
  return {
    intent: 'report',
    titleKey: 'gr.t.report',
    titleVars: { what: `gr.cat.${id}` },
    blocks,
    sources: g.sources.slice(0, 2),
    links: [],
    official: first?.url ? { url: first.url, host: new URL(first.url).hostname.replace(/^www\./, '') } : undefined,
    followUps: followUps.slice(0, 3),
    grievance: id,
  };
}

/** When the problem is not clear yet: ask what it is about (one tap). */
export function grievanceChooser(): QAResult {
  const order: GrievanceId[] = ['govt', 'scholarship', 'pmkisan', 'aadhaar', 'epfo', 'bank', 'cyber', 'consumer', 'health', 'railway', 'corruption', 'emergency'];
  return {
    intent: 'report',
    titleKey: 'gr.t.choose',
    blocks: [{ k: 'p', key: 'gr.choose' }],
    sources: [],
    links: [],
    followUps: order.map((c) => ({ type: 'report' as const, category: c })),
    grievance: undefined,
    manyChips: true,
  };
}

/** What to do if the first complaint is not resolved. */
export function escalationAnswer(id: GrievanceId, profile: Profile): QAResult {
  const g = GRIEVANCE_MAP[id];
  const ka = profile.state === 'Karnataka';
  const text = g.escalate ?? (ka ? 'Janaspandana (ipgrs.karnataka.gov.in, 1902) for Karnataka Government services, or CPGRAMS (pgportal.gov.in) for Central Government services.' : 'CPGRAMS (pgportal.gov.in). It reaches all Central Ministries and connects to State Governments.');
  const url = id === 'bank' ? 'https://cms.rbi.org.in/' : ka && !g.escalate ? 'https://ipgrs.karnataka.gov.in/' : 'https://pgportal.gov.in/';
  return {
    intent: 'report',
    titleKey: 'gr.t.escalate',
    blocks: [{ k: 'p', key: 'gr.escalate.lead' }, { k: 'p', text }, { k: 'p', key: 'gr.escalate.tip' }],
    sources: id === 'bank' ? g.sources.slice(0, 1) : [GRIEVANCE_MAP.govt.sources[0]],
    links: [],
    official: { url, host: new URL(url).hostname.replace(/^www\./, '') },
    followUps: [{ type: 'draft', category: id }],
    grievance: id,
  };
}

/** A complaint letter the citizen fills in. Only their own words are inserted; everything else is a blank to fill. */
export function draftComplaint(id: GrievanceId | undefined, details: string): QAResult {
  const clean = details.replace(/\s+/g, ' ').trim().slice(0, 600);
  const text = [
    `Subject: Complaint regarding ${id ? CATEGORY_EN[id] : 'a public service'}`,
    '',
    'Respected Sir/Madam,',
    '',
    'I wish to report the following problem:',
    clean || '[Describe what happened, in your own words]',
    '',
    'Reference / application number: [ ]',
    'Date the problem started: [ ]',
    'What I have already tried: [ ]',
    'What I request: [ ]',
    '',
    'Name: [ ]',
    'Mobile number: [ ]',
    'Address / district: [ ]',
  ].join('\n');
  return {
    intent: 'report',
    titleKey: 'gr.t.draft',
    blocks: [{ k: 'p', key: 'gr.draft.lead' }, { k: 'draft', text }],
    sources: [],
    links: [],
    followUps: id ? [] : [{ type: 'report' }],
    grievance: id,
  };
}

const CATEGORY_EN: Record<GrievanceId, string> = {
  emergency: 'an emergency', cyber: 'online / financial fraud', bank: 'bank service', consumer: 'a consumer issue', aadhaar: 'Aadhaar',
  pmkisan: 'PM-KISAN instalment', scholarship: 'scholarship', epfo: 'EPF / EPFO service', health: 'Ayushman Bharat PM-JAY treatment',
  railway: 'railway service', corruption: 'corruption by a public servant', govt: 'a government service', elderly: 'a senior citizen issue',
};
