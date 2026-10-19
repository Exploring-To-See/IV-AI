/*
 * GET /api/cron/cleanup — run by Vercel Cron (see vercel.json "crons").
 * Vercel sends `Authorization: Bearer <CRON_SECRET>` when the CRON_SECRET env
 * var is set; anything else is refused. Removes registrations still
 * `uploading` (or `failed`) after 1 hour, their files, and any upload folder
 * that has no registration row.
 */
import { createHash, timingSafeEqual } from 'node:crypto';
import { sendJson, sendError } from '../_lib/http.js';
import { getBackend } from '../_lib/backend.js';
import { cleanupStale } from '../_lib/flow.js';

function authorised(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 16) return false;
  const got = String(req.headers?.authorization || '');
  const a = createHash('sha256').update(got).digest();
  const b = createHash('sha256').update(`Bearer ${secret}`).digest();
  return timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return sendError(res, 405, 'Method not allowed.', null, { Allow: 'GET, POST' });
  }
  if (!authorised(req)) return sendError(res, 401, 'Unauthorized.');
  try {
    const result = await cleanupStale(getBackend());
    console.log('[cleanup]', JSON.stringify(result));
    return sendJson(res, 200, { ok: true, ...result });
  } catch (err) {
    console.error('[cleanup] failed:', err?.message || err);
    return sendError(res, err?.status || 500, 'Cleanup failed.');
  }
}
