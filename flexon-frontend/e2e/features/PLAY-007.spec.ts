import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('PLAY-007: /play/pickleball goes to Tournaments, with the sport switcher, practice mode and format chips', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. The old address redirects (D-24).
  await start(page, '/play/pickleball');
  await expect(page).toHaveURL(/\/play\/tournaments$/);
  await evidence(page, info, 'PLAY-007', 'tournaments');
  // The redirect itself, for the record: a test-only caption of the address before and after (not in the web app).
  await page.evaluate((url) => {
    const note = document.createElement('div');
    note.id = 'e2e-address';
    note.textContent = `Opened /play/pickleball, now at ${new URL(url).pathname}`;
    note.setAttribute('style', 'position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:10px 16px;font:600 14px system-ui;background:#111;color:#fff');
    document.body.appendChild(note);
  }, page.url());
  await evidence(page, info, 'PLAY-007', 'redirect');
  await page.evaluate(() => document.getElementById('e2e-address')?.remove());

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
