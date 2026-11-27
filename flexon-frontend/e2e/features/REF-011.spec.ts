import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, watchErrors } from './_play';

test('REF-011 the organiser opens the scorer from Today and match control', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Score on Court 1: /ref/court/1, with the way back to m101's control.
  await page.getByTestId('court-1').getByRole('button', { name: 'Score, Court 1' }).click();
  await expect(page).toHaveURL(/\/ref\/court\/1\?from=%2Forganiser%2Fmatch%2Fm101$/);
  await evidence(page, info, 'REF-011', 'scorer');
  // 3. Start match and score on m104: /ref/court/4 with the way back to m104.
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-start').click();
  await page.getByTestId('start-confirm').click();
  await expect(page).toHaveURL(/\/ref\/court\/4\?from=%2Forganiser%2Fmatch%2Fm104$/);
  // Score this match on a live match: its court's scorer.
  await open(page, '/organiser/match/m102');
  await page.getByTestId('action-score').click();
  await expect(page).toHaveURL(/\/ref\/court\/2\?from=%2Forganiser%2Fmatch%2Fm102$/);
  expect(errors).toEqual([]);
});
