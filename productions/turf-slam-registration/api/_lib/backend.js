// Data access for the registration functions.
// `repo` talks to public.registrations, `store` to the private Storage bucket.
// Both use the service-role key, which exists only in Vercel env vars.
// Tests swap the whole backend for an in-memory fake via setBackendForTests().

import { createClient } from '@supabase/supabase-js';
import { HttpError } from './http.js';

export const BUCKET = 'registration-uploads';
const TABLE = 'registrations';
export const ROW_COLUMNS =
  'id, reference, client_token, name, age, phone, role, crichero_url, tournaments_played, consent_at, photo_path, payment_path, upload_token_hash, status, created_at, completed_at';

let override = null;
let cached = null;

export function setBackendForTests(b) {
  override = b;
}

export function getBackend() {
  if (override) return override;
  if (cached) return cached;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error('[register] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set');
    throw new HttpError(503, 'Registration is not open yet. Please try again later.');
  }
  const sb = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  cached = { repo: supabaseRepo(sb), store: supabaseStore(sb, url, key) };
  return cached;
}

function check(error, what) {
  if (error) {
    const e = new Error(`${what}: ${error.message || error}`);
    e.code = error.code;
    throw e;
  }
}

export function supabaseRepo(sb) {
  const t = () => sb.from(TABLE);
  return {
    async findByClientToken(token) {
      const { data, error } = await t().select(ROW_COLUMNS).eq('client_token', token).maybeSingle();
      check(error, 'findByClientToken');
      return data;
    },
    async findById(id) {
      const { data, error } = await t().select(ROW_COLUMNS).eq('id', id).maybeSingle();
      check(error, 'findById');
      return data;
    },
    /** Insert; returns { row } or { conflict: 'client_token' } on a duplicate. */
    async insert(row) {
      const { data, error } = await t().insert(row).select(ROW_COLUMNS).single();
      if (error && error.code === '23505') return { conflict: true };
      check(error, 'insert');
      return { row: data };
    },
    /**
     * Update a row only while it still has `whenStatus`.
     * Returns { row } (null when nothing matched) or { conflict: true } on a unique violation.
     */
    async updateWhere(id, whenStatus, fields) {
      const { data, error } = await t()
        .update(fields)
        .eq('id', id)
        .eq('status', whenStatus)
        .select(ROW_COLUMNS)
        .maybeSingle();
      if (error && error.code === '23505') return { conflict: true };
      check(error, 'updateWhere');
      return { row: data };
    },
    async deleteWhere(id, statuses) {
      const { error } = await t().delete().eq('id', id).in('status', statuses);
      check(error, 'deleteWhere');
    },
    async listStale(beforeIso, statuses, limit) {
      const { data, error } = await t()
        .select('id, photo_path, payment_path, status, created_at')
        .in('status', statuses)
        .lt('created_at', beforeIso)
        .order('created_at', { ascending: true })
        .limit(limit);
      check(error, 'listStale');
      return data || [];
    },
    async existingIds(ids) {
      if (!ids.length) return new Set();
      const { data, error } = await t().select('id').in('id', ids);
      check(error, 'existingIds');
      return new Set((data || []).map((r) => r.id));
    },
  };
}

export function supabaseStore(sb, supabaseUrl, serviceKey) {
  const bucket = () => sb.storage.from(BUCKET);
  return {
    async createUploadUrl(path) {
      const { data, error } = await bucket().createSignedUploadUrl(path);
      check(error, 'createSignedUploadUrl');
      return { signedUrl: data.signedUrl, path: data.path };
    },
    /** Objects directly inside a folder: [{ name, size, mimetype }]. */
    async listFolder(folder) {
      const { data, error } = await bucket().list(folder, { limit: 100 });
      check(error, 'list');
      return (data || [])
        .filter((o) => o && o.id) // folders come back with id === null
        .map((o) => ({
          name: o.name,
          size: Number(o.metadata?.size ?? o.metadata?.contentLength ?? NaN),
          mimetype: o.metadata?.mimetype || null,
        }));
    },
    /** Sub-folder names under a prefix (used by the orphan sweep). */
    async listSubfolders(prefix, offset, limit) {
      const { data, error } = await bucket().list(prefix, { limit, offset, sortBy: { column: 'name', order: 'asc' } });
      check(error, 'list');
      return (data || []).filter((o) => o && !o.id).map((o) => o.name);
    },
    /**
     * First `n` bytes of an object. Asks for a byte range and stops reading
     * after n bytes either way, so an 8 MB file is never fully downloaded.
     */
    async readHead(path, n = 16) {
      const encoded = path.split('/').map(encodeURIComponent).join('/');
      const url = `${supabaseUrl.replace(/\/+$/, '')}/storage/v1/object/${BUCKET}/${encoded}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${serviceKey}`, apikey: serviceKey, Range: `bytes=0-${n - 1}` },
      });
      if (!res.ok) {
        try { await res.body?.cancel(); } catch {}
        if (res.status === 400 || res.status === 404) return null;
        throw new Error(`readHead: storage responded ${res.status}`);
      }
      const reader = res.body.getReader();
      const out = new Uint8Array(n);
      let got = 0;
      while (got < n) {
        const { done, value } = await reader.read();
        if (done) break;
        const take = Math.min(value.length, n - got);
        out.set(value.subarray(0, take), got);
        got += take;
      }
      try { await reader.cancel(); } catch {}
      return out.subarray(0, got);
    },
    async remove(paths) {
      const list = paths.filter(Boolean);
      if (!list.length) return;
      const { error } = await bucket().remove(list);
      check(error, 'remove');
    },
  };
}
