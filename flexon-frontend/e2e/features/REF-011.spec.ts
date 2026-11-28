import { expect, test, type Page } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, watchErrors } from './_play';

/** The organiser closes the scorer through its menu. */
async function closeScorer(page: Page): Promise<void> {
  await page.getByTestId('ref-menu').click();
  await page.getByTestId('ref-close-scorer').click();
}

test('REF-011 the organiser opens the scorer from Today and match control, and returns there on close', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Score on Court 1: /ref/court/1 shows m101, with the way back to m101's control.
  await page.getByTestId('court-1').getByRole('button', { name: 'Score, Court 1' }).click();
  await expect(page).toHaveURL(/\/ref\/court\/1\?from=%2Forganiser%2Fmatch%2Fm101$/);
  await expect(page.getByTestId('ref-scorer')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId('ref-title')).toContainText('Court 1');
  await evidence(page, info, 'REF-011', 'scorer');
  // 2. Close the scorer: back on m101's match control.
  await closeScorer(page);
  await expect(page).toHaveURL(/\/organiser\/match\/m101$/);
  // 3. Start match and score on m104: /ref/court/4, m104 live, and closing returns to m104's control.
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-start').click();
  await page.getByTestId('start-confirm').click();
  await expect(page).toHaveURL(/\/ref\/court\/4\?from=%2Forganiser%2Fmatch%2Fm104$/);
  await expect(page.getByTestId('ref-check')).toBeVisible({ timeout: 15_000 });
  await evidence(page, info, 'REF-011', 'started');
  await closeScorer(page);
  await expect(page).toHaveURL(/\/organiser\/match\/m104$/);
  // 4. Score this match on another live match: its court's scorer, and back to it.
  await open(page, '/organiser/match/m102');
  await page.getByTestId('action-score').click();
  await expect(page).toHaveURL(/\/ref\/court\/2\?from=%2Forganiser%2Fmatch%2Fm102$/);
  await expect(page.getByTestId('ref-scorer')).toBeVisible({ timeout: 15_000 });
  await closeScorer(page);
  await expect(page).toHaveURL(/\/organiser\/match\/m102$/);
  expect(errors).toEqual([]);
});
