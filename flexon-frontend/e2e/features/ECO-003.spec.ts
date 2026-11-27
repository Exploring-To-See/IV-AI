import { expect, test } from '@playwright/test';

import { isWide, shown, start, watchErrors } from './_browse';
import { shoot } from './_eco';

test('ECO-003 Home links to the role logins and to live scores', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Log in leads to /play/login, which reaches the player, team owner and organiser or referee logins.
  await start(page, '/');
  await page.getByTestId('eco-appbar').getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(/\/play\/login$/);
  await expect(page.getByTestId('role-player')).toBeVisible();
  await page.getByTestId('role-owner').click();
  await expect(page).toHaveURL(/\/owner$/);
  await page.goto('/play/login');
  await page.getByTestId('role-staff').click();
  await expect(page).toHaveURL(/\/organiser$/);

  // 2. Live scores: /play/matches with the three live matches of Kolkata Open 2026.
  await page.goto('/');
  await shoot(page, info, 'ECO-003', 'live-scores', page.getByTestId('on-court-now'));
  await page.getByTestId('home-live-scores').click();
  await expect(page).toHaveURL(/\/play\/matches$/);
  for (const side of ['Sen / Mehta', 'Kapoor / Bose', 'Malhotra']) await expect(shown(page.getByText(side))).toBeVisible();

  // 3. The FLEXON home link returns to / from each information view and from /play.
  for (const view of ['/builds', '/events', '/venues']) {
    await page.goto(view);
    await page.getByTestId('back-home').click();
    await expect(page).toHaveURL(/\/$/);
    await page.goto(view);
    await page.getByTestId('eco-appbar').getByRole('link', { name: /FLEXON, home/ }).click();
    await expect(page).toHaveURL(/\/$/);
  }
  if (isWide(page)) {
    await page.goto('/play');
    await page.getByTestId('play-siderail').getByText('FLEXON home').click();
    await expect(page).toHaveURL(/\/$/);
  }

  // 4. Negative: no demo role picker and no text about demo data on /.
  await page.goto('/');
  await expect(page.getByTestId('pillars')).toBeVisible();
  expect(await page.locator('body').innerText()).not.toMatch(/demo/i);
  expect(errors).toEqual([]);
});

// 3, /play below 1024 px: the Play view's top bar goes to /play and its side rail (with FLEXON home) shows
// only from 1024, so phones and tablets have no way back to /. Owned by the Play view (PlayShell).
test('ECO-003 /play offers the FLEXON home link on every width', async ({ page }) => {
  test.fixme(!isWide(page), 'PlayShell shows FLEXON home only in the side rail from 1024 px');
  await start(page, '/play');
  await page.getByText('FLEXON home').first().click();
  await expect(page).toHaveURL(/\/$/);
});
