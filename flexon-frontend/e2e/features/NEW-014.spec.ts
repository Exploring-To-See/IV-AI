import { expect, test } from '@playwright/test';

import { confirmResult, finish, loginOrganiser } from './_org';
import { backend, evidence, peek, watchErrors } from './_play';

test('NEW-014 Up next with start on a free court', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Up next in start order, beginning with m104 (12:30 PM, Court 4).
  const queue = page.getByTestId('up-next');
  const first = queue.locator('[data-testid^="queue-"]').first();
  await expect(first).toHaveAttribute('data-testid', 'queue-m104');
  await expect(first).toContainText('Court 4');
  await expect(first).toContainText('12:30');
  await evidence(page, info, 'NEW-014', 'queue');
  // 2. Start on Court 4: live, out of the queue, the history has the start.
  await page.getByTestId('start-m104').click();
  await expect(queue.getByTestId('queue-m104')).toHaveCount(0);
  await expect(page.getByTestId('court-4')).toContainText('Jain / Pillai');
  const started = await peek(page, async (mock) => {
    await mock.organiser();
    const log = await mock.api.audit.list({ matchId: 'm104', action: 'match_start' });
    return log.ok ? log.data.items.length : 0;
  });
  expect(started).toBe(1);
  // 4. No free court: no start action.
  await expect(queue.locator('[data-testid^="start-"]')).toHaveCount(0);
  // 3. m103 confirmed, Court 3 free: the first queued match offers Start on Court 3, which moves and starts it.
  await finish(page, 'm103', 3, { confirm: false });
  await confirmResult(page, 'm103', 3);
  const offer = queue.locator('[data-testid^="start-"]').first();
  await expect(offer).toHaveText('Start on Court 3');
  const id = (await offer.getAttribute('data-testid'))?.replace('start-', '') ?? '';
  await evidence(page, info, 'NEW-014', 'free-court');
  await offer.click();
  await expect(page.getByTestId('court-3')).toContainText('Live');
  const moved = await peek(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.get({ matchId: id });
    return m.ok ? [m.data.status, m.data.court] : null;
  });
  expect(moved).toEqual(['live', 3]);
  // 5. A match whose player is still in a live match cannot start and says why.
  const refused = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.matches.start({ matchId: 'm105', firstServer: 0 });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(refused).not.toBe('ok');
  void backend;
  expect(errors).toEqual([]);
});
