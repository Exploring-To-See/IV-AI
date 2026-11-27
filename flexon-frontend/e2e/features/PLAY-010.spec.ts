import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('PLAY-010 tournament header and Overview', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Name, dates, venue; Enter with "₹1,400 per pair"; 30 places left and the closing date.
  await start(page, '/play/t/diwali');
  await expect(page.getByTestId('tournament-name')).toHaveText('Diwali Doubles Bash 2026');
  await expect(page.getByTestId('tournament-meta')).toHaveText(/^\d+ to \d+ \w{3}, Flexon Arena, Salt Lake$/);
  await expect(page.getByTestId('action-fee')).toHaveText('₹1,400 per pair');
  await expect(page.getByTestId('action-places')).toHaveText(/^30 places left, closes \d+ \w{3}$/);
  await expect(page.getByTestId('tournament-state')).toContainText('30 of 80 places left');

  // 2. Facts: dates, entries 50 of 80, courts 4, format; four categories with fees.
  const facts = page.getByTestId('overview-facts');
  await expect(facts.getByLabel(/^Entries: 50 of 80$/)).toBeVisible();
  await expect(facts.getByLabel('Courts: 4')).toBeVisible();
  await expect(facts.getByLabel('Format: Groups, then knockout')).toBeVisible();
  await expect(facts.getByLabel(/^Dates: \d+ to \d+ \w{3}$/)).toBeVisible();
  for (const id of ['diwali-md35', 'diwali-wd35', 'diwali-xdo', 'diwali-xd30']) {
    await expect(page.getByTestId(`category-${id}`)).toContainText('₹1,400 per pair');
  }
  await evidence(page, info, 'PLAY-010', 'diwali-overview');

  // 3. Diwali: Overview, Schedule, Rules; Kolkata Open: all five.
  await expect(page.getByTestId('tournament-tabs').getByRole('tab')).toHaveText(['Overview', 'Schedule', 'Rules']);
  // 4. Enter opens the entry flow.
  await page.getByTestId('action-enter').click();
  await expect(page).toHaveURL(/\/play\/enter\/diwali$/);

  // 6. Kolkata Open: no Enter, "Entries closed".
  await page.goto('/play/t/kol26?tab=overview');
  await expect(page.getByTestId('tournament-tabs').getByRole('tab')).toHaveText(['Overview', 'Schedule', 'Standings', 'Bracket', 'Rules']);
  await expect(page.getByTestId('action-enter')).toHaveCount(0);
  await expect(page.getByTestId('tournament-state')).toContainText('Entries closed');

  // 5. Summer Slam lists its champions; a champion opens the profile.
  await page.goto('/play/t/summer');
  await expect(page.getByTestId('champion-summer-md')).toContainText('Vikram Rao');
  await expect(page.getByTestId('champion-summer-md')).toContainText('Arjun Nair');
  await evidence(page, info, 'PLAY-010', 'summer-results');
  await page.getByTestId('champion-player-vr').click();
  await expect(page).toHaveURL(/\/play\/p\/vr$/);

  // 6. An unknown id shows not found, not another tournament.
  await page.goto('/play/t/does-not-exist');
  await expect(page.getByTestId('tournament-not-found')).toBeVisible();
  await expect(page.getByTestId('tournament-name')).toHaveCount(0);
  await evidence(page, info, 'PLAY-010', 'not-found');
  expect(errors).toEqual([]);
});
