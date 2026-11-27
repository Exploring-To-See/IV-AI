import { expect, test } from '@playwright/test';

import { MD35, asOrganiser, backend, diwaliForm, evidence, go, login, peek, start, watchErrors } from './_play';

/** A second paid Diwali entry for Aarav, made through the API as him. */
async function anotherEntry(page: Parameters<typeof backend>[0], categoryId: string): Promise<string> {
  let number = '';
  await backend(page, async (mock) => {
    await mock.as('player');
    const made = await mock.api.entries.create({ tournamentId: 'diwali', categoryId, answers: { email: 'aarav.sen@example.com', gender: 'M' }, partner: null, wantsPartner: true, team: null, acceptsRules: true });
    if (!made.ok) throw new Error(made.error.message);
    if (made.data.order) {
      const p = await mock.api.payments.pay({ orderId: made.data.order.id, method: 'upi' });
      if (!p.ok) throw new Error(p.error.message);
    }
    number = made.data.entry.number;
  });
  return number;
}

test('PLAY-040 me: withdraw with the refund the policy gives', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 1. Withdraw Men's doubles 3.5: a full refund of ₹1,400, entries have not closed.
  await page.getByTestId('entry-withdraw-FX-2471').click();
  await expect(page.getByTestId('withdraw-refund')).toHaveText('You get a full refund of ₹1,400, because entries have not closed.');
  await evidence(page, info, 'PLAY-040', 'confirm');
  // 2. Confirm: Withdrawn with ₹1,400 and its state; 17 of 20; Kabir Mehta has an alert.
  await page.getByTestId('withdraw-confirm').click();
  await expect(page.getByTestId('entry-status-FX-2471')).toHaveText('Withdrawn');
  await expect(page.getByTestId('entry-refund-FX-2471')).toHaveText('Refund of ₹1,400 requested');
  // 6. A withdrawn entry offers no Withdraw.
  await expect(page.getByTestId('entry-withdraw-FX-2471')).toHaveCount(0);
  await evidence(page, info, 'PLAY-040', 'withdrawn');
  const kabir = await peek(page, async (mock) => {
    await mock.player('+919830022211');
    const r = await mock.api.alerts.list({ limit: 10 });
    return r.ok ? r.data.items.map((a) => a.body.kind) : [];
  });
  expect(kabir).toContain('entry_update');
  await go(page, '/play/enter/diwali');
  await expect(page.getByTestId(`category-places-${MD35}`)).toHaveText('17 of 20');
  // 3. The organiser processes the refund: Refunded ₹1,400, no reload.
  await go(page, '/play/me');
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const list = await api.payments.listRefunds({ status: 'requested', limit: 20 });
    const refund = list.ok ? list.data.items.find((r) => r.paymentId === 'pay-0057') : undefined;
    if (!refund) throw new Error('refund');
    const r = await api.payments.processRefund({ refundId: refund.id });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('entry-refund-FX-2471')).toHaveText('Refunded ₹1,400');
  // 4. "Organiser decides each case": the confirmation says so; a refund request is listed for the organiser.
  await diwaliForm(page, (form) => {
    form.controls.refundPolicy = 'organiser_decides';
  });
  const second = await anotherEntry(page, 'diwali-xdo');
  await go(page, '/play/me');
  await page.getByTestId(`entry-withdraw-${second}`).click();
  await expect(page.getByTestId('withdraw-refund')).toHaveText('The organiser decides each case. Your refund request goes to them.');
  await page.getByTestId('withdraw-confirm').click();
  await expect(page.getByTestId(`entry-status-${second}`)).toHaveText('Withdrawn');
  const requests = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.payments.listRefunds({ status: 'requested', limit: 20 });
    return r.ok ? r.data.items.length : 0;
  });
  expect(requests).toBeGreaterThan(0);
  // 5. "No refunds": nothing is refunded, and it asks again before withdrawing.
  await diwaliForm(page, (form) => {
    form.controls.refundPolicy = 'none';
  });
  const third = await anotherEntry(page, 'diwali-xd30');
  await go(page, '/play/me');
  await page.getByTestId(`entry-withdraw-${third}`).click();
  await expect(page.getByTestId('withdraw-refund')).toHaveText('Nothing is refunded under this tournament’s policy.');
  await page.getByTestId('withdraw-confirm').click();
  await expect(page.getByTestId('withdraw-sure')).toHaveText('Nothing comes back. Withdraw anyway?');
  await evidence(page, info, 'PLAY-040', 'no-refund');
  await page.getByTestId('withdraw-confirm').click();
  await expect(page.getByTestId(`entry-status-${third}`)).toHaveText('Withdrawn');
  expect(errors).toEqual([]);
});
