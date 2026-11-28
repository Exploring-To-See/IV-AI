import { expect, test } from '@playwright/test';

import { evidence, go, start, watchErrors } from './_play';

test('PLAY-036 player log in with a code', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Mobile and Email; for mobile only WhatsApp at reset (SMS is off, C-21).
  await start(page, '/play/login');
  await expect(page.getByRole('radio', { name: 'Mobile' })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Email' })).toBeVisible();
  await expect(page.getByTestId('login-channel-note')).toHaveText('Send the code by WhatsApp');
  await expect(page.getByText('SMS')).toHaveCount(0);
  // 6. A nine-digit mobile, or an address with no @, is refused before any code is sent.
  await page.getByTestId('login-mobile').locator('input').fill('983001234');
  await page.getByTestId('login-send').click();
  await expect(page.getByText('Enter a 10-digit mobile number.')).toBeVisible();
  await page.getByRole('radio', { name: 'Email' }).click();
  await page.getByTestId('login-email').locator('input').fill('nobody.example.com');
  await page.getByTestId('login-send').click();
  await expect(page.getByText('Enter an email address with an @.')).toBeVisible();
  await expect(page.getByTestId('code-step')).toHaveCount(0);
  // 2. The code step names the masked destination and offers the labelled demo helper.
  await page.getByRole('radio', { name: 'Mobile' }).click();
  await page.getByTestId('login-mobile').locator('input').fill('9830012345');
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('code-sent')).toContainText(/2345 on WhatsApp/);
  await expect(page.getByTestId('demo-helper')).toContainText('Demo helper');
  // 6. A resend inside 30 seconds is unavailable.
  await expect(page.getByTestId('code-resend')).toBeDisabled();
  await expect(page.getByTestId('code-resend')).toHaveAccessibleName(/Resend in 0:\d\d/);
  await evidence(page, info, 'PLAY-036', 'code');
  // 3. A wrong code: attempts left; five wrong codes block the login.
  const input = page.getByTestId('code-input-input');
  await input.fill('000000');
  await expect(page.getByText('That code is wrong. 4 tries left.')).toBeVisible();
  for (const left of [3, 2, 1]) {
    await input.fill('');
    await input.fill('000000');
    await expect(
      page.getByText(`That code is wrong. ${left} ${left === 1 ? 'try' : 'tries'} left.`),
    ).toBeVisible();
  }
  await input.fill('');
  await input.fill('000000');
  await expect(page.getByText(/Too many wrong codes/)).toBeVisible();
  await expect(page.getByTestId('code-verify')).toBeDisabled();
  await evidence(page, info, 'PLAY-036', 'blocked');
  // 4. A new code with the demo helper: /play/me with Aarav Sen; still after a reload.
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.clock.advance(31_000));
  await page.getByTestId('login-change').click();
  await page.getByTestId('login-send').click();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  // NEW-002: Aarav is a player and a team owner; he chooses Player.
  await page.getByTestId('role-choice-player').click();
  await expect(page).toHaveURL(/\/play\/me$/);
  await expect(page.getByTestId('me-name')).toHaveText('Aarav Sen');
  await go(page, '/play/me');
  await expect(page.getByTestId('me-name')).toHaveText('Aarav Sen');
  // 5. Log out, then Email with a new address and the demo code: a session for that address.
  await page.getByTestId('me-logout').click();
  await expect(page).toHaveURL(/\/play\/login$/);
  await page.getByRole('radio', { name: 'Email' }).click();
  await page.getByTestId('login-email').locator('input').fill('new.player@example.com');
  await page.getByTestId('login-send').click();
  // A new address is asked for the name on the profile before the code is checked (D-C30).
  await expect(page.getByTestId('login-name')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await page.getByTestId('login-name').locator('input').fill('Neha Roy');
  await evidence(page, info, 'PLAY-036', 'new-name');
  await page.getByTestId('code-verify').click();
  await expect(page).toHaveURL(/\/play\/me$/);
  await expect(page.getByTestId('me-screen')).toBeVisible();
  await expect(page.getByTestId('me-name')).toHaveText('Neha Roy');
  expect(errors).toEqual([]);
});
