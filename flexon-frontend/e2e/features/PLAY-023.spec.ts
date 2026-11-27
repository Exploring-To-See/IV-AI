import { expect, test } from '@playwright/test';

import { actor, evidence, start, watchErrors } from './_browse';

test('PLAY-023 Player profile: stats, rating, On court now', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Aarav Sen, Salt Lake, Flexon rating 4.21; matches 41, won 31, win rate 76%, titles 2.
  await start(page, '/play/p/as');
  await expect(page.getByTestId('player-name')).toHaveText('Aarav Sen');
  await expect(page.getByTestId('player-area')).toHaveText('Salt Lake');
  await expect(page.getByTestId('player-rating')).toHaveAccessibleName('Flexon rating 4.21');
  const stats = page.getByTestId('player-stats');
  for (const s of ['Matches: 41', 'Won: 31', 'Win rate: 76%', 'Titles: 2']) await expect(stats.getByLabel(s)).toBeVisible();
  // 2. On court now names Court 1 and opens m101.
  const banner = page.getByTestId('on-court-banner');
  await expect(banner).toContainText('Court 1');
  await evidence(page, info, 'PLAY-023', 'profile');
  await banner.click();
  await expect(page).toHaveURL(/\/play\/match\/m101$/);

  // 3. m101 finished and confirmed for Sen / Mehta: after a reload 42 and 32, rating above 4.21, no banner.
  const ref = await actor(page, { referee: 1 });
  await ref.finish('m101', 0);
  await ref.close();
  await page.goto('/play/p/as');
  await page.reload();
  await expect(stats.getByLabel('Matches: 42')).toBeVisible();
  await expect(stats.getByLabel('Won: 32')).toBeVisible();
  const rating = Number((await page.getByTestId('player-rating').getAttribute('aria-label'))?.replace(/[^\d.]/g, ''));
  expect(rating).toBeGreaterThan(4.21);
  await expect(page.getByTestId('on-court-banner')).toHaveCount(0);

  // 4. No DUPR rating; an unknown id is not found.
  await expect(page.getByText(/DUPR/)).toHaveCount(0);
  await page.goto('/play/p/does-not-exist');
  await expect(page.getByTestId('player-not-found')).toBeVisible();
  await evidence(page, info, 'PLAY-023', 'not-found');
  expect(errors).toEqual([]);
});
