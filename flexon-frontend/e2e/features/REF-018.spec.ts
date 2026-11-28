import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { auditOf, expectCall, ralliesOf, refLogin, stubWakeLock, tapSide } from './_ref';

test('REF-018 undo to an earlier rally, with every rally named', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m101');
  const before = await ralliesOf(page, 'm101');

  // 1. Rao / Nair twice (a time-out between), Sen / Mehta once; Undo to lists them newest first with calls.
  await tapSide(page, 1);
  await page.getByTestId('ref-timeout-open').click();
  await page.getByTestId('timeout-side-0').click();
  await page.getByTestId('timeout-start').click();
  await expect(page.getByTestId('ref-timeout')).toBeVisible();
  await tapSide(page, 1);
  await tapSide(page, 0);
  await expectCall(page, 'Score call 7–6–2, game 2');
  await expect.poll(async () => (await ralliesOf(page, 'm101')).length).toBe(before.length + 3);
  await page.getByTestId('ref-undoto').click();
  await expect(page.getByTestId('undoto-row-0')).toContainText('7–6–2');
  await expect(page.getByTestId('undoto-row-0')).toContainText('Rally to Sen / Mehta');
  await expect(page.getByTestId('undoto-row-1')).toContainText('7–6–1');
  await expect(page.getByTestId('undoto-row-2')).toContainText('6–6–1');
  await evidence(page, info, 'REF-018', 'list');

  // 2. The rally two back: the confirm step names the 2 rallies; confirm: the score is as before them.
  await page.getByTestId('undoto-row-1').click();
  await expect(page.getByTestId('undoto-describe')).toContainText('Remove 2 rallies: 7–6–1, 7–6–2');
  await evidence(page, info, 'REF-018', 'confirm');
  await page.getByTestId('undoto-confirm').click();
  await expectCall(page, 'Score call 6–6–1, game 2');

  // 3. The time-out stays; the audit log has one undo entry.
  await expect.poll(async () => (await auditOf(page, 'm101')).filter((e) => e.action === 'undo').length).toBe(1);
  const timeouts = (await auditOf(page, 'm101')).filter((e) => e.action === 'timeout');
  expect(timeouts.length).toBeGreaterThanOrEqual(1);

  // 4. The public feed loses those rows with no reload.
  await expect.poll(async () => (await ralliesOf(page, 'm101')).length).toBe(before.length + 1);
  await expect(viewer.getByTestId('scoreboard')).toContainText('Rao / Nair serving, first server');
  await viewer.close();
  expect(errors).toEqual([]);
});
