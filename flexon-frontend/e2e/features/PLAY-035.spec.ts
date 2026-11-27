import { expect, test } from '@playwright/test';

import { evidence, go, start, watchErrors } from './_play';

test('PLAY-035 log in role picker', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Three roles: Player, Team owner, Organiser or referee (C-05).
  await start(page, '/play/login');
  await expect(page.getByTestId('role-player')).toHaveAccessibleName(/^Player/);
  await expect(page.getByTestId('role-owner')).toHaveAccessibleName(/^Team owner/);
  await expect(page.getByTestId('role-staff')).toHaveAccessibleName(/^Organiser or referee/);
  await evidence(page, info, 'PLAY-035', 'login');
  // 4. No single word "app" (C-06).
  expect(await page.locator('body').innerText()).not.toMatch(/\bapps?\b/i);
  // 2. Team owner opens /owner; Organiser or referee opens /organiser.
  await page.getByTestId('role-owner').click();
  await expect(page).toHaveURL(/\/owner$/);
  await go(page, '/play/login');
  await page.getByTestId('role-staff').click();
  await expect(page).toHaveURL(/\/organiser$/);
  // 3. Player: the player login, with a way back to the choice.
  await go(page, '/play/login');
  await page.getByTestId('role-player').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Player log in');
  await expect(page.getByTestId('login-form')).toBeVisible();
  await evidence(page, info, 'PLAY-035', 'player');
  await page.getByTestId('login-back-roles').click();
  await expect(page.getByTestId('login-roles')).toBeVisible();
  expect(errors).toEqual([]);
});
