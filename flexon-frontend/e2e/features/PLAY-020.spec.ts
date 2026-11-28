import { expect, test } from '@playwright/test';

import { asOrganiser, backend, evidence, rallies, start, watchErrors , go } from './_play';

test('PLAY-020 watch: the stream with the score beside it', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Court 1's player, the score under it and never over it (C-38).
  await start(page, '/play/match/m101?tab=watch');
  const player = page.getByTestId('stream-player');
  await expect(player).toHaveAccessibleName(/Court 1 live on YouTube/);
  const score = page.getByTestId('stream-score');
  await expect(score).toHaveAccessibleName('Sen / Mehta 6, Rao / Nair 6');
  const p = await player.boundingBox();
  const s = await score.boundingBox();
  expect(p && s && s.y >= p.y + p.height - 1).toBe(true);
  await evidence(page, info, 'PLAY-020', 'm101-watch');
  // Loading the player puts the court's embed in place.
  await player.click();
  await expect(page.locator('iframe[src*="flexon-court-1"]')).toHaveCount(1);
  await page.locator('iframe').evaluate((el) => el.setAttribute('data-mark', 'kept'));
  // 2. A rally: the score changes, the player is not reloaded.
  await rallies(page, 'm101', 1, [1, 1]);
  await expect(score).toHaveAccessibleName('Sen / Mehta 6, Rao / Nair 7');
  await expect(page.locator('iframe[data-mark="kept"]')).toHaveCount(1);
  // 3. Court 2's link cleared by the organiser: no player.
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.setup.updateStreams({ streams: [{ court: 2, streamUrl: null }] });
    if (!r.ok) throw new Error(r.error.message);
  });
  await go(page, '/play/match/m102?tab=watch');
  await expect(page.getByTestId('stream-none')).toHaveText('There is no stream for Court 2.');
  await expect(page.getByTestId('stream-player')).toHaveCount(0);
  // 4. Offline: a message in place of the player, the last score stays.
  await go(page, '/play/match/m101?tab=watch');
  await expect(score).toBeVisible();
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.network.setOffline(true));
  await expect(page.getByTestId('stream-offline')).toBeVisible();
  await expect(page.getByTestId('scoreboard').getByLabel('7–6–1', { exact: true })).toBeVisible();
  await evidence(page, info, 'PLAY-020', 'offline');
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.network.setOffline(false));
  expect(errors).toEqual([]);
});
