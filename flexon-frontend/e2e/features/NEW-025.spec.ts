import { devices, expect, test } from '@playwright/test';

import { NEW_PLAYER, XD30, evidence, login, peek, placesOf, start, toPay, watchErrors } from './_play';

const phoneUA = devices['Pixel 7'].userAgent;

test.describe('phone user agent', () => {
  test.use({ userAgent: phoneUA });
  test('NEW-025 UPI hands off to a named payment choice on phones', async ({ page }, info) => {
  test.setTimeout(90_000);
    test.skip((page.viewportSize()?.width ?? 0) > 500, 'phone width only');
    const errors = watchErrors(page);
    await start(page, '/play');
    await login(page);
    await toPay(page);
    await page.getByTestId('pay-accept').click();
    await page.getByTestId('enter-pay').click();
    // 1. Named UPI choices; choosing one hands the payment to it.
    await expect(page.getByTestId('upi-handoff')).toContainText('Pay with Google Pay');
    await expect(page.getByTestId('upi-handoff')).toContainText('Pay with PhonePe');
    await expect(page.getByTestId('upi-qr')).toHaveCount(0);
    // 5. Card and Net banking are offered.
    await expect(page.getByTestId('checkout-method').getByRole('radio', { name: 'Card' })).toBeVisible();
    await expect(page.getByTestId('checkout-method').getByRole('radio', { name: 'Net banking' })).toBeVisible();
    await evidence(page, info, 'NEW-025', 'phone-upi');
    // 4. Failure: the failure and a retry; the form behind keeps its data.
    await page.evaluate(() => globalThis.__FLEXON_MOCK__?.payments.setNextOutcome('failed'));
    await page.getByTestId('upi-app-phonepe').click();
    await expect(page.getByTestId('checkout-failed')).toContainText('did not go through');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('pay-partner')).toContainText('Tanvi Shah');
    await expect(page.getByTestId('pay-accept')).toHaveAttribute('aria-checked', 'true');
    // 3. Pending: "Confirming your payment"; when the gateway reports it, paid once.
    await page.getByTestId('enter-pay').click();
    await page.evaluate(() => globalThis.__FLEXON_MOCK__?.payments.setNextOutcome('pending'));
    await page.getByTestId('upi-app-googlepay').click();
    await expect(page.getByTestId('checkout-pending')).toContainText('Confirming your payment');
    await evidence(page, info, 'NEW-025', 'pending');
    await page.evaluate(() => globalThis.__FLEXON_MOCK__?.clock.advance(25_000));
    await expect(page.getByTestId('entry-ticket')).toBeVisible({ timeout: 10_000 });
    const payments = await peek(page, async (mock) => {
      await mock.as('player');
      const r = await mock.api.payments.list({ tournamentId: 'diwali' });
      return r.ok ? r.data.items.length : -1;
    });
    expect(payments).toBe(2); // Men's doubles 3.5 from the seed, and this one: no second charge.
    expect(await placesOf(page, XD30)).toBe(8);
    expect(errors).toEqual([]);
  });
});

// 768: a tablet with a tablet user agent (iPad, Android tablets) can hold a UPI payment choice, so it gets
// the hand-off, as phones do; a laptop browser at 768 gets the QR (the user agent decides, not the width).
test.describe('tablet user agent', () => {
  test.use({ userAgent: devices['iPad (gen 7)'].userAgent });
  test('NEW-025 UPI on a tablet at 768', async ({ page }, info) => {
    test.setTimeout(90_000);
    test.skip((page.viewportSize()?.width ?? 0) !== 768, 'tablet width only');
    const errors = watchErrors(page);
    await start(page, '/play/enter/diwali');
    await toPay(page, { who: NEW_PLAYER });
    await page.getByTestId('pay-accept').click();
    await page.getByTestId('enter-pay').click();
    await expect(page.getByTestId('upi-handoff')).toContainText('Pay with Google Pay');
    await expect(page.getByTestId('upi-qr')).toHaveCount(0);
    await expect(page.getByTestId('checkout-method').getByRole('radio', { name: 'Card' })).toBeVisible();
    await expect(page.getByTestId('checkout-method').getByRole('radio', { name: 'Net banking' })).toBeVisible();
    await evidence(page, info, 'NEW-025', 'tablet-upi');
    await page.evaluate(() => globalThis.__FLEXON_MOCK__?.payments.setNextOutcome('pending'));
    await page.getByTestId('upi-app-googlepay').click();
    await expect(page.getByTestId('checkout-pending')).toContainText('Confirming your payment');
    await evidence(page, info, 'NEW-025', 'pending');
    expect(errors).toEqual([]);
  });
});

test('NEW-025 UPI on a laptop browser at 768 shows the QR', async ({ page }, info) => {
  test.setTimeout(90_000);
  test.skip((page.viewportSize()?.width ?? 0) !== 768, 'tablet width only');
  const errors = watchErrors(page);
  await start(page, '/play/enter/diwali');
  await toPay(page, { who: NEW_PLAYER });
  await page.getByTestId('pay-accept').click();
  await page.getByTestId('enter-pay').click();
  await expect(page.getByTestId('upi-qr')).toBeVisible();
  await expect(page.getByTestId('upi-handoff')).toHaveCount(0);
  await evidence(page, info, 'NEW-025', 'desktop-qr');
  expect(errors).toEqual([]);
});

test('NEW-025 UPI shows a QR to scan on desktop', async ({ page }, info) => {
  test.setTimeout(90_000);
  test.skip((page.viewportSize()?.width ?? 0) < 1000, 'desktop width only');
  const errors = watchErrors(page);
  await start(page, '/play/enter/diwali');
  await toPay(page, { who: NEW_PLAYER });
  await page.getByTestId('pay-accept').click();
  await page.getByTestId('enter-pay').click();
  // 2. A QR and the amount; no hand-off choice.
  await expect(page.getByTestId('upi-qr')).toBeVisible();
  await expect(page.getByTestId('upi-desktop')).toContainText('₹1,400');
  await expect(page.getByTestId('upi-handoff')).toHaveCount(0);
  // 5. Card and Net banking.
  await expect(page.getByTestId('checkout-method').getByRole('radio', { name: 'Card' })).toBeVisible();
  await expect(page.getByTestId('checkout-method').getByRole('radio', { name: 'Net banking' })).toBeVisible();
  await evidence(page, info, 'NEW-025', 'desktop-qr');
  await page.getByTestId('upi-paid').click();
  await expect(page.getByTestId('entry-ticket')).toBeVisible();
  expect(errors).toEqual([]);
});
