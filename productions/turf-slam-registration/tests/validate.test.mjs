import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateName, validateAge, validateRole, validateCricheroesUrl, validateTournamentsPlayed, validatePhone, PHONE_MSG, TOURNAMENTS_MSG,
  validateConsent, validateFileMeta, validateRegistration, sniffImageType, generateReference,
  REFERENCE_RE, REFERENCE_ALPHABET, MAX_FILE_BYTES, storagePaths, isUuidV4, isUploadToken, randomToken,
} from '../api/_lib/validate.js';

const ok = (r) => { assert.equal(r.error, undefined, `unexpected error: ${r.error}`); return r.value; };
const bad = (r) => assert.ok(r.error, `expected an error, got value ${JSON.stringify(r.value)}`);

test('name: accepts apostrophes, hyphens, periods and unicode', () => {
  assert.equal(ok(validateName("  D'Souza   Ravi ")), "D'Souza Ravi");
  assert.equal(ok(validateName('O’Neil')), 'O’Neil');
  assert.equal(ok(validateName('Mary-Jane Watson')), 'Mary-Jane Watson');
  assert.equal(ok(validateName('A. B. de Villiers')), 'A. B. de Villiers');
  assert.equal(ok(validateName('रोहित शर्मा')), 'रोहित शर्मा'); // Devanagari with combining marks
  assert.equal(ok(validateName('José Müller')), 'José Müller');
  assert.equal(ok(validateName('Al')), 'Al');
});

test('name: rejects bad input', () => {
  bad(validateName(''));
  bad(validateName('   '));
  bad(validateName('A'));
  bad(validateName('-Ravi'));
  bad(validateName("'Ravi"));
  bad(validateName('Ravi2'));
  bad(validateName('<script>'));
  bad(validateName('Ravi_Kumar'));
  bad(validateName('a'.repeat(81)));
  bad(validateName(42));
  bad(validateName(null));
  assert.equal(ok(validateName('a'.repeat(80))).length, 80);
});

test('age: integers 5–99 as number or digit string', () => {
  assert.equal(ok(validateAge(5)), 5);
  assert.equal(ok(validateAge('99')), 99);
  assert.equal(ok(validateAge(' 23 ')), 23);
  for (const v of [4, 100, '4', '100', 25.5, '25.5', '-20', '1e1', 'abc', '', null, undefined, NaN, '0x1F', true]) {
    bad(validateAge(v));
  }
});

test('role: exactly one of the four', () => {
  for (const r of ['Only batter', 'Only bowler', 'All rounder', 'Wicket keeper']) assert.equal(ok(validateRole(r)), r);
  for (const r of ['Batsman', 'Bowler', 'Allrounder', 'only batter', 'Wicketkeeper', 'All-rounder', 'Captain', '', null, ['Only bowler']]) {
    bad(validateRole(r));
  }
  assert.equal(validateRole('Batsman').error, 'Choose one role.');
});

test('phone: Indian mobiles and +country numbers normalise to E.164', () => {
  assert.equal(ok(validatePhone('9876543210')), '+919876543210');
  assert.equal(ok(validatePhone('+91 98765 43210')), '+919876543210');
  assert.equal(ok(validatePhone('09876543210')), '+919876543210');
  assert.equal(ok(validatePhone('919876543210')), '+919876543210');
  assert.equal(ok(validatePhone('+447700900123')), '+447700900123');
  assert.equal(ok(validatePhone('0044 7700 900123')), '+447700900123');
  assert.equal(ok(validatePhone(' (987) 654-32.10 ')), '+919876543210');
  assert.equal(ok(validatePhone('6000000000')), '+916000000000');
  assert.equal(ok(validatePhone('+12025550123')), '+12025550123');
});

test('phone: rejects everything else with the contract message', () => {
  for (const v of [
    '12345', '5876543210', '05876543215', '915876543210', '98765abc10', 'nine876543210', '+0123456789',
    '+1234567', '+1234567890123456', '98765432101', '987654321', '', '   ', null, undefined, 9876543210, '+91 98765 43210'.padEnd(33, ' '),
  ]) {
    const r = validatePhone(v);
    bad(r);
    assert.equal(r.error, PHONE_MSG);
  }
});

test('crichero_url: accepted forms are normalised to https', () => {
  assert.equal(
    ok(validateCricheroesUrl('https://cricheroes.com/player-profile/1234567/some-name')),
    'https://cricheroes.com/player-profile/1234567/some-name'
  );
  assert.equal(ok(validateCricheroesUrl('cricheroes.in/player-profile/1234567/x')), 'https://cricheroes.in/player-profile/1234567/x');
  assert.equal(
    ok(validateCricheroesUrl('cricheroes.com/player-profile/1234567/some-name')),
    'https://cricheroes.com/player-profile/1234567/some-name'
  );
  assert.equal(ok(validateCricheroesUrl('http://www.cricheroes.com/p/1')), 'https://www.cricheroes.com/p/1');
  assert.equal(ok(validateCricheroesUrl('https://cricheroes.page.link/AbCd123')), 'https://cricheroes.page.link/AbCd123');
  assert.equal(ok(validateCricheroesUrl('//cricheroes.com/x')), 'https://cricheroes.com/x');
  assert.equal(ok(validateCricheroesUrl('HTTPS://CricHeroes.com/x')), 'https://cricheroes.com/x');
  assert.equal(ok(validateCricheroesUrl('cricheroes.com:443/x')), 'https://cricheroes.com/x');
});

test('crichero_url: empty is null', () => {
  assert.equal(ok(validateCricheroesUrl('')), null);
  assert.equal(ok(validateCricheroesUrl('   ')), null);
  assert.equal(ok(validateCricheroesUrl(undefined)), null);
  assert.equal(ok(validateCricheroesUrl(null)), null);
});

test('crichero_url: rejects other hosts and dangerous schemes', () => {
  bad(validateCricheroesUrl('https://example.com/player/1'));
  bad(validateCricheroesUrl('https://cricheroes.com@evil.com/x'));
  bad(validateCricheroesUrl('https://user:pw@cricheroes.com/x'));
  bad(validateCricheroesUrl('javascript:alert(1)'));
  bad(validateCricheroesUrl('JavaScript:alert(document.cookie)//cricheroes.com'));
  bad(validateCricheroesUrl('data:text/html,cricheroes'));
  bad(validateCricheroesUrl('ftp://cricheroes.com/x'));
  bad(validateCricheroesUrl('https://cricheroes.com/a b'));
  bad(validateCricheroesUrl('https://cricheroes.com/\nx'));
  bad(validateCricheroesUrl('https://cricheroes.com/' + 'a'.repeat(300)));
  bad(validateCricheroesUrl(12345));
});

test('tournaments_played: trimmed, collapsed, 2–300', () => {
  assert.equal(ok(validateTournamentsPlayed('  Monsoon   Cup 2025,\n City League ')), 'Monsoon Cup 2025, City League');
  assert.equal(ok(validateTournamentsPlayed('First tournament')), 'First tournament');
  assert.equal(ok(validateTournamentsPlayed('ab')), 'ab');
  assert.equal(ok(validateTournamentsPlayed('a'.repeat(300))).length, 300);
  bad(validateTournamentsPlayed('x'));
  bad(validateTournamentsPlayed('a'.repeat(301)));
  assert.equal(validateTournamentsPlayed('').error, TOURNAMENTS_MSG);
  assert.equal(validateTournamentsPlayed('   ').error, TOURNAMENTS_MSG);
  assert.equal(validateTournamentsPlayed(null).error, TOURNAMENTS_MSG);
});

test('consent must be literally true', () => {
  ok(validateConsent(true));
  for (const v of [false, 'true', 1, null, undefined]) bad(validateConsent(v));
});

test('file meta: mime and size limits', () => {
  for (const type of ['image/jpeg', 'image/png', 'image/webp']) ok(validateFileMeta({ type, size: 1 }, 'photo'));
  ok(validateFileMeta({ type: 'image/png', size: MAX_FILE_BYTES }, 'photo'));
  bad(validateFileMeta({ type: 'image/png', size: MAX_FILE_BYTES + 1 }, 'photo'));
  bad(validateFileMeta({ type: 'image/png', size: 0 }, 'photo'));
  bad(validateFileMeta({ type: 'image/png', size: 1.5 }, 'photo'));
  bad(validateFileMeta({ type: 'image/png', size: '100' }, 'photo'));
  bad(validateFileMeta({ type: 'image/gif', size: 100 }, 'photo'));
  bad(validateFileMeta({ type: 'image/heic', size: 100 }, 'photo'));
  bad(validateFileMeta({ type: 'application/pdf', size: 100 }, 'photo'));
  bad(validateFileMeta({ type: 'image/svg+xml', size: 100 }, 'photo'));
  bad(validateFileMeta(null, 'photo'));
  bad(validateFileMeta([], 'photo'));
});

test('validateRegistration: collects errors under the contract field keys', () => {
  const r = validateRegistration({ name: '1', age: 3, phone: '12345', role: 'Batsman', crichero_url: 'javascript:1', tournaments_played: '', consent: false, photo: {}, payment: null });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ['age', 'consent', 'crichero_url', 'name', 'payment', 'phone', 'photo', 'role', 'tournaments_played']);
  const good = validateRegistration({
    name: 'Ravi Kumar', age: '28', phone: '098765 43210', role: 'All rounder', crichero_url: '', tournaments_played: 'City League',
    consent: true, photo: { type: 'image/jpeg', size: 1000 }, payment: { type: 'image/png', size: 2000 },
  });
  assert.equal(good.ok, true);
  assert.equal(good.value.age, 28);
  assert.equal(good.value.crichero_url, null);
  assert.equal(good.value.phone, '+919876543210');
  assert.equal(good.value.tournaments_played, 'City League');
  assert.equal('last_tournament' in good.value, false);
  assert.equal(validateRegistration(null).ok, false);
});

test('magic bytes: jpeg, png, webp and rejects others', () => {
  assert.equal(sniffImageType(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0, 0x10])), 'image/jpeg');
  assert.equal(sniffImageType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d])), 'image/png');
  const webp = new Uint8Array(16);
  webp.set(Buffer.from('RIFF'), 0);
  webp.set([0x24, 0, 0, 0], 4);
  webp.set(Buffer.from('WEBPVP8 '), 8);
  assert.equal(sniffImageType(webp), 'image/webp');
  const wav = Buffer.from('RIFF\x24\x00\x00\x00WAVEfmt ', 'latin1');
  assert.equal(sniffImageType(wav), null);
  assert.equal(sniffImageType(Buffer.from('GIF89a')), null);
  assert.equal(sniffImageType(Buffer.from('%PDF-1.7')), null);
  assert.equal(sniffImageType(Buffer.from('<svg xmlns=')), null);
  assert.equal(sniffImageType(Uint8Array.from([0xff, 0xd8])), null);
  assert.equal(sniffImageType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47])), null);
  assert.equal(sniffImageType(new Uint8Array(0)), null);
  assert.equal(sniffImageType(null), null);
});

test('reference: TS- + 6 unambiguous characters', () => {
  assert.ok(!/[01OI]/.test(REFERENCE_ALPHABET));
  assert.equal(REFERENCE_ALPHABET.length, 32);
  for (let i = 0; i < 2000; i++) {
    const ref = generateReference();
    assert.match(ref, REFERENCE_RE);
    assert.ok(!/[01OI]/.test(ref.slice(3)));
  }
  assert.equal(generateReference(() => Buffer.from([0, 1, 2, 31, 32, 255])), 'TS-ABC9A9');
});

test('ids, tokens and storage paths', () => {
  assert.ok(isUuidV4(crypto.randomUUID()));
  assert.ok(!isUuidV4('not-a-uuid'));
  assert.ok(!isUuidV4('123e4567-e89b-12d3-a456-426614174000')); // v1
  assert.ok(isUploadToken(randomToken(32)));
  assert.ok(!isUploadToken('short'));
  const id = crypto.randomUUID();
  const p = storagePaths(id, 'image/jpeg', 'image/webp');
  assert.match(p.photo, new RegExp(`^registrations/${id}/photo-[A-Za-z0-9_-]{16}\\.jpg$`));
  assert.match(p.payment, new RegExp(`^registrations/${id}/payment-[A-Za-z0-9_-]{16}\\.webp$`));
  assert.notEqual(storagePaths(id, 'image/png', 'image/png').photo, storagePaths(id, 'image/png', 'image/png').photo);
});
