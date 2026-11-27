import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('PLAY-009 Tournaments list: format chips, Upcoming, Live, Past, tiles, empty state', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play/tournaments');
  const seg = page.getByTestId('status-seg');
  const names = () => page.locator('[data-testid^="tile-"] h3, [data-testid^="tile-"] [role="heading"]').allInnerTexts();
  // 1. Live: Kolkata Open and the league; Upcoming: Diwali; Past: Summer Slam and the Invitational.
  await seg.getByRole('radio', { name: 'Live' }).click();
  await expect(page.getByTestId('tile-kol26')).toBeVisible();
  await expect(page.getByTestId('tile-league1')).toBeVisible();
  await expect(page.locator('[data-testid^="tile-"]')).toHaveCount(2);
  await evidence(page, info, 'PLAY-009', 'live');
  await seg.getByRole('radio', { name: 'Upcoming' }).click();
  await expect(page.getByTestId('tile-diwali')).toBeVisible();
  await expect(page.locator('[data-testid^="tile-"]')).toHaveCount(1);
  await seg.getByRole('radio', { name: 'Past' }).click();
  await expect(page.getByTestId('tile-summer')).toBeVisible();
  await expect(page.getByTestId('tile-inv25')).toBeVisible();

  // 2. Doubles and Past: both past tournaments, the filter in the URL, kept on reload.
  await page.getByTestId('format-doubles').click();
  await expect(page).toHaveURL(/status=past/);
  await expect(page).toHaveURL(/format=doubles/);
  await expect(page.locator('[data-testid^="tile-"]')).toHaveCount(2);
  await page.reload();
  await expect(page.getByTestId('format-doubles')).toHaveAttribute('aria-pressed', 'true');
  await expect(seg.getByRole('radio', { name: 'Past' })).toBeChecked();
  await expect(page.locator('[data-testid^="tile-"]')).toHaveCount(2);
  await evidence(page, info, 'PLAY-009', 'past-doubles');

  // 5. Each tile: a status label, the dates and the venue.
  await expect(page.getByTestId('tile-summer')).toContainText('Completed');
  await expect(page.getByTestId('tile-summer')).toContainText(/\d+ to \d+ \w{3}, Flexon Arena, Salt Lake/);

  // 3. The Diwali tile opens its page.
  await page.goto('/play/tournaments?status=upcoming');
  await expect(page.getByTestId('tile-diwali')).toContainText('Entries open');
  await page.getByTestId('tile-diwali').getByRole('link').first().click();
  await expect(page).toHaveURL(/\/play\/t\/diwali$/);

  // 4. League and Upcoming: an empty state.
  await page.goto('/play/tournaments?status=upcoming&format=league');
  await expect(page.getByTestId('tournaments-empty')).toContainText('There are no upcoming league tournaments');
  await evidence(page, info, 'PLAY-009', 'empty');
  void names;
  expect(errors).toEqual([]);
});
