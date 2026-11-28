import { expect, test } from '@playwright/test';

import { evidence, rallies, start, undoLast, watchErrors } from './_play';

test('NEW-028 summary lines in the feed and the whole game in the strip', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. The game 1 line sits between the rallies of game 1 and game 2.
  await start(page, '/play/match/m101?tab=live');
  await page.getByTestId('feed-show-all').click();
  const rows = page.getByTestId('feed-rows').locator('[data-testid="feed-rally"], [data-testid="feed-summary"]');
  const names = await rows.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label') ?? ''));
  const at = names.findIndex((n) => n.includes('Game 1 to Sen / Mehta, 11–5'));
  expect(at).toBeGreaterThan(0);
  // Just above (newest first): the change of ends after game 1 (D-C42), then the first rally of game 2.
  expect(names[at - 1]).toMatch(/^\d+–\d+–\d\. (Rally|Change of ends\. \d)/);
  expect(names[at + 1]).toMatch(/^Final\.|^0–0–|^\d+–\d+–\d\. Rally/);
  // 2. The strip can show the whole of game 1.
  await page.getByTestId('momentum-scope').getByText('Game 1').click();
  await expect(page.getByTestId('momentum-note')).toHaveText('Game 1, 32 rallies');
  await evidence(page, info, 'NEW-028', 'game-1');
  // 3. Five rallies in a row for Rao / Nair: a "5-point run" line, no reload.
  await rallies(page, 'm101', 1, [1, 1, 1, 1, 1]);
  const run = page.getByTestId('feed-summary').filter({ hasText: '5-point run for Rao / Nair' });
  await expect(run).toHaveCount(1);
  await page.getByTestId('momentum-scope').getByText('Last 24').click();
  await evidence(page, info, 'NEW-028', 'run');
  // 4. Undo one of them: the line goes.
  await undoLast(page, 'm101', 1);
  await expect(run).toHaveCount(0);
  expect(errors).toEqual([]);
});
