import { expect, test } from '@playwright/test';

import { loginOrganiser, open, venueTime, winsOf } from './_org';
import { evidence, watchErrors } from './_play';

test('ORG-008 award a forfeit from the call', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const before = await winsOf(page, 'kol26-xd35', 'kol26-e028');
  // 1. 12:10 PM: no forfeit notice; Call to court; 12:19 still none; 12:20 game forfeit available.
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-notice')).toHaveCount(0);
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 12:10 PM');
  await expect(page.getByTestId('forfeit-later')).toHaveText('Game forfeit from 12:20 PM, match forfeit later');
  await venueTime(page, '12:19:00');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveCount(0);
  await venueTime(page, '12:20:01');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveText('Game forfeit available');
  // 2. 12:25 PM: match forfeit available; award it to Jain / Pillai with a reason.
  await venueTime(page, '12:25:01');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveText('Match forfeit available');
  await evidence(page, info, 'ORG-008', 'available');
  await page.getByTestId('action-forfeit').click();
  await page.getByTestId('forfeit-kind').getByRole('radio', { name: 'Match forfeit' }).click();
  // 5. Without a side or a reason: refused.
  await page.getByTestId('forfeit-confirm').click();
  await expect(page.getByText('Choose the side that gets it.')).toBeVisible();
  await expect(page.getByText('Give a reason of at least 3 characters.')).toBeVisible();
  await page.getByTestId('forfeit-winner-0').click();
  await page.getByTestId('forfeit-reason').locator('input').fill('Opponents did not arrive');
  await evidence(page, info, 'ORG-008', 'sheet');
  await page.getByTestId('forfeit-confirm').click();
  await expect(page.getByTestId('match-status')).toHaveText('Completed, locked');
  await expect(page.getByTestId('match-outcome')).toHaveText('Match forfeit');
  await expect(page.getByTestId('match-result')).toContainText('11–0, 11–0');
  // 3. The history shows the forfeit with the reason and S. Mukherjee; standings credit Jain / Pillai.
  await expect(page.getByTestId('history-rows')).toContainText('Forfeit awarded: Match forfeit. Opponents did not arrive');
  await expect(page.getByTestId('history-rows')).toContainText('S. Mukherjee');
  await evidence(page, info, 'ORG-008', 'done');
  expect(await winsOf(page, 'kol26-xd35', 'kol26-e028')).toBe(before + 1);
  // 6. m090 (completed) offers no Award forfeit.
  await open(page, '/organiser/match/m090');
  await expect(page.getByTestId('action-forfeit')).toHaveCount(0);
  // 4. m107 (one game to 15) called at 2:00 PM: at 2:10 PM a match forfeit and no game forfeit; 15–0.
  await venueTime(page, '14:00:00');
  await open(page, '/organiser/match/m107');
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 2:00 PM');
  await venueTime(page, '14:10:01');
  await open(page, '/organiser/match/m107');
  await expect(page.getByTestId('forfeit-available')).toHaveText('Match forfeit available');
  await page.getByTestId('action-forfeit').click();
  await expect(page.getByTestId('forfeit-kind')).toHaveCount(0);
  await page.getByTestId('forfeit-winner-0').click();
  await page.getByTestId('forfeit-reason').locator('input').fill('Opponent did not arrive');
  await page.getByTestId('forfeit-confirm').click();
  await expect(page.getByTestId('match-result')).toContainText('15–0');
  expect(errors).toEqual([]);
});
