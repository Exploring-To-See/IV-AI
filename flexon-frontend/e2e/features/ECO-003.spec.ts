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
  await expect(page.getByTestId('pillars-list')).toBeVisible();
  // The mock-only Demo dock (D-27; the Supabase build has none) is not part of the page: hide it before reading.
  await page.getByTestId('demo-dock').evaluateAll((els) => els.forEach((el) => ((el as HTMLElement).style.display = 'none')));
  expect(await page.locator('body').innerText()).not.toMatch(/demo/i);
  expect(errors).toEqual([]);
});

// 3, /play below 1024 px: the side rail (with FLEXON home) shows only from 1024, so the Play home closes
// with the same FLEXON links.
test('ECO-003 /play offers the FLEXON home link on every width', async ({ page }, info) => {
  await start(page, '/play');
  if (isWide(page)) {
    await expect(page.getByTestId('play-pillars')).toBeHidden();
    return;
  }
  const link = page.getByTestId('play-flexon-home');
  await link.scrollIntoViewIfNeeded();
  await shoot(page, info, 'ECO-003', 'play-flexon-links', page.getByTestId('play-pillars'));
  await link.click();
  await expect(page).toHaveURL(/\/$/);
});
