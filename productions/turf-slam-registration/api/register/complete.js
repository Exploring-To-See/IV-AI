/*
 * POST /api/register/complete  — step 3 of 3
 * Request  {id, upload_token}
 * Response {ok:true, reference, created_at}
 *          422 {ok:false, message, errors:{photo?, payment?}} when an upload is
 *          missing, too big or not a real JPG/PNG/WebP (files and row are removed,
 *          so the same client_token can start again).
 * Idempotent: a finished registration returns its existing reference.
 */
import { postHandler, readJsonBody, sendJson, sendError, HttpError } from '../_lib/http.js';
import { MAX_FILE_BYTES, ALLOWED_MIME, sniffImageType, generateReference } from '../_lib/validate.js';
import { getBackend } from '../_lib/backend.js';
import { loadWithToken, discardRegistration } from '../_lib/flow.js';

const DONE = new Set(['pending_review', 'approved', 'rejected']);
const LABEL = { photo: 'Photo', payment: 'Payment screenshot' };

export default postHandler(async (req, res) => {
  const body = await readJsonBody(req, 2 * 1024);
  const backend = getBackend();
  const { repo, store } = backend;

  const row = await loadWithToken(repo, body);
  if (!row) throw new HttpError(404, 'Registration not found. It may have expired; please submit the form again.');
  if (DONE.has(row.status)) return done(res, row);
  if (row.status !== 'uploading') {
    throw new HttpError(409, 'This registration could not be completed. Please submit the form again.');
  }

  // 1) Both objects exist, within size, with an allowed stored type.
  const folder = `registrations/${row.id}`;
  const listed = await store.listFolder(folder);
  const byName = new Map(listed.map((o) => [o.name, o]));
  const errors = {};
  const targets = { photo: row.photo_path, payment: row.payment_path };
  for (const [field, path] of Object.entries(targets)) {
    const obj = path && path.startsWith(folder + '/') ? byName.get(path.slice(folder.length + 1)) : null;
    if (!obj) {
      errors[field] = `${LABEL[field]} did not finish uploading. Please choose it again.`;
    } else if (!Number.isFinite(obj.size) || obj.size < 1 || obj.size > MAX_FILE_BYTES) {
      errors[field] = `${LABEL[field]} must be 8 MB or smaller.`;
    } else if (obj.mimetype && !ALLOWED_MIME.includes(obj.mimetype)) {
      errors[field] = `${LABEL[field]} must be a JPG, PNG or WebP image.`;
    }
  }

  // 2) The bytes really are an image (magic numbers), not a renamed file.
  await Promise.all(
    Object.entries(targets).map(async ([field, path]) => {
      if (errors[field]) return;
      const head = await store.readHead(path, 16);
      if (!head || !sniffImageType(head)) errors[field] = `${LABEL[field]} must be a real JPG, PNG or WebP image.`;
    })
  );

  if (Object.keys(errors).length) {
    await discardRegistration(backend, row, ['uploading']);
    return sendError(res, 422, 'One of your images could not be accepted. Please choose it again and resubmit.', errors);
  }

  // 3) Finish: unique human reference, status pending_review.
  for (let attempt = 0; attempt < 8; attempt++) {
    const upd = await repo.updateWhere(row.id, 'uploading', {
      status: 'pending_review',
      reference: generateReference(),
      completed_at: new Date().toISOString(),
    });
    if (upd.conflict) continue; // reference collision: draw again
    if (upd.row) return done(res, upd.row);
    // Nothing matched: a parallel /complete finished (or removed) it first.
    const again = await repo.findById(row.id);
    if (again && DONE.has(again.status)) return done(res, again);
    throw new HttpError(409, 'This registration could not be completed. Please submit the form again.');
  }
  throw new Error('could not allocate a unique reference');
});

function done(res, row) {
  return sendJson(res, 200, { ok: true, reference: row.reference, created_at: row.created_at });
}
