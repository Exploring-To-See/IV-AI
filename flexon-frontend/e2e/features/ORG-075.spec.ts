import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, watchErrors } from './_play';

const scoreOf = (page: import('@playwright/test').Page) =>
  peek(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.get({ matchId: 'm101' });
    if (!m.ok) throw new Error(m.error.message);
    return { status: m.data.status, points: m.data.score.points, games: m.data.score.games, server: m.data.score.server, serverNumber: m.data.score.serverNumber, timeouts: m.data.score.timeoutsLeft };
  });

test('ORG-075 suspend and resume a live match, score kept', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const before = await scoreOf(page);
  expect(before.status).toBe('live');

  // 1. Suspend m101 with the reason "Rain": the status reads Suspended; a reason is needed and its error clears.
  await open(page, '/organiser/match/m101');
  await page.getByTestId('action-suspend').click();
  await page.getByTestId('suspend-confirm').click();
  await expect(page.getByTestId('suspend-sheet')).toContainText('Give a reason of at least 3 characters.');
  await page.getByTestId('suspend-reason').locator('input').fill('Rain');
  await expect(page.getByTestId('suspend-sheet')).not.toContainText('Give a reason of at least 3 characters.');
  await evidence(page, info, 'ORG-075', 'sheet');
  await page.getByTestId('suspend-confirm').click();
  await expect(page.getByTestId('match-status')).toHaveText('Suspended at 12:10 PM: Rain');
  await expect(page.getByTestId('action-resume')).toBeVisible();
  await expect(page.getByTestId('action-score')).toHaveCount(0);
  await evidence(page, info, 'ORG-075', 'suspended');

  // The scorer takes no taps and the result cannot be confirmed; a referee cannot suspend or resume (4).
  const refused = await peek(page, async (mock) => {
    await mock.referee(1);
    const deviceId = 'e2e-ref-1';
    const claim = await mock.api.scoring.claim({ matchId: 'm101', deviceId });
    const seq = claim.ok ? (claim.data.lastSeq ?? -1) + 1 : 0;
    const tap = await mock.api.scoring.submit({ matchId: 'm101', deviceId, events: [{ type: 'rally', winner: 0, clientId: `${deviceId}:m101:${seq}`, seq, at: await mock.controls.clock.now() }] });
    const confirm = await mock.api.scoring.confirm({ matchId: 'm101', deviceId });
    const suspend = await mock.api.matches.suspend({ matchId: 'm101', reason: 'Rain' });
    const resume = await mock.api.matches.resume({ matchId: 'm101' });
    return [tap, confirm, suspend, resume].map((r) => (r.ok ? 'ok' : r.error.code));
  });
  expect(refused).toEqual(['invalid_state', 'invalid_state', 'forbidden', 'forbidden']);

  // The court board and the venue board say Suspended; the public match centre says play is suspended.
  await open(page, '/organiser/today');
  await expect(page.getByTestId('court-1')).toContainText('Suspended');
  await evidence(page, info, 'ORG-075', 'board');
  await open(page, '/play/match/m101');
  await expect(page.getByTestId('match-suspended')).toContainText('Play is suspended: Rain');

  // 2. Resume: live again from the same score, server and time-outs.
  await open(page, '/organiser/match/m101');
  await page.getByTestId('action-resume').click();
  await expect(page.getByTestId('match-status')).toHaveText('Live, scoring open');
  expect(await scoreOf(page)).toEqual(before);

  // 3. The history records both, with the reason.
  await expect(page.getByTestId('history-rows')).toContainText('Suspended: Rain');
  await expect(page.getByTestId('history-rows')).toContainText('Resumed');
  await evidence(page, info, 'ORG-075', 'resumed');
  expect(errors).toEqual([]);
});
