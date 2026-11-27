import { expect, test } from '@playwright/test';

import { cont, expectStep, input, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-018 form builder: own questions, short answer or a pick from a list', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  await typeAndDetails(page, await winterOpen(page));
  for (let i = 0; i < 3; i += 1) await cont(page);
  await expectStep(page, 5);
  // 5. An empty question, and a list with fewer than two options, are refused.
  await page.getByTestId('question-open').click();
  await page.getByTestId('question-add').click();
  await expect(page.getByTestId('question-label')).toContainText('Write the question.');
  await seg(page, 'question-type', 'Pick from a list');
  await input(page, 'question-label').fill('Preferred playing time');
  await input(page, 'question-option-0').fill('Morning');
  await page.getByTestId('question-add').click();
  await expect(page.getByTestId('question-options-error')).toHaveText('A list needs at least two options.');
  await evidence(page, info, 'ORG-018', 'sheet');
  // 2. With Morning and Evening it is added with both options.
  await input(page, 'question-option-1').fill('Evening');
  await page.getByTestId('question-add').click();
  await expect(page.getByTestId('questions')).toContainText('Pick from: Morning, Evening');
  // 1. "Which club do you train at?" as a short answer.
  await page.getByTestId('question-open').click();
  await input(page, 'question-label').fill('Which club do you train at?');
  await page.getByTestId('question-add').click();
  await expect(page.getByTestId('questions')).toContainText('Which club do you train at?');
  await expect(page.getByTestId('questions')).toContainText('Your question. Short answer');
  // 3. The preview shows both, the second as a choice.
  await page.getByTestId('preview-open').click();
  const preview = page.getByTestId('form-preview');
  await expect(preview).toContainText('Which club do you train at?');
  await expect(preview.getByRole('button', { name: 'Morning' })).toBeVisible();
  await expect(preview.getByRole('button', { name: 'Evening' })).toBeVisible();
  await evidence(page, info, 'ORG-018', 'preview');
  await preview.getByRole('button', { name: 'Close' }).first().click();
  // 4. Remove the first question: gone from the list and the preview.
  await page.getByRole('button', { name: 'Remove Preferred playing time' }).click();
  await expect(page.getByTestId('questions')).not.toContainText('Preferred playing time');
  await page.getByTestId('preview-open').click();
  await expect(preview).not.toContainText('Morning');
  expect(errors).toEqual([]);
});
