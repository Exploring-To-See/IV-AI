import path from 'node:path';

import { expect, test } from '@playwright/test';

import { AARAV, TANVI, evidence, go, login, peek, start, watchErrors } from './_play';

const PHOTO = 'gallery-1.jpg';

test('PLAY-045 Me: edit my details', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Aarav Sen: Edit details, area "New Town", Save: /play/p/as shows New Town.
  await start(page, '/play');
  await login(page);
  await go(page, '/play/me');
  const before = await page.locator('[data-testid^="entry-number-"]').count();
  await page.getByTestId('me-edit').click();
  await expect(page.getByTestId('edit-details-sheet')).toBeVisible();
  await expect(page.getByTestId('edit-name').locator('input')).toHaveValue('Aarav Sen');
  // Negative: an empty area is refused with its message and nothing is saved.
  await page.getByTestId('edit-area').locator('input').fill('');
  await page.getByTestId('edit-save').click();
  await expect(page.getByText('Enter your area.')).toBeVisible();
  await evidence(page, info, 'PLAY-045', 'edit-error');
  await page.getByTestId('edit-area').locator('input').fill('New Town');
  // The error goes the moment the area is filled in: none stays under a fixed value.
  await expect(page.getByText('Enter your area.')).toHaveCount(0);
  await evidence(page, info, 'PLAY-045', 'edit');
  await page.getByTestId('edit-save').click();
  await expect(page.getByTestId('edit-details-sheet')).toHaveCount(0);
  await go(page, '/play/p/as');
  await expect(page.getByTestId('player-area')).toContainText('New Town');
  await evidence(page, info, 'PLAY-045', 'profile');

  // 3. Entries, follows and receipts are still listed.
  await go(page, '/play/me');
  await expect(page.getByTestId('me-name')).toHaveText('Aarav Sen');
  expect(await page.locator('[data-testid^="entry-number-"]').count()).toBe(before);

  // 5. Negative: no other player's details can be edited from a player session.
  const refused = await peek(page, async (mock) => {
    await mock.player();
    const r = await mock.api.players.update({ playerId: 'rk', patch: { area: 'Elsewhere' } } as never);
    return r.ok ? 'ok' : r.error.code;
  });
  expect(refused).toBe('forbidden');
  expect(errors).toEqual([]);
});

test('PLAY-045 change my mobile with a new code', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  await go(page, '/play/me');
  await expect(page.getByTestId('me-mobile')).toHaveText('+91 98300 12345');
  const entries = await page.locator('[data-testid^="entry-number-"]').count();
  // Read the follows once they are listed (Aarav follows Kolkata Open and Diwali in the seed).
  await expect(page.getByTestId('me-following')).toContainText('Unfollow');
  const follows = await page.getByTestId('me-following').innerText();

  // 4. Negative: a mobile another player uses (Tanvi Shah) is refused, and so is his own.
  await page.getByTestId('me-change-mobile').click();
  await expect(page.getByTestId('mobile-change-sheet')).toBeVisible();
  const number = page.getByTestId('mobile-change-number').locator('input');
  await number.fill(TANVI.mobile);
  await page.getByTestId('mobile-change-send').click();
  await expect(page.getByTestId('mobile-change-number')).toContainText('Another player uses this mobile.');
  await number.fill(AARAV.mobile);
  await page.getByTestId('mobile-change-send').click();
  await expect(page.getByTestId('mobile-change-number')).toContainText('This is your mobile number already.');

  // 2. 98765 43219: a code goes to the new number.
  await number.fill('9876543219');
  await page.getByTestId('mobile-change-send').click();
  await expect(page.getByTestId('code-sent')).toHaveText('We sent a 6-digit code to +91 98765 43219 on WhatsApp. Enter it to make this your login.');
  // 4. Negative: a wrong code changes nothing.
  await page.getByTestId('code-input-input').fill('000000');
  await expect(page.getByTestId('code-step')).toContainText('That code is wrong. 4 tries left.');
  const unchanged = await peek(page, async (mock) => {
    await mock.player(`+91${AARAV.mobile}`);
    const me = await mock.api.players.getMe();
    return me.ok ? me.data.contact.mobile : '';
  });
  expect(unchanged).toBe(`+91${AARAV.mobile}`);
  await evidence(page, info, 'PLAY-045', 'mobile-code');
  // The demo code: the new number is the verified mobile.
  await page.getByTestId('code-input-input').fill('');
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await expect(page.getByTestId('mobile-change-sheet')).toHaveCount(0);
  await expect(page.getByTestId('me-mobile')).toHaveText('+91 98765 43219');
  await expect(page.getByTestId('me-mobile-changed')).toHaveText('Your mobile is now +91 98765 43219.');
  await evidence(page, info, 'PLAY-045', 'mobile-changed');

  // 3. His entries and follows are all still listed, also after a reload.
  await go(page, '/play/me');
  await expect(page.getByTestId('me-mobile')).toHaveText('+91 98765 43219');
  await expect(page.locator('[data-testid^="entry-number-"]')).toHaveCount(entries);
  await expect(page.getByTestId('me-following')).toHaveText(follows, { useInnerText: true });
  expect(errors).toEqual([]);
});

test('PLAY-045 my profile photo', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  await go(page, '/play/me');
  // A photo chosen on the device is resized, uploaded and set; the public profile shows it.
  const chooser = page.waitForEvent('filechooser');
  await page.getByTestId('me-photo-choose').click();
  await (await chooser).setFiles(path.join(__dirname, '..', 'fixtures', PHOTO));
  await expect(page.getByTestId('me-photo-message')).toHaveText('Your photo is saved.');
  await expect(page.getByTestId('me-photo-avatar').locator('img')).toHaveCount(1);
  await expect(page.getByTestId('me-photo-choose')).toHaveText('Change photo');
  await evidence(page, info, 'PLAY-045', 'photo');
  await go(page, '/play/p/as');
  await expect(page.getByTestId('player-photo').locator('img')).toHaveCount(1);
  // Remove takes it off again.
  await go(page, '/play/me');
  await page.getByTestId('me-photo-remove').click();
  await expect(page.getByTestId('me-photo-message')).toHaveText('Your photo is removed.');
  await expect(page.getByTestId('me-photo-choose')).toHaveText('Add photo');
  expect(errors).toEqual([]);
});
