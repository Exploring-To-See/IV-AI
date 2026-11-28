import { expect, test } from '@playwright/test';

import { confirmResult, finish } from './_org';
import { evidence, rallies, start, watchErrors } from './_play';

test('NEW-019 venue court board', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await page.setViewportSize({ width: 1920, height: 1080 });
  // 1. Logged out at 1920x1080: four courts with names, scores and next matches; no navigation, no action.
  await start(page, '/organiser/board');
  for (const n of [1, 2, 3, 4]) await expect(page.getByTestId(`board-court-${n}`)).toBeVisible();
  await expect(page.getByTestId('board-court-1')).toContainText('Sen / Mehta');
  await expect(page.getByTestId('board-court-4')).toContainText('Jain / Pillai');
  await expect(page.getByTestId('board-free-time-4')).toHaveText('12:30 PM');
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await expect(page.getByRole('button')).toHaveCount(0);
  await expect(page.getByRole('link')).toHaveCount(0);
  // 2. A rally on Court 1 changes its score.
  await expect(page.getByTestId('board-score-1')).toHaveAccessibleName(/Sen \/ Mehta 6, Rao \/ Nair 6/);
  await rallies(page, 'm101', 1, [0]);
  await expect(page.getByTestId('board-score-1')).toHaveAccessibleName(/Sen \/ Mehta 7, Rao \/ Nair 6/);
  // 3. m103 confirmed: Court 3 shows its next match.
  await finish(page, 'm103', 3);
  await confirmResult(page, 'm103', 3);
  await expect(page.getByTestId('board-court-3')).toContainText('Banerjee');
  // 4. No entry, money or PIN data.
  const html = await page.content();
  expect(html).not.toMatch(/₹|PIN|\+91/);
  await evidence(page, info, 'NEW-019', 'board');
  // Readable across a hall: scores at least 96 px at 1440 and larger on a wider screen.
  const size = async () => Number.parseFloat(await page.getByTestId('board-free-time-4').evaluate((el) => getComputedStyle(el).fontSize));
  const wideSize = await size();
  await page.setViewportSize({ width: info.project.use.viewport?.width ?? 1440, height: info.project.use.viewport?.height ?? 900 });
  if ((info.project.use.viewport?.width ?? 0) >= 1440) {
    expect(await size()).toBeGreaterThanOrEqual(96);
    expect(wideSize).toBeGreaterThan(await size());
  }
  await evidence(page, info, 'NEW-019', 'board');
  expect(errors).toEqual([]);
});
