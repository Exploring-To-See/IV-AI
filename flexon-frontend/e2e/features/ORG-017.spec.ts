import { expect, test } from '@playwright/test';

import { cont, expectStep, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-017 form builder: Required, Optional, Not asked; locked fields always required', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  await typeAndDetails(page, await winterOpen(page));
  await cont(page);
  await cont(page);
  await cont(page);
  await expectStep(page, 5);
  // 1. The optional fields, each with Required, Optional or Not asked.
  for (const key of ['email', 'dob', 'gender', 'dupr', 'tshirt', 'club', 'emergency', 'photo']) {
    await expect(page.getByTestId(`field-${key}-state`).getByRole('radio')).toHaveText(['Required', 'Optional', 'Not asked']);
  }
  // 2, 5. Name, mobile, partner and rules: "Always required", no control to switch them.
  for (const key of ['name', 'mobile', 'partner', 'rules']) {
    await expect(page.getByTestId(`field-${key}-locked`)).toHaveText('Always required');
    await expect(page.getByTestId(`field-${key}-state`)).toHaveCount(0);
  }
  // 3. T-shirt Required, DUPR Not asked: the preview follows.
  await seg(page, 'field-tshirt-state', 'Required');
  await seg(page, 'field-dupr-state', 'Not asked');
  await evidence(page, info, 'ORG-017', 'fields', { full: true });
  await page.getByTestId('preview-open').click();
  await expect(page.getByTestId('preview-field-tshirt')).toContainText('T-shirt size');
  await expect(page.getByTestId('preview-field-tshirt')).not.toContainText('(optional)');
  await expect(page.getByTestId('preview-field-dupr')).toHaveCount(0);
  await page.getByTestId('form-preview').getByRole('button', { name: 'Close' }).first().click();
  // 4. League: team name, team owner (always required) and the player list.
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('type-league').click();
  await cont(page);
  await cont(page);
  await cont(page);
  await cont(page);
  await expectStep(page, 5);
  await expect(page.getByTestId('field-team-locked')).toHaveText('Always required');
  await expect(page.getByTestId('field-owner-locked')).toHaveText('Always required');
  await expect(page.getByTestId('field-roster-state')).toBeVisible();
  expect(errors).toEqual([]);
});
