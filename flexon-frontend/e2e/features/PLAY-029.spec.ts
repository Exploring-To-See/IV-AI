import { expect, test } from '@playwright/test';

import { AARAV, TANVI, XD30, chooseCategory, diwaliForm, evidence, fillDetails, go, login, start, verifyStep, watchErrors } from './_play';

test('PLAY-029 entry step 4, partner', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 1. Step 4 Partner: a link to confirm, the place held for 48 hours.
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await fillDetails(page);
  await verifyStep(page);
  await expect(page.getByTestId('enter-step-title')).toHaveText('Partner');
  await expect(page.getByTestId('partner-hold')).toHaveText('They get a link to confirm. Your place is held for 48 hours.');
  // 4. No partner and the box not ticked: both fields ask; your own mobile is refused.
  await page.getByTestId('enter-continue').click();
  await expect(page.getByText('Give your partner’s name.')).toBeVisible();
  await expect(page.getByText('Give your partner’s 10-digit mobile.')).toBeVisible();
  await page.getByTestId('partner-name').locator('input').fill('Someone');
  await page.getByTestId('partner-mobile').locator('input').fill(AARAV.mobile);
  await page.getByTestId('enter-continue').click();
  await expect(page.getByText('Your partner needs their own mobile number.')).toBeVisible();
  await evidence(page, info, 'PLAY-029', 'errors');
  // 2. Tanvi Shah: step 5 names her.
  await page.getByTestId('partner-name').locator('input').fill(TANVI.name);
  await page.getByTestId('partner-mobile').locator('input').fill(TANVI.mobile);
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('pay-partner')).toContainText('Tanvi Shah');
  // 3. Back, "Find me a partner instead": the fields are not needed; the organiser pairs you.
  await page.getByTestId('enter-back').click();
  await page.getByTestId('partner-name').locator('input').fill('');
  await page.getByTestId('partner-mobile').locator('input').fill('');
  await page.getByTestId('partner-find').click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('pay-partner')).toContainText('The organiser will pair you');
  // 5. The organiser switches off partner requests: not offered on a fresh visit.
  await diwaliForm(page, (form) => {
    form.controls.allowsPartnerRequests = false;
  });
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await fillDetails(page);
  await verifyStep(page);
  await expect(page.getByTestId('partner-find')).toHaveCount(0);
  await evidence(page, info, 'PLAY-029', 'partner');
  expect(errors).toEqual([]);
});
