import { expect, test } from '@playwright/test';

import { cont, expectStep, input, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-012 wizard shell: six steps, Back and Continue, checks, the draft survives a reload', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const before = await peek(page, async (m) => (await m.controls.snapshot.export()).db.tournaments.length);
  // 1. Six steps; step 1 of 6.
  await go(page, '/organiser/new');
  await expect(page.getByTestId('wizard-steps')).toHaveAccessibleName('Step 1 of 6');
  for (const name of ['Type', 'Details', 'Categories', 'Format and scoring', 'Registration form', 'Review']) {
    await expect(page.getByTestId('wizard-steps').getByText(name, { exact: true })).toBeVisible();
  }
  await expectStep(page, 1);
  await evidence(page, info, 'ORG-012', 'step1');
  // 2. Continue to step 2 and back: the type is still chosen.
  await page.getByTestId('type-league').click();
  await cont(page);
  await expectStep(page, 2);
  await page.getByTestId('wizard-back').click();
  await expect(page.getByTestId('type-league')).toHaveAttribute('aria-checked', 'true');
  await page.getByTestId('type-doubles').click();
  // 3. Step 2 with no name: refused, the step stays.
  await cont(page);
  await cont(page);
  await expect(page.getByTestId('details-name')).toContainText('Give the tournament a name.');
  await expectStep(page, 2);
  await evidence(page, info, 'ORG-012', 'name-error');
  // 5. Reload on step 3: the flow resumes with the values entered so far.
  const t = await winterOpen(page);
  await page.getByTestId('wizard-back').click();
  await typeAndDetails(page, t);
  await cont(page);
  await expectStep(page, 3);
  await go(page, '/organiser/new');
  await expectStep(page, 3);
  await expect(page.getByTestId('wizard-resumed')).toBeVisible();
  await page.getByTestId('wizard-back').click();
  await expect(input(page, 'details-name')).toHaveValue('Winter Open');
  // 4. Leave the flow: nothing was published.
  await go(page, '/organiser/tournaments?show=upcoming');
  await expect(page.getByTestId('tournaments-upcoming')).not.toContainText('Winter Open');
  expect(await peek(page, async (m) => (await m.controls.snapshot.export()).db.tournaments.length)).toBe(before);
  expect(errors).toEqual([]);
});
