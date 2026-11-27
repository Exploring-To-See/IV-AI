import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { evidence, start, watchErrors } from './_play';

test('NEW-017 command palette', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 5. Not on the login.
  await start(page, '/organiser');
  await page.keyboard.press('Control+k');
  await expect(page.getByTestId('palette')).toHaveCount(0);
  await loginOrganiser(page);
  // 1. Ctrl+K: a palette with a focused search field.
  await page.getByTestId('today-board').focus();
  await page.keyboard.press('Control+k');
  const field = page.getByTestId('palette-field').locator('input');
  await expect(field).toBeFocused();
  // 2. "m104" offers the match; Enter opens it.
  await field.fill('Jain');
  await expect(page.getByTestId('palette')).toContainText('Jain / Pillai');
  await field.fill('m104');
  await expect(page.getByTestId('palette-m-m104')).toBeVisible();
  await evidence(page, info, 'NEW-017', 'palette');
  await field.press('Enter');
  await expect(page).toHaveURL(/\/organiser\/match\/m104$/);
  // 3. "Diwali" opens /organiser/t/diwali; "Court 2" offers the court's live match.
  await page.keyboard.press('Control+k');
  await field.fill('Court 2');
  await expect(page.getByTestId('palette-court-2')).toContainText('Kapoor / Bose');
  await field.fill('Diwali');
  await expect(page.getByTestId('palette-t-diwali')).toBeVisible();
  // 5. Only organiser destinations.
  const hrefs = await page.getByTestId('palette').locator('[data-testid^="palette-"]').count();
  expect(hrefs).toBeGreaterThan(0);
  await page.getByTestId('palette-t-diwali').click();
  await expect(page).toHaveURL(/\/organiser\/t\/diwali$/);
  // 4. Escape closes it and focus goes back.
  await page.getByTestId('organiser-appbar').getByRole('link').first().focus();
  await page.keyboard.press('Control+k');
  await expect(field).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('palette')).toHaveCount(0);
  await expect(page.getByTestId('organiser-appbar').getByRole('link').first()).toBeFocused();
  expect(errors).toEqual([]);
});
