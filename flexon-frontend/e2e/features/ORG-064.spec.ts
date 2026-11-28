import { expect, test } from '@playwright/test';

import { evidence, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-064 Players directory: find a player, see their entries, payments and teams', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  await page.goto('/organiser/players');
  await expect(page.getByTestId('dir-list').locator('[data-testid^="dir-player-"]').first()).toBeVisible();
  await evidence(page, info, 'ORG-064', 'list', { full: true });
  await page.getByTestId('dir-search').locator('input').fill('aarav');
  await page.getByTestId('dir-player-as').click();
  const detail = page.getByTestId('dir-detail');
  await expect(page.getByTestId('dir-name')).toHaveText('Aarav Sen');
  await expect(page.getByTestId('dir-entries')).toContainText('Diwali Doubles Bash 2026');
  await expect(page.getByTestId('dir-entries')).toContainText("Men's doubles 3.5");
  await expect(page.getByTestId('dir-entries')).toContainText('Confirmed');
  await expect(page.getByTestId('dir-payments')).toContainText('Receipt');
  await expect(page.getByTestId('dir-teams')).toContainText('Salt Lake Smashers');
  await expect(detail).toContainText('need an organiser method the API does not have yet');
  await evidence(page, info, 'ORG-064', 'aarav', { full: true });

  // Negative: a player session cannot read every entry of another player.
  const refused = await peek(page, async (mock) => {
    await mock.player('+919830040097');
    const r = await mock.api.entries.list({ playerId: 'as', limit: 5 });
    return r.ok ? r.data.items.filter((e) => e.playerIds.includes('as' as never) && !e.playerIds.includes('ts' as never)).length : 0;
  });
  expect(refused).toBe(0);
  expect(errors).toEqual([]);
});
