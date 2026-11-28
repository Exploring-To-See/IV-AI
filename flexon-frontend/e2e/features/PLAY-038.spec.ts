import { expect, test } from '@playwright/test';

import { NEW_PLAYER, TANVI, XD30, asOrganiser, backend, chooseCategory, evidence, fillDetails, go, login, pay, start, toPay, verifyStep, watchErrors } from './_play';

test('PLAY-038 me: entries, receipt and invoice', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 1. Diwali, Men's doubles 3.5, its number, Confirmed.
  const card = page.getByTestId('entry-FX-2471');
  await expect(card).toContainText('Diwali Doubles Bash 2026');
  await expect(card).toContainText("Men's doubles 3.5");
  await expect(page.getByTestId('entry-number-FX-2471')).toHaveText('#FX-2471');
  await expect(page.getByTestId('entry-status-FX-2471')).toHaveText('Confirmed');
  await card.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await evidence(page, info, 'PLAY-038', 'entries');
  // 2. Receipt: number, entry number, ₹1,400, method, date. Invoice: number, Flexon Ventures, lines to ₹1,400.
  await page.getByTestId('entry-receipt-FX-2471').click();
  await expect(page.getByTestId('receipt-number')).toContainText('FXR-0057');
  await expect(page.getByTestId('receipt-entry')).toContainText('#FX-2471');
  await expect(page.getByTestId('receipt-total')).toContainText('₹1,400');
  await expect(page.getByTestId('receipt-method')).toContainText('Card');
  await expect(page.getByTestId('receipt-date')).toContainText(/\d{1,2} [A-Z][a-z]{2} \d{4}/);
  await evidence(page, info, 'PLAY-038', 'receipt');
  await page.keyboard.press('Escape');
  await page.getByTestId('entry-invoice-FX-2471').click();
  await expect(page.getByTestId('invoice-number')).toContainText('FXI-0057');
  await expect(page.getByTestId('invoice-supplier')).toContainText('Flexon Ventures');
  const rupees = async (id: string) => Number((await page.getByTestId(id).innerText()).replace(/[^\d.]/g, '').replace(/^\./, ''));
  const sum = (await rupees('invoice-taxable')) + (await rupees('invoice-cgst')) + (await rupees('invoice-sgst'));
  expect(Math.round(sum * 100)).toBe(140000);
  await expect(page.getByTestId('invoice-total')).toContainText('₹1,400');
  await evidence(page, info, 'PLAY-038', 'invoice');
  await page.keyboard.press('Escape');
  // 3. Activating the entry opens /play/t/diwali.
  await page.getByTestId('entry-open-FX-2471').click();
  await expect(page).toHaveURL(/\/play\/t\/diwali$/);
  // 4. A second paid entry, waiting for approval, rejected by the organiser: Rejected with a refund, no reload.
  await toPay(page);
  await pay(page, 'upi');
  await expect(page.getByTestId('entry-ticket')).toBeVisible();
  const number = (await page.getByTestId('ticket-number').innerText()).slice(1);
  await page.getByTestId('ticket-my-entries').click();
  await expect(page.getByTestId(`entry-status-${number}`)).toBeVisible();
  await backend(page, async (mock) => {
    // Tanvi confirms the pairing (it then waits for approval); Aarav's session is put back afterwards.
    const snap = await mock.controls.snapshot.export();
    const made = snap.db.entries.find((e) => e.number === number);
    const token = made ? await mock.controls.links.partner(made.id) : null;
    if (!token) throw new Error('token');
    await mock.player(`+91${TANVI.mobile}`, TANVI.name);
    const c = await mock.api.entries.confirmPartner({ token });
    if (!c.ok) throw new Error(c.error.message);
    await mock.controls.clock.advance(31_000);
    await mock.player();
    const api = await asOrganiser(mock);
    const list = await api.entries.list({ tournamentId: 'diwali', categoryId: XD30, query: number, limit: 1 });
    const entry = list.ok ? list.data.items[0] : undefined;
    if (!entry) throw new Error('entry');
    const r = await api.entries.decide({ entryIds: [entry.id], decision: 'reject', reason: 'Category rebalanced', refund: true });
    if (!r.ok || r.data.failed.length > 0) throw new Error(JSON.stringify(r));
  });
  await expect(page.getByTestId(`entry-status-${number}`)).toHaveText('Rejected');
  await expect(page.getByTestId(`entry-refund-${number}`)).toContainText('₹1,400');
  // 5. A new player: no entries, a link to find one; Aarav's receipt link is refused.
  await page.getByTestId('me-logout').click();
  await expect(page).toHaveURL(/\/play\/login$/);
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await fillDetails(page, NEW_PLAYER);
  await verifyStep(page);
  await go(page, '/play/me');
  await expect(page.getByTestId('me-no-entries')).toContainText('No entries yet.');
  await expect(page.getByTestId('me-no-entries')).toContainText('Find a tournament');
  await go(page, '/play/me?receipt=pay-0057');
  await expect(page.getByTestId('receipt-refused')).toBeVisible();
  await evidence(page, info, 'PLAY-038', 'refused');
  expect(errors).toEqual([]);
});
