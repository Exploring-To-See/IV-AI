import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { backend, evidence, peek, rallies, undoLast, watchErrors } from './_play';

test('ORG-010 match history', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Start m104, move it to Court 3 at 1:00 PM; as its referee two rallies, undo one, a time-out.
  await backend(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.get({ matchId: 'm104' });
    const at = new Date(Date.parse(m.ok ? m.data.scheduledAt : '') + 30 * 60_000).toISOString();
    const moved = await mock.api.matches.move({ matchId: 'm104', scheduledAt: at, court: 3 });
    if (!moved.ok) throw new Error(moved.error.message);
  });
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-move').waitFor();
  await backend(page, async (mock) => {
    await mock.organiser();
    // Court 3 is busy until m103 ends; start m104 there by moving it back to its own court first is not needed: start on Court 4.
    const started = await mock.api.matches.start({ matchId: 'm104', firstServer: 0, court: 4 });
    if (!started.ok) throw new Error(started.error.message);
  });
  await rallies(page, 'm104', 4, [0, 0]);
  await undoLast(page, 'm104', 4);
  await backend(page, async (mock) => {
    await mock.referee(4);
    const deviceId = 'e2e-device-1';
    const claim = await mock.api.scoring.claim({ matchId: 'm104', deviceId });
    if (!claim.ok) throw new Error(claim.error.message);
    const seq = (claim.data.lastSeq ?? -1) + 1;
    const sent = await mock.api.scoring.submit({ matchId: 'm104', deviceId, events: [{ type: 'timeout', side: 1, clientId: `e2e-to-${seq}`, seq, at: await mock.controls.clock.now() }] });
    if (!sent.ok) throw new Error(sent.error.message);
  });
  // 2. Newest first: start, move, undo, time-out, each with who and when.
  await open(page, '/organiser/match/m104');
  const rows = page.getByTestId('history-rows');
  await expect(rows).toContainText('Time-out');
  await expect(rows).toContainText('Rally undone');
  await expect(rows).toContainText('Started');
  await expect(rows).toContainText('Moved: 12:30 PM, Court 4 to 1:00 PM, Court 3');
  await expect(rows).toContainText('S. Mukherjee');
  await expect(rows).toContainText('R. Sarkar');
  const order = await rows.locator('[data-testid^="audit-"]').allInnerTexts();
  expect(order[0]).toContain('Time-out');
  // 4. No edit or delete control.
  await expect(page.getByTestId('match-history').getByRole('button', { name: /edit|delete/i })).toHaveCount(0);
  await evidence(page, info, 'ORG-010', 'history');
  // 4. A player's history request is refused.
  const code = await peek(page, async (mock) => {
    await mock.player();
    const r = await mock.api.audit.list({ matchId: 'm104' });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(code).toBe('forbidden');
  expect(errors).toEqual([]);
});
