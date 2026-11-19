// IV-AI Office server: one business, one process, one event log on disk.
// Self-host it in Docker (see Dockerfile) or run many of these, one per customer,
// for the hosted Office Cloud. No framework: Node's http module only.
//
//   PORT=8787  DATA_DIR=./data  OFFICE_TOKEN=...  ANTHROPIC_API_KEY=...  OFFICE_MODEL=(optional)
//   OFFICE_PRICE_IN / OFFICE_PRICE_OUT ($ per million tokens, required for Claude mode)
//   OFFICE_BUDGET_USD=5   OFFICE_PROVIDER=demo|claude   OFFICE_PACE_MS=900 (demo pacing)

import http from 'node:http';
import { readFile, appendFile, mkdir, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { Office } from './engine/harness.mjs';
import { createDemoProvider } from './engine/providers/demo.mjs';
import { activeAgents, findAgent } from './engine/roster.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const DATA_DIR = process.env.DATA_DIR || join(ROOT, 'data');
const MAX_BODY = 64 * 1024;

// ---------- event store on disk (append-only JSONL: the office's whole history) ----------
class FileStore {
  constructor(file) { this.file = file; this.subs = new Set(); this.queue = Promise.resolve(); }
  async load() {
    if (!existsSync(this.file)) return [];
    const text = await readFile(this.file, 'utf8');
    const out = [];
    for (const line of text.split('\n')) {
      if (!line.trim()) continue;
      try { out.push(JSON.parse(line)); } catch { /* a torn last line from a crash: skip it */ }
    }
    return out;
  }
  append(e) {
    // Serialise writes so lines never interleave.
    this.queue = this.queue.then(() => appendFile(this.file, `${JSON.stringify(e)}\n`));
    for (const fn of this.subs) { try { fn(e); } catch { /* ignore */ } }
    return this.queue.then(() => e);
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
}

async function ownerToken() {
  if (process.env.OFFICE_TOKEN) return process.env.OFFICE_TOKEN;
  const f = join(DATA_DIR, 'owner-token');
  if (existsSync(f)) return (await readFile(f, 'utf8')).trim();
  const t = randomBytes(18).toString('base64url');
  await writeFile(f, `${t}\n`, { mode: 0o600 });
  return t;
}

async function makeProvider() {
  const want = process.env.OFFICE_PROVIDER || (process.env.ANTHROPIC_API_KEY ? 'claude' : 'demo');
  if (want === 'claude') {
    const { createClaudeProvider, resolveModel } = await import('./engine/providers/claude.mjs');
    const prices = [Number(process.env.OFFICE_PRICE_IN), Number(process.env.OFFICE_PRICE_OUT)];
    if (!prices.every((p) => Number.isFinite(p) && p > 0)) {
      console.error('Claude mode needs OFFICE_PRICE_IN and OFFICE_PRICE_OUT ($ per million tokens for your model, from Anthropic\'s pricing page) so the budget breaker can stop spend. Not starting.');
      process.exit(1);
    }
    const model = process.env.OFFICE_MODEL || await resolveModel();
    return { provider: createClaudeProvider({ model, prices }), paceMs: Number(process.env.OFFICE_PACE_MS || 0) };
  }
  return { provider: createDemoProvider(), paceMs: Number(process.env.OFFICE_PACE_MS || 900) };
}

// ---------- boot ----------
await mkdir(DATA_DIR, { recursive: true });
const TOKEN = await ownerToken();
const store = new FileStore(join(DATA_DIR, 'events.jsonl'));
const { provider, paceMs } = await makeProvider();
const catalog = JSON.parse(await readFile(join(ROOT, 'engine', 'catalog.json'), 'utf8'));
const office = await new Office({ store, provider, catalog, config: { paceMs, budgetUsd: Number(process.env.OFFICE_BUDGET_USD || 5) } }).init();
if (!office.state.profile) await office.configure({ businessName: process.env.OFFICE_NAME || 'My business', ownerName: 'Owner' });

// ---------- http helpers ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.ico': 'image/x-icon' };
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src 'self'",
};

function send(res, code, body, headers = {}) {
  const isObj = typeof body === 'object' && !(body instanceof Buffer);
  res.writeHead(code, { ...SECURITY, 'Content-Type': isObj ? 'application/json' : 'text/plain; charset=utf-8', ...headers });
  res.end(isObj ? JSON.stringify(body) : body);
}

function authed(req, url) {
  const h = req.headers.authorization || '';
  const given = h.startsWith('Bearer ') ? h.slice(7) : url.searchParams.get('token') || '';
  const a = Buffer.from(given); const b = Buffer.from(TOKEN);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function body(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw Object.assign(new Error('body too large'), { code: 413 }); chunks.push(c); }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { throw Object.assign(new Error('invalid JSON'), { code: 400 }); }
}

// Simple per-IP limiter for writes: 30 per minute.
const hits = new Map();
function limited(ip) {
  const now = Date.now(); const w = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  w.push(now); hits.set(ip, w);
  return w.length > 30;
}

const text = (v, n = 4000) => String(v ?? '').slice(0, n).trim();

// The page source is a body fragment (the same file is published as the demo artifact),
// so the server wraps it in a document.
async function page() {
  const frag = await readFile(join(ROOT, 'public', 'office.html'), 'utf8');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><link rel="icon" href="data:,"><style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}[hidden]{display:none!important}</style></head><body>${frag}</body></html>`;
}

async function serveStatic(res, path) {
  if (path === '/' || path === '/index.html') return send(res, 200, await page(), { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  // Public UI plus the isomorphic engine modules (never the Claude provider or server files).
  let p = path;
  if (!p.startsWith('/engine/') && !p.startsWith('/public/')) p = `/public${p}`;
  if (p.includes('/providers/claude')) return send(res, 404, 'Not found');
  const file = normalize(join(ROOT, p));
  if (!file.startsWith(join(ROOT, 'public')) && !file.startsWith(join(ROOT, 'engine'))) return send(res, 404, 'Not found');
  try {
    if (!(await stat(file)).isFile()) throw new Error();
    send(res, 200, await readFile(file), { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  } catch { send(res, 404, 'Not found'); }
}

// ---------- routes ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://local');
  const path = url.pathname;
  try {
    if (path === '/api/health') {
      return send(res, 200, { ok: true, mode: provider.name, model: provider.model || null, office: office.state.profile?.businessName, agents: activeAgents(office.state).length });
    }
    if (!path.startsWith('/api/')) return serveStatic(res, path);
    if (!authed(req, url)) return send(res, 401, { error: 'owner token required' });

    if (req.method === 'GET' && path === '/api/events') {
      // Server-sent events: the full log since `since`, then live. The UI reduces it with the same state.mjs.
      res.writeHead(200, { ...SECURITY, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      const since = Number(url.searchParams.get('since') || 0);
      for (const e of await store.load()) if (e.seq > since) res.write(`data: ${JSON.stringify(e)}\n\n`);
      const off = store.subscribe((e) => res.write(`data: ${JSON.stringify(e)}\n\n`));
      const ping = setInterval(() => res.write(': ping\n\n'), 25_000);
      req.on('close', () => { off(); clearInterval(ping); });
      return;
    }
    if (req.method === 'GET' && path === '/api/state') return send(res, 200, office.state);
    const md = path.match(/^\/api\/tasks\/([\w-]+)\.md$/);
    if (req.method === 'GET' && md) {
      const t = office.state.tasks[md[1]];
      if (!t?.deliverable) return send(res, 404, { error: 'no deliverable' });
      return send(res, 200, t.deliverable, { 'Content-Type': 'text/markdown; charset=utf-8', 'Content-Disposition': `attachment; filename="${md[1]}.md"` });
    }
    if (req.method !== 'POST') return send(res, 404, { error: 'not found' });
    if (limited(req.socket.remoteAddress)) return send(res, 429, { error: 'slow down' });
    const b = await body(req);

    if (path === '/api/say') {
      const t = text(b.text); if (!t) return send(res, 400, { error: 'text required' });
      office.say(t).catch((e) => console.error('say failed', e));
      return send(res, 202, { ok: true });
    }
    const chat = path.match(/^\/api\/chat\/([\w-]+)$/);
    if (chat) {
      const t = text(b.text); if (!t) return send(res, 400, { error: 'text required' });
      const who = findAgent(office.state, chat[1]); if (!who || who.status === 'retired') return send(res, 404, { error: 'no such agent' });
      office.chatWith(chat[1], t).catch((e) => console.error('chat failed', e));
      return send(res, 202, { ok: true });
    }
    const ap = path.match(/^\/api\/approvals\/([\w-]+)$/);
    if (ap) {
      await office.decide(ap[1], b.decision);
      return send(res, 200, { ok: true });
    }
    if (path === '/api/office') {
      const p = {};
      for (const k of ['businessName', 'ownerName', 'about', 'audience', 'voice', 'rules', 'skin']) if (k in b) p[k] = text(b[k], 3000);
      if ('autoOrg' in b) p.autoOrg = b.autoOrg === true;
      // Saving the profile can start Ishu designing the company (model calls), so it runs in the background.
      office.configure(p).catch((e) => console.error('configure failed', e));
      return send(res, 202, { ok: true });
    }
    if (path === '/api/review') {
      office.reviewTeam().catch((e) => console.error('review failed', e));
      return send(res, 202, { ok: true });
    }
    return send(res, 404, { error: 'not found' });
  } catch (err) {
    return send(res, err.code === 413 ? 413 : err.code === 400 ? 400 : 500, { error: String(err.message || err) });
  }
});

server.listen(PORT, () => {
  console.log(`IV-AI Office on http://localhost:${PORT}  (mode: ${provider.name}${provider.model ? `, ${provider.model}` : ''})`);
  if (!process.env.OFFICE_TOKEN) console.log(`Owner token (also in ${join(DATA_DIR, 'owner-token')}): ${TOKEN}`);
});

export { server };
