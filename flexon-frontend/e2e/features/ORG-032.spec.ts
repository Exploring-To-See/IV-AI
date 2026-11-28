import { expect, test } from '@playwright/test';

import { backend, evidence, openTab, peek, playerEnters, startAsOrganiser, watchErrors } from './_orgrun';

const W1 = { mobile: '+919876500051', name: 'Waseem Ali', gender: 'M' as const };
const W1P = { name: 'Yusuf Ali', mobile: '+919876500052' };
const W2 = { mobile: '+919876500061', name: 'Gautam Rai', gender: 'M' as const };
const W2P = { name: 'Hari Rai', mobile: '+919876500062' };

/** The partner is confirmed (test hook): the organiser records the partner, which completes the pair. */
async function confirmPartner(page: Parameters<typeof backend>[0], entryId: string, partner: { name: string; mobile: string }) {
  await backend(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.entries.edit({ entryId, partner });
    if (!r.ok) throw new Error(r.error.message);
  });
}

test('ORG-032 Players tab: waitlist and promotion when a place frees (D-18)', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  // Fill Men's doubles 3.5 to 20 of 20 at the desk.
  await backend(page, async (mock) => {
    await mock.organiser();
    for (const [i, n] of [['71', 'Tapas'], ['73', 'Ujjal']] as const) {
      const r = await mock.api.entries.addAtDesk({ tournamentId: 'diwali', categoryId: 'diwali-md35', players: [{ name: `${n} Bera`, mobile: `+9198765000${i}` }, { name: `${n} Pal`, mobile: `+9198765001${i}` }], teamName: null, isPaidAtDesk: true });
      if (!r.ok) throw new Error(r.error.message);
    }
  });
  // Two waitlisted pairs: the first pays first but its partner has not confirmed.
  const w1 = await playerEnters(page, W1, 'diwali-md35', W1P);
  await backend(page, async (mock) => void (await mock.controls.clock.advance(60_000)));
  const w2 = await playerEnters(page, W2, 'diwali-md35', W2P);
  await confirmPartner(page, w2, W2P);

  await openTab(page, 'diwali', 'players');
  await expect(page.getByTestId('places-count')).toHaveText('20 of 20');
  const waitlist = page.getByTestId('waitlist');
  await expect(page.getByTestId(`entry-status-${w1}`)).toHaveText('Waitlist, position 1, waiting for its partner, skipped for now');
  await expect(page.getByTestId(`entry-status-${w2}`)).toHaveText('Waitlist, position 2');
  await expect(page.getByTestId(`promote-${w1}`)).toHaveCount(0);
  await expect(page.getByTestId(`promote-${w2}`)).toBeVisible();
  await evidence(page, info, 'ORG-032', 'waitlist', { full: true });

  // Negative: full, promotion refused.
  await page.getByTestId(`promote-${w2}`).click();
  await expect(page.getByTestId('run-notice')).toContainText('no free place');

  // The partner of position 1 confirms: it is first again.
  await confirmPartner(page, w1, W1P);
  await openTab(page, 'diwali', 'players');
  await expect(page.getByTestId(`entry-status-${w1}`)).toHaveText('Waitlist, position 1');

  // Withdraw a confirmed entry: 19 of 20, position 1 is offered the place.
  await page.getByRole('button', { name: 'Edit Bagchi / Kundu' }).click();
  await page.getByTestId('edit-entry-sheet').getByRole('radio', { name: 'Withdrawn' }).click();
  await page.getByTestId('edit-entry-save').click();
  await expect(page.getByTestId('places-count')).toHaveText('19 of 20');
  await expect(page.getByTestId('promotion-offer')).toBeVisible();
  await evidence(page, info, 'ORG-032', 'offered', { full: true });

  await page.getByTestId(`promote-${w1}`).click();
  // Open point 1 of the mock: nothing is paid on joining the waitlist, so the promoted entry pays first.
  await expect(page.getByTestId(`entry-status-${w1}`)).toHaveText('Waiting for payment');
  await backend(page, async (mock) => {
    await mock.player(W1.mobile);
    const order = await mock.api.payments.createOrder({ entryId: w1 });
    if (!order.ok) throw new Error(order.error.message);
    const paid = await mock.api.payments.pay({ orderId: order.data.id, method: 'upi' });
    if (!paid.ok) throw new Error(paid.error.message);
  });
  await openTab(page, 'diwali', 'players');
  await expect(page.getByTestId(`entry-status-${w1}`)).not.toHaveText('Waiting for payment');
  await expect(page.getByTestId('places-count')).toHaveText('20 of 20');
  await expect(page.getByTestId(`entry-status-${w2}`)).toHaveText('Waitlist, position 1');
  await expect(page.getByTestId('entries-list').getByTestId(`entry-name-${w1}`)).toHaveText('Ali / Ali');
  await expect(waitlist).not.toContainText('Ali / Ali');

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const audit = await mock.api.audit.list({ tournamentId: 'diwali', action: 'waitlist_promote', limit: 20 });
    await mock.player(W1.mobile);
    const alerts = await mock.api.alerts.list({ limit: 20 });
    return { audit: audit.ok ? audit.data.items.length : 0, alerted: alerts.ok && alerts.data.items.some((a) => a.body.kind === 'entry_update') };
  });
  expect(facts.audit).toBeGreaterThan(0);
  expect(facts.alerted).toBe(true);
  expect(errors).toEqual([]);
});
