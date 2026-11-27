import { expect, test } from '@playwright/test';

import { evidence, rallies, start, watchErrors , go } from './_play';

test('PLAY-017 match centre scoreboard', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. m101: names, game 1 at 11-5, 6-6, Sen / Mehta second server, "6-6-2".
  await start(page, '/play/match/m101');
  const board = page.getByTestId('scoreboard');
  for (const name of ['Aarav Sen', 'Kabir Mehta', 'Vikram Rao', 'Arjun Nair']) await expect(board).toContainText(name);
  await expect(board.getByLabel('6–6–2', { exact: true })).toBeVisible();
  await expect(board).toContainText('Game 2. Sen / Mehta serving, second server');
  await expect(page.getByTestId('scorecard-0-0')).toHaveText('11');
  await expect(page.getByTestId('scorecard-1-0')).toHaveText('5');
  await expect(page.getByTestId('scoreboard-serve-a')).toBeVisible();
  await evidence(page, info, 'PLAY-017', 'm101');

  // 2. A rally to Rao / Nair: they serve as first server, "6-6-1", no reload.
  await rallies(page, 'm101', 1, [1]);
  await expect(board.getByLabel('6–6–1', { exact: true })).toBeVisible({ timeout: 2000 });
  await expect(board).toContainText('Rao / Nair serving, first server');
  await expect(page.getByTestId('scoreboard-serve-b')).toBeVisible();

  // 3. m103 singles: 12-7, "7-12", Dev Malhotra serving.
  await go(page, '/play/match/m103');
  await expect(board.getByLabel('7–12', { exact: true })).toBeVisible();
  await expect(board).toContainText('Malhotra serving');
  await expect(board).toContainText('Dev Malhotra');
  await expect(page.getByTestId('scoreboard-points-a')).toHaveAccessibleName('12');

  // 4. Tournament control and back control.
  await page.getByTestId('match-tournament').click();
  await expect(page).toHaveURL(/\/play\/t\/kol26$/);
  await go(page, '/play/match/m103');
  await page.getByTestId('match-back').click();
  await expect(page).toHaveURL(/\/play\/matches$/);

  // 5. Not found.
  await go(page, '/play/match/does-not-exist');
  await expect(page.getByTestId('match-not-found')).toBeVisible();
  await evidence(page, info, 'PLAY-017', 'not-found');
  expect(errors).toEqual([]);
});
