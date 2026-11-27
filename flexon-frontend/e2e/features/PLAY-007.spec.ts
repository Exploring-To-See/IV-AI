import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('PLAY-007: /play/pickleball goes to Tournaments, with the sport switcher, practice mode and format chips', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. The old address redirects (D-24).
  await start(page, '/play/pickleball');
  await expect(page).toHaveURL(/\/play\/tournaments$/);
  await evidence(page, info, 'PLAY-007', 'tournaments');

  // 2. Pickleball live; five sports Coming soon; choosing one shows a Coming soon state and no tournaments.
  await expect(page.getByTestId('sport-pickleball')).toHaveAttribute('aria-pressed', 'true');
  for (const sport of ['Padel', 'Badminton', 'Tennis', 'Table tennis', 'Squash']) {
    await expect(page.getByRole('button', { name: `${sport}, Coming soon`, exact: true })).toBeVisible();
  }
  await page.getByRole('button', { name: 'Padel, Coming soon' }).click();
  await expect(page.getByTestId('sport-coming-soon')).toContainText('Padel is coming soon');
  await expect(page.locator('[data-testid^="tile-"]')).toHaveCount(0);
  await evidence(page, info, 'PLAY-007', 'coming-soon');
  await page.getByTestId('sport-pickleball').click();
  await expect(page).not.toHaveURL(/sport=/);

  // 3. Practice mode is Coming soon and does nothing else.
  const practice = page.getByTestId('practice-mode');
  await expect(practice).toHaveAccessibleName('Practice mode, Coming soon');
  await expect(practice).toHaveAttribute('aria-disabled', 'true');
  const url = page.url();
  await practice.click({ force: true });
  expect(page.url()).toBe(url);

  // 4. Format chips All, Singles, Doubles, League filter the list.
  await expect(page.getByTestId('format-chips').getByRole('button')).toHaveText(['All', 'Singles', 'Doubles', 'League']);
  await page.getByTestId('status-seg').getByRole('radio', { name: 'Live' }).click();
  await page.getByTestId('format-league').click();
  await expect(page.getByTestId('tile-league1')).toBeVisible();
  await expect(page.getByTestId('tile-kol26')).toHaveCount(0);
  await page.getByTestId('format-singles').click();
  await expect(page.getByTestId('tile-kol26')).toBeVisible();
  await expect(page.getByTestId('tile-league1')).toHaveCount(0);
  expect(errors).toEqual([]);
});
