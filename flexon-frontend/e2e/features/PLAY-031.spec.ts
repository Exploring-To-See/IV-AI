import { expect, test } from '@playwright/test';

import { XD30, diwaliForm, evidence, go, login, placesOf, start, toPay, watchErrors } from './_play';

test('PLAY-031 entry step 5, pay', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 1. Summary: category, ₹1,400, total ₹1,400; full refund until entries close with the date.
  await toPay(page);
  await expect(page.getByTestId('pay-step')).toContainText('Mixed doubles 3.0');
  await expect(page.getByTestId('pay-total')).toHaveText('₹1,400');
  await expect(page.getByTestId('pay-refund')).toHaveText(/^Full refund until entries close on \d{1,2} [A-Z][a-z]{2}\.$/);
  await evidence(page, info, 'PLAY-031', 'summary');
  // 2. Pay without the tick: no checkout, a message.
  await page.getByTestId('enter-pay').click();
  await expect(page.getByText('Tick the box to accept the rules and refund policy.')).toBeVisible();
  await expect(page.getByTestId('checkout')).toHaveCount(0);
  // 3. Tick and Pay: the checkout for ₹1,400.
  await page.getByTestId('pay-accept').click();
  await page.getByTestId('enter-pay').click();
  await expect(page.getByTestId('checkout-amount')).toHaveText('₹1,400');
  await evidence(page, info, 'PLAY-031', 'checkout');
  // 4. Dismiss: step 5 with the tick kept, and 7 of 20 still.
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('checkout')).toHaveCount(0);
  await expect(page.getByTestId('pay-accept')).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('pay-partner')).toContainText('Tanvi Shah');
  expect(await placesOf(page, XD30)).toBe(7);
  // 5. "No refunds": the refund line says so on a fresh visit.
  await diwaliForm(page, (form) => {
    form.controls.refundPolicy = 'none';
  });
  // (Women's doubles 3.5 is greyed for Aarav Sen since ORG-077, so the fresh visit goes straight to Mixed doubles open.)
  await go(page, '/play/me');
  await go(page, '/play/enter/diwali');
  await toPay(page, { category: 'diwali-xdo' });
  await expect(page.getByTestId('pay-refund')).toHaveText('No refunds.');
  // 6. Fee not collected online: the tick only, and the entry is sent with no checkout.
  await diwaliForm(page, (form) => {
    form.controls.collectsFee = false;
  });
  await toPay(page, { category: 'diwali-xdo' });
  await expect(page.getByTestId('enter-pay')).toHaveAccessibleName('Submit entry');
  await page.getByTestId('pay-accept').click();
  await page.getByTestId('enter-pay').click();
  await expect(page.getByTestId('checkout')).toHaveCount(0);
  await expect(page.getByTestId('entry-ticket')).toBeVisible();
  await expect(page.getByTestId('ticket-paid')).toHaveText('No fee collected online');
  expect(errors).toEqual([]);
});
