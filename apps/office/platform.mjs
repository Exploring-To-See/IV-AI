// The IV-AI platform (Node only): many founders' offices in one process on the iv-ai server.
//   data/tenants/<id>/tenant.json   name, token hash, encrypted connection keys, billing marks
//   data/tenants/<id>/events.jsonl  the office's whole history (and its wallet ledger)
//   data/master-key                 encrypts founders' API keys at rest (back it up, keep it secret)
//   data/admin-token                the operator's (Ishan's) token for /api/admin/*
// Founders' AI accounts are their own: keys are stored encrypted, used only for their office,
// and never shown again. Money for AI never passes through IV-AI (see engine/billing.mjs).

import { readFile, writeFile, appendFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { randomBytes, createHash, createCipheriv, createDecipheriv, timingSafeEqual } from 'node:crypto';
import { Office } from './engine/harness.mjs';
import { createDemoProvider } from './engine/providers/demo.mjs';
import { CONNECTIONS } from './engine/models.mjs';
import { walletBalance, periodCharges, serverShare, usdToInr } from './engine/billing.mjs';

const sha = (s) => createHash('sha256').update(s).digest('hex');
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || 'office';

class FileStore {
  constructor(file) { this.file = file; this.subs = new Set(); this.queue = Promise.resolve(); }
  async load() {
    if (!existsSync(this.file)) return [];
    const out = [];
    for (const line of (await readFile(this.file, 'utf8')).split('\n')) {
      if (!line.trim()) continue;
      try { out.push(JSON.parse(line)); } catch { /* a torn last line from a crash */ }
    }
    return out;
  }
  append(e) {
    this.queue = this.queue.then(() => appendFile(this.file, `${JSON.stringify(e)}\n`));
    for (const fn of this.subs) { try { fn(e); } catch { /* ignore */ } }
    return this.queue.then(() => e);
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
}

async function secretFile(file, make) {
  if (existsSync(file)) return (await readFile(file, 'utf8')).trim();
  const v = make();
  await writeFile(file, `${v}\n`, { mode: 0o600 });
  return v;
}

export class Platform {
  // env: the process environment (settings); makeProviders(tenant, keys) -> { providers, provider } for live mode.
  constructor({ dataDir, env = process.env, catalog, makeProviders }) {
    this.dataDir = dataDir; this.env = env; this.catalog = catalog; this.makeProviders = makeProviders;
    this.tenants = new Map(); this.offices = new Map(); this.byHash = new Map();
  }

  async init() {
    await mkdir(join(this.dataDir, 'tenants'), { recursive: true });
    this.masterKey = Buffer.from(this.env.OFFICE_MASTER_KEY || await secretFile(join(this.dataDir, 'master-key'), () => randomBytes(32).toString('base64')), 'base64');
    if (this.masterKey.length !== 32) throw new Error('OFFICE_MASTER_KEY must be 32 bytes, base64');
    this.adminToken = this.env.OFFICE_ADMIN_TOKEN || await secretFile(join(this.dataDir, 'admin-token'), () => randomBytes(24).toString('base64url'));
    for (const id of await readdir(join(this.dataDir, 'tenants'))) {
      const f = join(this.dataDir, 'tenants', id, 'tenant.json');
      if (!existsSync(f)) continue;
      const t = JSON.parse(await readFile(f, 'utf8'));
      this.tenants.set(t.id, t); this.byHash.set(t.tokenHash, t.id);
    }
    return this;
  }

  isAdmin(token) {
    const a = Buffer.from(String(token || '')); const b = Buffer.from(this.adminToken);
    return a.length === b.length && timingSafeEqual(a, b);
  }
  tenantFor(token) { return token ? this.tenants.get(this.byHash.get(sha(token))) || null : null; }

  async save(t) { await writeFile(join(this.dataDir, 'tenants', t.id, 'tenant.json'), JSON.stringify(t, null, 2), { mode: 0o600 }); }

  async createTenant(name, { id } = {}) {
    let tid = id || slug(name);
    while (this.tenants.has(tid)) tid = `${tid}-${randomBytes(2).toString('hex')}`;
    const token = randomBytes(24).toString('base64url');
    const t = { id: tid, name, tokenHash: sha(token), createdAt: Date.now(), secrets: {}, billedTo: Date.now() };
    await mkdir(join(this.dataDir, 'tenants', tid), { recursive: true });
    await this.save(t);
    this.tenants.set(tid, t); this.byHash.set(t.tokenHash, tid);
    return { tenant: t, token };
  }

  // ---------- founders' connection keys, encrypted at rest ----------
  encrypt(text) {
    const iv = randomBytes(12);
    const c = createCipheriv('aes-256-gcm', this.masterKey, iv);
    const data = Buffer.concat([c.update(String(text), 'utf8'), c.final()]);
    return { iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64'), data: data.toString('base64') };
  }
  decrypt(box) {
    const d = createDecipheriv('aes-256-gcm', this.masterKey, Buffer.from(box.iv, 'base64'));
    d.setAuthTag(Buffer.from(box.tag, 'base64'));
    return Buffer.concat([d.update(Buffer.from(box.data, 'base64')), d.final()]).toString('utf8');
  }
  keysOf(t) { return Object.fromEntries(Object.entries(t.secrets || {}).map(([k, box]) => [k, this.decrypt(box)])); }

  async connect(tenantId, connection, key) {
    if (!CONNECTIONS[connection] || !CONNECTIONS[connection].url) throw new Error(`Unknown connection ${connection}`);
    const k = String(key || '').trim();
    if (k.length < 8 || k.length > 400) throw new Error('That does not look like an API key');
    const t = this.tenants.get(tenantId);
    t.secrets[connection] = this.encrypt(k);
    await this.save(t);
    await this.refreshProviders(tenantId);
  }
  async disconnect(tenantId, connection) {
    const t = this.tenants.get(tenantId);
    delete t.secrets[connection];
    await this.save(t);
    await this.refreshProviders(tenantId);
  }
  async refreshProviders(tenantId) {
    const office = await this.office(tenantId);
    const t = this.tenants.get(tenantId);
    const live = this.makeProviders ? await this.makeProviders(t, this.keysOf(t)) : { providers: {} };
    office.providers = live.providers || {};
    office.config.paceMs = office.providers.anthropic ? 0 : Number(this.env.OFFICE_PACE_MS || 900);
    // The profile records which accounts are connected (names only, never keys) for model routing.
    const connected = Object.keys(t.secrets || {});
    if (JSON.stringify(office.state.profile?.connected || []) !== JSON.stringify(connected)) await office.configure({ connected });
  }

  // ---------- offices ----------
  async office(tenantId) {
    if (this.offices.has(tenantId)) return this.offices.get(tenantId);
    const t = this.tenants.get(tenantId);
    if (!t) throw new Error('No such office');
    const store = new FileStore(join(this.dataDir, 'tenants', tenantId, 'events.jsonl'));
    // Model-visible means logged: every prompt a model saw, append-only, next to the office's log.
    const callsFile = join(this.dataDir, 'tenants', tenantId, 'calls.jsonl');
    const audit = (rec) => appendFile(callsFile, `${JSON.stringify(rec)}\n`, { mode: 0o600 });
    const office = new Office({ store, audit, provider: createDemoProvider(), catalog: this.catalog,
      config: { paceMs: Number(this.env.OFFICE_PACE_MS || 900), budgetUsd: Number(this.env.OFFICE_BUDGET_USD || 5), usdInr: Number(this.env.OFFICE_USD_INR) || undefined } });
    office.store$ = store;
    this.offices.set(tenantId, office);
    await office.init();
    await this.refreshProviders(tenantId);
    await office.start();
    return office;
  }

  // ---------- the wallet ----------
  settings() {
    const e = this.env;
    return { feeRate: Number(e.OFFICE_FEE_RATE ?? 0.05), feeBase: e.OFFICE_FEE_BASE || 'total', gstRate: Number(e.OFFICE_GST_RATE ?? 0), minBalanceInr: 0 };
  }
  serverShareInr() {
    return serverShare({ serverCostInr: Number(this.env.OFFICE_SERVER_COST_INR || 0), tenants: Math.max(1, this.tenants.size), floorInr: Number(this.env.OFFICE_SERVER_FLOOR_INR || 0) });
  }
  async billing(tenantId) {
    const office = await this.office(tenantId);
    const events = await office.store$.load();
    const w = walletBalance(events);
    const usdInr = Number(this.env.OFFICE_USD_INR) || null;
    const spentUsd = events.filter((e) => e.type === 'usage').reduce((n, e) => n + (e.data.costUsd || 0), 0);
    return { ...w, serverShareMonthlyInr: this.serverShareInr(), settings: this.settings(), meteredUsd: spentUsd, meteredInr: usdInr ? usdToInr(spentUsd, usdInr) : null, usdInr };
  }
  // Charges the server share and the fee for the days since the last accrual (run daily).
  async accrue(tenantId, now = Date.now()) {
    const t = this.tenants.get(tenantId);
    const days = Math.floor((now - (t.billedTo || now)) / 86400000);
    if (days < 1) return [];
    const office = await this.office(tenantId);
    const events = await office.store$.load();
    const since = t.billedTo;
    const usdInr = Number(this.env.OFFICE_USD_INR) || 0;
    const usd = events.filter((e) => e.type === 'usage' && e.at > since).reduce((n, e) => n + (e.data.costUsd || 0), 0);
    const charges = periodCharges({ days, serverShareMonthlyInr: this.serverShareInr(), meteredInr: usdInr ? usd * usdInr : 0, settings: this.settings() });
    for (const c of charges) await office.emit('wallet.charge', { ...c, from: since, to: since + days * 86400000 });
    t.billedTo = since + days * 86400000;
    await this.save(t);
    return charges;
  }
  async topup(tenantId, inr, ref) {
    const office = await this.office(tenantId);
    await office.emit('wallet.topup', { inr: Math.round(inr * 100) / 100, ref, at: Date.now() });
  }
}
