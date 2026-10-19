/*
 * POST /api/register/start   — step 1 of 3 (start → browser uploads → complete)
 *
 * Why three steps: a Vercel function body is capped at 4.5 MB and each image
 * may be up to 8 MB, so images never pass through this function. It validates
 * the form, creates a row in status `uploading`, and returns one signed upload
 * URL per image (valid ~2 hours, single path, no overwrite).
 *
 * Request  {client_token, name, age, phone, role, crichero_url, tournaments_played, consent,
 *           photo:{type,size}, payment:{type,size}}
 * Response {ok:true, id, upload_token, uploads:{photo:{signedUrl,path}, payment:{signedUrl,path}}}
 *          {ok:true, already:true, reference}       (this client_token already finished)
 *          {ok:false, message, errors?:{field:msg}} (4xx/5xx)
 *
 * BROWSER UPLOAD CALL (checked against @supabase/storage-js 2.117.2
 * StorageFileApi.uploadToSignedUrl: for a non-FormData body it sends exactly
 * this PUT to `${storageUrl}/object/upload/sign/<bucket>/<path>?token=…`,
 * which is the `signedUrl` returned here; no apikey/Authorization is needed,
 * the token in the URL is the credential):
 *
 *   const r = await fetch(uploads.photo.signedUrl, {
 *     method: 'PUT',
 *     headers: { 'content-type': file.type, 'x-upsert': 'false', 'cache-control': 'max-age=3600' },
 *     body: file,               // the File itself, raw bytes (not FormData)
 *   });
 *   if (!r.ok) → POST /api/register/abort {id, upload_token}, then let the user retry.
 *
 * `content-type` must be the same image type declared in `photo.type` /
 * `payment.type`: the bucket only accepts image/jpeg, image/png, image/webp.
 * The library itself wraps a Blob/File in FormData (multipart, file field
 * named ""); storage accepts both forms, the raw PUT above is the simpler one.
 */
import { postHandler, readJsonBody, sendJson, sendError, sha256Hex, clientIp, softRateLimit, HttpError } from '../_lib/http.js';
import { MAX_START_BODY_BYTES, isUuidV4, validateRegistration, randomToken, storagePaths, MIME_EXT } from '../_lib/validate.js';
import { getBackend } from '../_lib/backend.js';

const DONE = new Set(['pending_review', 'approved', 'rejected']);

export default postHandler(async (req, res) => {
  const wait = softRateLimit(`start:${clientIp(req)}`);
  if (wait) {
    return sendError(res, 429, 'Too many attempts from this connection. Please wait a few minutes and try again.', null, {
      'Retry-After': String(wait),
    });
  }

  const body = await readJsonBody(req, MAX_START_BODY_BYTES);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'Request body must be a JSON object.');
  if (!isUuidV4(body.client_token)) throw new HttpError(400, 'Missing or invalid form session. Please reload the page and try again.');
  const clientToken = body.client_token.toLowerCase();

  const v = validateRegistration(body);
  if (!v.ok) return sendError(res, 400, 'Please fix the highlighted fields.', v.errors);
  const f = v.value;

  const { repo, store } = getBackend();
  const uploadToken = randomToken(32);
  const fields = {
    name: f.name,
    age: f.age,
    phone: f.phone,
    role: f.role,
    crichero_url: f.crichero_url,
    tournaments_played: f.tournaments_played,
    consent_at: new Date().toISOString(),
    upload_token_hash: sha256Hex(uploadToken),
  };

  for (let attempt = 0; attempt < 2; attempt++) {
    const existing = await repo.findByClientToken(clientToken);

    if (existing) {
      if (DONE.has(existing.status)) {
        return sendJson(res, 200, { ok: true, already: true, reference: existing.reference });
      }
      if (existing.status !== 'uploading') {
        throw new HttpError(409, 'This form session can no longer be used. Please reload the page and try again.');
      }
      // Retry of an unfinished attempt: same row, fresh secret, fresh URLs.
      // Keep a path when its image type is unchanged; clear anything already
      // uploaded there because signed uploads never overwrite (x-upsert:false).
      const keepPhoto = extOf(existing.photo_path) === MIME_EXT[f.photo.type];
      const keepPayment = extOf(existing.payment_path) === MIME_EXT[f.payment.type];
      const fresh = storagePaths(existing.id, f.photo.type, f.payment.type);
      const paths = {
        photo: keepPhoto ? existing.photo_path : fresh.photo,
        payment: keepPayment ? existing.payment_path : fresh.payment,
      };
      await store.remove([existing.photo_path, existing.payment_path]);
      const upd = await repo.updateWhere(existing.id, 'uploading', {
        ...fields,
        photo_path: paths.photo,
        payment_path: paths.payment,
      });
      if (!upd.row) continue; // completed or removed meanwhile: look again
      return respondWithUploads(res, store, existing.id, uploadToken, paths);
    }

    const id = crypto.randomUUID();
    const paths = storagePaths(id, f.photo.type, f.payment.type);
    const ins = await repo.insert({
      id,
      client_token: clientToken,
      status: 'uploading',
      photo_path: paths.photo,
      payment_path: paths.payment,
      ...fields,
    });
    if (ins.conflict) continue; // double submit raced us: treat as a retry
    return respondWithUploads(res, store, id, uploadToken, paths);
  }
  throw new HttpError(409, 'This form is already being submitted. Please wait a moment and try again.');
});

async function respondWithUploads(res, store, id, uploadToken, paths) {
  const [photo, payment] = await Promise.all([store.createUploadUrl(paths.photo), store.createUploadUrl(paths.payment)]);
  return sendJson(res, 200, {
    ok: true,
    id,
    upload_token: uploadToken,
    uploads: {
      photo: { signedUrl: photo.signedUrl, path: paths.photo },
      payment: { signedUrl: payment.signedUrl, path: paths.payment },
    },
  });
}

function extOf(path) {
  const m = /\.([a-z0-9]+)$/i.exec(path || '');
  return m ? m[1].toLowerCase() : '';
}
