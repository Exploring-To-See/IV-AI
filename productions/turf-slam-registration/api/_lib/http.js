// Small HTTP helpers shared by the registration functions.
import { createHash, timingSafeEqual } from 'node:crypto';

export class HttpError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export function sendJson(res, status, payload, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [k, v] of Object.entries(extraHeaders)) res.setHeader(k, v);
  res.end(JSON.stringify(payload));
}

export function sendError(res, status, message, errors, extraHeaders) {
  const body = { ok: false, message };
  if (errors && Object.keys(errors).length) body.errors = errors;
  sendJson(res, status, body, extraHeaders);
}

/**
 * Read and parse a JSON body with a hard byte limit.
 * Reads the raw stream when it is still unread; falls back to the body the
 * platform already buffered (Vercel exposes it as req.body).
 */
export async function readJsonBody(req, limit) {
  const ct = String(req.headers['content-type'] || '').toLowerCase();
  if (!ct.startsWith('application/json')) throw new HttpError(415, 'Send the form as JSON.');
  const declared = Number(req.headers['content-length']);
  if (Number.isFinite(declared) && declared > limit) throw new HttpError(413, 'Request is too large.');

  let raw = '';
  if (typeof req.on === 'function' && !req.readableEnded && req.readable !== false) {
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      total += chunk.length;
      if (total > limit) throw new HttpError(413, 'Request is too large.');
      chunks.push(Buffer.from(chunk));
    }
    raw = Buffer.concat(chunks).toString('utf8');
  }
  if (!raw) {
    let pre;
    try {
      pre = req.body; // Vercel's lazy getter parses JSON and throws on bad input
    } catch {
      throw new HttpError(400, 'Request body is not valid JSON.');
    }
    if (pre === undefined || pre === null || pre === '') throw new HttpError(400, 'Request body is empty.');
    if (typeof pre === 'object' && !Buffer.isBuffer(pre)) {
      if (Buffer.byteLength(JSON.stringify(pre)) > limit) throw new HttpError(413, 'Request is too large.');
      return pre;
    }
    raw = Buffer.isBuffer(pre) ? pre.toString('utf8') : String(pre);
  }
  if (Buffer.byteLength(raw) > limit) throw new HttpError(413, 'Request is too large.');
  try {
    return JSON.parse(raw);
  } catch {
    throw new HttpError(400, 'Request body is not valid JSON.');
  }
}

export function sha256Hex(s) {
  return createHash('sha256').update(String(s), 'utf8').digest('hex');
}

export function safeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

export function clientIp(req) {
  const h = req.headers || {};
  const first = (v) => String(v || '').split(',')[0].trim();
  return first(h['x-vercel-forwarded-for']) || first(h['x-real-ip']) || first(h['x-forwarded-for']) || 'unknown';
}

// Best-effort, per-instance rate limit. Serverless instances are short-lived
// and not shared, so this only slows a single noisy client; it is not a quota.
const buckets = new Map();
export function softRateLimit(key, { max = 12, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
  }
  let b = buckets.get(key);
  if (!b || b.reset <= now) {
    b = { count: 0, reset: now + windowMs };
    buckets.set(key, b);
  }
  b.count += 1;
  return b.count <= max ? 0 : Math.ceil((b.reset - now) / 1000);
}
export function resetRateLimits() {
  buckets.clear();
}

/** Wrap a handler: method check, uniform error responses, no stack leaks. */
export function postHandler(fn) {
  return async function handler(req, res) {
    if (req.method !== 'POST') return sendError(res, 405, 'Method not allowed.', null, { Allow: 'POST' });
    try {
      await fn(req, res);
    } catch (err) {
      if (err instanceof HttpError) return sendError(res, err.status, err.message, err.errors);
      console.error('[register] unexpected error:', err?.code || '', err?.message || err);
      return sendError(res, 500, 'Something went wrong on our side. Please try again in a minute.');
    }
  };
}
