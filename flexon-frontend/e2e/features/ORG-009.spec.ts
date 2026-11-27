import { expect, test } from '@playwright/test';

import { loginOrganiser, open, winsOf } from './_org';
import { evidence, peek, watchErrors } from './_play';

test('ORG-009 correct a completed result', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const [dasBefore, jainBefore] = [await winsOf(page, 'kol26-xd35', 'kol26-e025'), await winsOf(page, 'kol26-xd35', 'kol26-e028')];
  // 1. m090: the game scores are editable and a reason is asked for.
  await open(page, '/organiser/match/m090');
  await page.getByTestId('action-correct').click();
  const set = async (game: number, a: string, b: string) => {
    await page.getByTestId(`correct-${game}-0`).locator('input').fill(a);
    await page.getByTestId(`correct-${game}-1`).locator('input').fill(b);
  };
  await expect(page.getByTestId('correct-1-0').locator('input')).toHaveValue('11');
  await evidence(page, info, 'ORG-009', 'sheet');
  // 5. No reason, or 11–10, or one game each in a best of 3: refused.
  await set(1, '7', '11');
  await set(2, '9', '11');
  await page.getByTestId('correct-save').click();
  await expect(page.getByText('Give a reason of at least 3 characters.')).toBeVisible();
  await page.getByTestId('correct-reason').locator('input').fill('Scoresheet check');
  await set(1, '11', '10');
  await page.getByTestId('correct-save').click();
  await expect(page.getByTestId('correct-error')).toHaveText('These game scores are not a result the rules allow.');
  await set(1, '11', '7');
  await set(2, '9', '11');
  await page.getByTestId('correct-save').click();
  await expect(page.getByTestId('correct-error')).toHaveText('These game scores are not a result the rules allow.');
  // 2. 7–11, 9–11 with "Scoresheet check": still Completed, Jain / Pillai the winner.
  await set(1, '7', '11');
  await page.getByTestId('correct-save').click();
  await expect(page.getByTestId('match-status')).toHaveText('Completed, locked');
  await expect(page.getByTestId('match-result')).toContainText('Jain / Pillai won 7–11, 9–11');
  // 4. History: old and new scores, the reason, S. Mukherjee.
  await expect(page.getByTestId('history-rows')).toContainText('Result corrected: 11–7, 11–9 to 7–11, 9–11. Scoresheet check');
  await expect(page.getByTestId('history-rows')).toContainText('S. Mukherjee');
  await evidence(page, info, 'ORG-009', 'corrected');
  // 3. Standings: Jain / Pillai gain the win, Das / Roy lose it.
  expect(await winsOf(page, 'kol26-xd35', 'kol26-e028')).toBe(jainBefore + 1);
  expect(await winsOf(page, 'kol26-xd35', 'kol26-e025')).toBe(dasBefore - 1);
  // 6. A referee session cannot correct (forbidden).
  const code = await peek(page, async (mock) => {
    await mock.referee(4);
    const r = await mock.api.matches.correctResult({ matchId: 'm090', games: [[11, 7], [11, 9]], reason: 'Referee try' });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(code).toBe('forbidden');
  expect(errors).toEqual([]);
});
