import { expect, test } from '@playwright/test';

import { isWide, shown, start, watchErrors } from './_browse';
import { settleHome, shoot } from './_eco';

// D-31: the home is for players and visitors. It carries no role logins (referees, captains and organisers have their
// own links: /ref, /owner, /organiser), and live scores live inside PLAY, which the home opens.
test('ECO-003 Home has no role logins; live scores are one tap away, inside PLAY', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. No Log in and no role login on /: no link or button to /play/login, /ref, /owner or /organiser.
  await start(page, '/');
  await settleHome(page);
  await expect(page.getByRole('button', { name: /log ?in|sign ?in/i })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /log ?in|sign ?in|referee|organiser|captain|team owner/i })).toHaveCount(0);
  expect(await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')).filter((h) => /^\/(play\/login|ref|owner|organiser)/.test(h ?? '')))).toEqual([]);
  // The role logins are their own links.
  await page.goto('/play/login');
  await expect(page.getByTestId('role-player')).toBeVisible();
  await page.getByTestId('role-owner').click();
  await expect(page).toHaveURL(/\/owner$/);

  // 2. Live scores: the home's ticker names the live courts, and PLAY opens the live matches of Kolkata Open 2026.
  await page.goto('/');
  await settleHome(page);
  const ticker = page.getByTestId('home-ticker');
  for (const court of ['Court 1', 'Court 2', 'Court 3']) await expect(ticker).toContainText(court);
  await shoot(page, info, 'ECO-003', 'live-ticker', ticker);
  await page.getByTestId('pillar-play').click();
  await expect(page).toHaveURL(/\/play$/);
  await page.goto('/play/matches');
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
  await settleHome(page);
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
