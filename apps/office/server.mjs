// IV-AI platform server: many founders' AI offices in one Node process on the iv-ai server.
// No framework: Node's http module. Each founder's owner token opens their own office;
// the operator's admin token manages tenants. See docs/SETUP-STUDENT.md.
//
// Settings (all optional except where noted; see .env.example):
//   PORT, DATA_DIR, OFFICE_PACE_MS, OFFICE_BUDGET_USD
//   Claude (per founder key):  OFFICE_PRICE_OPUS_IN/OUT, OFFICE_PRICE_SONNET_IN/OUT, OFFICE_PRICE_HAIKU_IN/OUT ($ per M tokens; required for live Claude)
//                              OFFICE_MODEL_OPUS/SONNET/HAIKU (optional; else the newest of each family)
//   Free models:               OFFICE_GEMINI_MODEL, OFFICE_OPENROUTER_MODEL, OFFICE_OLLAMA_MODEL (+ OFFICE_OLLAMA_URL)
//   Billing:                   OFFICE_USD_INR, OFFICE_SERVER_COST_INR, OFFICE_SERVER_FLOOR_INR, OFFICE_FEE_RATE, OFFICE_FEE_BASE, OFFICE_GST_RATE
//   Wallet top-ups:            OFFICE_WALLET_DEV=1 credits directly (testing only); Razorpay live is the next milestone

import http from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Platform } from './platform.mjs';
import { findAgent, activeAgents } from './engine/roster.mjs';
import { monthlyBill } from './engine/billing.mjs';
import { CONNECTIONS, connectionsNeeded } from './engine/models.mjs';
import { createOpenAICompatProvider, ENDPOINTS } from './engine/providers/openai-compatible.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const DATA_DIR = process.env.DATA_DIR || join(ROOT, 'data');
const MAX_BODY = 64 * 1024;
const env = process.env;

// ---------- live providers for a founder, from their own keys ----------
const modelCache = new Map();   // anthropic key hash -> resolved family ids
async function makeProviders(tenant, keys) {
  const providers = {};
  if (keys.anthropic) {
    const prices = {};
    for (const f of ['opus', 'sonnet', 'haiku']) {
      const p = [Number(env[`OFFICE_PRICE_${f.toUpperCase()}_IN`]), Number(env[`OFFICE_PRICE_${f.toUpperCase()}_OUT`])];
      if (p.every((x) => Number.isFinite(x) && x > 0)) prices[f] = p;
    }
    if (Object.keys(prices).length === 3) {
      const { createClaudeProvider, resolveModel } = await import('./engine/providers/claude.mjs');
      const { default: Anthropic } = await import('@anthropic-ai/sdk');
      const client = new Anthropic({ apiKey: keys.anthropic });
      const ck = (await import('node:crypto')).createHash('sha256').update(keys.anthropic).digest('hex');
      if (!modelCache.has(ck)) {
        const models = {};
        for (const f of ['opus', 'sonnet', 'haiku']) models[f] = env[`OFFICE_MODEL_${f.toUpperCase()}`] || await resolveModel(client, f).catch(() => null);
        modelCache.set(ck, models);
      }
      const models = modelCache.get(ck);
      if (models.opus && models.sonnet && models.haiku) providers.anthropic = createClaudeProvider({ client, models, prices });
      else console.error(`[${tenant.id}] could not resolve every Claude family for this key`);
    } else console.error('Claude prices are not set (OFFICE_PRICE_*); founders stay on the demo engine until they are');
  }
  const open = [['google-ai-studio', env.OFFICE_GEMINI_MODEL], ['openrouter', env.OFFICE_OPENROUTER_MODEL]];
  for (const [id, model] of open) if (keys[id] && model) providers[id] = createOpenAICompatProvider({ name: id, baseUrl: ENDPOINTS[id], apiKey: keys[id], model });
  if (env.OFFICE_OLLAMA_MODEL) providers.ollama = createOpenAICompatProvider({ name: 'ollama', baseUrl: env.OFFICE_OLLAMA_URL || ENDPOINTS.ollama, model: env.OFFICE_OLLAMA_MODEL });
  return { providers };
}

await mkdir(DATA_DIR, { recursive: true });
const catalog = JSON.parse(await readFile(join(ROOT, 'engine', 'catalog.json'), 'utf8'));
const platform = await new Platform({ dataDir: DATA_DIR, env, catalog, makeProviders }).init();

// ---------- http helpers ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.ico': 'image/x-icon' };
const SECURITY = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src 'self'",
};
function send(res, code, body, headers = {}) {
  const isObj = typeof body === 'object' && !(body instanceof Buffer);
  res.writeHead(code, { ...SECURITY, 'Content-Type': isObj ? 'application/json' : 'text/plain; charset=utf-8', ...headers });
  res.end(isObj ? JSON.stringify(body) : body);
}
const tokenOf = (req, url) => { const h = req.headers.authorization || ''; return h.startsWith('Bearer ') ? h.slice(7) : url.searchParams.get('token') || ''; };
async function body(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw Object.assign(new Error('body too large'), { code: 413 }); chunks.push(c); }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { throw Object.assign(new Error('invalid JSON'), { code: 400 }); }
}
const hits = new Map();
function limited(ip) { const now = Date.now(); const w = (hits.get(ip) || []).filter((t) => now - t < 60_000); w.push(now); hits.set(ip, w); return w.length > 60; }
const text = (v, n = 4000) => String(v ?? '').slice(0, n).trim();

async function page() {
  const frag = await readFile(join(ROOT, 'public', 'office.html'), 'utf8');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><link rel="icon" href="data:,"><style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}[hidden]{display:none!important}</style></head><body>${frag}</body></html>`;
}
async function serveStatic(res, path) {
  if (path === '/' || path === '/index.html') return send(res, 200, await page(), { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  let p = path;
  if (!p.startsWith('/engine/') && !p.startsWith('/public/')) p = `/public${p}`;
  if (p.includes('/providers/claude') || p.includes('/providers/openai-compatible') || p.includes('/providers/prompts')) return send(res, 404, 'Not found');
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
    if (path === '/api/health') return send(res, 200, { ok: true, platform: 'iv-ai', offices: platform.tenants.size });
    if (!path.startsWith('/api/')) return serveStatic(res, path);
    const token = tokenOf(req, url);

    // Operator (Ishan) routes
    if (path.startsWith('/api/admin/')) {
      if (!platform.isAdmin(token)) return send(res, 401, { error: 'admin token required' });
      if (req.method === 'GET' && path === '/api/admin/tenants') {
        const rows = [];
        for (const t of platform.tenants.values()) {
          const b = await platform.billing(t.id);
          rows.push({ id: t.id, name: t.name, createdAt: t.createdAt, connected: Object.keys(t.secrets || {}), walletInr: b.balanceInr, feesInr: b.charges.filter((c) => c.kind === 'fee').reduce((n, c) => n + c.inr, 0), meteredInr: b.meteredInr });
        }
        return send(res, 200, { tenants: rows, serverShareInr: platform.serverShareInr(), settings: platform.settings() });
      }
      if (req.method === 'POST' && path === '/api/admin/tenants') {
        const b = await body(req);
        const name = text(b.name, 80); if (!name) return send(res, 400, { error: 'name required' });
        const { tenant, token: t } = await platform.createTenant(name);
        return send(res, 201, { id: tenant.id, token: t, note: 'Give this token to the founder once; it is not stored.' });
      }
      if (req.method === 'POST' && path === '/api/admin/accrue') {
        const out = {};
        for (const id of platform.tenants.keys()) out[id] = await platform.accrue(id);
        return send(res, 200, out);
      }
      return send(res, 404, { error: 'not found' });
    }

    const tenant = platform.tenantFor(token);
    if (!tenant) return send(res, 401, { error: 'owner token required' });
    const office = await platform.office(tenant.id);

    if (req.method === 'GET' && path === '/api/me') {
      return send(res, 200, { tenant: tenant.id, name: tenant.name, live: !!office.providers.anthropic, connected: Object.keys(tenant.secrets || {}), agents: activeAgents(office.state).length });
    }
    if (req.method === 'GET' && path === '/api/events') {
      res.writeHead(200, { ...SECURITY, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      const since = Number(url.searchParams.get('since') || 0);
      for (const e of await office.store$.load()) if (e.seq > since) res.write(`data: ${JSON.stringify(e)}\n\n`);
      const off = office.store$.subscribe((e) => res.write(`data: ${JSON.stringify(e)}\n\n`));
      const ping = setInterval(() => res.write(': ping\n\n'), 25_000);
      req.on('close', () => { off(); clearInterval(ping); });
      return;
    }
    if (req.method === 'GET' && path === '/api/state') return send(res, 200, office.state);
    if (req.method === 'GET' && path === '/api/billing') {
      const b = await platform.billing(tenant.id);
      const aiInr = office.state.profile?.aiBudgetInr || 0;
      const estimate = monthlyBill({ aiInr, extrasInr: office.state.profile?.extrasBudgetInr || 0, serverShareInr: b.serverShareMonthlyInr, settings: b.settings });
      return send(res, 200, { ...b, estimate, connections: connectionsNeeded(office.teamModels()).map((c) => ({ ...c, connected: !!tenant.secrets?.[c.id] })) });
    }
    const md = path.match(/^\/api\/tasks\/([\w-]+)\.md$/);
    if (req.method === 'GET' && md) {
      const t = office.state.tasks[md[1]];
      if (!t?.deliverable) return send(res, 404, { error: 'no deliverable' });
      return send(res, 200, t.deliverable, { 'Content-Type': 'text/markdown; charset=utf-8', 'Content-Disposition': `attachment; filename="${md[1]}.md"` });
    }
    if (req.method !== 'POST') return send(res, 404, { error: 'not found' });
    if (limited(req.socket.remoteAddress)) return send(res, 429, { error: 'slow down' });
    const b = await body(req);
    const bg = (p, what) => p.catch((e) => console.error(`[${tenant.id}] ${what} failed`, e));

    if (path === '/api/say') {
      const t = text(b.text); if (!t) return send(res, 400, { error: 'text required' });
      const w = await platform.billing(tenant.id);
      if (office.state.org && w.charges.length && w.balanceInr <= 0) return send(res, 402, { error: 'Your IV-AI wallet is empty. Recharge it to give the team new work.' });
      bg(office.say(t), 'say');
      return send(res, 202, { ok: true });
    }
    if (path === '/api/answer') { bg(office.answer(text(b.qid, 40), Array.isArray(b.value) ? b.value.map((v) => text(v, 60)) : text(b.value)), 'answer'); return send(res, 202, { ok: true }); }
    const chat = path.match(/^\/api\/chat\/([\w-]+)$/);
    if (chat) {
      const t = text(b.text); if (!t) return send(res, 400, { error: 'text required' });
      const who = findAgent(office.state, chat[1]); if (!who || who.status === 'retired') return send(res, 404, { error: 'no such agent' });
      bg(office.chatWith(chat[1], t), 'chat');
      return send(res, 202, { ok: true });
    }
    const ap = path.match(/^\/api\/approvals\/([\w-]+)$/);
    if (ap) { bg(office.decide(ap[1], b.decision), 'decide'); return send(res, 202, { ok: true }); }
    if (path === '/api/office') {
      const p = {};
      for (const k of ['businessName', 'ownerName', 'about', 'audience', 'voice', 'rules', 'skin']) if (k in b) p[k] = text(b[k], 3000);
      if ('autoOrg' in b) p.autoOrg = b.autoOrg === true;
      if ('tier' in b && ['free-first', 'balanced', 'premium'].includes(b.tier)) p.tier = b.tier;
      if ('aiBudgetInr' in b && Number(b.aiBudgetInr) >= 2500) p.aiBudgetInr = Math.round(Number(b.aiBudgetInr));
      await office.configure(p);
      return send(res, 200, { ok: true });
    }
    if (path === '/api/review') { bg(office.reviewTeam(), 'review'); return send(res, 202, { ok: true }); }
    if (path === '/api/connect') {
      if (!CONNECTIONS[b.connection]) return send(res, 400, { error: 'unknown connection' });
      await platform.connect(tenant.id, b.connection, b.key);
      return send(res, 200, { ok: true, live: !!office.providers.anthropic });
    }
    if (path === '/api/disconnect') { await platform.disconnect(tenant.id, text(b.connection, 40)); return send(res, 200, { ok: true }); }
    if (path === '/api/wallet/topup') {
      const inr = Number(b.inr);
      if (!(inr >= 100 && inr <= 100000)) return send(res, 400, { error: 'Top up between ₹100 and ₹1,00,000' });
      if (env.OFFICE_WALLET_DEV === '1') { await platform.topup(tenant.id, inr, 'dev'); return send(res, 200, { ok: true, dev: true }); }
      return send(res, 501, { error: 'Online recharge (Razorpay) is the next milestone; ask the IV-AI operator to add credit for now.' });
    }
    return send(res, 404, { error: 'not found' });
  } catch (err) {
    console.error(err);
    return send(res, err.code === 413 ? 413 : err.code === 400 ? 400 : 500, { error: String(err.message || err) });
  }
});

// Daily wallet accrual for every office.
setInterval(async () => { for (const id of platform.tenants.keys()) await platform.accrue(id).catch((e) => console.error('accrue', id, e)); }, 6 * 3600 * 1000).unref();

server.listen(PORT, () => {
  console.log(`IV-AI platform on http://localhost:${PORT}  (${platform.tenants.size} office(s))`);
  console.log(`Admin token: in ${join(DATA_DIR, 'admin-token')} (or OFFICE_ADMIN_TOKEN). Create an office: node scripts/tenant.mjs create "<business name>"`);
});

export { server, platform };
