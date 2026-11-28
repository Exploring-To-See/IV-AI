import { expect, test } from '@playwright/test';

import { backend, evidence, peek, start, watchErrors } from './_play';
import { orgScore, orgStart, refLogin, stubWakeLock } from './_ref';

test('REF-002 locked and empty states', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');

  // 4. Negative first: before m104 starts, a Court 4 score submit is refused with invalid_state.
  const code = await peek(page, async (mock) => {
    await mock.referee(4);
    // Writes carry the token of a claim (SEC-04): the claim or the submit after it is refused.
    const claim = await mock.api.scoring.claim({ matchId: 'm104', deviceId: 'e2e-device-4' });
    if (!claim.ok) return claim.error.code;
    const r = await mock.api.scoring.submit({ matchId: 'm104', scorerToken: claim.data.scorerToken, events: [{ type: 'rally', winner: 0, clientId: 'x:1', seq: 0, at: await mock.controls.clock.now() }] });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(code).toBe('invalid_state');

  // 1. Court 4: locked, opens when the 12:30 PM match starts, names m104's sides, no tap areas.
  await refLogin(page, 4);
  await expect(page.getByTestId('ref-locked-body')).toHaveText('Court 4 opens for scoring when the organiser starts the 12:30 PM match.');
  await expect(page.getByTestId('ref-locked-match')).toContainText('Mixed doubles');
  await expect(page.getByTestId('ref-zone-0')).toHaveCount(0);
  await evidence(page, info, 'REF-002', 'locked');

  // 2. The organiser starts m104: the scorer opens with no reload and no new PIN (the pre-match check first).
  await orgStart(page, 'm104');
  await expect(page.getByTestId('ref-check')).toBeVisible();
  await expect(page).toHaveURL(/\/ref\/court\/4$/);

  // 3. Every match due on Court 4 completed, then log in again: nothing to score.
  await page.goto('/ref');
  await orgScore(page, 'm104', [], { toEnd: 0, confirm: true });
  for (let left = 10; left > 0; left -= 1) {
    const next = await peek(page, async (mock) => {
      await mock.organiser();
      const c = await mock.api.scoring.getCourt({ court: 4 });
      const today = (await mock.controls.clock.now()).slice(0, 10);
      // The venue day: matches before 5:30 AM UTC the next day are still today in Kolkata.
      const next = c.ok ? c.data.next : null;
      return next && next.scheduledAt.slice(0, 10) === today ? next.id : null;
    });
    if (!next) break;
    // What is left today is completed by the organiser: a walkover needs no lineup or start.
    await backend(page, async (mock) => {
      await mock.organiser();
      await mock.controls.clock.setVenueTime('23:30:00');
      const r = await mock.api.matches.awardWalkover({ matchId: next, winner: 0, reason: 'Completed for the test' });
      if (!r.ok) throw new Error(`${next}: ${r.error.message}`);
    });
  }
  await page.getByTestId('ref-logout').click();
  await expect(page.getByTestId('ref-pin-form')).toBeVisible();
  await refLogin(page, 4);
  await expect(page.getByTestId('ref-empty')).toContainText('Nothing to score on this court');
  await evidence(page, info, 'REF-002', 'empty');
  expect(errors).toEqual([]);
});
