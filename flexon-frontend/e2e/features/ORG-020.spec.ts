import { expect, test } from '@playwright/test';

import { cont, expectStep, input, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-020 entry form preview sheet', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  await typeAndDetails(page, await winterOpen(page));
  for (let i = 0; i < 3; i += 1) await cont(page);
  await expectStep(page, 5);
  // 1. Every field that is asked, optional ones marked.
  await page.getByTestId('preview-open').click();
  const preview = page.getByTestId('form-preview');
  await expect(preview).toContainText('Entry form preview');
  await expect(page.getByTestId('preview-field-email')).toBeVisible();
  await expect(page.getByTestId('preview-field-dob')).toContainText('Date of birth (optional)');
  await expect(page.getByTestId('preview-field-club')).toHaveCount(0);
  // 3. It ends with Pay at the first category's fee, disabled.
  await expect(page.getByTestId('preview-pay')).toHaveText('Pay ₹1,400');
  await expect(page.getByTestId('preview-pay')).toBeDisabled();
  // 4. Typing is not kept; closing returns to step 5 unchanged.
  await input(page, 'preview-field-email').fill('someone@example.com');
  await evidence(page, info, 'ORG-020', 'preview');
  await preview.getByRole('button', { name: 'Close' }).first().click();
  await expectStep(page, 5);
  // 2. Email Not asked: gone from the preview.
  await seg(page, 'field-email-state', 'Not asked');
  await page.getByTestId('preview-open').click();
  await expect(page.getByTestId('preview-field-email')).toHaveCount(0);
  await expect(page.getByTestId('preview-field-dob').locator('input')).toHaveValue('');
  expect(errors).toEqual([]);
});
