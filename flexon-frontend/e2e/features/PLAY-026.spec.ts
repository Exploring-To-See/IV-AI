import { expect, test } from '@playwright/test';

import { MD35, XD30, evidence, go, login, peek, start, watchErrors } from './_play';

test('PLAY-026 entry step 1, category', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 1. Step 1 of 5: four categories with places and ₹1,400.
  await go(page, '/play/enter/diwali');
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 1 of 5');
  const places: [string, string][] = [
    [MD35, '18 of 20'],
    ['diwali-wd35', '14 of 20'],
    ['diwali-xdo', '11 of 20'],
    [XD30, '7 of 20'],
  ];
  for (const [id, text] of places) {
    await expect(page.getByTestId(`category-places-${id}`)).toHaveText(text);
    await expect(page.getByTestId(`category-${id}`)).toContainText('₹1,400');
  }
  await evidence(page, info, 'PLAY-026', 'category');
  // 3. Continue with nothing chosen is refused.
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('category-error')).toHaveText('Choose a category to continue.');
  // 4. Men's doubles 3.5, where Aarav already has an entry: a duplicate.
  await page.getByTestId(`category-${MD35}`).click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('category-error')).toHaveText('You already have an entry in this category.');
  // 2. Mixed doubles 3.0: step 2 of 5.
  await page.getByTestId(`category-${XD30}`).click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 2 of 5');
  // 6. Cancel returns to /play/t/diwali and nothing was made.
  const before = await peek(page, async (m) => (await m.controls.snapshot.export()).db.entries.length);
  await page.getByTestId('enter-cancel').click();
  await expect(page).toHaveURL(/\/play\/t\/diwali$/);
  expect(await peek(page, async (m) => (await m.controls.snapshot.export()).db.entries.length)).toBe(before);
  // 5. Kolkata Open: entries closed, no steps.
  await go(page, '/play/enter/kol26');
  await expect(page.getByTestId('enter-closed')).toContainText('Entries are closed');
  await expect(page.getByTestId('enter-steps')).toHaveCount(0);
  await evidence(page, info, 'PLAY-026', 'closed');
  expect(errors).toEqual([]);
});
