// Reporting problems and everyday chat. Run: npx tsx tests/grievance.test.ts
import { detectGrievance, grievanceAnswer, grievanceChooser, draftComplaint, escalationAnswer, GRIEVANCES } from '../shared/grievance';
import { detectSmallTalk, smallTalkAnswer } from '../shared/smalltalk';

let fail = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : ` — got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};
const cat = (t: string) => detectGrievance(t)?.category ?? (detectGrievance(t) ? 'choose' : null);

// 1. Picking the right office
eq('Scholarship not received', cat('I want to complain, my scholarship is not received'), 'scholarship');
eq('UPI fraud → cyber (urgent)', cat('someone took money from my account through UPI fraud'), 'cyber');
eq('Pothole → government / local', cat('how do I report a pothole on my road'), 'govt');
eq('PM-KISAN instalment (Hindi)', cat('मेरी पीएम किसान किस्त नहीं मिली, शिकायत करनी है'), 'pmkisan');
eq('Road problem (Kannada)', cat('ರಸ್ತೆ ಸಮಸ್ಯೆ ಬಗ್ಗೆ ದೂರು ನೀಡಬೇಕು'), 'govt');
eq('Aadhaar update pending', cat('my aadhaar update is pending for 2 months'), 'aadhaar');
eq('PF claim rejected', cat('PF claim rejected, where to complain'), 'epfo');
eq('Defective product', cat('shop sold me a defective phone and refuses refund'), 'consumer');
eq('Hospital asked to pay on Ayushman card', cat('hospital asked me to pay with ayushman card'), 'health');
eq('Bribe', cat('the officer is asking for bribe'), 'corruption');
eq('Railway', cat('my train coach was dirty, complaint'), 'railway');
eq('Fire → emergency', cat('there is a fire, help'), 'emergency');
eq('"I was fired" is not an emergency', cat('I was fired from my job, I need help'), null);
eq('"I want to file a complaint" → ask what about', cat('I want to file a complaint'), 'choose');
eq('Not a complaint', cat('What documents do I need for PM-KISAN?'), null);

// 2. Answers use only verified official channels
const all = GRIEVANCES.map((g) => grievanceAnswer(g.id, {}));
const gov = (u: string) => /\.(gov|nic)\.in$|(^|\.)rbi\.org\.in$|(^|\.)vikaspedia\.in$/.test(new URL(u).hostname); // RBI's own domain is rbi.org.in
eq('Every channel link is a government website', all.every((a) => a.blocks.every((b) => b.k !== 'channels' || b.items.every((c) => !c.url || gov(c.url)))), true);
eq('Every answer cites a government source', all.every((a) => a.sources.length > 0 && a.sources.every((s) => gov(s.url))), true);
eq('Urgent categories lead with the urgent line', ['emergency', 'cyber'].every((id) => grievanceAnswer(id as any, {}).blocks[0].k === 'urgent'), true);
const ka = grievanceAnswer('govt', { state: 'Karnataka' });
eq('Karnataka resident → Janaspandana 1902 first', (ka.blocks.find((b) => b.k === 'channels') as any).items[0].phone, '1902');
eq('Other states → CPGRAMS', (grievanceAnswer('govt', { state: 'Kerala' }).blocks.find((b) => b.k === 'channels') as any).items[0].url, 'https://pgportal.gov.in/');
eq('Bank: escalation is RBI after the bank', escalationAnswer('bank', {}).official?.host, 'cms.rbi.org.in');
eq('Chooser offers categories', grievanceChooser().followUps.length >= 10, true);
eq('At most 3 follow-ups on an answer', all.every((a) => a.followUps.length <= 3), true);

// 3. Draft contains only the citizen's words + blanks (no invented facts)
const d = draftComplaint('pmkisan', 'My 21st instalment has not come');
const text = (d.blocks.find((b) => b.k === 'draft') as any).text as string;
eq('Draft includes the citizen’s words', text.includes('My 21st instalment has not come'), true);
eq('Draft has blanks to fill, no made-up numbers', /\[ \]/.test(text) && !/\d{3,}/.test(text.replace('21st', '')), true);

// 4. Everyday chat
eq('hi → greet', detectSmallTalk('hi'), 'greet');
eq('नमस्ते → greet', detectSmallTalk('नमस्ते'), 'greet');
eq('how are you? → howareyou', detectSmallTalk('how are you?'), 'howareyou');
eq('ಧನ್ಯವಾದಗಳು → thanks', detectSmallTalk('ಧನ್ಯವಾದಗಳು'), 'thanks');
eq('who are you → who', detectSmallTalk('who are you'), 'who');
eq('frustrated → upset (offers to report)', smallTalkAnswer(detectSmallTalk('I am so frustrated, nobody helps')!).followUps[0], { type: 'report' });
eq('A real request is not small talk', detectSmallTalk('I am a student in Karnataka studying engineering'), null);
eq('Distress → Tele-MANAS 14416', (smallTalkAnswer(detectSmallTalk('I feel like I want to die')!).blocks[1] as any).items[0].phone, '14416');
eq('Chat replies never contain links or numbers (except distress helpline)', ['greet', 'howareyou', 'thanks', 'bye', 'who', 'capabilities', 'ack', 'upset', 'joke', 'compliment', 'human'].every((k) => smallTalkAnswer(k as any).blocks.every((b) => b.k === 'p' && !b.text)), true);

console.log(fail ? `\n${fail} FAILURE(S)` : '\nAll grievance and chat checks passed.');
process.exit(fail ? 1 : 0);
