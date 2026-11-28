import { expect, test } from '@playwright/test';

import { cont, expectStep, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-077 category eligibility: who may enter (gender); rating and age need a contract change', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  await typeAndDetails(page, await winterOpen(page));
  await cont(page);
  await expectStep(page, 3);
  // 1 (part). Gender: men, women, mixed pair, open.
  await expect(page.getByTestId('cat-xd-who').getByRole('radio')).toHaveText(['Men', 'Women', 'Mixed pair', 'Open']);
  await expect(page.getByTestId('cat-xd-who').getByRole('radio', { name: 'Mixed pair' })).toHaveAttribute('aria-checked', 'true');
  await seg(page, 'cat-md-who', 'Open');
  await expect(page.getByTestId('cat-md-who').getByRole('radio', { name: 'Open' })).toHaveAttribute('aria-checked', 'true');
  // The rating ceiling and the age group are not in the category contract yet: the step says so.
  await expect(page.getByTestId('step-categories')).toContainText('Rating ceilings and age groups need a change to the data first.');
  await evidence(page, info, 'ORG-077', 'eligibility');
  expect(errors).toEqual([]);
});
