import { expect, test, type Page } from '@playwright/test';

import { LEAGUE, ownerLogin } from './_owner';
import { asOrganiser, backend, evidence, go, peek, start, watchErrors } from './_play';

const collected = (page: Page) =>
  peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.entries.getSummary({ tournamentId: LEAGUE });
    return r.ok ? r.data.money.collectedPaise : -1;
  });

async function payByNetBanking(page: Page) {
  await page.getByTestId('checkout-method').getByRole('radio', { name: 'Net banking' }).click();
  await page.getByTestId('bank-select-trigger').click();
  await page.getByRole('radio', { name: 'HDFC Bank' }).click();
  await page.getByTestId('bank-pay').click();
}

test('OWN-015 team fee payment with the Razorpay flow', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. The organiser adds "Test Team" with owner "Test Owner", 98765 00001; that owner logs in.
  await start(page, '/owner');
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.create({ tournamentId: LEAGUE, name: 'Test Team', owner: { name: 'Test Owner', mobile: '+919876500001' } });
    if (!r.ok) throw new Error(r.error.message);
  });
  await ownerLogin(page, '9876500001');
  // The account is named as the organiser registered the owner, not by the masked mobile.
  await page.getByTestId('owner-appbar').getByRole('button', { name: /^Account/ }).click();
  await expect(page.getByTestId('owner-account-name')).toHaveText('Test Owner');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('owner-account')).toHaveCount(0);
  // 2. The fee of ₹9,600 is due on /owner/payments, and /owner/tie says so.
  await expect(page.getByTestId('tie-fee')).toContainText('Your team fee of ₹9,600 is due.');
  await go(page, '/owner/payments');
  await expect(page.getByTestId('fee-amount')).toHaveText('₹9,600');
  await expect(page.getByTestId('fee-state')).toHaveText('Due');
  await evidence(page, info, 'OWN-015', 'due');
  const before = await collected(page);
  // 5. Negative: dismissing the checkout charges nothing; a failed payment keeps the fee due and offers a retry.
  await page.getByTestId('fee-pay').click();
  await expect(page.getByTestId('checkout-amount')).toHaveText('₹9,600');
  await page.getByTestId('checkout-close').click();
  await expect(page.getByTestId('checkout')).toHaveCount(0);
  await expect(page.getByTestId('fee-state')).toHaveText('Due');
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.payments.setNextOutcome('failed'));
  await page.getByTestId('fee-pay').click();
  await payByNetBanking(page);
  await expect(page.getByTestId('checkout-failed')).toBeVisible();
  await expect(page.getByTestId('checkout-retry')).toBeVisible();
  await evidence(page, info, 'OWN-015', 'failed');
  await page.getByTestId('checkout-close').click();
  await expect(page.getByTestId('fee-state')).toHaveText('Due');
  expect(await collected(page)).toBe(before);
  // 3. Pay by net banking, success: the fee reads paid, and the notice on /owner/tie is gone.
  await page.getByTestId('fee-pay').click();
  await payByNetBanking(page);
  await expect(page.getByTestId('checkout')).toHaveCount(0);
  await expect(page.getByTestId('fee-state')).toHaveText('Paid');
  // 6. Once paid, no pay control.
  await expect(page.getByTestId('fee-pay')).toHaveCount(0);
  await evidence(page, info, 'OWN-015', 'paid');
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-none')).toBeVisible();
  await expect(page.getByTestId('tie-fee')).toHaveCount(0);
  // 4. The organiser's Entries (Flexon Team League) shows ₹9,600 more collected.
  expect((await collected(page)) - before).toBe(960_000);
  expect(errors).toEqual([]);
});
