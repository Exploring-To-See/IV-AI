import { expect, test } from '@playwright/test';

import { evidence, peek, start, watchErrors } from './_play';
import { drag, refLogin, stubWakeLock, zoneOf } from './_ref';

test('NEW-022 slide to confirm, with a keyboard and screen-reader path', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 3);

  // 5. In play there is no slide; the confirm control only explains.
  await expect(page.getByTestId('ref-slide')).toHaveCount(0);

  // 1. m103 at 15–7: "Slide to confirm result".
  const das = zoneOf(page, 'Rohan Das');
  for (let i = 0; i < 3; i += 1) {
    await das.click();
    await page.waitForTimeout(350);
  }
  const knob = page.getByTestId('ref-slide-knob');
  await expect(knob).toHaveAccessibleName('Slide to confirm result');

  // 2. A tap does not confirm; part of the way and let go does not confirm.
  await knob.click();
  await drag(page, 0.5);
  await page.waitForTimeout(400);
  await expect(page.getByTestId('ref-locked')).toHaveCount(0);
  expect(await peek(page, async (mock) => (await mock.api.matches.get({ matchId: 'm103' })).ok && (await mock.api.matches.get({ matchId: 'm103' }))).then((r) => (r && r.ok ? r.data.status : null))).toBe('live');

  // 4. Keyboard: focus, Enter, then confirm in the dialog.
  await knob.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('confirm-dialog')).toBeVisible();
  await evidence(page, info, 'NEW-022', 'dialog');
  await page.getByTestId('confirm-cancel').click();
  await expect(page.getByTestId('ref-locked')).toHaveCount(0);

  // 3. Drag to the end: locked, and the public match reads completed.
  await drag(page, 1);
  await expect(page.getByTestId('ref-locked')).toContainText('Result locked');
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m103');
  await expect(viewer.getByTestId('match-header')).toContainText(/Final|Completed/i);
  await viewer.close();
  await evidence(page, info, 'NEW-022', 'locked');
  expect(errors).toEqual([]);
});

test('NEW-022 the slide is disabled while rallies wait to be sent', async ({ page }) => {
  test.setTimeout(90_000);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 3);
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.network.setOffline(true));
  await page.context().setOffline(true);
  const das = zoneOf(page, 'Rohan Das');
  for (let i = 0; i < 3; i += 1) {
    await das.click();
    await page.waitForTimeout(350);
  }
  await expect(page.getByTestId('ref-slide-knob')).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId('ref-slide-wait')).toHaveText('Saved rallies must be sent before you confirm.');
  await page.context().setOffline(false);
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.network.setOffline(false));
});
