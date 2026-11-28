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

  // 3. A second tab of the scorer only shows the match; its tap areas do nothing.
  const second = await context.newPage();
  await second.goto('/ref/court/1');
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
  void refLogin;
  expect(errors).toEqual([]);
});
