import type { Profile } from './types';
import { INDIAN_STATES } from './questions';

/**
 * Rule-based extraction of profile facts from a free-text description, in six languages.
 * Deliberately conservative: it only fills a field when a phrase clearly states it,
 * and never guesses income bands from words like "poor" or "low income".
 */

const has = (t: string, words: string[]) => words.some((w) => t.includes(w));

const STATE_ALIASES: Record<string, string[]> = {
  Karnataka: ['karnataka', 'bengaluru', 'bangalore', 'mysuru', 'mysore', 'hubli', 'mangaluru', 'कर्नाटक', 'ಕರ್ನಾಟಕ', 'கர்நாடக', 'కర్ణాటక', 'കർണാടക'],
  'Tamil Nadu': ['tamil nadu', 'tamilnadu', 'chennai', 'तमिलनाडु', 'ತಮಿಳುನಾಡು', 'தமிழ்நாடு', 'తమిళనాడు', 'തമിഴ്നാട്'],
  Kerala: ['kerala', 'केरल', 'ಕೇರಳ', 'கேரளா', 'కేరళ', 'കേരള'],
  Telangana: ['telangana', 'hyderabad', 'तेलंगाना', 'ತೆಲಂಗಾಣ', 'தெலங்கானா', 'తెలంగాణ', 'തെലങ്കാന'],
  'Andhra Pradesh': ['andhra', 'आंध्र', 'ಆಂಧ್ರ', 'ஆந்திர', 'ఆంధ్ర', 'ആന്ധ്ര'],
  Maharashtra: ['maharashtra', 'mumbai', 'pune', 'महाराष्ट्र'],
  'Uttar Pradesh': ['uttar pradesh', 'उत्तर प्रदेश', 'lucknow'],
  Bihar: ['bihar', 'बिहार'],
  Delhi: ['delhi', 'दिल्ली'],
};

export interface ParseResult {
  patch: Profile;
  mentionsDisability: boolean;
  detected: string[]; // field names that were filled
}

export function parseSituation(input: string): ParseResult {
  const t = ` ${input.toLowerCase()} `;
  const p: Profile = {};
  let mentionsDisability = false;

  // State
  for (const [state, aliases] of Object.entries(STATE_ALIASES)) {
    if (has(t, aliases)) { p.state = state; break; }
  }
  if (!p.state) {
    const s = INDIAN_STATES.find((st) => t.includes(st.toLowerCase()));
    if (s) p.state = s;
  }

  // Occupation
  if (has(t, ['farmer', 'farming', 'kisan', 'agricultur', 'किसान', 'खेती', 'ರೈತ', 'ಕೃಷಿ', 'விவசாய', 'రైతు', 'వ్యవసాయ', 'കർഷക', 'കൃഷി'])) p.occupation = 'farmer';
  else if (has(t, ['student', 'studying', 'college', 'engineering', 'b.tech', 'btech', ' b.e', 'degree course', 'scholarship', 'छात्र', 'विद्यार्थी', 'पढ़', 'ವಿದ್ಯಾರ್ಥಿ', 'ಓದು', 'மாணவ', 'படிக்', 'విద్యార్థి', 'చదువు', 'വിദ്യാർത്ഥി', 'പഠിക്'])) p.occupation = 'student';
  else if (has(t, ['unemployed', 'no job', 'jobless', 'looking for a job', 'looking for work', 'बेरोजगार', 'नौकरी नहीं', 'ನಿರುದ್ಯೋಗ', 'வேலையில்லா', 'నిరుద్యోగ', 'തൊഴിലില്ലാ'])) p.occupation = 'unemployed';
  else if (has(t, ['retired', 'pensioner', 'सेवानिवृत्त', 'ನಿವೃತ್ತ', 'ஓய்வு', 'పదవీ విరమణ', 'വിരമിച്ച'])) p.occupation = 'retired';
  else if (has(t, ['homemaker', 'housewife', 'गृहिणी', 'ಗೃಹಿಣಿ', 'இல்லத்தரசி', 'గృహిణి', 'വീട്ടമ്മ'])) p.occupation = 'homemaker';
  else if (has(t, ['daily wage', 'labourer', 'laborer', 'construction worker', 'street vendor', 'domestic worker', 'मजदूर', 'ಕೂಲಿ', 'கூலி', 'కూలీ', 'കൂലി'])) p.occupation = 'unorganised';

  // Gender
  if (has(t, [' woman', ' women', ' girl', ' female', ' mother', 'pregnant', ' wife', 'widow', ' she ', ' her ', 'महिला', 'लड़की', 'गर्भवती', 'माँ', 'ಮಹಿಳೆ', 'ಹುಡುಗಿ', 'ಗರ್ಭಿಣಿ', 'பெண்', 'கர்ப்ப', 'మహిళ', 'అమ్మాయి', 'గర్భిణ', 'സ്ത്രീ', 'പെൺ', 'ഗർഭിണി'])) p.gender = 'female';
  else if (has(t, [' boy', ' male', ' man ', ' son ', ' husband', 'लड़का', 'पुरुष', 'ಹುಡುಗ', 'ஆண்', 'అబ్బాయి', 'ആൺ'])) p.gender = 'male';

  // Age: "72 years", "aged 45", "I am 19", Indic "72 साल / ವರ್ಷ / வயது / సంవత్సరాలు / വയസ്സ്"
  const ageMatch =
    t.match(/(\d{1,3})\s*-?\s*(?:years?|yrs?|yr|year-old|y\/o|साल|वर्ष|ಹರೆಯ|ವರ್ಷ|வயது|ஆண்டு|సంవత్సర|ఏళ్ల|വയസ്സ|വയസ്)/) ||
    t.match(/(?:aged|age is|age:|age|my age|i am|i'm|im|मेरी उम्र|उम्र|ವಯಸ್ಸು|வயது|వయస్సు|പ്രായം)\s*(?:is\s*)?(\d{1,3})\b/);
  if (ageMatch) {
    const n = parseInt(ageMatch[1], 10);
    if (n >= 10 && n <= 110) p.age = n;
  }
  if (!p.age && has(t, ['senior citizen', 'old age', 'वरिष्ठ नागरिक', 'ಹಿರಿಯ ನಾಗರಿಕ', 'மூத்த குடிமக்', 'వృద్ధ', 'മുതിർന്ന പൗര'])) {
    // do not guess an exact age; leave unknown so we ask
  }

  // Education
  if (has(t, ['engineering', 'b.tech', 'btech', ' b.e ', ' b.e.', 'be degree', 'b.e student', 'बी.टेक', 'बीटेक', 'बी.ई', 'ಬಿ.ಇ', 'ಬಿಇ', 'इंजीनियरिंग', 'ಎಂಜಿನಿಯರಿಂಗ್', 'ಇಂಜಿನಿಯರಿಂಗ್', 'பொறியியல்', 'ఇంజనీరింగ్', 'എഞ്ചിനീയറിംഗ്'])) {
    p.courseType = 'technical';
    if (p.occupation === 'student' || !p.occupation) p.educationLevel = 'ug';
  }
  if (has(t, ['diploma', 'polytechnic', 'डिप्लोमा', 'ಡಿಪ್ಲೊಮಾ', 'டிப்ளமோ', 'డిప్లొమా', 'ഡിപ്ലോമ'])) {
    p.educationLevel = p.occupation === 'unemployed' ? 'diploma_done' : 'diploma';
  }
  if (has(t, ['graduate', 'graduated', 'completed my degree', 'finished my degree', 'स्नातक', 'ಪದವೀಧರ', 'பட்டதாரி', 'పట్టభద్రు', 'ബിരുദധാരി'])) {
    if (p.occupation === 'unemployed' || !p.occupation) p.educationLevel = 'graduate_done';
  }
  if (/\b(b\.?\s?com|b\.?\s?sc|b\.a\.?|ba\b|bca|bba|b\.?\s?pharm|mbbs|bds|b\.?\s?ed|llb|nursing|degree|undergraduate|ug)\b/.test(t) && !p.educationLevel && p.occupation !== 'unemployed') p.educationLevel = 'ug';
  if (/(^|[^a-z'])(m\.?\s?tech|m\.\s?sc|msc|m\.\s?com|mcom|mba|mca|m\.a\.?|postgraduate|post-graduate|pg)\b/.test(t) && p.occupation !== 'unemployed') p.educationLevel = 'pg';
  if (!p.courseType) {
    if (/\b(mbbs|bds|nursing|b\.?\s?pharm|medical|bams|bhms)\b/.test(t)) p.courseType = 'medical';
    else if (/\b(b\.?\s?com|b\.?\s?sc|b\.a\.?|ba|bca|bba|arts|science|commerce)\b/.test(t)) p.courseType = 'general';
  }
  if (/\b(distance|correspondence|open university)\b/.test(t)) p.regularCourse = 'no';
  else if (/\bregular (course|college|student)\b/.test(t)) p.regularCourse = 'yes';
  if (has(t, ['puc', 'class 12', '12th', 'pre-university', 'intermediate', 'class 11', '11th'])) {
    if (!p.educationLevel) p.educationLevel = 'class12';
  }
  // Someone currently in PUC, a diploma or a degree is a student unless they said otherwise.
  if (!p.occupation && ['class12', 'diploma', 'ug', 'pg'].includes(p.educationLevel ?? '')) p.occupation = 'student';
  if (has(t, ['lateral entry', 'lateral'])) p.yearOfStudy = 'lateral_second';
  else if (has(t, ['first year', '1st year', '1st-year', 'first-year', 'fresher', 'प्रथम वर्ष', 'पहले साल', 'पहला साल', 'ಮೊದಲ ವರ್ಷ', 'ಪ್ರಥಮ ವರ್ಷ', 'முதல் ஆண்டு', 'మొదటి సంవత్సర', 'ഒന്നാം വർഷ'])) p.yearOfStudy = 'first';
  else if (/\b(2nd|second|3rd|third|4th|fourth|final|5th|fifth)[\s-]*(year|yr|sem)/.test(t) || has(t, ['द्वितीय वर्ष', 'दूसरे साल', 'तृतीय वर्ष', 'अंतिम वर्ष', 'ಎರಡನೇ ವರ್ಷ', 'ಮೂರನೇ ವರ್ಷ', 'ಅಂತಿಮ ವರ್ಷ', 'இரண்டாம் ஆண்டு', 'మూడవ సంవత్సర', 'రెండవ సంవత్సర', 'രണ്ടാം വർഷ'])) p.yearOfStudy = 'later';

  // Pregnancy / childbirth
  if (has(t, ['pregnant', 'expecting a baby', 'गर्भवती', 'ಗರ್ಭಿಣಿ', 'கர்ப்ப', 'గర్భిణ', 'ഗർഭിണി'])) { p.pregnancy = 'pregnant'; p.gender = 'female'; }
  else if (has(t, ['gave birth', 'new mother', 'newborn', 'delivered a baby'])) { p.pregnancy = 'recent_birth'; p.gender = 'female'; }
  if (has(t, ['first child', 'first baby', 'पहला बच्चा', 'ಮೊದಲ ಮಗು'])) p.childOrder = 'first';

  // Income: only an explicit amount ("2 lakh", "₹3,00,000", "2.5 lakhs per year") → band. Never from "poor".
  const lakh = t.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs|l\b|लाख|ಲಕ್ಷ|லட்சம்|లక్ష|ലക്ഷ)/);
  const rupees = t.match(/(?:₹|rs\.?|inr|rupees)\s*([\d,]{5,})/) || t.match(/\b(\d{1,2},\d{2},\d{3}|\d{6,7})\b(?=\s*(?:per year|a year|annual|yearly|income|rupees|rs))/);
  const incomeContext = has(t, ['income', 'earn', 'salary', 'आय', 'आमदनी', 'ಆದಾಯ', 'வருமான', 'ఆదాయ', 'വരുമാന']);
  let lakhs: number | null = null;
  if (lakh && (incomeContext || /per (year|annum)|annual|yearly|a year/.test(t))) lakhs = parseFloat(lakh[1]);
  else if (rupees && incomeContext) lakhs = parseInt(rupees[1].replace(/,/g, ''), 10) / 100000;
  if (lakhs !== null && lakhs > 0 && lakhs < 500) {
    p.incomeBand = lakhs <= 1 ? 'lt1' : lakhs <= 2.5 ? '1to2.5' : lakhs <= 4.5 ? '2.5to4.5' : lakhs <= 8 ? '4.5to8' : 'gt8';
  }
  // Category: only when the person names it.
  if (/\b(sc|scheduled caste)\b/.test(t) || has(t, ['अनुसूचित जाति', 'ಪರಿಶಿಷ್ಟ ಜಾತಿ', 'தாழ்த்தப்பட்ட', 'ఎస్సీ', 'പട്ടികജാതി'])) p.category = 'sc';
  else if (/\b(st|scheduled tribe)\b/.test(t) || has(t, ['अनुसूचित जनजाति', 'ಪರಿಶಿಷ್ಟ ಪಂಗಡ', 'பழங்குடி', 'ఎస్టీ', 'പട്ടികവർഗ'])) p.category = 'st';
  else if (/\b(obc|backward class|bc|cat(?:egory)?[\s-]*(?:1|i|2a|2b|3a|3b))\b/.test(t) || has(t, ['पिछड़ा वर्ग', 'ಹಿಂದುಳಿದ ವರ್ಗ'])) p.category = 'obc';
  else if (/\b(general category|gm category|general merit|open category|gen category)\b/.test(t) || has(t, ['सामान्य वर्ग', 'ಸಾಮಾನ್ಯ ವರ್ಗ'])) p.category = 'general';
  else if (/\b(minority|muslim|christian|sikh|jain|buddhist|parsi)\b/.test(t) || has(t, ['अल्पसंख्यक', 'ಅಲ್ಪಸಂಖ್ಯಾತ'])) p.category = 'minority';

  // Assets / cards
  if (/\b(no|not|don't have|do not have)\s+(a\s+)?bpl\b/.test(t)) p.bplCard = 'no';
  else if (has(t, [' bpl', 'below poverty', 'bpl card', 'बीपीएल', 'ಬಿಪಿಎಲ್'])) p.bplCard = 'yes';
  if (/\b(aicte[- ]approved|aicte approved|approved by aicte)\b/.test(t)) p.aicteInstitution = 'yes';
  if (/\b(no other scholarship|not getting any scholarship|no scholarship now)\b/.test(t)) p.otherScholarship = 'no';
  if (p.occupation === 'farmer' && has(t, ['acre', 'hectare', 'my land', 'own land', 'own farm', 'जमीन', 'ಜಮೀನು', 'ಎಕರೆ', 'நிலம்', 'భూమి', 'ഭൂമി'])) p.landOwner = 'yes';
  if (has(t, ['head of the family', 'head of family', 'ration card in my name'])) p.rationHead = 'yes';

  // What they need help with (several can apply). Only clear words count.
  const needs: string[] = [];
  const NEED_WORDS: [string, string[]][] = [
    ['education', ['scholarship', 'fees', 'fee ', 'tuition', 'education', 'studies', 'college', 'study', 'छात्रवृत्ति', 'फ़ीस', 'फीस', 'पढ़ाई', 'शिक्षा', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಶುಲ್ಕ', 'ಓದಿ', 'ಶಿಕ್ಷಣ', 'உதவித்தொகை', 'கல்வி', 'స్కాలర్‌షిప్', 'చదువు', 'విద్య', 'സ്കോളർഷിപ്പ്', 'പഠന', 'വിദ്യാഭ്യാസ']],
    ['agriculture', ['farm', 'crop', 'kisan', 'agricultur', 'किसान', 'खेती', 'ರೈತ', 'ಕೃಷಿ', 'விவசாய', 'రైతు', 'వ్యవసాయ', 'കർഷക', 'കൃഷി']],
    ['employment', ['job', 'employment', 'unemploy', 'work ', 'allowance', 'नौकरी', 'रोज़गार', 'रोजगार', 'बेरोजगार', 'ಉದ್ಯೋಗ', 'ನಿರುದ್ಯೋಗ', 'வேலை', 'ఉద్యోగ', 'ജോലി', 'തൊഴിൽ']],
    ['healthcare', ['hospital', 'health', 'treatment', 'medical bill', 'surgery', 'अस्पताल', 'इलाज', 'ಆಸ್ಪತ್ರೆ', 'ಚಿಕಿತ್ಸೆ', 'மருத்துவமனை', 'ఆసుపత్రి', 'ആശുപത്രി']],
    ['senior', ['pension', 'old age', 'senior citizen', 'पेंशन', 'ಪಿಂಚಣಿ', 'ஓய்வூதிய', 'పింఛను', 'పెన్షన్', 'പെൻഷൻ']],
    ['women', ['pregnan', 'maternity', 'new mother', 'head of the family', 'head of family', 'गर्भवती', 'ಗರ್ಭಿಣಿ', 'ಗೃಹಲಕ್ಷ್ಮಿ', 'கர்ப்ப', 'గర్భిణ', 'ഗർഭിണി']],
    ['disability', ['disab', 'handicap', 'divyang', 'विकलांग', 'दिव्यांग', 'ಅಂಗವಿಕಲ', 'மாற்றுத்திறன்', 'దివ్యాంగ', 'ഭിന്നശേഷി']],
  ];
  for (const [cat, words] of NEED_WORDS) if (has(t, words)) needs.push(cat);
  if (needs.length) p.need = needs.join(',');

  // Disability: we never infer a percentage, we only note that it was mentioned so we can ask.
  if (has(t, ['disab', 'handicap', 'wheelchair', 'blind', 'deaf', 'divyang', 'विकलांग', 'दिव्यांग', 'ಅಂಗವಿಕಲ', 'ವಿಕಲಚೇತನ', 'மாற்றுத்திறன்', 'దివ్యాంగ', 'వికలాంగ', 'ഭിന്നശേഷി'])) mentionsDisability = true;

  return { patch: p, mentionsDisability, detected: Object.keys(p) };
}
