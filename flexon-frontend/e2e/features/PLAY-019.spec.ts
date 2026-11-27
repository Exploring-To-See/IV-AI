import { expect, test } from '@playwright/test';

import { evidence, rallies, start, watchErrors , go } from './_play';

test('PLAY-019 scorecard and stats', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Games by side; points on serve, rallies won, longest run.
  await start(page, '/play/match/m101?tab=card');
  await expect(page.getByTestId('scorecard-0-0')).toHaveText('11');
  await expect(page.getByTestId('scorecard-1-0')).toHaveText('5');
  await expect(page.getByTestId('scorecard-0-1')).toHaveText('6');
  await expect(page.getByTestId('scorecard-1-1')).toHaveText('6');
  await expect(page.getByTestId('stat-serve')).toHaveAccessibleName('Points won on serve: 17 to 11');
  await expect(page.getByTestId('stat-rallies')).toHaveAccessibleName('Rallies won: 30 to 24');
  await expect(page.getByTestId('stat-run')).toHaveAccessibleName('Longest run of rallies: 6 to 4');
  // 2. Format and referee.
  await expect(page.getByTestId('match-format')).toContainText('Best of 3 games to 11, side-out scoring');
  await expect(page.getByTestId('match-referee')).toContainText('S. Ghosh');
  await evidence(page, info, 'PLAY-019', 'm101-card');
  // 3. A rally to Rao / Nair: their rallies won rises by one.
  await rallies(page, 'm101', 1, [1]);
  await expect(page.getByTestId('stat-rallies')).toHaveAccessibleName('Rallies won: 30 to 25');
  // 4. m090: 11-7, 11-9 with stats.
  await go(page, '/play/match/m090?tab=card');
  await expect(page.getByTestId('scorecard-0-0')).toHaveText('11');
  await expect(page.getByTestId('scorecard-1-0')).toHaveText('7');
  await expect(page.getByTestId('scorecard-0-1')).toHaveText('11');
  await expect(page.getByTestId('scorecard-1-1')).toHaveText('9');
  await expect(page.getByTestId('stat-rallies')).toHaveAccessibleName(/Rallies won: \d+ to \d+/);
  await evidence(page, info, 'PLAY-019', 'm090-card');
  // 5. m104 has not started: no figures.
  await go(page, '/play/match/m104?tab=card');
  await expect(page.getByTestId('match-upcoming')).toBeVisible();
  await expect(page.getByTestId('match-scorecard')).toHaveCount(0);
  await expect(page.getByTestId('match-stats')).toHaveCount(0);
  expect(errors).toEqual([]);
});
