import { z } from 'zod';
import type { Profile } from '../shared/types';

/**
 * Optional Gemini integration. Used ONLY to turn a citizen's free-text description into structured
 * profile fields. It never produces eligibility rules, documents, links or any scheme facts.
 * The response is validated against the same closed enums as the rule-based parser.
 */

const yn = z.enum(['yes', 'no']);
export const ProfileSchema = z
  .object({
    need: z.string().regex(/^(education|women|agriculture|employment|healthcare|senior|disability)(,(education|women|agriculture|employment|healthcare|senior|disability))*$/),
    state: z.string().max(60),
    age: z.number().int().min(1).max(120),
    gender: z.enum(['female', 'male', 'other']),
    occupation: z.enum(['student', 'farmer', 'unemployed', 'unorganised', 'salaried', 'homemaker', 'retired']),
    educationLevel: z.enum(['school', 'class12', 'diploma', 'ug', 'pg', 'graduate_done', 'diploma_done', 'none']),
    courseType: z.enum(['technical', 'general', 'medical', 'other']),
    yearOfStudy: z.enum(['first', 'lateral_second', 'later']),
    incomeBand: z.enum(['lt1', '1to2.5', '2.5to4.5', '4.5to8', 'gt8']),
    category: z.enum(['sc', 'st', 'obc', 'general', 'minority']),
    aicteInstitution: yn,
    regularCourse: yn,
    otherScholarship: yn,
    landOwner: yn,
    pregnancy: z.enum(['pregnant', 'recent_birth', 'no']),
    childOrder: z.enum(['first', 'second_girl', 'other']),
    bplCard: yn,
    rationHead: yn,
    incomeTaxPayer: yn,
    unemployed180: yn,
    savingsAccount: yn,
  })
  .partial();

const PROMPT = `You extract facts about an Indian citizen from their message for a government-service guidance tool.
Return ONLY a JSON object. Include a key ONLY if the message states it clearly. Never guess. Do not infer income from words like "poor".
If the message is about someone else (e.g. "my mother"), extract facts about that person.
Allowed keys and values:
need: what help they ask for, comma-separated from education|women|agriculture|employment|healthcare|senior|disability (e.g. "healthcare,senior")
state: Indian state/UT name in English (e.g. "Karnataka")
age: integer
gender: female|male|other
occupation: student|farmer|unemployed|unorganised|salaried|homemaker|retired
educationLevel: school|class12|diploma|ug|pg|graduate_done|diploma_done|none  (ug = currently studying a degree; graduate_done = finished a degree)
courseType: technical|general|medical|other  (engineering = technical)
yearOfStudy: first|lateral_second|later
incomeBand (annual family income, lakh rupees): lt1|1to2.5|2.5to4.5|4.5to8|gt8
category (only if the person names it): sc|st|obc|general|minority
aicteInstitution, regularCourse, otherScholarship, landOwner, bplCard, rationHead (woman registered head of family on ration card), incomeTaxPayer, unemployed180, savingsAccount: yes|no
pregnancy: pregnant|recent_birth|no
childOrder: first|second_girl|other
Also include "mentionsDisability": true if the person mentions a disability.
Message (may be in English, Hindi, Kannada, Tamil, Telugu or Malayalam):`;

export function geminiEnabled() {
  return Boolean(process.env.GEMINI_API_KEY);
}

export async function geminiExtract(text: string): Promise<{ patch: Profile; mentionsDisability: boolean } | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      signal: ctrl.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${PROMPT}\n"""${text}"""` }] }],
        generationConfig: { temperature: 0, responseMimeType: 'application/json', maxOutputTokens: 400 },
      }),
    });
    if (!res.ok) return null;
    const json: any = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return null;
    const obj = JSON.parse(raw);
    const mentionsDisability = obj?.mentionsDisability === true;
    // Validate field-by-field so one bad value does not discard the rest.
    const patch: Record<string, unknown> = {};
    const shape = ProfileSchema.shape as Record<string, z.ZodTypeAny>;
    for (const [k, v] of Object.entries(obj ?? {})) {
      const s = shape[k];
      if (!s) continue;
      const r = s.safeParse(v);
      if (r.success && r.data !== undefined) patch[k] = r.data;
    }
    return { patch: patch as Profile, mentionsDisability };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

const CHAT_PROMPT = `You are the friendly chat companion inside SevaPath, an independent (non-government) guidance tool for Indian citizens.
Reply in the same language as the user, warmly and briefly (at most 2 short sentences).
STRICT RULES:
- Never state facts about government schemes, eligibility, amounts, deadlines, documents, phone numbers, websites, laws, medical or financial advice.
- If the user needs any of that, say you can help with it here (finding services, answering questions about listed services, or reporting a problem).
- Never claim to be a government official or service. Never ask for passwords, OTPs, bank or Aadhaar numbers.
User message:`;

/** Remove anything that could look like an official fact: links, emails and numbers. */
export function sanitizeChat(text: string): string {
  return text
    .replace(/https?:\/\/\S+|www\.\S+/gi, '')
    .replace(/\S+@\S+\.\S+/g, '')
    .replace(/[₹$]?\s?\d[\d,.\-\s]{2,}\d/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, 300);
}

/** Optional casual conversation. Returns null when Gemini is not configured or fails (the app then uses fixed replies). */
export async function geminiChat(text: string): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      signal: ctrl.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${CHAT_PROMPT}\n"""${text}"""` }] }],
        generationConfig: { temperature: 0.6, maxOutputTokens: 120 },
      }),
    });
    if (!res.ok) return null;
    const json: any = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    const clean = typeof raw === 'string' ? sanitizeChat(raw) : '';
    return clean.length >= 2 ? clean : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
