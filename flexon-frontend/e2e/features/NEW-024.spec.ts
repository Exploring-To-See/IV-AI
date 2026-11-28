import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, orgStart, refLogin, stubWakeLock, switchCourt, tapSide } from './_ref';

test('NEW-024 Undo names the rally it removes', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);

  // 1. Rao / Nair win a rally: Undo names it, at the call before it.
  await tapSide(page, 1);
  await expect(page.getByTestId('ref-undo')).toHaveAccessibleName('Undo: rally to Rao / Nair at 6–6–2');
  await evidence(page, info, 'NEW-024', 'named');

  // 2. Undo: 6–6–2 again, and the control names the rally before it (Rao / Nair won it at 6–6–1).
  await page.getByTestId('ref-undo').click();
  await expectCall(page, 'Score call 6–6–2, game 2');
  await expect(page.getByTestId('ref-undo')).toHaveAccessibleName('Undo: rally to Rao / Nair at 6–6–1');

  // 3. A match with no rally: disabled, names nothing.
  await orgStart(page, 'm104');
  await switchCourt(page, 4);
  await page.getByTestId('toss-0').click();
  await page.getByTestId('starting-0-0').click();
  await page.getByTestId('starting-1-0').click();
  await page.getByTestId('check-start').click();
  await expectCall(page, 'Score call 0–0–2, game 1');
  await expect(page.getByTestId('ref-undo')).toHaveAccessibleName('Undo, no rally yet');
  await expect(page.getByTestId('ref-undo')).toBeDisabled();
  await evidence(page, info, 'NEW-024', 'none');
  expect(errors).toEqual([]);
});
