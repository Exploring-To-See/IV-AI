import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, watchErrors } from './_play';

test('ORG-049 setup menu, theme and log out', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Courts and referees, Live streams, Login codes, Payments.
  await open(page, '/organiser/setup');
  for (const [id, url] of [['courts', /\/organiser\/setup\/courts$/], ['streams', /\/organiser\/setup\/streams$/], ['logins', /\/organiser\/setup\/logins$/], ['payments', /\/organiser\/setup\/payments$/]] as const) {
    await page.getByTestId(`setup-${id}`).click();
    await expect(page).toHaveURL(url);
    await open(page, '/organiser/setup');
  }
  await evidence(page, info, 'ORG-049', 'menu');
  // 2. Light, Dark and System; Dark survives a reload.
  for (const name of ['Light', 'Dark', 'System']) await expect(page.getByTestId('setup-theme').getByRole('radio', { name })).toBeVisible();
  await page.getByTestId('setup-theme').getByRole('radio', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.waitForTimeout(400);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByTestId('setup-theme').getByRole('radio', { name: 'System' }).click();
  // 3. Log out: /organiser; /organiser/today ends on the login.
  await page.getByTestId('setup-logout').click();
  await expect(page).toHaveURL(/\/organiser$/);
  await open(page, '/organiser/today');
  await expect(page).toHaveURL(/\/organiser$/);
  await expect(page.getByTestId('organiser-login')).toBeVisible();
  // 4. Back does not show organiser data.
  await page.goBack();
  await expect(page.getByTestId('today-tiles')).toHaveCount(0);
  expect(errors).toEqual([]);
});
