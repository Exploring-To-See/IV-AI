import { expect, test } from '@playwright/test';

import { asOrganiserDo, evidence, go, openTab, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-038 Draw tab: Edit matchups by tapping two entries to swap them', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'draw');
  await asOrganiserDo(page, [(api) => api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: true }), (api) => api.draw.generate({ categoryId: 'diwali-md35', groupCount: 2, qualifiersPerGroup: 2 })]);
  await openTab(page, 'diwali', 'draw');
  const cell = (g: number, i: number) => page.getByTestId(`draw-cell-${g}-${i}`);
  await expect(cell(0, 0)).toBeVisible();
  const [a0, b0, a1, a2] = [await cell(0, 0).innerText(), await cell(1, 0).innerText(), await cell(0, 1).innerText(), await cell(0, 2).innerText()];

  await page.getByTestId('draw-edit').click();
  await expect(page.getByTestId('draw-swap-hint')).toContainText('Tap one entry, then another');
  await page.getByTestId('draw-pick-0-0').click();
  await expect(page.getByTestId('draw-swap-hint')).toContainText(`${a0} chosen`);
  await evidence(page, info, 'ORG-038', 'editing', { full: true });
  await page.getByTestId('draw-pick-1-0').click();
  await expect(page.getByTestId('run-notice')).toContainText(`Swapped ${a0} and ${b0}`);
  await expect(cell(0, 0)).toHaveText(b0);
  await expect(cell(1, 0)).toHaveText(a0);

  // Inside one group.
  await page.getByTestId('draw-pick-0-1').click();
  await page.getByTestId('draw-pick-0-2').click();
  await expect(cell(0, 1)).toHaveText(a2);
  await expect(cell(0, 2)).toHaveText(a1);

  // The same entry twice swaps nothing.
  await page.getByTestId('draw-pick-0-1').click();
  await page.getByTestId('draw-pick-0-1').click();
  await expect(page.getByTestId('run-notice')).toContainText('the same entry');
  await expect(cell(0, 1)).toHaveText(a2);

  await page.getByTestId('draw-edit').click();
  await go(page, '/play');
  await openTab(page, 'diwali', 'draw');
  await expect(cell(0, 0)).toHaveText(b0);
  await expect(cell(0, 1)).toHaveText(a2);
  await evidence(page, info, 'ORG-038', 'kept', { full: true });

  await page.getByTestId('draw-confirm').click();
  await expect(page.getByTestId('draw-status')).toHaveText('Confirmed and in use');
  await expect(page.getByTestId('draw-edit')).toHaveCount(0);
  await expect(page.getByTestId('draw-generate')).toHaveCount(0);
  expect(errors).toEqual([]);
});
