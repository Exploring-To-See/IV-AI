import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, goOffline, goOnline, orgScore, ralliesOf, refLogin, stubWakeLock, tapSide } from './_ref';

test('REF-008 back online: saved rallies send in order and the screen says Synced', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  const before = await ralliesOf(page, 'm101');

  // 1. Offline, two rallies, then online.
  await goOffline(page);
  await expect(page.getByTestId('ref-connection')).toHaveText('Offline');
  await tapSide(page, 0);
  await tapSide(page, 0);
  await expect(page.getByTestId('ref-offline')).toContainText('2 rallies saved');
  await goOnline(page);

  // 2. Synced, "Sent 2 saved rallies", nothing saved.
  await expect(page.getByTestId('ref-connection')).toHaveText(/Syncing|Synced/);
  await expect(page.getByTestId('ref-sent')).toHaveText('Sent 2 saved rallies');
  await expect(page.getByTestId('ref-connection')).toHaveText('Synced');
  await evidence(page, info, 'REF-008', 'synced');
  await expect(page.getByTestId('ref-offline')).toHaveCount(0);

  // 3. The public view has 8–6 and the two rallies once each, in order.
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m101');
  await expect(viewer.getByTestId('scoreboard')).toContainText('Sen / Mehta 8, Rao / Nair 6');
  await viewer.close();
  const after = await ralliesOf(page, 'm101');
  expect(after.slice(0, 2)).toEqual(['8–6–2', '7–6–2']);
  expect(after.length).toBe(before.length + 2);

  // 4. Offline, tap, online and at once offline again, then back: the rally lands exactly once.
  await goOffline(page);
  await tapSide(page, 0);
  await goOnline(page);
  await goOffline(page);
  await page.waitForTimeout(300);
  await goOnline(page);
  await expect(page.getByTestId('ref-connection')).toHaveText(/Synced|Online/);
  await expect.poll(async () => (await ralliesOf(page, 'm101')).length).toBe(before.length + 3);
  await expectCall(page, 'Score call 9–6–2, game 2');
  expect(errors.filter((e) => !/net::/.test(e))).toEqual([]);
});

test('REF-008 conflict: the organiser completed the match while the referee was offline', async ({ page }, info) => {
  test.setTimeout(90_000);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  await goOffline(page);
  await tapSide(page, 1);
  await tapSide(page, 1);
  await expect(page.getByTestId('ref-offline')).toContainText('2 rallies saved');

  // 5. The organiser takes the scorer and completes m101 meanwhile.
  await orgScore(page, 'm101', [], { toEnd: 0, confirm: true });
  await goOnline(page);

  // The scorer says so, shows the organiser's result, and never applies the saved rallies; 6. it says how many.
  await expect(page.getByTestId('ref-conflict')).toContainText('The organiser changed this match. 2 rallies saved on this phone were not sent.');
  await expect(page.getByTestId('ref-conflict-result')).toContainText("The organiser's result: Sen / Mehta won 2–0");
  await evidence(page, info, 'REF-008', 'conflict');
});
