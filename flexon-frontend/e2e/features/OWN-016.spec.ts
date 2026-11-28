import { expect, test } from '@playwright/test';

import { KABIR, SLS, ownerLogin, ownerLogout } from './_owner';
import { asOrganiser, evidence, go, peek, start, watchErrors } from './_play';

test('OWN-016 receipts and the GST invoice for the team fee', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  const payment = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const team = await api.teams.get({ teamId: SLS });
    const list = await api.payments.list({ tournamentId: 'league1', limit: 100 });
    const entryId = team.ok ? team.data.entryId : '';
    return list.ok ? list.data.items.find((p) => p.entryId === entryId) : undefined;
  });
  if (!payment) throw new Error('no team fee payment in the seed');
  // 1. The receipt for the team fee of ₹9,600 with its date and method.
  await go(page, '/owner/payments');
  await expect(page.getByTestId(`receipt-amount-${payment.id}`)).toHaveText('₹9,600');
  await expect(page.getByTestId(`receipt-line-${payment.id}`)).toHaveText(/^\d{1,2} [A-Z][a-z]{2} \d{4}, (UPI|Card|Net banking)$/);
  await evidence(page, info, 'OWN-016', 'payments');
  // 2. The receipt: number, Flexon Team League 2026, the team's fee and ₹9,600.
  await page.getByTestId(`receipt-open-${payment.id}`).click();
  const receipt = page.getByTestId('receipt-sheet');
  await expect(page.getByTestId('receipt-number')).toContainText(payment.receiptNumber);
  await expect(receipt).toContainText('Flexon Team League 2026');
  await expect(receipt).toContainText('Team league');
  await expect(page.getByTestId('receipt-team')).toContainText('Salt Lake Smashers');
  await expect(page.getByTestId('receipt-paid-by')).toContainText('Aarav Sen');
  await expect(page.getByTestId('receipt-total')).toContainText('₹9,600');
  await evidence(page, info, 'OWN-016', 'receipt');
  await page.keyboard.press('Escape');
  // 3. The GST invoice: number, supplier Flexon Ventures, lines that add up to ₹9,600.
  await page.getByTestId(`invoice-open-${payment.id}`).click();
  await expect(page.getByTestId('invoice-number')).toContainText(payment.invoiceNumber);
  await expect(page.getByTestId('invoice-supplier')).toContainText('Flexon Ventures');
  await expect(page.getByTestId('invoice-total')).toContainText('₹9,600');
  await page.keyboard.press('Escape');
  // 4. Negative: New Town Dinks' owner opening Salt Lake Smashers' receipt URL is refused.
  await ownerLogout(page);
  await ownerLogin(page, KABIR);
  await go(page, `/owner/payments?receipt=${payment.id}`);
  await expect(page.getByTestId('receipt-refused')).toBeVisible();
  await expect(page.getByTestId('receipt-number')).toHaveCount(0);
  expect(errors).toEqual([]);
});
