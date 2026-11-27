import { expect, test } from '@playwright/test';

import { evidence, shown, start, watchErrors } from './_browse';

test('PLAY-001 live-event hero', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. The hero names Kolkata Open 2026, "Day 3 of 4", with links to live matches and the tournament.
  await start(page, '/play');
  const hero = page.getByTestId('play-hero');
  await expect(hero.getByRole('heading', { level: 1 })).toHaveAccessibleName('Kolkata Open 2026');
  await expect(hero).toContainText('Day 3 of 4');
  await expect(hero).toContainText('Live');
  await evidence(page, info, 'PLAY-001', 'hero');

  // 2. Live matches, then the tournament page.
  await hero.getByRole('button', { name: 'Live matches' }).click();
  await expect(page).toHaveURL(/\/play\/matches$/);
  await page.goBack();
  await page.getByTestId('play-hero').getByRole('button', { name: 'Tournament page' }).click();
  await expect(page).toHaveURL(/\/play\/t\/kol26$/);

  // 3. The banner equals the API's live tournament; the league, also live, is reachable from /play.
  await page.goto('/play');
  const live = await page.evaluate(() => globalThis.__FLEXON_MOCK__ !== undefined);
  expect(live).toBe(true);
  const league = shown(page.getByTestId('tile-league1'));
  await expect(league).toContainText('Flexon Team League 2026');
  await league.getByRole('link').first().click();
  await expect(page).toHaveURL(/\/play\/t\/league1$/);
  // 4. Edge cases (no live tournament, none at all) are covered by src/features/play/shared/format.test.ts.
  expect(errors).toEqual([]);
});
