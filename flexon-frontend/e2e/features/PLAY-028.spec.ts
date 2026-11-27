import { expect, test } from '@playwright/test';

import { NEW_PLAYER, XD30, chooseCategory, evidence, fillDetails, go, login, peek, start, watchErrors } from './_play';

test('PLAY-028 entry step 3, verify mobile', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Logged out, a new player at step 3: a 6-digit code went to +91 98765 43210.
  await start(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await fillDetails(page, NEW_PLAYER);
  await expect(page.getByTestId('code-sent')).toHaveText('We sent a 6-digit code to +91 98765 43210.');
  // 4. Resend waits 30 seconds with a countdown.
  await expect(page.getByTestId('code-resend')).toBeDisabled();
  await expect(page.getByTestId('code-resend')).toHaveAccessibleName(/Resend in 0:\d\d/);
  await evidence(page, info, 'PLAY-028', 'code');
  // 2. 000000: invalid with the attempts left; no advance.
  await page.getByTestId('code-input-input').fill('000000');
  await expect(page.getByText('That code is wrong. 4 tries left.')).toBeVisible();
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 3 of 5');
  // 4. Six minutes later the first code has expired.
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.clock.advance(6 * 60_000));
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await expect(page.getByText('This code has expired. Send a new one.')).toBeVisible();
  // 3. A new code, the demo helper: step 4, and a profile for Test Player.
  await expect(page.getByTestId('code-resend')).toHaveAccessibleName('Send a new code');
  await page.getByTestId('code-resend').click();
  await expect(page.getByTestId('code-input-input')).toHaveValue('');
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 4 of 5');
  const found = await peek(page, async (m) => {
    const r = await m.api.players.list({ query: 'Test Player' });
    return r.ok ? r.data.items.map((p) => p.name) : [];
  });
  expect(found).toContain('Test Player');
  // 5. Aarav Sen: "Verified as +91 98300 12345" with Continue, no code.
  await login(page);
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await fillDetails(page);
  await expect(page.getByTestId('verify-done')).toContainText('Verified as +91 98300 12345');
  await expect(page.getByTestId('code-step')).toHaveCount(0);
  await evidence(page, info, 'PLAY-028', 'verified');
  expect(errors).toEqual([]);
});
