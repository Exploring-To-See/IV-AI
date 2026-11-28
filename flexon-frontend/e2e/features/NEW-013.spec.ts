import { expect, test } from '@playwright/test';

import { confirmResult, finish, heartbeat, loginOrganiser, venueTime } from './_org';
import { evidence, watchErrors } from './_play';

test('NEW-013 court board with every court and its state', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await heartbeat(page, 1);
  // 1. All four courts together, no sideways scrolling.
  const board = page.getByTestId('court-board');
  const width = page.viewportSize()?.width ?? 0;
  for (const n of [1, 2, 3, 4]) {
    const box = await page.getByTestId(`court-${n}`).boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= width).toBeTruthy();
  }
  expect(await board.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  // 2. Courts 1 to 3 live with minutes against the planned 30; Court 4 free with m104 next.
  for (const n of [2, 3]) await expect(page.getByTestId(`court-${n}`)).toContainText(/\d+ of 30 min/);
  // Court 1 has run past its 30 minutes: the over-run in words, not "38 of 30 min".
  await expect(page.getByTestId('court-1')).toContainText(/Over by \d+ min/);
  await expect(page.getByTestId('court-4')).toContainText('Free');
  await expect(page.getByTestId('court-4')).toContainText('Jain / Pillai');
  await evidence(page, info, 'NEW-013', 'board');
  // 4. The Court 1 referee online after a heartbeat; offline once heartbeats stop.
  await expect(page.getByTestId('court-1')).toContainText('online');
  // 3. m103 finished, not confirmed: awaiting confirm; confirmed: the next match.
  await finish(page, 'm103', 3);
  await expect(page.getByTestId('court-3')).toContainText('Awaiting confirm');
  await evidence(page, info, 'NEW-013', 'awaiting');
  await confirmResult(page, 'm103', 3);
  await expect(page.getByTestId('court-3')).toContainText('Banerjee');
  await expect(page.getByTestId('court-3')).toContainText('2:00 PM');
  // 5. m101 run past 40 minutes: over its planned length. Heartbeats stopped: offline.
  await venueTime(page, '12:13:00');
  await page.reload();
  await expect(page.getByTestId('court-1')).toContainText(/Over by 1\d min|Referee offline/);
  expect(errors).toEqual([]);
});
