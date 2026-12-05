import type { QAResult, FollowUp } from './qa';

/**
 * Everyday conversation: greetings, thanks, "who are you", feeling upset, and so on.
 * Replies are fixed, translated texts. They never contain scheme facts, numbers or links,
 * except the official mental-health helpline when someone says they are in distress.
 */

export type SmallTalk = 'greet' | 'howareyou' | 'thanks' | 'bye' | 'who' | 'capabilities' | 'ack' | 'upset' | 'distress' | 'joke' | 'compliment' | 'human';

const P: [SmallTalk, RegExp][] = [
  // Distress first: always answered with care and the Tele-MANAS helpline.
  ['distress', /(suicid|kill myself|end my life|want to die|don'?t want to live|self[- ]?harm|hurt myself|आत्महत्या|मरना चाहता|मरना चाहती|जीना नहीं|ಆತ್ಮಹತ್ಯೆ|ಸಾಯಬೇಕು|ಬದುಕಲು ಇಷ್ಟವಿಲ್ಲ)/i],
  ['human', /\b(talk to (a )?(human|person|officer|someone)|real person|customer care|call me)\b|किसी इंसान से|ಮನುಷ್ಯರೊಂದಿಗೆ/i],
  ['upset', /(frustrat|angry|upset|fed up|nobody (helps|listens)|no one (helps|listens)|tired of|so stressed|stressed|worried|helpless|परेशान|गुस्सा|तंग आ|चिंता|ಬೇಸರ|ಕೋಪ|ಚಿಂತೆ|ಸುಸ್ತಾಗಿದೆ)/i],
  ['who', /\b(who are you|what are you|your name|are you (a )?(bot|human|robot|ai|person|government))\b|आप कौन|तुम कौन|ನೀವು ಯಾರು|ನೀನು ಯಾರು/i],
  ['capabilities', /\b(what can you do|how can you help|what do you do|help me|can you help|what all can you)\b|क्या कर सकते|मदद कर सकते|ಏನು ಮಾಡಬಹುದು|ಸಹಾಯ ಮಾಡಬಹುದೇ/i],
  ['howareyou', /\b(how are you|how r u|how are u|how do you do|kaise ho|kaise hain)\b|कैसे हो|कैसे हैं|ಹೇಗಿದ್ದೀರಿ|ಹೇಗಿದ್ದೀಯ/i],
  ['thanks', /\b(thank|thanks|thx|thank u|dhanyavad|shukriya)\b|धन्यवाद|शुक्रिया|ಧನ್ಯವಾದ|ಥ್ಯಾಂಕ್ಸ್/i],
  ['bye', /\b(bye|goodbye|good bye|see you|good night|alvida)\b|अलविदा|शुभ रात्रि|ಬಾಯ್|ಶುಭ ರಾತ್ರಿ/i],
  ['joke', /\b(joke|make me laugh|something funny)\b|चुटकुला|ಜೋಕ್|ತಮಾಷೆ/i],
  ['compliment', /\b(you are (good|great|helpful|nice|awesome|smart)|good job|well done|great help|very helpful)\b|बहुत अच्छा|बढ़िया|ಚೆನ್ನಾಗಿದೆ|ಒಳ್ಳೆಯದು/i],
  ['greet', /^\s*(hi+|hello+|hey+|hai|namaste|namaskar|namaskara|good (morning|afternoon|evening)|hola|नमस्ते|नमस्कार|हेलो|हाय|ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|ಹಲೋ|ಹಾಯ್)(?=$|[\s,!.?])/i],
  ['ack', /^\s*(ok+|okay|fine|cool|great|nice|good|hmm+|k|sure|alright|got it|yes|no|ठीक|ठीक है|अच्छा|हाँ|नहीं|ಸರಿ|ಹೌದು|ಇಲ್ಲ)\s*[.!]*\s*$/i],
];

/** Small talk is recognised only in short messages, so real requests are never swallowed. */
export function detectSmallTalk(text: string): SmallTalk | null {
  const s = text.trim();
  const words = s.split(/\s+/).length;
  for (const [kind, re] of P) {
    if (!re.test(s)) continue;
    if (kind === 'distress') return kind; // any length
    if (kind === 'upset' && words <= 25) return kind;
    if (words <= 8) return kind;
  }
  return null;
}

const ASK_SCHEME: FollowUp = { type: 'ask', intent: 'list' };
const REPORT: FollowUp = { type: 'report' };
const CONTINUE: FollowUp = { type: 'continue' };

export function smallTalkAnswer(kind: SmallTalk): QAResult {
  const chips: Record<SmallTalk, FollowUp[]> = {
    greet: [CONTINUE, REPORT, ASK_SCHEME],
    howareyou: [CONTINUE, REPORT],
    thanks: [],
    bye: [],
    who: [CONTINUE, REPORT],
    capabilities: [CONTINUE, REPORT, ASK_SCHEME],
    ack: [],
    upset: [REPORT, CONTINUE],
    distress: [],
    joke: [CONTINUE],
    compliment: [],
    human: [REPORT],
  };
  return {
    intent: 'chat',
    titleKey: '',
    blocks: kind === 'distress'
      ? [{ k: 'p', key: 'chat.distress' }, { k: 'channels', items: [{ name: 'Tele-MANAS (free, 24×7, many languages)', phone: '14416', phoneNote: 'or 1-800-891-4416' }, { name: 'Emergency', phone: '112' }] }]
      : [{ k: 'p', key: `chat.${kind}` }],
    sources: kind === 'distress' ? [{ title: 'Tele-MANAS helpline', publisher: 'Press Information Bureau (MoHFW)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2022057' }] : [],
    links: [],
    followUps: chips[kind],
    chat: true,
  };
}
