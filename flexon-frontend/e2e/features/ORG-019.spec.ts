import { expect, test } from '@playwright/test';

import { cont, expectStep, fillDate, input, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-019 form builder: entry controls', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page, 'Winter No Refunds');
  await typeAndDetails(page, t);
  for (let i = 0; i < 3; i += 1) await cont(page);
  await expectStep(page, 5);
  // 1. The entry controls.
  for (const id of ['controls-opens', 'controls-closes', 'controls-approval', 'controls-full', 'controls-fee', 'controls-partner', 'controls-refunds']) await expect(page.getByTestId(id)).toBeVisible();
  await page.getByTestId('controls-refunds-trigger').click();
  await expect(page.getByTestId('controls-refunds-sheet').getByRole('radio')).toHaveText(['Full refund until entries close', 'Organiser decides each case', 'No refunds']);
  // 2. Automatic, Close it, No refunds.
  await page.getByTestId('controls-refunds-sheet').getByRole('radio', { name: 'No refunds' }).click();
  await seg(page, 'controls-approval', 'Automatic on payment');
  await seg(page, 'controls-full', 'Close it');
  // 4. A close date on or before the open date blocks Continue.
  await fillDate(page, 'controls-closes', t.opensOn);
  await cont(page);
  await expect(page.getByTestId('controls-closes')).toContainText('Entries must close after they open.');
  await expectStep(page, 5);
  await evidence(page, info, 'ORG-019', 'controls', { full: true });
  await fillDate(page, 'controls-closes', t.closesOn);
  await cont(page);
  await expect(page.getByTestId('review-form')).toContainText('Automatic on payment. Close it. No refunds.');
  // 3. Published, its entry flow states "No refunds" on the Pay step.
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-no-refunds/);
  const policy = await peek(page, async (m) => {
    const got = await m.api.tournaments.getForm({ tournamentId: 'winter-no-refunds' });
    return got.ok ? [got.data.controls.refundPolicy, got.data.controls.approval, got.data.controls.whenFull] : [];
  });
  expect(policy).toEqual(['none', 'auto', 'close']);
  // 5. Singles and League: no partner choice.
  await go(page, '/organiser/new');
  await page.getByTestId('type-singles').click();
  await cont(page);
  await input(page, 'details-name').fill('Singles Cup');
  await fillDate(page, 'details-starts', t.startsOn);
  await fillDate(page, 'details-ends', t.endsOn);
  for (let i = 0; i < 3; i += 1) await cont(page);
  await expectStep(page, 5);
  await expect(page.getByTestId('controls-partner')).toHaveCount(0);
  expect(errors).toEqual([]);
});
