import { expect, test } from '@playwright/test';

import { cont, expectStep, fillDate, input, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-014 wizard step 3: categories with limit and fee, add, rename, remove', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page);
  await typeAndDetails(page, t);
  await cont(page);
  await expectStep(page, 3);
  // 1. Men's 24, Women's 16, Mixed 24, each ₹1,400, each with on or off, limit and fee.
  for (const [key, name, limit] of [['md', "Men's doubles", '24'], ['wd', "Women's doubles", '16'], ['xd', 'Mixed doubles', '24']] as const) {
    await expect(page.getByTestId(`cat-${key}`)).toContainText(name);
    await expect(input(page, `cat-${key}-limit`)).toHaveValue(limit);
    await expect(input(page, `cat-${key}-fee`)).toHaveValue('1400');
    await expect(page.getByTestId(`cat-${key}-on`)).toBeVisible();
  }
  await evidence(page, info, 'ORG-014', 'categories', { full: true });
  // 6. In the add sheet an empty name and a limit of 0 are refused.
  await page.getByTestId('category-add').click();
  await input(page, 'category-limit').fill('0');
  await page.getByTestId('category-save').click();
  await expect(page.getByTestId('category-name')).toContainText('Give the category a name.');
  await expect(page.getByTestId('category-limit')).toContainText('The limit must be at least 1.');
  await evidence(page, info, 'ORG-014', 'add-errors');
  // 2. Add "Men's doubles 4.0": listed with the first category's fee.
  await input(page, 'category-name').fill("Men's doubles 4.0");
  await input(page, 'category-limit').fill('16');
  await page.getByTestId('category-save').click();
  const added = page.locator('[data-testid^="cat-add-"][data-testid$="-on"]');
  await expect(added).toContainText("Men's doubles 4.0");
  const key = ((await added.getAttribute('data-testid')) ?? '').replace(/^cat-/, '').replace(/-on$/, '');
  await expect(input(page, `cat-${key}-fee`)).toHaveValue('1400');
  // 3. Rename to "Men's doubles 4.0+", then remove.
  await page.getByTestId(`cat-${key}-rename`).click();
  await input(page, 'category-name').fill("Men's doubles 4.0+");
  await page.getByTestId('category-save').click();
  await expect(page.getByTestId(`cat-${key}`)).toContainText("Men's doubles 4.0+");
  await page.getByTestId(`cat-${key}-remove`).click();
  await expect(page.getByTestId(`cat-${key}`)).toHaveCount(0);
  // 5. Every category off: "Pick at least one category."
  for (const k of ['md', 'wd', 'xd']) await page.getByTestId(`cat-${k}-on`).click();
  await cont(page);
  await expect(page.getByTestId('categories-error')).toHaveText('Pick at least one category.');
  await expectStep(page, 3);
  for (const k of ['md', 'wd', 'xd']) await page.getByTestId(`cat-${k}-on`).click();
  // 4. Women's doubles 12 pairs and ₹1,200: Review shows them.
  await input(page, 'cat-wd-limit').fill('12');
  await input(page, 'cat-wd-fee').fill('1200');
  await cont(page);
  await cont(page);
  await fillDate(page, 'controls-closes', t.closesOn);
  await cont(page);
  await expectStep(page, 6);
  await expect(page.getByTestId('review-categories')).toContainText("Women's doubles, 12 pairs, ₹1,200");
  await expect(page.getByTestId('review-categories')).toContainText("Men's doubles, 24 pairs, ₹1,400");
  expect(errors).toEqual([]);
});
