import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { SCHEMES, SCHEME_MAP, DATASET_INFO } from '../shared/schemes';
import { evaluateAll } from '../shared/eligibility';
import { schemeStatus, istToday, FRESHNESS_DAYS, CLOSING_SOON_DAYS } from '../shared/applicationStatus';
import { parseSituation } from '../shared/parser';
import { geminiEnabled, geminiExtract, geminiChat } from './gemini';
import { detectGrievance, grievanceAnswer, grievanceChooser } from '../shared/grievance';
import { detectSmallTalk, smallTalkAnswer } from '../shared/smalltalk';
import { answerQuestion } from '../shared/qa';
import { LIFE_EVENTS, LIFE_EVENT_MAP, SERVICES, SERVICE_MAP, evaluateLifeEvent, type LifeEventId } from '../shared/lifeEvents';
import type { Profile } from '../shared/types';

/**
 * SevaPath API + static server. Zero runtime dependencies beyond Node 18+ (zod is bundled at build time).
 *
 *   GET    /api/health
 *   GET    /api/services[?category=&q=]
 *   GET    /api/services/:id
 *   POST   /api/eligibility           { profile }
 *   POST   /api/assistant/extract     { text, lang }
 *   POST   /api/assistant/answer      { text, profile } → grounded answer from the dataset + follow-up questions
 *   POST   /api/assistant/report      { text, profile } → official channel to report a problem (verified list)
 *   POST   /api/assistant/chat        { text } → short friendly reply (fixed replies; Gemini only if configured, links/numbers removed)
 *   GET    /api/life-events           life events and the public services they lead to
 *   POST   /api/life-events/:id       { profile, answers } → personalised to-do list (rules + dates, no AI)
 *   GET    /api/verify/:id            checks official source links respond (cached 10 min)
 *   GET|PUT|DELETE /api/progress/:id  opt-in save & resume (random UUID, no personal identifiers)
 */

// ───────── config ─────────
const ROOT = process.env.SEVAPATH_ROOT || process.cwd();
loadEnv(path.join(ROOT, '.env'));
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(ROOT, 'dist', 'public');
const DATA_DIR = path.join(ROOT, 'data');
const STORE_FILE = path.join(DATA_DIR, 'progress.json');

function loadEnv(file: string) {
  try {
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch {
    /* no .env file: demo mode */
  }
}

// ───────── tiny file-backed store (swap for MongoDB/PostgreSQL via the same 3 functions) ─────────
type Stored = { data: unknown; updatedAt: string };
let cache: Record<string, Stored> | null = null;
function readStore(): Record<string, Stored> {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
  } catch {
    cache = {};
  }
  return cache!;
}
function writeStore() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = STORE_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(cache ?? {}));
  fs.renameSync(tmp, STORE_FILE);
}
const store = {
  get: (id: string) => readStore()[id] ?? null,
  put: (id: string, data: unknown) => {
    readStore()[id] = { data, updatedAt: new Date().toISOString() };
    writeStore();
  },
  del: (id: string) => {
    delete readStore()[id];
    writeStore();
  },
};

// ───────── rate limiting (per IP, sliding minute) ─────────
const hits = new Map<string, number[]>();
function limited(ip: string, bucket: string, max: number) {
  const k = `${bucket}:${ip}`;
  const now = Date.now();
  const arr = (hits.get(k) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(k, arr);
  return arr.length > max;
}

// ───────── validation ─────────
const ProfileIn = z.record(z.string().max(40), z.union([z.string().max(60), z.number().min(0).max(130), z.null()])).refine((o) => Object.keys(o).length <= 40);
const ExtractIn = z.object({ text: z.string().min(1).max(1000), lang: z.enum(['en', 'hi', 'kn', 'ta', 'te', 'ml']).default('en') });
const ProgressIn = z.object({
  profile: ProfileIn,
  asked: z.array(z.string().max(40)).max(40),
  saved: z.array(z.string().max(60)).max(50),
  checklists: z.record(z.string().max(60), z.record(z.string().max(40), z.boolean())),
  journeys: z.record(z.string().max(60), z.record(z.string().max(40), z.boolean())),
  recent: z.array(z.string().max(60)).max(20),
  lifeEvents: z
    .record(z.enum(['baby', 'college', 'job_loss', 'retirement']), z.object({
      answers: z.record(z.string().max(40), z.union([z.string().max(40), z.number(), z.null()])).refine((o) => Object.keys(o).length <= 20),
      done: z.record(z.string().max(80), z.boolean()),
    }))
    .optional(),
  updatedAt: z.number().optional(),
});
const UUIDish = /^[0-9a-f-]{20,64}$/i;

// ───────── link verification cache ─────────
const verifyCache = new Map<string, { at: number; results: Record<string, { ok: boolean; status: number | null; checkedAt: string }> }>();
async function checkUrl(url: string) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7000);
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': 'SevaPath-link-check/1.0' } });
    if (res.status === 405 || res.status === 403 || res.status === 501) {
      res = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': 'SevaPath-link-check/1.0' } });
    }
    return { ok: res.status < 400, status: res.status, checkedAt: new Date().toISOString() };
  } catch {
    return { ok: false, status: null, checkedAt: new Date().toISOString() };
  } finally {
    clearTimeout(timer);
  }
}

// ───────── helpers ─────────
const SEC_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=(self)',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

function send(res: http.ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  const json = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEC_HEADERS, ...headers });
  res.end(json);
}

async function readJson(req: http.IncomingMessage, limit = 64 * 1024): Promise<unknown> {
  const type = req.headers['content-type'] || '';
  if (!type.includes('application/json')) throw Object.assign(new Error('Content-Type must be application/json'), { status: 415 });
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > limit) throw Object.assign(new Error('Payload too large'), { status: 413 });
    chunks.push(c as Buffer);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
  } catch {
    throw Object.assign(new Error('Invalid JSON'), { status: 400 });
  }
}

function summary(s: (typeof SCHEMES)[number]) {
  return { id: s.id, name: s.name, shortName: s.shortName, level: s.level, state: s.state, department: s.department, category: s.category, description: s.description, applyUrl: s.applyUrl, lastVerified: s.lastVerified };
}

function cleanProfile(p: Record<string, unknown>): Profile {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(p)) if (v !== null && v !== undefined) out[k] = v;
  return out as Profile;
}

// ───────── API router ─────────
async function api(req: http.IncomingMessage, res: http.ServerResponse, url: URL) {
  const ip = (req.socket.remoteAddress || 'unknown').replace('::ffff:', '');
  const method = req.method || 'GET';
  const p = url.pathname.replace(/\/+$/, '');

  if (limited(ip, 'all', 240)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });

  if (p === '/api/health' && method === 'GET') {
    return send(res, 200, { ok: true, engine: geminiEnabled() ? 'gemini' : 'rules', dataset: DATASET_INFO });
  }

  if (p === '/api/services' && method === 'GET') {
    const cat = url.searchParams.get('category');
    const q = (url.searchParams.get('q') || '').toLowerCase().slice(0, 100);
    const list = SCHEMES.filter((s) => (!cat || s.category === cat) && (!q || `${s.name} ${s.description}`.toLowerCase().includes(q)));
    return send(res, 200, { dataset: DATASET_INFO, services: list.map(summary) });
  }

  let m = p.match(/^\/api\/services\/([a-z0-9-]{1,60})$/);
  if (m && method === 'GET') {
    const s = SCHEME_MAP[m[1]];
    return s ? send(res, 200, { dataset: DATASET_INFO, service: s }) : send(res, 404, { error: 'Service not found' });
  }

  if (p === '/api/eligibility' && method === 'POST') {
    const body = z.object({ profile: ProfileIn }).safeParse(await readJson(req));
    if (!body.success) return send(res, 400, { error: 'Invalid profile' });
    const profile = cleanProfile(body.data.profile);
    const evaluations = evaluateAll(SCHEMES, profile);
    const statuses = Object.fromEntries(SCHEMES.map((s) => { const st = schemeStatus(s, profile); return [s.id, { status: st.status, keyDate: st.keyDate, daysLeft: st.daysLeft, closingSoon: st.closingSoon, rolling: st.rolling, checkedOn: st.checkedOn }]; }));
    return send(res, 200, { dataset: DATASET_INFO, today: istToday(), evaluations, statuses, note: 'Guidance only. Eligibility is decided by the implementing department. Status is computed from stored official dates.' });
  }

  if (p === '/api/assistant/extract' && method === 'POST') {
    if (limited(ip, 'extract', 30)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
    const body = ExtractIn.safeParse(await readJson(req, 8 * 1024));
    if (!body.success) return send(res, 400, { error: 'Invalid request' });
    const rules = parseSituation(body.data.text);
    const ai = await geminiExtract(body.data.text);
    if (ai) {
      // AI result first; rule-based result fills any gaps.
      return send(res, 200, { patch: { ...rules.patch, ...ai.patch }, mentionsDisability: ai.mentionsDisability || rules.mentionsDisability, engine: 'gemini' });
    }
    return send(res, 200, { patch: rules.patch, mentionsDisability: rules.mentionsDisability, engine: 'rules' });
  }

  if (p === '/api/assistant/answer' && method === 'POST') {
    if (limited(ip, 'answer', 60)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
    const body = z.object({ text: z.string().min(1).max(1000), profile: ProfileIn.default({}) }).safeParse(await readJson(req, 16 * 1024));
    if (!body.success) return send(res, 400, { error: 'Invalid request' });
    const answer = answerQuestion(body.data.text, cleanProfile(body.data.profile));
    return send(res, 200, { answer, note: answer ? 'Answer built only from the verified dataset. Text keys are translated by the client.' : 'Not a question: send it to /api/assistant/extract instead.' });
  }

  if (p === '/api/assistant/report' && method === 'POST') {
    if (limited(ip, 'report', 60)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
    const body = z.object({ text: z.string().min(1).max(1000), profile: ProfileIn.default({}) }).safeParse(await readJson(req, 16 * 1024));
    if (!body.success) return send(res, 400, { error: 'Invalid request' });
    const g = detectGrievance(body.data.text);
    if (!g) return send(res, 200, { answer: null });
    return send(res, 200, { answer: g.category ? grievanceAnswer(g.category, cleanProfile(body.data.profile)) : grievanceChooser() });
  }

  if (p === '/api/assistant/chat' && method === 'POST') {
    if (limited(ip, 'chat', 30)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
    const body = z.object({ text: z.string().min(1).max(500) }).safeParse(await readJson(req, 8 * 1024));
    if (!body.success) return send(res, 400, { error: 'Invalid request' });
    const kind = detectSmallTalk(body.data.text);
    if (kind) return send(res, 200, { answer: smallTalkAnswer(kind), engine: 'fixed' });
    const reply = await geminiChat(body.data.text);
    return send(res, 200, { reply, engine: reply ? 'gemini' : 'none' });
  }

  if (p === '/api/status' && method === 'GET') {
    const statuses = SCHEMES.map((s) => ({ id: s.id, name: s.shortName, portal: s.application.portal?.code, ...schemeStatus(s, {}) }));
    return send(res, 200, { today: istToday(), timezone: 'Asia/Kolkata (closing dates end at 23:59:59 IST)', freshnessDays: FRESHNESS_DAYS, closingSoonDays: CLOSING_SOON_DAYS, statuses });
  }

  if (p === '/api/life-events' && method === 'GET') {
    return send(res, 200, {
      checkedOn: SERVICES[0]?.lastVerified,
      events: LIFE_EVENTS.map((e) => ({ id: e.id, items: e.items })),
      services: SERVICES,
    });
  }

  m = p.match(/^\/api\/life-events\/([a-z_]{1,20})$/);
  if (m && method === 'POST') {
    if (!(m[1] in LIFE_EVENT_MAP)) return send(res, 404, { error: 'Life event not found' });
    const body = z.object({
      profile: ProfileIn,
      answers: z.record(z.string().max(40), z.union([z.string().max(40), z.number(), z.null()])).default({}),
    }).safeParse(await readJson(req));
    if (!body.success) return send(res, 400, { error: 'Invalid request' });
    const items = evaluateLifeEvent(m[1] as LifeEventId, cleanProfile(body.data.profile), body.data.answers);
    return send(res, 200, {
      today: istToday(),
      items: items.map((i) => ({ key: i.key, action: i.action, timing: i.timing, missing: i.missing, name: i.service?.name ?? SCHEME_MAP[i.schemeId!]?.name })),
      note: 'Guidance only. Decided by rules and dates from official sources; the department makes the final decision.',
    });
  }

  m = p.match(/^\/api\/verify\/([a-z0-9-]{1,60})$/);
  if (m && method === 'GET') {
    const s = SCHEME_MAP[m[1]] ?? SERVICE_MAP[m[1]];
    if (!s) return send(res, 404, { error: 'Service not found' });
    const cached = verifyCache.get(s.id);
    if (cached && Date.now() - cached.at < 10 * 60_000) return send(res, 200, { results: cached.results, cached: true });
    if (limited(ip, 'verify', 10)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
    // Only URLs from the curated dataset are ever fetched (no user-supplied URLs → no SSRF).
    const entries = await Promise.all(s.sources.map(async (src) => [src.id, await checkUrl(src.url)] as const));
    const results = Object.fromEntries(entries);
    verifyCache.set(s.id, { at: Date.now(), results });
    return send(res, 200, { results, cached: false });
  }

  m = p.match(/^\/api\/progress\/([^/]+)$/);
  if (m) {
    const id = m[1];
    if (!UUIDish.test(id)) return send(res, 400, { error: 'Invalid resume code' });
    if (limited(ip, 'progress', 60)) return send(res, 429, { error: 'Too many requests. Please wait a minute.' });
    if (method === 'GET') {
      const rec = store.get(id);
      return rec ? send(res, 200, rec) : send(res, 404, { error: 'Not found' });
    }
    if (method === 'PUT') {
      const body = ProgressIn.safeParse(await readJson(req));
      if (!body.success) return send(res, 400, { error: 'Invalid progress data' });
      store.put(id, { ...body.data, profile: cleanProfile(body.data.profile) });
      return send(res, 200, { ok: true });
    }
    if (method === 'DELETE') {
      store.del(id);
      return send(res, 200, { ok: true });
    }
  }

  return send(res, 404, { error: 'Not found' });
}

// ───────── static files ─────────
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

function serveStatic(req: http.IncomingMessage, res: http.ServerResponse, url: URL) {
  let rel = decodeURIComponent(url.pathname);
  if (rel.includes('\0')) return send(res, 400, { error: 'Bad path' });
  let file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, { error: 'Forbidden' });
  let isAsset = true;
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    // SPA fallback: every non-file route renders the app shell
    file = path.join(PUBLIC_DIR, 'index.html');
    isAsset = false;
  }
  const ext = path.extname(file);
  const gz = file + '.gz';
  const acceptsGzip = /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
  const useGz = acceptsGzip && fs.existsSync(gz);
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': isAsset && rel.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    ...(useGz ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}),
    ...SEC_HEADERS,
  });
  fs.createReadStream(useGz ? gz : file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Method not allowed' });
    return serveStatic(req, res, url);
  } catch (e: any) {
    const status = typeof e?.status === 'number' ? e.status : 500;
    if (status === 500) console.error(e);
    if (!res.headersSent) send(res, status, { error: status === 500 ? 'Server error' : e.message });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n  SevaPath running at http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
  console.log(`  Assistant engine: ${geminiEnabled() ? 'Gemini (server-side)' : 'rule-based demo mode (set GEMINI_API_KEY in .env to enable Gemini)'}`);
  console.log(`  Dataset: ${DATASET_INFO.count} services, checked ${DATASET_INFO.checkedOn}\n`);
});
