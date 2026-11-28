import { expect, test } from '@playwright/test';

import { evidence, go, start, watchErrors } from './_play';
import { drag, expectCall, refLogin, stubWakeLock, switchCourt, tapSide, wakeCalls, zoneOf } from './_ref';

test('NEW-021 the screen stays on for the whole match', async ({ page }) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page, 'grant');
  await start(page, '/ref');
  await refLogin(page, 3);

  // 1. One screen wake lock when the scorer opens.
  await expect.poll(async () => (await wakeCalls(page)).requests).toBe(1);
  expect((await wakeCalls(page)).types).toEqual(['screen']);

  // 2. Hidden and shown again: asked again.
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(async () => (await wakeCalls(page)).requests).toBe(2);

  // 3. Confirming the result releases it.
  const das = zoneOf(page, 'Rohan Das');
  for (let i = 0; i < 3; i += 1) {
    await das.click();
    await page.waitForTimeout(350);
  }
  await drag(page, 1);
  await expect(page.getByTestId('ref-locked')).toBeVisible();
  await expect.poll(async () => (await wakeCalls(page)).releases).toBeGreaterThanOrEqual(1);
  await expect(page.getByTestId('ref-wake')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('NEW-021 refused: "Keep your screen on" advice, and scoring works', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page, 'reject');
  await start(page, '/ref');
  await refLogin(page, 1);
  await expect(page.getByTestId('ref-wake')).toContainText('Keep your screen on');
  await evidence(page, info, 'NEW-021', 'advice');
  await tapSide(page, 0);
  await expectCall(page, 'Score call 7–6–2, game 2');
  await page.getByTestId('ref-wake-dismiss').click();
  await expect(page.getByTestId('ref-wake')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('NEW-021 with no wake lock API nothing throws', async ({ page }) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page, 'absent');
  await start(page, '/ref');
  await refLogin(page, 1);
  await expect(page.getByTestId('ref-wake')).toContainText('Keep your screen on');
  await tapSide(page, 1);
  await expectCall(page, 'Score call 6–6–1, game 2');
  void go;
  void switchCourt;
  expect(errors).toEqual([]);
});
