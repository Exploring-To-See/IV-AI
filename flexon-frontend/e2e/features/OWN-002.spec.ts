import { expect, test } from '@playwright/test';

import { ownerLogin, ownerNav } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

test('OWN-002 owner navigation: four tabs, Team owner and the name, Log out', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  // 1. Next tie, Squad, Fixtures, Payments lead to their four routes.
  await expect(ownerNav(page)).toHaveText([/Next tie/, /Squad/, /Fixtures/, /Payments/]);
  for (const [name, url] of [['Squad', /\/owner\/squad$/], ['Fixtures', /\/owner\/fixtures$/], ['Payments', /\/owner\/payments$/], ['Next tie', /\/owner\/tie$/]] as const) {
    await ownerNav(page).filter({ hasText: name }).click();
    await expect(page).toHaveURL(url);
  }
  // 2. Labelled Team owner, with the name Aarav Sen.
  const bar = page.getByTestId('owner-appbar');
  await expect(bar).toContainText('Team owner');
  await expect(bar.getByRole('button', { name: 'Account, Aarav Sen' })).toBeVisible();
  await evidence(page, info, 'OWN-002', 'nav');
  // 4. No control changes a tie's time or court, creates a league, or opens another team.
  for (const path of ['/owner/tie', '/owner/squad', '/owner/fixtures', '/owner/payments']) {
    await go(page, path);
    await expect(page.getByRole('button', { name: /move|reschedule|create league|new tournament|change court/i })).toHaveCount(0);
    await expect(page.getByText('New Town Dinks', { exact: true }).locator('xpath=ancestor-or-self::*[@role="link"]')).toHaveCount(0);
  }
  // 3. Log out from the account: /owner, and /owner/squad ends on the login.
  await bar.getByRole('button', { name: 'Account, Aarav Sen' }).click();
  await expect(page.getByTestId('owner-account')).toBeVisible();
  await page.getByTestId('owner-account-logout').click();
  await expect(page).toHaveURL(/\/owner$/);
  await go(page, '/owner/squad');
  await expect(page).toHaveURL(/\/owner$/);
  await expect(page.getByTestId('owner-login-form')).toBeVisible();
  expect(errors).toEqual([]);
});
