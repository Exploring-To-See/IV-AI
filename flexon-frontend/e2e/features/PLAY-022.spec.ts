import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('PLAY-022 Players list and search', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. All 68 players by win rate, highest first, with name, area, rating, titles and win rate.
  await start(page, '/play/players');
  await expect(page.getByTestId('players-count')).toHaveText('68 players');
  const rows = page.locator('[data-testid^="player-"][role="link"]');
  await expect(rows).toHaveCount(68);
  const names = await rows.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label') ?? ''));
  // D-28: rated players by win rate, then those not rated yet (fewer than 5 matches), last.
  const rated = names.filter((n) => !n.includes('Not rated yet'));
  const rates = rated.map((n) => Number(/win rate (\d+)%/.exec(n)?.[1] ?? -1));
  expect(rates).toEqual([...rates].sort((a, b) => b - a));
  expect(names.slice(rated.length).every((n) => n.includes('Not rated yet'))).toBe(true);
  expect(names[0]).toMatch(/^1\. Riya Kapoor, Alipore\. Flexon rating 4\.02, win rate 78%, 2 titles$/);
  await evidence(page, info, 'PLAY-022', 'list');

  // 2. "salt": every player has it in name or area, including Aarav Sen, Ananya Bose and Aditya Jain.
  const search = page.getByLabel('Search by name or area');
  await search.fill('salt');
  await expect(rows).not.toHaveCount(68);
  await expect(page.getByTestId('player-as')).toBeVisible();
  for (const label of await rows.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label') ?? ''))) expect(label.toLowerCase()).toContain('salt');
  await expect(page.getByTestId('player-ab')).toBeVisible();
  await expect(rows.filter({ hasText: 'Aditya Jain' })).toHaveCount(1);
  await evidence(page, info, 'PLAY-022', 'search-salt');
  await search.fill('aarav sen');
  await expect(rows).toHaveCount(1);
  await expect(page.getByTestId('player-as')).toBeVisible();

  // 3. Aarav Sen opens his profile.
  await page.getByTestId('player-as').click();
  await expect(page).toHaveURL(/\/play\/p\/as$/);

  // 4. "zzz": an empty state.
  await page.goto('/play/players');
  await page.getByLabel('Search by name or area').fill('zzz');
  await expect(page.getByTestId('players-empty')).toContainText('No player matches “zzz”.');
  await evidence(page, info, 'PLAY-022', 'empty');
  expect(errors).toEqual([]);
});
