import { expect, test, type Page } from '@playwright/test';

import { cont, expectStep, fillDate, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

const checked = (page: Page, id: string, name: string) => expect(page.getByTestId(id).getByRole('radio', { name, exact: true })).toHaveAttribute('aria-checked', 'true');

test('ORG-016 wizard step 4: stage, groups, scoring, category override, tie-break note', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page, 'Winter Open Rules');
  await typeAndDetails(page, t);
  await cont(page);
  await cont(page);
  await expectStep(page, 4);
  // 1. Doubles presets.
  await checked(page, 'format-stage', 'Groups, then knockout');
  await checked(page, 'format-groups', '2');
  await checked(page, 'format-top', '2');
  await checked(page, 'format-scoring', 'Side-out');
  await checked(page, 'format-target', '11');
  await checked(page, 'format-bestof', '3');
  await checked(page, 'format-length', '30 min');
  await checked(page, 'format-points', '2');
  // 5. The tie-break note (D-21) and win by 2.
  await expect(page.getByTestId('format-tiebreak')).toContainText('head to head among all tied teams');
  await expect(page.getByTestId('format-tiebreak')).toContainText('Game difference is not used');
  await expect(page.getByTestId('format-tiebreak')).toContainText('won by 2');
  await evidence(page, info, 'ORG-016', 'format', { full: true });
  // 6. Knockout: no groups or qualifiers.
  await seg(page, 'format-stage', 'Knockout');
  await expect(page.getByTestId('format-groups-row')).toHaveCount(0);
  await seg(page, 'format-stage', 'Groups, then knockout');
  // 4. Mixed doubles plays rally to 15: Review shows it for Mixed doubles only.
  await page.getByTestId('override-xd-on').click();
  await seg(page, 'override-xd-scoring', 'Rally');
  await seg(page, 'override-xd-target', '15');
  await seg(page, 'override-xd-bestof', '1');
  await cont(page);
  await fillDate(page, 'controls-closes', t.closesOn);
  await cont(page);
  await expectStep(page, 6);
  await expect(page.getByTestId('review-format')).toContainText('Best of 3 to 11, side-out scoring');
  await expect(page.getByTestId('review-format')).toContainText('Mixed doubles: 1 game to 15, rally scoring');
  await expect(page.getByTestId('review-format')).not.toContainText("Men's doubles: 1 game");
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-open-rules/);
  await go(page, '/play/t/winter-open-rules?tab=rules');
  await expect(page.getByTestId('tab-rules')).toContainText('Mixed doubles');
  // 2. Singles: rally, games to 15, best of 1 (C-18). 3. League: round robin, or round robin then playoffs.
  await go(page, '/organiser/new');
  await page.getByTestId('type-singles').click();
  await cont(page);
  await fillDate(page, 'details-starts', t.startsOn);
  await fillDate(page, 'details-ends', t.endsOn);
  await page.getByTestId('details-name').locator('input').fill('Singles Cup');
  await cont(page);
  await cont(page);
  await checked(page, 'format-scoring', 'Rally');
  await checked(page, 'format-target', '15');
  await checked(page, 'format-bestof', '1');
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('type-league').click();
  await cont(page);
  await cont(page);
  await cont(page);
  const stages = page.getByTestId('format-stage').getByRole('radio');
  await expect(stages).toHaveText(['Round robin', 'Round robin, then playoffs']);
  expect(errors).toEqual([]);
});
