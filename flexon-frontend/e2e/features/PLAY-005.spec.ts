import { expect, test } from '@playwright/test';

import { actor, evidence, isWide, login, moveBy, shown, start, watchErrors } from './_browse';

test('PLAY-005 Play navigation, live count, bell and account', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Each destination leads to its route.
  await start(page, '/play');
  const nav = isWide(page) ? page.getByTestId('play-siderail') : page.getByTestId('play-tabbar');
  const role = isWide(page) ? 'link' : 'tab';
  for (const [name, url] of [
    ['Matches', /\/play\/matches$/],
    ['Tournaments', /\/play\/tournaments$/],
    ['Players', /\/play\/players$/],
    ['Home', /\/play$/],
  ] as const) {
    await nav.getByRole(role, { name: new RegExp(`^${name}`) }).click();
    await expect(page).toHaveURL(url);
  }
  // 2. Matches carries the live count 3.
  await expect(nav.getByRole(role, { name: 'Matches, 3 live' })).toBeVisible();
  // 5. The name is FLEXON PLAY; "Sports Hub" stays in the page title; the role login link.
  await expect(page.getByTestId('play-appbar').getByRole('link', { name: 'FLEXON PLAY, home' })).toBeVisible();
  await expect(page).toHaveTitle(/Sports Hub/);
  await shown(page.getByTestId('role-login')).scrollIntoViewIfNeeded();
  await evidence(page, info, 'PLAY-005', 'logged-out');
  await shown(page.getByTestId('role-login')).click();
  await expect(page).toHaveURL(/\/play\/login$/);

  // 6. Logged out, /play/me ends on /play/login (the account view, built with the entry flows).
  await page.goto('/play/me');
  await expect(page).toHaveURL(/\/play\/login/);

  // 3. Log in as Aarav Sen: Log in becomes his account, which leads to /play/me.
  await login(page);
  await page.goto('/play');
  const account = page.getByTestId('play-appbar').getByRole('button', { name: 'Account, Aarav Sen' });
  await expect(account).toBeVisible();
  // 4. Two unread alerts in the seed; one more makes 3; /play/alerts clears the count.
  const bell = page.getByTestId('play-appbar-bell');
  await expect(bell).toHaveAccessibleName('Alerts, 2 unread');
  await evidence(page, info, 'PLAY-005', 'logged-in');
  const org = await actor(page, 'organiser');
  await moveBy(org, 'm105', 90, 2);
  await expect(bell).toHaveAccessibleName('Alerts, 3 unread', { timeout: 4000 });
  await org.close();
  await bell.click();
  await expect(page).toHaveURL(/\/play\/alerts$/);
  await expect(bell).toHaveAccessibleName('Alerts', { timeout: 4000 });
  await account.click();
  await expect(page).toHaveURL(/\/play\/me$/);
  expect(errors).toEqual([]);
});
