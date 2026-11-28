import { expect, test } from '@playwright/test';

import { heartbeat, loginOrganiser, open, venueTime } from './_org';
import { evidence, watchErrors } from './_play';

test('NEW-015 Needs you', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const needs = page.getByTestId('needs-you');
  // 1. Entries to review, with their count.
  await expect(needs.getByTestId('needs-reviews')).toContainText('2 entries to review');
  // 3. A referee offline is listed: a phone takes Court 2 over and then goes quiet (D-C31: the seed's own
  // devices keep their heartbeat).
  await heartbeat(page, 2);
  await venueTime(page, '12:11:00');
  await open(page, '/organiser/today');
  await expect(needs).toContainText(/Referee on Court 2 offline/);
  // SEC-03: five wrong PINs on Court 2 lock it, and Needs you says so.
  await page.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    for (let i = 0; i < 5; i += 1) await m?.session.call(null, 'auth.loginReferee', { court: 2, pin: '9137' });
  });
  await expect(needs.getByTestId('needs-pin_lockout:2')).toContainText('Court 2 PIN locked after repeated wrong tries');
  // Back to 12:10 PM for the late-arrival steps.
  await venueTime(page, '12:10:00');
  await evidence(page, info, 'NEW-015', 'list');
  // 2. Call m104 at 12:10 PM; 12:20 game forfeit available; 12:25 match forfeit; it opens m104.
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 12:10 PM');
  await open(page, '/organiser/today');
  await expect(needs.getByTestId('needs-game_forfeit_available:m104')).toHaveCount(0);
  await venueTime(page, '12:20:01');
  await open(page, '/organiser/today');
  await expect(needs.getByTestId('needs-game_forfeit_available:m104')).toContainText('Game forfeit available');
  await venueTime(page, '12:25:01');
  await open(page, '/organiser/today');
  await expect(needs.getByTestId('needs-match_forfeit_available:m104')).toContainText('Match forfeit available');
  // A match never called gains no forfeit item.
  await expect(needs.locator('[data-testid*="forfeit_available:m111"]')).toHaveCount(0);
  await evidence(page, info, 'NEW-015', 'forfeit');
  await needs.getByTestId('needs-match_forfeit_available:m104').click();
  await expect(page).toHaveURL(/\/organiser\/match\/m104$/);
  // 4. Start m104: its item leaves the list.
  await page.getByTestId('action-start').click();
  await page.getByTestId('start-confirm').click();
  await expect(page).toHaveURL(/\/ref\/court\/4/);
  await open(page, '/organiser/today');
  await expect(needs.locator('[data-testid*="m104"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});
