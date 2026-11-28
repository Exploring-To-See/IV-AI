import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, ralliesOf, refLogin, stubWakeLock, switchCourt, tapSide, zoneOf } from './_ref';

test('REF-005 undo the last rally, across a game and match boundary', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m101');

  // 1. Sen / Mehta win a rally (7–6–2), then Undo: 6–6–2 and a message.
  const rallies = (await ralliesOf(page, 'm101')).length;
  await tapSide(page, 0);
  await expectCall(page, 'Score call 7–6–2, game 2');
  await expect(viewer.getByTestId('scoreboard')).toContainText('Sen / Mehta 7, Rao / Nair 6');
  await page.getByTestId('ref-undo').click();
  await expectCall(page, 'Score call 6–6–2, game 2');
  await expect(page.getByTestId('ref-toast')).toContainText('Last rally removed. 6–6–2');
  await evidence(page, info, 'REF-005', 'undone');

  // 2. The public view goes back to 6–6 and the feed loses the row.
  await expect(viewer.getByTestId('scoreboard')).toContainText('Sen / Mehta 6, Rao / Nair 6');
  await expect.poll(async () => (await ralliesOf(page, 'm101')).length).toBe(rallies);

  // 4. Play the doubles game (and the match) to its end, then Undo: back to the last point of that game.
  for (let i = 0; i < 5; i += 1) await tapSide(page, 0);
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Final\. Sen \/ Mehta won 2–0/);
  await page.getByTestId('ref-undo').click();
  await expectCall(page, 'Score call 10–6–2, game 2');
  await expect(page.getByTestId('ref-slide')).toHaveCount(0);
  await viewer.close();

  // 3. Court 3: Das wins at 15–7, then Undo: in play at 14–7 and no confirm offered.
  await switchCourt(page, 3);
  const das = zoneOf(page, 'Rohan Das');
  for (let i = 0; i < 3; i += 1) {
    await das.click();
    await page.waitForTimeout(350);
  }
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Final\. Das won 15–7/);
  await expect(page.getByTestId('ref-slide')).toBeVisible();
  await page.getByTestId('ref-undo').click();
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Score call 14–7/);
  await expect(page.getByTestId('ref-slide')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('REF-005 a rally tapped on the lower zone right after Undo counts (no message over a tap zone)', async ({ page }, info) => {
  test.setTimeout(60_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  const before = (await ralliesOf(page, 'm101')).length;
  await tapSide(page, 0);
  await page.getByTestId('ref-undo').click();
  await expect(page.getByTestId('ref-toast')).toContainText('Last rally removed. 6–6–2');
  // While the message shows, tap the bottom edge of the lower (or right-hand) zone, where the old toast sat.
  const lower = page.getByTestId('ref-zones').getByRole('button').nth(1);
  const box = await lower.boundingBox();
  if (!box) throw new Error('no zone');
  await lower.click({ position: { x: box.width / 2, y: box.height - 8 }, timeout: 2000 });
  await expect(page.getByTestId('ref-toast')).toBeVisible();
  await expect(page.getByTestId('ref-call')).not.toHaveAttribute('aria-label', 'Score call 6–6–2, game 2');
  // The message sits in the hint line between the zones and the controls, never over a zone.
  const zones = await page.getByTestId('ref-zones').boundingBox();
  const message = await page.getByTestId('ref-toast').boundingBox();
  if (!zones || !message) throw new Error('no layout');
  expect(message.y).toBeGreaterThanOrEqual(zones.y + zones.height);
  await expect.poll(async () => (await ralliesOf(page, 'm101')).length).toBe(before + 1);
  expect(errors).toEqual([]);
  void info;
});
