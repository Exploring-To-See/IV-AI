import { expect, test } from '@playwright/test';

import { evidence, rallies, start, undoLast, watchErrors , go } from './_play';

test('PLAY-018 momentum strip and rally feed', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Strip over the last 24 rallies; feed newest first with call, winner, time; the game 1 line.
  await start(page, '/play/match/m101?tab=live');
  await expect(page.getByTestId('momentum-note')).toHaveText('Last 24 rallies');
  const rows = page.getByTestId('feed-rows').locator('[data-testid="feed-rally"], [data-testid="feed-summary"]');
  const first = page.getByTestId('feed-rally').first();
  await expect(first).toHaveAccessibleName(/^6–6–2\. Rally to Rao \/ Nair\. Second server\. \d{1,2}:\d{2} (AM|PM)$/);
  await evidence(page, info, 'PLAY-018', 'm101-live');
  await page.getByTestId('feed-show-all').click();
  await expect(page.getByTestId('feed-summary').filter({ hasText: 'Game 1 to Sen / Mehta' })).toHaveCount(1);
  expect(await rows.count()).toBeGreaterThan(54);

  // 2. A new rally: a new first row, and game 2's strip gains a mark.
  await page.getByTestId('momentum-scope').getByText('Game 2').click();
  const before = await page.getByTestId('momentum-note').innerText();
  await rallies(page, 'm101', 1, [1]);
  await expect(first).toHaveAccessibleName(/^6–6–1\. Rally to Rao \/ Nair\. Side out/);
  const after = Number(before.match(/(\d+) rallies/)?.[1]) + 1;
  await expect(page.getByTestId('momentum-note')).toHaveText(`Game 2, ${after} rallies`);

  // 3. Undo: the row and the mark go.
  await undoLast(page, 'm101', 1);
  await expect(first).toHaveAccessibleName(/^6–6–2\. Rally to Rao \/ Nair\. Second server/);
  await expect(page.getByTestId('momentum-note')).toHaveText(before);

  // 4. A completed match keeps its feed.
  await go(page, '/play/match/m090?tab=live');
  await expect(page.getByTestId('feed-rally').first()).toBeVisible();
  await expect(page.getByTestId('feed-summary').filter({ hasText: /won 2–0, 11–7, 11–9/ })).toHaveCount(1);
  await evidence(page, info, 'PLAY-018', 'm090-live');
  expect(errors).toEqual([]);
});
