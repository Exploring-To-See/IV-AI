import { expect, test } from '@playwright/test';

import { loginOrganiser, open, venueTime } from './_org';
import { evidence, peek, watchErrors } from './_play';

test('ORG-066 call to court and late-arrival forfeits', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Call m104: Called at 12:10 PM; Today's Court 4 card reads called.
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 12:10 PM');
  await open(page, '/organiser/today');
  await expect(page.getByTestId('court-4')).toContainText('Called');
  await expect(page.getByTestId('court-4')).toContainText('Called at 12:10 PM');
  await evidence(page, info, 'ORG-066', 'called');
  // 2. 12:19: nothing; 12:20: game forfeit to Jain / Pillai: game 1 forfeited, the match is still to play.
  await venueTime(page, '12:19:00');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveCount(0);
  await venueTime(page, '12:20:01');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveText('Game forfeit available');
  await page.getByTestId('action-forfeit').click();
  await page.getByTestId('forfeit-winner-0').click();
  await page.getByTestId('forfeit-reason').locator('input').fill('Qureshi / Gupta not here');
  await evidence(page, info, 'ORG-066', 'game-forfeit');
  await page.getByTestId('forfeit-confirm').click();
  await expect(page.getByTestId('match-status')).toHaveText('Live, scoring open');
  const after = await peek(page, async (mock) => {
    const m = await mock.api.matches.get({ matchId: 'm104' });
    return m.ok ? { games: m.data.score.games, status: m.data.status } : null;
  });
  expect(after).toEqual({ games: [[11, 0]], status: 'live' });
  // 6. Starting ends the reporting clock: no forfeit notice; the history shows the call and the forfeit by S. Mukherjee.
  await expect(page.getByTestId('forfeit-notice')).toHaveCount(0);
  await expect(page.getByTestId('history-rows')).toContainText('Called to court');
  await expect(page.getByTestId('history-rows')).toContainText('Forfeit awarded: Game forfeit');
  // 4. m107 (one game to 15) called at 2:00 PM: at 2:10 a match forfeit and no game forfeit.
  await venueTime(page, '14:00:00');
  await open(page, '/organiser/match/m107');
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 2:00 PM');
  await venueTime(page, '14:10:01');
  await open(page, '/organiser/match/m107');
  await expect(page.getByTestId('forfeit-available')).toHaveText('Match forfeit available');
  await page.getByTestId('action-forfeit').click();
  await expect(page.getByTestId('forfeit-kind')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('ORG-066 step 5: Extend moves the forfeit offers and is logged', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 12:10 PM');
  await expect(page.getByTestId('forfeit-later')).toHaveText('Game forfeit from 12:20 PM, match forfeit later');
  // Extend by 10 minutes: the offers move to 12:30 PM.
  await page.getByTestId('action-extend').click();
  await page.getByTestId('extend-confirm').click();
  await expect(page.getByTestId('extend-sheet')).toContainText('Choose how much more time to give.');
  await page.getByTestId('extend-10').click();
  await expect(page.getByTestId('extend-10')).toContainText('12:30 PM');
  await expect(page.getByTestId('extend-sheet')).not.toContainText('Choose how much more time to give.');
  await page.getByTestId('extend-reason').locator('input').fill('Stuck in traffic, phoned the desk');
  await evidence(page, info, 'ORG-066', 'extend');
  await page.getByTestId('extend-confirm').click();
  await expect(page.getByTestId('forfeit-later')).toHaveText('Game forfeit from 12:30 PM, match forfeit later');
  // At 12:25 nothing is offered any more; at 12:30 the game forfeit is.
  await venueTime(page, '12:25:00');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveCount(0);
  await venueTime(page, '12:30:01');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('forfeit-available')).toHaveText('Game forfeit available');
  // The history shows the call and the extension by S. Mukherjee.
  await expect(page.getByTestId('history-rows')).toContainText('Called to court');
  await expect(page.getByTestId('history-rows')).toContainText('Late-arrival time extended: 10 min more, forfeit from 12:30 PM. Stuck in traffic, phoned the desk');
  await expect(page.getByTestId('history-rows')).toContainText('S. Mukherjee');
  expect(errors).toEqual([]);
});
