import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { auditOf, refLogin, stubWakeLock } from './_ref';

test('REF-015 time-outs by kind and allowance; 15 seconds and time in', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await page.clock.install();
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);

  // 1. The sheet offers Standard, Medical, Referee and Equipment; Standard starts 60 s, 1 of 2.
  await page.getByTestId('ref-timeout-open').click();
  for (const k of ['standard', 'medical', 'referee', 'equipment']) await expect(page.getByTestId(`timeout-kind-${k}`)).toBeVisible();
  await evidence(page, info, 'REF-015', 'sheet');
  await page.getByTestId('timeout-side-0').click();
  await page.getByTestId('timeout-start').click();
  await expect(page.getByTestId('ref-timeout')).toContainText('(1 of 2)');

  // 2. At 45 s the clock says 15 seconds; at 60, Time in.
  await page.clock.fastForward(45_000);
  await expect(page.getByTestId('ref-timeout-clock')).toContainText('15 seconds');
  await evidence(page, info, 'REF-015', 'fifteen');
  await page.clock.fastForward(16_000);
  await expect(page.getByTestId('ref-timeout-clock')).toHaveText('Time in');

  // 3. Medical asks for the player and runs 15 minutes; a second for that player is refused.
  await page.getByTestId('ref-timeout-open').click();
  await page.getByTestId('timeout-kind-medical').click();
  await page.getByTestId('timeout-side-1').click();
  await page.getByTestId('timeout-player-0').click();
  await page.getByTestId('timeout-start').click();
  await expect(page.getByTestId('ref-timeout')).toContainText('Medical time-out, Vikram Rao');
  await expect(page.getByTestId('ref-timeout-clock')).toHaveText(/^(15:00|14:59)$/);
  await page.getByTestId('ref-timeout-open').click();
  await page.getByTestId('timeout-kind-medical').click();
  await page.getByTestId('timeout-side-1').click();
  await page.getByTestId('timeout-player-0').click();
  await page.getByTestId('timeout-start').click();
  await expect(page.getByTestId('timeout-error')).toHaveText('That player has had a medical time-out in this match.');
  await page.getByTestId('timeout-sheet-close').click();

  // 4. Referee and Equipment are logged with their kind; the standard count stays 1 of 2.
  for (const k of ['referee', 'equipment']) {
    await page.getByTestId('ref-timeout-open').click();
    await page.getByTestId(`timeout-kind-${k}`).click();
    await page.getByTestId('timeout-side-0').click();
    await page.getByTestId('timeout-start').click();
    await expect(page.getByTestId('ref-timeout')).toContainText(k === 'referee' ? 'Referee time-out' : 'Equipment time-out');
  }
  await page.getByTestId('ref-timeout-open').click();
  await page.getByTestId('timeout-kind-standard').click();
  await expect(page.getByTestId('timeout-side-0')).toHaveAccessibleName('Sen / Mehta, 1 of 2 used this game');
  await page.getByTestId('timeout-sheet-close').click();
  await expect.poll(async () => (await auditOf(page, 'm101')).filter((e) => e.action === 'timeout').length).toBe(4);
  const kinds = (await auditOf(page, 'm101')).filter((e) => e.action === 'timeout').map((e) => JSON.stringify(e.after));
  expect(kinds.join(' ')).toContain('medical');
  expect(kinds.join(' ')).toContain('equipment');
  expect(errors).toEqual([]);
});
