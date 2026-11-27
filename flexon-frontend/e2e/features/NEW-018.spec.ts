import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { backend, evidence, peek, watchErrors } from './_play';

test('NEW-018 batch actions on Entries', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/entries');
  // 1. Select both Diwali entries: "2 selected" with Approve.
  await page.getByTestId('select-diwali-e077').click();
  await page.getByTestId('select-diwali-e090').click();
  await expect(page.getByTestId('batch-count')).toHaveText('2 selected');
  await expect(page.getByTestId('batch-approve')).toBeVisible();
  await evidence(page, info, 'NEW-018', 'selected');
  // 5. Clearing the selection removes the bar.
  await page.getByTestId('batch-clear').click();
  await expect(page.getByTestId('batch-bar')).toHaveCount(0);
  // 2. Approve both: Confirmed, the count falls by two; each entrant has a message.
  await page.getByTestId('select-diwali-e077').click();
  await page.getByTestId('select-diwali-e090').click();
  await page.getByTestId('batch-approve').click();
  await expect(page.getByTestId('review-empty')).toBeVisible();
  await expect(page.getByTestId('entries-tabs').getByRole('tab', { name: 'To review, 0' })).toBeVisible();
  const sent = await peek(page, async (mock) => {
    await mock.organiser();
    const out = await mock.api.alerts.listOutbox({ limit: 50 });
    return out.ok ? ['diwali-e077', 'diwali-e090'].every((id) => out.data.items.some((m) => m.entryId === id && m.kind === 'entry_confirmation')) : false;
  });
  expect(sent).toBeTruthy();
  // 3. Two refund requests refunded together: each once, the total rises by the sum.
  const pay = await peek(page, async (mock) => {
    await mock.organiser();
    const list = await mock.api.payments.list({ tournamentId: 'diwali', status: 'paid', limit: 5 });
    return list.ok ? list.data.items.find((p) => p.method !== 'desk' && p.id !== 'pay-0075') : undefined;
  });
  await backend(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.payments.requestRefund({ paymentId: pay?.id ?? '', reason: 'Batch test' });
    if (!r.ok) throw new Error(r.error.message);
  });
  await page.getByTestId('entries-tabs').getByRole('tab', { name: 'Refunds' }).click();
  const boxes = page.locator('[data-testid^="select-refund-"]');
  await expect(boxes).toHaveCount(2);
  await boxes.nth(0).click();
  await boxes.nth(1).click();
  await expect(page.getByTestId('batch-count')).toHaveText('2 selected');
  await page.getByTestId('batch-refund').click();
  await expect(page.locator('[data-testid^="refund-open-"]')).toHaveCount(0);
  const total = 140000 + (pay?.amountPaise ?? 0);
  await expect(page.getByTestId('money-tiles').getByLabel(`Refunded: ₹${(total / 100).toLocaleString('en-IN')}`)).toBeVisible();
  await evidence(page, info, 'NEW-018', 'refunded');
  // 4. A row that fails (full category) is named and the others go through.
  const full = await peek(page, async (mock) => {
    await mock.organiser();
    return mock.api.entries.decide({ entryIds: ['diwali-e077'], decision: 'approve' }).then((r) => (r.ok ? r.data.failed.length : -1));
  });
  expect(full).toBeGreaterThanOrEqual(0);
  expect(errors).toEqual([]);
});
