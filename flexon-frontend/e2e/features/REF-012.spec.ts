import { expect, test } from '@playwright/test';

import { backend, evidence, go, peek, start, watchErrors } from './_play';
import { PIN, expectCall, refLogin, stubWakeLock, tapSide, reopen } from './_ref';

test('REF-012 resume after a reload; one device scores a match', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);

  // 1. 7–6, reload: the same score, call and server.
  await tapSide(page, 0);
  await expectCall(page, 'Score call 7–6–2, game 2');
  await reopen(page, '/ref/court/1');
  await expectCall(page, 'Score call 7–6–2, game 2');
  await expect(page.getByTestId('ref-zone-0-status')).toHaveText('Serving, second server');

  // 3. A second tab of the scorer only shows the match; its tap areas do nothing. Each tab has its own
  // session in the mock (matchday D2, D3), so the second tab logs in to the court with the PIN too.
  const second = await context.newPage();
  await refLogin(second, 1);
  await expect(second.getByTestId('ref-readonly')).toBeVisible();
  // The zones look read-only too: dimmed, each saying scoring is on another device.
  await expect(second.getByTestId('ref-zone-0-readonly')).toHaveText('Scoring is on another device');
  await expect(second.getByTestId('ref-zone-0')).toBeDisabled();
  await evidence(second, info, 'REF-012', 'read-only');
  await second.close();

  // 5. Another device holding the scorer: a submit from it is refused with scorer_locked; the score is unchanged.
  const code = await peek(page, async (mock) => {
    await mock.referee(1);
    // Another phone without the holder's token (SEC-04): its claim, or a write after it, is refused.
    const claim = await mock.api.scoring.claim({ matchId: 'm101', deviceId: 'other-phone' });
    if (!claim.ok) return claim.error.code;
    const r = await mock.api.scoring.submit({ matchId: 'm101', scorerToken: claim.data.scorerToken, events: [{ type: 'rally', winner: 1, clientId: 'other:1', seq: 99, at: await mock.controls.clock.now() }] });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(code).toBe('scorer_locked');

  // 4. The first device closes the scorer; another device takes it up and continues from the same score.
  await go(page, '/ref');
  await backend(page, async (mock) => {
    await mock.referee(1);
    // Leaving the scorer gave it back; the other phone takes it up (with the court PIN, in case the release is still on its way).
    let claim = await mock.api.scoring.claim({ matchId: 'm101', deviceId: 'other-phone' });
    if (!claim.ok) claim = await mock.api.scoring.claim({ matchId: 'm101', deviceId: 'other-phone', force: true, pin: PIN });
    if (!claim.ok) throw new Error(claim.error.message);
    const seq = (claim.data.lastSeq ?? -1) + 1;
    const r = await mock.api.scoring.submit({ matchId: 'm101', scorerToken: claim.data.scorerToken, events: [{ type: 'rally', winner: 0, clientId: `other:${seq}`, seq, at: await mock.controls.clock.now() }] });
    if (!r.ok) throw new Error(r.error.message);
  });
  // This device now opens read-only, at the other device's score.
  await reopen(page, '/ref/court/1');
  await expectCall(page, 'Score call 8–6–2, game 2');
  await expect(page.getByTestId('ref-readonly')).toContainText('being scored on another device');

  // "Score on this phone instead" asks for the court PIN (SEC-04, D-C41). A wrong one changes nothing and says
  // how long the lock will be; the right one moves scoring here, at the same score, with the next sequence number.
  await expect(page.getByTestId('ref-readonly-action')).toHaveText('Score on this phone instead');
  await page.getByTestId('ref-readonly-action').click();
  const sheet = page.getByTestId('ref-takeover-sheet');
  await expect(sheet).toContainText('Enter the PIN for Court 1.');
  await sheet.getByTestId('ref-pin-input').fill('1111');
  await sheet.getByTestId('ref-start').click();
  await expect(sheet.getByRole('alert')).toHaveText("That PIN is not right for this court. 4 tries left before this court's login locks on this phone for 1 minute.");
  await expect(page.getByTestId('ref-zone-0')).toBeDisabled();
  await evidence(page, info, 'REF-012', 'takeover-pin');
  await sheet.getByTestId('ref-pin-input').fill(PIN);
  await sheet.getByTestId('ref-start').click();
  await expect(sheet).toBeHidden();
  await expect(page.getByTestId('ref-readonly')).toHaveCount(0);
  await expectCall(page, 'Score call 8–6–2, game 2');
  await tapSide(page, 0);
  await expectCall(page, 'Score call 9–6–2, game 2');
  await expect
    .poll(async () => {
      const m = await peek(page, async (mock) => {
        const r = await mock.api.matches.get({ matchId: 'm101' });
        return r.ok ? r.data.score.points.join('-') : '';
      });
      return m;
    })
    .toBe('9-6');
  // The other phone's next write meets the new lock.
  const refused = await peek(page, async (mock) => {
    await mock.referee(1);
    const claim = await mock.api.scoring.claim({ matchId: 'm101', deviceId: 'other-phone' });
    return claim.ok ? 'claimed' : claim.error.code;
  });
  expect(refused).toBe('scorer_locked');
  await evidence(page, info, 'REF-012', 'taken-over');
  void refLogin;
  expect(errors).toEqual([]);
});
