import { expect, test } from '@playwright/test';

import { NEW_PLAYER, XD30, chooseCategory, evidence, fillDetails, go, login, start, verifyStep, watchErrors } from './_play';

test('PLAY-037 me: name, verified mobile, profile, theme, log out', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 1. Name and verified mobile.
  await expect(page.getByTestId('me-name')).toHaveText('Aarav Sen');
  await expect(page.getByTestId('me-mobile')).toHaveText('+91 98300 12345');
  await evidence(page, info, 'PLAY-037', 'me');
  // 2. My player profile opens /play/p/as.
  await page.getByTestId('me-profile').click();
  await expect(page).toHaveURL(/\/play\/p\/as$/);
  // 3. Theme: Light, Dark and System; Dark applies now (kept over a reload once the theme is stored).
  await go(page, '/play/me');
  for (const name of ['Light', 'Dark', 'System']) await expect(page.getByTestId('me-theme').getByRole('radio', { name })).toBeVisible();
  await page.getByTestId('me-theme').getByRole('radio', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  // 4. Log out: /play/login, and /play/me ends there again.
  await page.getByTestId('me-logout').click();
  await expect(page).toHaveURL(/\/play\/login$/);
  await go(page, '/play/me');
  await expect(page).toHaveURL(/\/play\/login$/);
  // 5. A new player (through the entry's verify step): their name and number, never Aarav's.
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await fillDetails(page, NEW_PLAYER);
  await verifyStep(page);
  await go(page, '/play/me');
  await expect(page.getByTestId('me-name')).toHaveText('Test Player');
  await expect(page.getByTestId('me-mobile')).toHaveText('+91 98765 43210');
  await expect(page.getByText('Aarav Sen')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('PLAY-037 the theme choice survives a reload', async ({ page }) => {
  test.setTimeout(90_000);
  // Known gap: ThemeProvider holds the choice in memory until the root layout stores it (src/theme/README.md).
  test.fail(true, 'theme preference is not persisted yet (root layout, not this view)');
  await start(page, '/play');
  await login(page);
  await page.getByTestId('me-theme').getByRole('radio', { name: 'Dark' }).click();
  await go(page, '/play/me');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
