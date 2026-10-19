// Shared steps for complete / abort / cron cleanup.
import { HttpError, sha256Hex, safeEqualHex } from './http.js';
import { isUuid, isUploadToken } from './validate.js';

/** Load a registration and prove the caller holds its upload_token. */
export async function loadWithToken(repo, body) {
  const b = body && typeof body === 'object' ? body : {};
  if (!isUuid(b.id) || !isUploadToken(b.upload_token)) {
    throw new HttpError(400, 'Missing or invalid registration details.');
  }
  const row = await repo.findById(b.id.toLowerCase());
  if (!row) return null;
  if (!row.upload_token_hash || !safeEqualHex(sha256Hex(b.upload_token), row.upload_token_hash)) {
    throw new HttpError(403, 'This registration link is not valid.');
  }
  return row;
}

/** Remove everything stored for a registration (its whole folder), then the row. */
export async function discardRegistration({ repo, store }, row, statuses = ['uploading', 'failed']) {
  const folder = `registrations/${row.id}`;
  let paths = [row.photo_path, row.payment_path].filter(Boolean);
  try {
    const listed = await store.listFolder(folder);
    paths = [...new Set([...paths, ...listed.map((o) => `${folder}/${o.name}`)])];
  } catch (err) {
    console.error('[register] list before discard failed:', err?.message || err);
  }
  await store.remove(paths);
  await repo.deleteWhere(row.id, statuses);
}

/**
 * Delete abandoned registrations (still `uploading`, or `failed`, older than
 * maxAgeMs) and their files, then sweep folders that have no row at all
 * (e.g. a late upload after a row was already removed).
 */
export async function cleanupStale(backend, { maxAgeMs = 60 * 60 * 1000, limit = 200, now = Date.now(), orphanSweep = true } = {}) {
  const { repo, store } = backend;
  const before = new Date(now - maxAgeMs).toISOString();
  const stale = await repo.listStale(before, ['uploading', 'failed'], limit);
  let removedRows = 0;
  let failures = 0;
  for (const row of stale) {
    try {
      await discardRegistration(backend, row);
      removedRows++;
    } catch (err) {
      failures++;
      console.error('[cleanup] could not discard', row.id, err?.message || err);
    }
  }

  let orphanFolders = 0;
  if (orphanSweep) {
    const page = 100;
    for (let offset = 0, guard = 0; guard < 50; guard++, offset += page) {
      const names = await store.listSubfolders('registrations', offset, page);
      if (!names.length) break;
      const ids = names.filter(isUuid);
      const known = await repo.existingIds(ids);
      for (const id of ids) {
        if (known.has(id)) continue;
        const folder = `registrations/${id}`;
        try {
          const objs = await store.listFolder(folder);
          if (objs.length) {
            await store.remove(objs.map((o) => `${folder}/${o.name}`));
            orphanFolders++;
          }
        } catch (err) {
          failures++;
          console.error('[cleanup] orphan sweep failed for', id, err?.message || err);
        }
      }
      if (names.length < page) break;
    }
  }
  return { removedRows, orphanFolders, failures };
}
