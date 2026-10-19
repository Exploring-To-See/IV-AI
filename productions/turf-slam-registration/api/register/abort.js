/*
 * POST /api/register/abort  — called by the browser when an upload PUT fails.
 * Request  {id, upload_token}
 * Response {ok:true}  (also when there is nothing left to abort)
 *          409 when the registration is already complete (nothing is deleted).
 */
import { postHandler, readJsonBody, sendJson, HttpError } from '../_lib/http.js';
import { getBackend } from '../_lib/backend.js';
import { loadWithToken, discardRegistration } from '../_lib/flow.js';

export default postHandler(async (req, res) => {
  const body = await readJsonBody(req, 2 * 1024);
  const backend = getBackend();
  const row = await loadWithToken(backend.repo, body);
  if (!row) return sendJson(res, 200, { ok: true });
  if (row.status !== 'uploading' && row.status !== 'failed') {
    throw new HttpError(409, 'This registration is already complete.');
  }
  await discardRegistration(backend, row, ['uploading', 'failed']);
  return sendJson(res, 200, { ok: true });
});
