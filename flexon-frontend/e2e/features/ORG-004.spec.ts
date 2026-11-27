import { expect, test } from '@playwright/test';

import { heartbeat, loginOrganiser } from './_org';
import { evidence, rallies, watchErrors } from './_play';

test('ORG-004 court cards and Later today', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await heartbeat(page, 1);
  // 1. One card per court: Courts 1 to 3 live with names and score; Court 4 shows m104 at 12:30 PM.
  for (const n of [1, 2, 3, 4]) await expect(page.getByTestId(`court-${n}`)).toBeVisible();
  const c1 = page.getByTestId('court-1');
  await expect(c1).toContainText('Sen / Mehta');
  await expect(c1).toContainText('Rao / Nair');
  await expect(c1.getByLabel('Sen / Mehta 6, Rao / Nair 6', { exact: false })).toHaveCount(1);
  const c4 = page.getByTestId('court-4');
  await expect(c4).toContainText('12:30 PM');
  await expect(c4).toContainText('Jain / Pillai');
  // 2. Referees and stream.
  await expect(c1).toContainText('S. Ghosh');
  await expect(c4).toContainText('R. Sarkar');
  for (const n of [1, 2, 3]) await expect(page.getByTestId(`court-${n}`)).toContainText('Stream on');
  await expect(c4).toContainText('No stream');
  await evidence(page, info, 'ORG-004', 'board');
  // 3. Live: Score and Manage; Court 4: Start and Manage; Manage on Court 4 opens m104.
  await expect(c1.getByRole('button', { name: 'Score, Court 1' })).toBeVisible();
  await expect(c1.getByRole('button', { name: 'Manage, Court 1' })).toBeVisible();
  await expect(c4.getByRole('button', { name: 'Start, Court 4' })).toBeVisible();
  // 4. Later today lists m105 at 3:00 PM on Court 2.
  const later = page.getByTestId('later-today');
  await expect(later.getByTestId('queue-m105')).toContainText('3:00');
  await expect(later.getByTestId('queue-m105')).toContainText('Court 2');
  // 5. A rally on Court 2 changes its card with no reload.
  const c2 = page.getByTestId('court-2');
  await expect(c2.getByLabel(/Kapoor \/ Bose 7, Shah \/ Iyer 3/)).toHaveCount(1);
  await rallies(page, 'm102', 2, [0]);
  await expect(c2.getByLabel(/Kapoor \/ Bose 8, Shah \/ Iyer 3/)).toHaveCount(1);
  await c4.getByRole('button', { name: 'Manage, Court 4' }).click();
  await expect(page).toHaveURL(/\/organiser\/match\/m104$/);
  // A row of Later today opens its match control.
  await page.getByTestId('match-back').click();
  await page.getByTestId('later-today').getByTestId('queue-m105').getByRole('link').click();
  await expect(page).toHaveURL(/\/organiser\/match\/m105$/);
  expect(errors).toEqual([]);
});
