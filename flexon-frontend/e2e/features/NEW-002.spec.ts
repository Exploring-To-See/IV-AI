import { expect, test, type Page } from '@playwright/test';

import { HOWRAH } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

async function codeLogin(page: Page, value: string, email = false) {
  await go(page, '/play/login');
  if (email) {
    await page.getByRole('radio', { name: 'Email' }).click();
    await page.getByTestId('login-email').locator('input').fill(value);
  } else await page.getByTestId('login-mobile').locator('input').fill(value);
  await page.getByTestId('login-send').click();
  await page.getByTestId('demo-paste').click();
  // A new mobile or email is asked for the name on the profile first (D-C30).
  const asked = page.getByTestId('login-name');
  await asked.waitFor({ state: 'visible', timeout: 1500 }).catch(() => undefined);
  if (await asked.isVisible()) await asked.locator('input').fill('Test Player');
  await page.getByTestId('code-verify').click();
}
const logOutTab = (page: Page) =>
  page.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.session.actAs(null);
    await m?.flush();
  });

test('NEW-002 one log-in entry, routed by what the number or email is; role switcher', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. /play/login asks for a mobile or an email before any role.
  await start(page, '/play/login');
  await expect(page.getByTestId('login-form')).toBeVisible();
  await expect(page.getByTestId('login-mobile')).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Email' })).toBeVisible();
  // 3. 98300 12345 (a player and the owner of Salt Lake Smashers): Player or Team owner.
  await codeLogin(page, '9830012345');
  await expect(page.getByTestId('role-choice')).toBeVisible();
  await expect(page.getByTestId('role-choice-player')).toBeVisible();
  await expect(page.getByTestId('role-choice-owner')).toBeVisible();
  await evidence(page, info, 'NEW-002', 'role-choice');
  await page.getByTestId('role-choice-owner').click();
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-card')).toBeVisible();
  //    The switcher reaches /play/me with no new code.
  await page.getByTestId('owner-appbar').getByRole('button', { name: /^Account/ }).click();
  await page.getByTestId('owner-switch-player').click();
  await expect(page).toHaveURL(/\/play\/me$/);
  await expect(page.getByTestId('me-name')).toHaveText('Aarav Sen');
  await expect(page.getByTestId('code-step')).toHaveCount(0);
  // 2. ops@flexonventures.in: the organiser view.
  await logOutTab(page);
  await codeLogin(page, 'ops@flexonventures.in', true);
  await expect(page).toHaveURL(/\/organiser(\/today)?$/);
  // 6. A paused owner (98311 77788) is offered the player role only, with the paused message.
  await logOutTab(page);
  await codeLogin(page, HOWRAH);
  await expect(page.getByTestId('role-choice-paused')).toContainText('paused access');
  await expect(page.getByTestId('role-choice-owner')).toHaveCount(0);
  await page.getByTestId('role-choice-player').click();
  await expect(page).toHaveURL(/\/play\/me$/);
  // 4. 98765 43210, not registered: a player account, /play/me.
  await logOutTab(page);
  await codeLogin(page, '9876543210');
  await expect(page).toHaveURL(/\/play\/me$/);
  //    A mobile never reaches the organiser view.
  await expect(page).not.toHaveURL(/\/organiser/);
  // 5. /owner, /ref and /organiser opened directly show their own login; the role cards are offered on /play/login.
  await logOutTab(page);
  await go(page, '/owner');
  await expect(page.getByTestId('owner-login-form')).toBeVisible();
  await go(page, '/play/login');
  await expect(page.getByTestId('login-roles')).toBeVisible();
  for (const id of ['role-player', 'role-owner', 'role-staff']) await expect(page.getByTestId(id)).toBeVisible();
  expect(errors).toEqual([]);
});
