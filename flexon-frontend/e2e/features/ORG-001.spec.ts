import { expect, test } from '@playwright/test';

import { ORGANISER_EMAIL } from './_org';
import { evidence, go, start, watchErrors } from './_play';

test('ORG-001 organiser login', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Logged out: Organiser or Referee, and a work email field.
  await start(page, '/organiser');
  await expect(page.getByRole('radio', { name: 'Organiser' })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Referee' })).toBeVisible();
  await expect(page.getByTestId('login-email')).toBeVisible();
  await evidence(page, info, 'ORG-001', 'login');
  // 5. Links to the owner view and the Sports Hub (C-08); Referee opens /ref.
  const follow = async (click: () => Promise<void>, url: RegExp) =>
    expect(async () => {
      await click();
      await expect(page).toHaveURL(url, { timeout: 4000 });
    }).toPass();
  await follow(() => page.getByTestId('login-owner').first().click(), /\/owner/);
  await go(page, '/organiser');
  await follow(() => page.getByTestId('login-hub').first().click(), /\/play/);
  await go(page, '/organiser');
  await follow(() => page.getByRole('radio', { name: 'Referee' }).first().click(), /\/ref$/);
  await go(page, '/organiser');
  // 4. An email not on the allow-list gets the same answer as a listed one (SEC-06), and no code logs it in.
  await page.getByTestId('login-email').locator('input').fill('someone@example.com');
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('code-input-input')).toBeVisible();
  await expect(page.getByTestId('login-sent-any')).toHaveText('If this email is registered, a code is on its way.');
  await page.getByTestId('code-input-input').fill('482913');
  await expect(page.getByText(/That code is wrong/)).toBeVisible();
  await expect(page).toHaveURL(/\/organiser$/);
  // 3. The code 000000: invalid with attempts left, still on the login.
  await go(page, '/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  await page.getByTestId('code-input-input').fill('000000');
  await expect(page.getByText(/That code is wrong\. 4 tries left\./)).toBeVisible();
  await expect(page).toHaveURL(/\/organiser$/);
  await evidence(page, info, 'ORG-001', 'code');
  // 2. The demo paste helper logs in: /organiser/today with S. Mukherjee.
  await page.getByTestId('code-input-input').fill('');
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await expect(page).toHaveURL(/\/organiser\/today$/);
  await expect(page.getByTestId('organiser-appbar')).toContainText('S. Mukherjee');
  // 6. Reload: still logged in on /organiser/today.
  await go(page, '/organiser/today');
  await expect(page.getByTestId('organiser-appbar')).toContainText('S. Mukherjee');
  await expect(page).toHaveURL(/\/organiser\/today$/);
  expect(errors).toEqual([]);
});
