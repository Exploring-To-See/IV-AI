import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, goOffline, refLogin, stubWakeLock, tapSide } from './_ref';

test('REF-007 no signal: Offline, each rally saved on the phone and counted', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m101');

  // 1. Offline: the indicator reads Offline.
  await goOffline(page);
  await expect(page.getByTestId('ref-connection')).toHaveText('Offline');

  // 2. Two rallies: 8–6, 2 saved on this phone.
  await tapSide(page, 0);
  await tapSide(page, 0);
  await expectCall(page, 'Score call 8–6–2, game 2');
  await expect(page.getByTestId('ref-offline')).toHaveText('Offline. 2 rallies saved on this phone. They send when the signal is back.');
  await evidence(page, info, 'REF-007', 'offline');

  // 3. The public view (its own tab, online) still shows 6–6.
  await expect(viewer.getByTestId('scoreboard')).toContainText('Sen / Mehta 6, Rao / Nair 6');
  await viewer.close();

  // 4. Reload while offline: 8–6 and still 2 saved.
  await page.reload();
  await expectCall(page, 'Score call 8–6–2, game 2');
  await expect(page.getByTestId('ref-offline')).toContainText('2 rallies saved on this phone');
  await expect(page.getByTestId('ref-connection')).toHaveText('Offline');
  // After the reload Undo and "Undo to…" still name the rallies saved on this phone.
  await expect(page.getByTestId('ref-undo')).toHaveAccessibleName('Undo: rally to Sen / Mehta at 7–6–2');
  await page.getByTestId('ref-undoto').click();
  await expect(page.getByTestId('undoto-queued')).toContainText('2 events saved on this phone');
  await expect(page.getByTestId('undoto-row-0')).toHaveAccessibleName('8–6–2, rally to Sen / Mehta');
  await expect(page.getByTestId('undoto-row-1')).toHaveAccessibleName('7–6–2, rally to Sen / Mehta');
  await evidence(page, info, 'REF-007', 'offline-undo-to');
  await page.getByTestId('undoto-sheet-close').click();

  // 5. Undo offline: 7–6, 1 saved.
  await page.getByTestId('ref-undo').click();
  await expectCall(page, 'Score call 7–6–2, game 2');
  await expect(page.getByTestId('ref-offline')).toContainText('1 rally saved on this phone');

  // 6. Confirm is not offered while anything waits to be sent.
  await expect(page.getByTestId('ref-slide')).toHaveCount(0);
  expect(errors.filter((e) => !/ERR_INTERNET_DISCONNECTED|net::/.test(e))).toEqual([]);
});
