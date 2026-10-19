// Handler flows against an in-memory fake of the repo + storage backend.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { setBackendForTests } from '../api/_lib/backend.js';
import { resetRateLimits } from '../api/_lib/http.js';
import start from '../api/register/start.js';
import complete from '../api/register/complete.js';
import abort from '../api/register/abort.js';
import cleanup from '../api/cron/cleanup.js';

const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1, 0, 1]);
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d, 0x49, 0x48, 0x44, 0x52]);

function fakeBackend() {
  const rows = new Map();
  const objects = new Map(); // path -> { bytes, mimetype }
  const pick = (r) => (r ? { ...r } : null);
  let refQueue = [];
  const repo = {
    async findByClientToken(t) { return pick([...rows.values()].find((r) => r.client_token === t)); },
    async findById(id) { return pick(rows.get(id)); },
    async insert(row) {
      if ([...rows.values()].some((r) => r.client_token === row.client_token)) return { conflict: true };
      const full = { reference: null, completed_at: null, created_at: new Date().toISOString(), ...row };
      rows.set(row.id, full);
      return { row: pick(full) };
    },
    async updateWhere(id, when, fields) {
      const r = rows.get(id);
      if (!r || r.status !== when) return { row: null };
      if (fields.reference && refQueue.length) fields = { ...fields, reference: refQueue.shift() };
      if (fields.reference && [...rows.values()].some((x) => x.id !== id && x.reference === fields.reference)) return { conflict: true };
      Object.assign(r, fields);
      return { row: pick(r) };
    },
    async deleteWhere(id, statuses) { const r = rows.get(id); if (r && statuses.includes(r.status)) rows.delete(id); },
    async listStale(before, statuses, limit) {
      return [...rows.values()].filter((r) => statuses.includes(r.status) && r.created_at < before).slice(0, limit).map(pick);
    },
    async existingIds(ids) { return new Set(ids.filter((id) => rows.has(id))); },
  };
  const store = {
    issued: [],
    async createUploadUrl(path) { this.issued.push(path); return { signedUrl: `https://x.supabase.co/storage/v1/object/upload/sign/registration-uploads/${path}?token=t`, path }; },
    async listFolder(folder) {
      return [...objects.entries()].filter(([p]) => p.startsWith(folder + '/') && !p.slice(folder.length + 1).includes('/'))
        .map(([p, o]) => ({ name: p.slice(folder.length + 1), size: o.size ?? o.bytes.length, mimetype: o.mimetype }));
    },
    async listSubfolders(prefix, offset, limit) {
      const names = [...new Set([...objects.keys()].filter((p) => p.startsWith(prefix + '/')).map((p) => p.split('/')[1]))].sort();
      return names.slice(offset, offset + limit);
    },
    async readHead(path, n) { const o = objects.get(path); return o ? new Uint8Array(o.bytes.subarray(0, n)) : null; },
    async remove(paths) { for (const p of paths) objects.delete(p); },
  };
  return { repo, store, rows, objects, setRefs: (a) => { refQueue = a; }, put: (p, bytes, mimetype = 'image/jpeg', size) => objects.set(p, { bytes, mimetype, size }) };
}

function call(handler, { method = 'POST', body, headers = {} } = {}) {
  const raw = body === undefined ? '' : typeof body === 'string' ? body : JSON.stringify(body);
  const req = Readable.from(raw ? [Buffer.from(raw)] : []);
  req.method = method;
  req.headers = { 'content-type': 'application/json', 'content-length': String(Buffer.byteLength(raw)), 'x-real-ip': '10.0.0.1', ...headers };
  return new Promise((resolve) => {
    const res = {
      statusCode: 200, headers: {},
      setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
      end(data) { resolve({ status: this.statusCode, headers: this.headers, json: data ? JSON.parse(data) : null }); },
    };
    handler(req, res);
  });
}

const form = (over = {}) => ({
  client_token: crypto.randomUUID(),
  name: 'Ravi Kumar', age: '28', phone: '+91 98765 43210', role: 'Only bowler', crichero_url: 'cricheroes.com/player-profile/1/ravi',
  tournaments_played: 'City League 2025, Monsoon Cup 2024', consent: true,
  photo: { type: 'image/jpeg', size: JPEG.length }, payment: { type: 'image/png', size: PNG.length },
  ...over,
});

let be;
beforeEach(() => { be = fakeBackend(); setBackendForTests(be); resetRateLimits(); process.env.CRON_SECRET = 'test-secret-0123456789abcdef'; });

test('happy path: start → upload → complete, and complete is idempotent', async () => {
  const f = form();
  const s = await call(start, { body: f });
  assert.equal(s.status, 200, JSON.stringify(s.json));
  assert.equal(s.json.ok, true);
  const { id, upload_token, uploads } = s.json;
  assert.match(uploads.photo.path, new RegExp(`^registrations/${id}/photo-.+\\.jpg$`));
  assert.match(uploads.payment.path, /\.png$/);
  assert.ok(uploads.photo.signedUrl.startsWith('https://'));
  const row = be.rows.get(id);
  assert.equal(row.status, 'uploading');
  assert.equal(row.crichero_url, 'https://cricheroes.com/player-profile/1/ravi');
  assert.equal(row.phone, '+919876543210');
  assert.equal(row.role, 'Only bowler');
  assert.equal(row.tournaments_played, 'City League 2025, Monsoon Cup 2024');
  assert.equal('last_tournament' in row, false);
  assert.notEqual(row.upload_token_hash, upload_token);
  assert.equal(row.upload_token_hash.length, 64);

  be.put(uploads.photo.path, JPEG, 'image/jpeg');
  be.put(uploads.payment.path, PNG, 'image/png');
  const c = await call(complete, { body: { id, upload_token } });
  assert.equal(c.status, 200, JSON.stringify(c.json));
  assert.match(c.json.reference, /^TS-[A-HJ-NP-Z2-9]{6}$/);
  assert.ok(c.json.created_at);
  assert.equal(be.rows.get(id).status, 'pending_review');

  const again = await call(complete, { body: { id, upload_token } });
  assert.equal(again.json.reference, c.json.reference);

  const restart = await call(start, { body: f });
  assert.deepEqual(restart.json, { ok: true, already: true, reference: c.json.reference });
});

test('start: validation errors use the contract keys and 400', async () => {
  const r = await call(start, { body: form({ name: '9', role: 'Captain', photo: { type: 'image/gif', size: 5 } }) });
  assert.equal(r.status, 400);
  assert.equal(r.json.ok, false);
  assert.ok(r.json.message);
  assert.deepEqual(Object.keys(r.json.errors).sort(), ['name', 'photo', 'role']);
});

test('start: new fields phone, role values and tournaments_played are enforced', async () => {
  const r = await call(start, { body: form({ phone: '5876543210', role: 'Batsman', tournaments_played: 'x' }) });
  assert.equal(r.status, 400);
  assert.deepEqual(Object.keys(r.json.errors).sort(), ['phone', 'role', 'tournaments_played']);
  assert.equal(r.json.errors.phone, 'Enter a 10-digit mobile number, or include your country code with +.');
  assert.equal(r.json.errors.role, 'Choose one role.');

  const missing = form();
  delete missing.phone;
  delete missing.tournaments_played;
  const m = await call(start, { body: { ...missing, last_tournament: 'City League' } });
  assert.equal(m.status, 400);
  assert.deepEqual(Object.keys(m.json.errors).sort(), ['phone', 'tournaments_played']);
  assert.equal(m.json.errors.tournaments_played, 'List the tournaments you have played, or enter ‘First tournament’.');
  assert.equal(be.rows.size, 0);

  const intl = await call(start, { body: form({ phone: '+447700900123', role: 'Wicket keeper', tournaments_played: 'First tournament' }) });
  assert.equal(intl.status, 200, JSON.stringify(intl.json));
  assert.equal(be.rows.get(intl.json.id).phone, '+447700900123');
});

test('start: rejects bad client_token, non-JSON, oversized body and GET', async () => {
  assert.equal((await call(start, { body: form({ client_token: 'abc' }) })).status, 400);
  assert.equal((await call(start, { body: '{nope', headers: {} })).status, 400);
  assert.equal((await call(start, { body: form(), headers: { 'content-type': 'text/plain' } })).status, 415);
  const big = form({ tournaments_played: 'x'.repeat(11 * 1024) });
  assert.equal((await call(start, { body: big })).status, 413);
  const bigNoLen = await call(start, { body: big, headers: { 'content-length': '' } });
  assert.equal(bigNoLen.status, 413);
  const g = await call(start, { method: 'GET' });
  assert.equal(g.status, 405);
  assert.equal(g.headers.allow, 'POST');
});

test('start: same client_token while uploading re-issues URLs, new secret, clears partial upload', async () => {
  const f = form();
  const a = await call(start, { body: f });
  be.put(a.json.uploads.photo.path, JPEG);
  const b = await call(start, { body: { ...f, name: 'Ravi K' } });
  assert.equal(b.status, 200);
  assert.equal(b.json.id, a.json.id);
  assert.equal(b.json.uploads.photo.path, a.json.uploads.photo.path);
  assert.notEqual(b.json.upload_token, a.json.upload_token);
  assert.equal(be.objects.size, 0, 'partial upload removed so the new PUT can succeed');
  assert.equal(be.rows.get(a.json.id).name, 'Ravi K');
  // old token no longer works
  assert.equal((await call(complete, { body: { id: a.json.id, upload_token: a.json.upload_token } })).status, 403);
  // a changed image type gets a new path with the right extension
  const c = await call(start, { body: { ...f, photo: { type: 'image/webp', size: 10 } } });
  assert.match(c.json.uploads.photo.path, /\.webp$/);
});

test('complete: wrong token 403, unknown id 404, malformed 400', async () => {
  const s = await call(start, { body: form() });
  const wrong = await call(complete, { body: { id: s.json.id, upload_token: 'A'.repeat(43) } });
  assert.equal(wrong.status, 403);
  assert.equal((await call(complete, { body: { id: crypto.randomUUID(), upload_token: 'A'.repeat(43) } })).status, 404);
  assert.equal((await call(complete, { body: { id: 'x', upload_token: 'y' } })).status, 400);
});

test('complete: fake image (bad magic bytes) → 422, files and row removed, can start again', async () => {
  const f = form();
  const s = await call(start, { body: f });
  be.put(s.json.uploads.photo.path, JPEG);
  be.put(s.json.uploads.payment.path, Buffer.from('%PDF-1.7 not an image'), 'image/png');
  const c = await call(complete, { body: { id: s.json.id, upload_token: s.json.upload_token } });
  assert.equal(c.status, 422);
  assert.ok(c.json.errors.payment);
  assert.equal(c.json.errors.photo, undefined);
  assert.equal(be.objects.size, 0);
  assert.equal(be.rows.size, 0);
  const again = await call(start, { body: f });
  assert.equal(again.status, 200);
  assert.notEqual(again.json.id, s.json.id);
});

test('complete: missing or oversized upload → 422', async () => {
  const s = await call(start, { body: form() });
  be.put(s.json.uploads.photo.path, JPEG, 'image/jpeg', 8 * 1024 * 1024 + 1);
  const c = await call(complete, { body: { id: s.json.id, upload_token: s.json.upload_token } });
  assert.equal(c.status, 422);
  assert.match(c.json.errors.photo, /8 MB/);
  assert.match(c.json.errors.payment, /did not finish/);
});

test('complete: retries on reference collision', async () => {
  const s1 = await call(start, { body: form() });
  be.put(s1.json.uploads.photo.path, JPEG); be.put(s1.json.uploads.payment.path, PNG);
  be.setRefs(['TS-AAAAAA']);
  const c1 = await call(complete, { body: { id: s1.json.id, upload_token: s1.json.upload_token } });
  assert.equal(c1.json.reference, 'TS-AAAAAA');
  const s2 = await call(start, { body: form() });
  be.put(s2.json.uploads.photo.path, JPEG); be.put(s2.json.uploads.payment.path, PNG);
  be.setRefs(['TS-AAAAAA', 'TS-AAAAAA', 'TS-BBBBBB']);
  const c2 = await call(complete, { body: { id: s2.json.id, upload_token: s2.json.upload_token } });
  assert.equal(c2.status, 200);
  assert.equal(c2.json.reference, 'TS-BBBBBB');
});

test('abort: removes uploading row and files; refuses completed; unknown is ok', async () => {
  const s = await call(start, { body: form() });
  be.put(s.json.uploads.photo.path, JPEG);
  const a = await call(abort, { body: { id: s.json.id, upload_token: s.json.upload_token } });
  assert.deepEqual(a.json, { ok: true });
  assert.equal(be.rows.size, 0);
  assert.equal(be.objects.size, 0);
  assert.equal((await call(abort, { body: { id: s.json.id, upload_token: s.json.upload_token } })).status, 200);

  const s2 = await call(start, { body: form() });
  be.put(s2.json.uploads.photo.path, JPEG); be.put(s2.json.uploads.payment.path, PNG);
  await call(complete, { body: { id: s2.json.id, upload_token: s2.json.upload_token } });
  const a2 = await call(abort, { body: { id: s2.json.id, upload_token: s2.json.upload_token } });
  assert.equal(a2.status, 409);
  assert.equal(be.rows.size, 1);
  assert.equal(be.objects.size, 2);
});

test('start: soft per-IP rate limit returns 429 with Retry-After', async () => {
  let last;
  for (let i = 0; i < 13; i++) last = await call(start, { body: form() });
  assert.equal(last.status, 429);
  assert.ok(Number(last.headers['retry-after']) > 0);
  const other = await call(start, { body: form(), headers: { 'x-real-ip': '10.0.0.2' } });
  assert.equal(other.status, 200);
});

test('cron cleanup: needs the bearer secret; removes stale uploads and orphan folders only', async () => {
  assert.equal((await call(cleanup, { method: 'GET' })).status, 401);
  assert.equal((await call(cleanup, { method: 'GET', headers: { authorization: 'Bearer wrong' } })).status, 401);

  const stale = await call(start, { body: form() });
  be.put(stale.json.uploads.photo.path, JPEG);
  be.rows.get(stale.json.id).created_at = new Date(Date.now() - 2 * 3600e3).toISOString();
  const fresh = await call(start, { body: form() });
  be.put(fresh.json.uploads.photo.path, JPEG);
  const doneS = await call(start, { body: form() });
  be.put(doneS.json.uploads.photo.path, JPEG); be.put(doneS.json.uploads.payment.path, PNG);
  await call(complete, { body: { id: doneS.json.id, upload_token: doneS.json.upload_token } });
  be.rows.get(doneS.json.id).created_at = new Date(Date.now() - 5 * 3600e3).toISOString();
  const orphan = `registrations/${crypto.randomUUID()}/photo-x.jpg`;
  be.put(orphan, JPEG);

  const r = await call(cleanup, { method: 'GET', headers: { authorization: `Bearer ${process.env.CRON_SECRET}` } });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  assert.equal(r.json.removedRows, 1);
  assert.equal(r.json.orphanFolders, 1);
  assert.ok(!be.rows.has(stale.json.id));
  assert.ok(be.rows.has(fresh.json.id));
  assert.ok(be.rows.has(doneS.json.id));
  assert.ok(!be.objects.has(orphan));
  assert.ok(be.objects.has(fresh.json.uploads.photo.path));
  assert.equal(be.objects.size, 3);
});

test('cron cleanup refuses when CRON_SECRET is unset', async () => {
  delete process.env.CRON_SECRET;
  assert.equal((await call(cleanup, { method: 'GET', headers: { authorization: 'Bearer ' } })).status, 401);
});

test('body already parsed by the platform (Vercel helpers consume the stream first)', async () => {
  const { readJsonBody } = await import('../api/_lib/http.js');
  const consumed = Readable.from([]);
  for await (const _ of consumed) { /* drain */ }
  consumed.headers = { 'content-type': 'application/json' };
  Object.defineProperty(consumed, 'body', { get: () => ({ a: 1 }) });
  assert.deepEqual(await readJsonBody(consumed, 100), { a: 1 });
  const badJson = Readable.from([]);
  for await (const _ of badJson) { /* drain */ }
  badJson.headers = { 'content-type': 'application/json' };
  Object.defineProperty(badJson, 'body', { get: () => { throw new Error('Invalid JSON'); } });
  await assert.rejects(readJsonBody(badJson, 100), (e) => e.status === 400);
  const huge = Readable.from([]);
  for await (const _ of huge) { /* drain */ }
  huge.headers = { 'content-type': 'application/json' };
  Object.defineProperty(huge, 'body', { get: () => ({ a: 'x'.repeat(500) }) });
  await assert.rejects(readJsonBody(huge, 100), (e) => e.status === 413);
});
