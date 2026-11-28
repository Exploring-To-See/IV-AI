import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { auditOf, expectCall, refLogin, stubWakeLock, tapSide } from './_ref';

test('REF-006 standard time-out: logged, 60-second countdown, 2 a game', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await page.clock.install();
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);

  // 1. Standard for Sen / Mehta: a 60-second countdown and 1 of 2 used.
  await page.getByTestId('ref-timeout-open').click();
  await expect(page.getByTestId('timeout-side-0')).toHaveAccessibleName('Sen / Mehta, 0 of 2 used this game');
  await page.getByTestId('timeout-side-0').click();
  await page.getByTestId('timeout-start').click();
  await expect(page.getByTestId('ref-timeout')).toContainText('Standard time-out, Sen / Mehta (1 of 2)');
  await expect(page.getByTestId('ref-timeout-clock')).toHaveText(/^(1:00|0:59)$/);
  await evidence(page, info, 'REF-006', 'countdown');

  // 2. The audit log has the time-out with the side.
  await expect.poll(async () => (await auditOf(page, 'm101')).filter((e) => e.action === 'timeout').length).toBe(1);

  // 4. The clock ends by itself at 60 seconds.
  await page.clock.fastForward(61_000);
  await expect(page.getByTestId('ref-timeout-clock')).toHaveText('Time in');

  // 3. Scoring is never blocked by a time-out.
  await tapSide(page, 0);
  await expectCall(page, 'Score call 7–6–2, game 2');

  // 5. A third standard time-out for one side in a game is refused with a message.
  for (let i = 0; i < 2; i += 1) {
    await page.getByTestId('ref-timeout-open').click();
    await page.getByTestId('timeout-side-0').click();
    await page.getByTestId('timeout-start').click();
    if (i === 0) await expect(page.getByTestId('timeout-sheet')).toHaveCount(0);
  }
  await expect(page.getByTestId('timeout-error')).toHaveText('That side has no time-out left in this game.');
  await evidence(page, info, 'REF-006', 'refused');
  expect(errors).toEqual([]);
});
