import { expect, test } from '@playwright/test';

import { ownerLogin, setTime } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

const chipNames = (page: import('@playwright/test').Page, block: string) => page.getByTestId(`lineup-block-${block}`).getByRole('button');

test('OWN-007 pick lineup: two players per tie match, with a counter', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  // 1. Pick lineup: /owner/lineup, one block for each tie match.
  await page.getByTestId('tie-pick-lineup').click();
  await expect(page).toHaveURL(/\/owner\/lineup$/);
  for (const block of ['md', 'wd', 'xd']) await expect(page.getByTestId(`lineup-block-${block}`)).toBeVisible();
  await expect(page.getByTestId('lineup-block-md')).toContainText("Men's doubles");
  await expect(page.getByTestId('lineup-block-wd')).toContainText("Women's doubles");
  await expect(page.getByTestId('lineup-block-xd')).toContainText('Mixed doubles');
  // 2. Who each match offers.
  await expect(chipNames(page, 'md')).toHaveText(['Aarav Sen', 'Kabir Mehta', 'Aditya Jain', 'Neel Banerjee'].map((n) => new RegExp(n)));
  await expect(chipNames(page, 'wd')).toHaveText(['Ananya Bose', 'Ishita Roy', 'Kavya Pillai', 'Pooja Gupta'].map((n) => new RegExp(n)));
  await expect(chipNames(page, 'xd')).toHaveCount(8);
  // 3. Aarav Sen and Kabir Mehta: 2 of 2.
  await page.getByTestId('pick-md-as').click();
  await page.getByTestId('pick-md-km').click();
  await expect(page.getByTestId('lineup-count-md')).toHaveText('2 of 2');
  // Submit waits until every match has its picks; the dock says how many are left.
  await expect(page.getByTestId('lineup-left')).toHaveText('4 picks to go');
  await expect(page.getByTestId('lineup-submit')).toBeDisabled();
  await evidence(page, info, 'OWN-007', 'picking');
  // 4. Negative: a third player does not raise the count.
  await page.getByTestId('pick-md-aj').click();
  await expect(page.getByTestId('lineup-count-md')).toHaveText('2 of 2');
  await expect(page.getByTestId('pick-md-aj')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByTestId('lineup-error-md')).toContainText("Men's doubles has 2 players");
  // 5. Back returns to /owner/tie with nothing submitted.
  await page.getByTestId('lineup-back').click();
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-pick')).toBeVisible();
  // 6. Negative: at 12:10 PM /owner/lineup cannot be used and says when the window opens.
  await setTime(page, '12:10:00');
  await go(page, '/owner/lineup');
  await expect(page.getByTestId('lineup-closed')).toContainText('The lineup window opens at 2:30 PM');
  await expect(page.getByTestId('pick-md-as')).toBeDisabled();
  await expect(page.getByTestId('lineup-submit')).toBeDisabled();
  await evidence(page, info, 'OWN-007', 'not-open');
  expect(errors).toEqual([]);
});
