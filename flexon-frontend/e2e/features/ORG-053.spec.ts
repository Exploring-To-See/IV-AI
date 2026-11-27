import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, watchErrors } from './_play';

test('ORG-053 payments setup', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/setup/payments');
  // 1. Razorpay, Flexon Ventures, 2% + GST, invoices with each payment, refunds from Entries.
  await expect(page.getByTestId('payments-gateway')).toContainText('Razorpay');
  await expect(page.getByTestId('payments-account')).toContainText('Flexon Ventures');
  await expect(page.getByTestId('payments-fee')).toContainText('2% + GST a payment');
  await expect(page.getByTestId('payments-invoices')).toContainText('Sent with each payment');
  await expect(page.getByTestId('payments-refunds').first()).toContainText('Made from Entries');
  // 3. Demo mode.
  await expect(page.getByTestId('payments-mode')).toContainText('demo mode');
  await evidence(page, info, 'ORG-053', 'payments');
  // 4. No key, secret or account number in the page.
  const html = await page.content();
  expect(html).not.toMatch(/rzp_(test|live)_|key_secret|account number/i);
  // 2. The link opens Entries on Refunds.
  await page.getByRole('button', { name: 'Open refunds' }).click();
  await expect(page).toHaveURL(/\/organiser\/entries\?tab=refunds$/);
  await expect(page.getByTestId('entries-tabs').getByRole('tab', { name: 'Refunds' })).toHaveAttribute('aria-selected', 'true');
  expect(errors).toEqual([]);
});
