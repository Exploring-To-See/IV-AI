import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { backend, evidence, peek, watchErrors } from './_play';

test('ORG-048 refunds through Razorpay', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // A second request (another paid Diwali entry) for the part refund.
  const second = await peek(page, async (mock) => {
    await mock.organiser();
    const list = await mock.api.payments.list({ tournamentId: 'diwali', status: 'paid', limit: 5 });
    return list.ok ? list.data.items.find((p) => p.method !== 'desk')?.id : undefined;
  });
  await backend(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.payments.requestRefund({ paymentId: second ?? '', reason: 'Organiser decides each case' });
    if (!r.ok) throw new Error(r.error.message);
  });
  await open(page, '/organiser/entries?tab=refunds');
  // 1. Refunds lists the injury request of ₹1,400 with a Refund control.
  const row = page.getByTestId('refund-refund-0001');
  await expect(row).toContainText('Injury');
  await expect(row).toContainText('Requested ₹1,400');
  await evidence(page, info, 'ORG-048', 'list');
  // 6. With the next refund set to fail: failed with a retry, total unchanged.
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.payments.setNextRefundOutcome('failed'));
  await page.getByTestId('refund-open-refund-0001').click();
  await page.getByTestId('refund-confirm').click();
  await expect(page.getByTestId('refund-failed-refund-0001')).toHaveText('Failed at the gateway');
  await expect(page.getByTestId('refund-open-refund-0001')).toHaveText('Retry');
  await expect(page.getByTestId('money-tiles').getByLabel('Refunded: ₹0')).toBeVisible();
  // 2, 5. Refund: Refunded, total +₹1,400; a double activation refunds once.
  await page.getByTestId('refund-open-refund-0001').click();
  await page.getByTestId('refund-confirm').dblclick();
  await expect(page.getByTestId('refund-state-refund-0001')).toHaveText('Refunded ₹1,400');
  await expect(page.getByTestId('money-tiles').getByLabel('Refunded: ₹1,400')).toBeVisible();
  // 4, 5. A part refund of ₹700; more than was paid is refused.
  const other = page.locator('[data-testid^="refund-open-"]').first();
  await other.click();
  await page.getByTestId('refund-amount').locator('input').fill('99999');
  await page.getByTestId('refund-confirm').click();
  await expect(page.getByText('That is more than was paid.')).toBeVisible();
  await page.getByTestId('refund-amount').locator('input').fill('700');
  await page.getByTestId('refund-confirm').click();
  await expect(page.getByText('Refunded ₹700 of ₹1,400')).toBeVisible();
  await evidence(page, info, 'ORG-048', 'refunded');
  // 2, 3. The history has the refund by S. Mukherjee; the payment reads refunded.
  const after = await peek(page, async (mock) => {
    await mock.organiser();
    const log = await mock.api.audit.list({ action: 'refund', limit: 5 });
    const p = await mock.api.payments.get({ paymentId: 'pay-0075' });
    return { by: log.ok ? log.data.items.map((e) => e.actor.name) : [], status: p.ok ? p.data.status : null };
  });
  expect(after.by).toContain('S. Mukherjee');
  expect(after.status).toBe('refunded');
  expect(errors).toEqual([]);
});
