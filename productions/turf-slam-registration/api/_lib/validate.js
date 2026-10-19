// Pure validation helpers for THE TURF SLAM registration API.
// No I/O here: everything is unit-tested in tests/validate.test.mjs.
// Files under api/_lib are not deployed as functions (underscore prefix).

import { randomBytes } from 'node:crypto';

export const ROLES = Object.freeze(['Only batter', 'Only bowler', 'All rounder', 'Wicket keeper']);
export const ALLOWED_MIME = Object.freeze(['image/jpeg', 'image/png', 'image/webp']);
export const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MiB
export const MAX_START_BODY_BYTES = 10 * 1024; // 10 KB
export const MIME_EXT = Object.freeze({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' });

// Unambiguous alphabet: no 0/O, no 1/I. 32 symbols, so `byte & 31` is uniform.
export const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const REFERENCE_RE = /^TS-[A-HJ-NP-Z2-9]{6}$/;

const NAME_RE = /^\p{L}[\p{L}\p{M}'’.\- ]*$/u;
const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const UPLOAD_TOKEN_RE = /^[A-Za-z0-9_-]{43}$/; // 32 random bytes, base64url, no padding
// C0/C1 control characters and Unicode line/paragraph separators.
const CONTROL_RE = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/;

const charLen = (s) => [...s].length;
const collapse = (s) => s.normalize('NFC').trim().replace(/\s+/gu, ' ');

export function isUuidV4(v) {
  return typeof v === 'string' && UUID_V4_RE.test(v);
}
export function isUuid(v) {
  return typeof v === 'string' && UUID_RE.test(v);
}
export function isUploadToken(v) {
  return typeof v === 'string' && UPLOAD_TOKEN_RE.test(v);
}

export function validateName(raw) {
  if (typeof raw !== 'string') return { error: 'Enter your full name.' };
  const v = collapse(raw);
  if (!v) return { error: 'Enter your full name.' };
  const n = charLen(v);
  if (n < 2) return { error: 'Name is too short.' };
  if (n > 80) return { error: 'Name must be 80 characters or fewer.' };
  if (!NAME_RE.test(v)) return { error: 'Use letters, spaces, apostrophes, hyphens or periods, starting with a letter.' };
  return { value: v };
}

export function validateAge(raw) {
  let n;
  if (typeof raw === 'number') {
    if (!Number.isInteger(raw)) return { error: 'Enter your age in whole years.' };
    n = raw;
  } else if (typeof raw === 'string' && /^\d{1,3}$/.test(raw.trim())) {
    n = Number(raw.trim());
  } else {
    return { error: 'Enter your age in whole years.' };
  }
  if (n < 5 || n > 99) return { error: 'Enter an age between 5 and 99.' };
  return { value: n };
}

export function validateRole(raw) {
  if (typeof raw !== 'string' || !ROLES.includes(raw)) return { error: 'Choose one role.' };
  return { value: raw };
}

export function isCricheroesHost(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/\.$/, '');
  if (!h) return false;
  if (h === 'cricheroes.com' || h === 'cricheroes.in') return true;
  if (h.endsWith('.cricheroes.com') || h.endsWith('.cricheroes.in')) return true;
  return h.includes('cricheroes'); // share / short links, e.g. cricheroes.page.link
}

const BAD_URL = 'Paste your CricHeroes profile link (cricheroes.com or cricheroes.in), or leave it blank.';

export function validateCricheroesUrl(raw) {
  if (raw === undefined || raw === null) return { value: null };
  if (typeof raw !== 'string') return { error: BAD_URL };
  let v = raw.trim();
  if (!v) return { value: null };
  if (v.length > 300) return { error: 'Link must be 300 characters or fewer.' };
  if (CONTROL_RE.test(v) || /\s/u.test(v)) return { error: BAD_URL };
  if (/^\/\//.test(v)) {
    v = 'https:' + v;
  } else if (!/^https?:\/\//i.test(v)) {
    // Something like "javascript:..." or "data:..." carries a scheme: refuse it.
    // "cricheroes.com:443/x" is host:port (digit after the colon), not a scheme.
    if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(v)) return { error: BAD_URL };
    v = 'https://' + v;
  }
  let u;
  try {
    u = new URL(v);
  } catch {
    return { error: BAD_URL };
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return { error: BAD_URL };
  if (u.username || u.password) return { error: BAD_URL };
  if (!isCricheroesHost(u.hostname)) return { error: BAD_URL };
  u.protocol = 'https:';
  if (u.port === '80') u.port = '';
  const out = u.href;
  if (out.length > 300) return { error: 'Link must be 300 characters or fewer.' };
  return { value: out };
}

export const TOURNAMENTS_MSG = 'List the tournaments you have played, or enter ‘First tournament’.';

export function validateTournamentsPlayed(raw) {
  if (typeof raw !== 'string') return { error: TOURNAMENTS_MSG };
  const v = collapse(raw);
  if (CONTROL_RE.test(v)) return { error: 'Remove special control characters.' };
  const n = charLen(v);
  if (n === 0) return { error: TOURNAMENTS_MSG };
  if (n < 2) return { error: 'Enter at least 2 characters.' };
  if (n > 300) return { error: 'Keep it to 300 characters or fewer.' };
  return { value: v };
}

export const PHONE_MSG = 'Enter a 10-digit mobile number, or include your country code with +.';
export const PHONE_E164_RE = /^\+[1-9][0-9]{7,14}$/;

/**
 * Mobile number → E.164. Spaces, hyphens, dots and parentheses are ignored;
 * a leading "00" means "+". Bare Indian mobiles (10 digits starting 6–9, with
 * an optional 0 or 91 in front) become +91…; anything with + is kept as is.
 */
export function validatePhone(raw) {
  if (typeof raw !== 'string' || raw.length > 32) return { error: PHONE_MSG };
  let v = raw.trim().replace(/[\s.()\-]/gu, '');
  if (v.startsWith('00')) v = '+' + v.slice(2);
  let m;
  if ((m = /^(?:0|91)?([6-9][0-9]{9})$/.exec(v))) return { value: '+91' + m[1] };
  if (PHONE_E164_RE.test(v)) return { value: v };
  return { error: PHONE_MSG };
}

export function validateConsent(raw) {
  if (raw !== true) return { error: 'Please confirm your consent to register.' };
  return { value: true };
}

export function validateFileMeta(raw, label) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: `Add your ${label}.` };
  const { type, size } = raw;
  if (typeof type !== 'string' || !ALLOWED_MIME.includes(type)) {
    return { error: `${cap(label)} must be a JPG, PNG or WebP image.` };
  }
  if (!Number.isInteger(size) || size < 1) return { error: `${cap(label)} file is empty.` };
  if (size > MAX_FILE_BYTES) return { error: `${cap(label)} must be 8 MB or smaller.` };
  return { value: { type, size } };
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Validate the full /api/register/start body.
 * Returns { ok:true, value } or { ok:false, errors:{field: message} }.
 * client_token is checked separately (it is not a user-facing field).
 */
export function validateRegistration(body) {
  const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const checks = {
    name: validateName(b.name),
    age: validateAge(b.age),
    phone: validatePhone(b.phone),
    role: validateRole(b.role),
    crichero_url: validateCricheroesUrl(b.crichero_url),
    tournaments_played: validateTournamentsPlayed(b.tournaments_played),
    consent: validateConsent(b.consent),
    photo: validateFileMeta(b.photo, 'photo'),
    payment: validateFileMeta(b.payment, 'payment screenshot'),
  };
  const errors = {};
  const value = {};
  for (const [k, r] of Object.entries(checks)) {
    if (r.error) errors[k] = r.error;
    else value[k] = r.value;
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value };
}

/** Identify an image by its first bytes. Returns a mime type or null. */
export function sniffImageType(bytes) {
  if (!bytes) return null;
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 8 && png.every((x, i) => b[i] === x)) return 'image/png';
  const ascii = (from, to) => String.fromCharCode(...b.subarray(from, to));
  if (b.length >= 12 && ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** Human reference, e.g. TS-7KQ2MZ. `rand(n)` must return n random bytes. */
export function generateReference(rand = randomBytes) {
  const bytes = rand(6);
  let s = 'TS-';
  for (let i = 0; i < 6; i++) s += REFERENCE_ALPHABET[bytes[i] & 31];
  return s;
}

/** Random, URL-safe token for object names and the upload secret. */
export function randomToken(nBytes = 32) {
  return randomBytes(nBytes).toString('base64url');
}

export function storagePaths(registrationId, photoType, paymentType, rand = randomToken) {
  const base = `registrations/${registrationId}`;
  return {
    photo: `${base}/photo-${rand(12)}.${MIME_EXT[photoType]}`,
    payment: `${base}/payment-${rand(12)}.${MIME_EXT[paymentType]}`,
  };
}
