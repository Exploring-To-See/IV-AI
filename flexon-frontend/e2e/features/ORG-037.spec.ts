import { expect, test } from '@playwright/test';

import { evidence, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-037 Draw tab: groups and qualifiers, Generate draw, Generate again', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'draw');
  await expect(page.getByTestId('draw-gate')).toContainText('The draw opens once entries close');
  await expect(page.getByTestId('draw-generate')).toBeDisabled();
  await evidence(page, info, 'ORG-037', 'gate');

  await page.getByTestId('close-entries').click();
  await expect(page.getByTestId('draw-gate')).toHaveCount(0);
  await page.getByTestId('run-cat-diwali-md35').click();
  await page.getByTestId('draw-groups-seg').getByRole('radio', { name: '2 groups' }).click();
  await page.getByTestId('draw-through-seg').getByRole('radio', { name: 'Top 2' }).click();
  await page.getByTestId('draw-generate').click();
  const a = page.getByTestId('draw-group-0');
  const b = page.getByTestId('draw-group-1');
  await expect(a.getByRole('listitem')).toHaveCount(9);
  await expect(b.getByRole('listitem')).toHaveCount(9);
  for (const s of [1, 4]) await expect(a.getByRole('listitem', { name: new RegExp(`Seed ${s}(,|$)`) })).toHaveCount(1);
  for (const s of [2, 3]) await expect(b.getByRole('listitem', { name: new RegExp(`Seed ${s}(,|$)`) })).toHaveCount(1);
  await evidence(page, info, 'ORG-037', 'two-groups', { full: true });

  await page.getByTestId('draw-groups-seg').getByRole('radio', { name: '4 groups' }).click();
  await page.getByTestId('draw-generate').click();
  await expect(page.getByTestId('draw-group-3')).toBeVisible();
  const sizes = [];
  for (let g = 0; g < 4; g++) sizes.push(await page.getByTestId(`draw-group-${g}`).getByRole('listitem').count());
  expect(sizes).toEqual([5, 5, 4, 4]);

  await page.getByTestId('draw-through-seg').getByRole('radio', { name: 'Top 1' }).click();
  await page.getByTestId('draw-generate').click();
  await expect(page.getByTestId('run-notice')).toContainText('Draw made: 4 groups');
  for (let g = 0; g < 4; g++) await expect(page.getByTestId(`draw-group-${g}`).getByRole('listitem', { name: /Goes through/ })).toHaveCount(1);
  await evidence(page, info, 'ORG-037', 'four-groups', { full: true });

  await page.getByTestId('run-cat-diwali-wd35').click();
  await expect(page.getByTestId('draw-empty')).toBeVisible();
  await page.getByTestId('run-cat-diwali-md35').click();
  await expect(page.getByTestId('draw-group-3')).toBeVisible();

  // Negative: fewer than two confirmed entries.
  await page.getByTestId('run-cat-diwali-xd30').click();
  await page.getByTestId('draw-groups-seg').getByRole('radio', { name: '4 groups' }).click();
  await page.getByTestId('draw-generate').click();
  await expect(page.getByTestId('draw-error')).toContainText('not enough entries');
  expect(errors).toEqual([]);
});
