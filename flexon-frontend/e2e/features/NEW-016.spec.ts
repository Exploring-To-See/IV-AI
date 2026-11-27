import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { backend, evidence, watchErrors } from './_play';

test('NEW-016 activity log', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. The day's actions newest first with what, who and when.
  await page.getByTestId('activity-open').click();
  const drawer = page.getByTestId('activity-drawer');
  await expect(drawer).toBeVisible();
  await expect(drawer.getByTestId('activity-rows')).toContainText('S. Mukherjee');
  await evidence(page, info, 'NEW-016', 'drawer');
  await drawer.getByTestId('activity-drawer-close').click();
  // 2. Start m104, then move m105: two new rows first, naming S. Mukherjee.
  await page.getByTestId('start-m104').click();
  await expect(page.getByTestId('org-toast')).toBeVisible();
  await backend(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.get({ matchId: 'm105' });
    const base = Date.parse(m.ok ? m.data.scheduledAt : '');
    let moved = false;
    for (let k = 1; k <= 16 && !moved; k += 1) {
      const r = await mock.api.matches.move({ matchId: 'm105', scheduledAt: new Date(base + k * 15 * 60_000).toISOString(), court: 2 });
      moved = r.ok;
    }
    if (!moved) throw new Error('no free slot for m105');
  });
  await page.getByTestId('activity-open').click();
  const rows = drawer.getByTestId('activity-rows').locator('[data-testid^="audit-"]');
  await expect(rows.nth(0)).toContainText('m105. Moved');
  await expect(rows.nth(1)).toContainText('m104. Started');
  await expect(rows.nth(0)).toContainText('S. Mukherjee');
  // 3. Corrections only; a row opens its match control.
  await drawer.getByTestId('activity-filter-corrections').click();
  await expect(drawer.getByTestId('activity-rows-empty').or(drawer.getByTestId('activity-rows'))).toBeVisible();
  const texts = await drawer.locator('[data-testid^="audit-"]').allInnerTexts();
  for (const t of texts) expect(t).toContain('Result corrected');
  await drawer.getByTestId('activity-filter-moves').click();
  await drawer.locator('[data-testid^="audit-"]').first().click();
  await expect(page).toHaveURL(/\/organiser\/match\/m\d+$/);
  // 4. No edit or delete.
  await expect(page.getByRole('button', { name: /^(Edit|Delete)/ })).toHaveCount(0);
  expect(errors).toEqual([]);
});
