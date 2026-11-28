import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, watchErrors } from './_play';

test('ORG-046 approve or reject entries', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/entries');
  // 1. To review: the two Diwali entries with ₹1,400, Approve and Reject.
  const a = page.getByTestId('review-diwali-e077');
  const b = page.getByTestId('review-diwali-e090');
  await expect(a).toContainText('Pooja Gupta and Kavya Pillai');
  await expect(a).toContainText("Diwali Doubles Bash 2026, Women's doubles 3.5");
  await expect(a).toContainText('₹1,400');
  await expect(b).toContainText('Neel Banerjee and Ishita Roy');
  await expect(b).toContainText('Mixed doubles open');
  await evidence(page, info, 'ORG-046', 'review');
  // 2. Approve the first: it moves to Confirmed; the count falls by one; outbox and alerts.
  await page.getByTestId('approve-diwali-e077').click();
  await expect(a).toHaveCount(0);
  await expect(page.getByTestId('entries-tabs').getByRole('tab', { name: 'To review, 1' })).toBeVisible();
  const approved = await peek(page, async (mock) => {
    await mock.organiser();
    const e = await mock.api.entries.get({ entryId: 'diwali-e077' });
    const out = await mock.api.alerts.listOutbox({ limit: 50 });
    return { status: e.ok ? e.data.status : null, sent: out.ok ? out.data.items.some((m) => m.entryId === 'diwali-e077' && m.kind === 'entry_confirmation') : false };
  });
  expect(approved).toEqual({ status: 'confirmed', sent: true });
  // 3. Reject the second with a reason: a refund of ₹1,400 under Refunds, Mixed doubles open 10 of 20.
  await page.getByTestId('reject-diwali-e090').click();
  await page.getByTestId('reason-field').locator('input').fill('Level too high for this category');
  await page.getByTestId('reason-confirm').click();
  // 5. All caught up.
  await expect(page.getByTestId('review-empty')).toHaveText('All caught up.');
  if (await page.getByTestId('places-all').isVisible()) await page.getByTestId('places-all').click();
  await expect(page.getByTestId('places-diwali-xdo')).toContainText('10 of 20');
  await evidence(page, info, 'ORG-046', 'caught-up');
  await page.getByTestId('entries-tabs').getByRole('tab', { name: 'Refunds' }).click();
  await expect(page.getByRole('list').getByText('Banerjee', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('Requested ₹1,400').first()).toBeVisible();
  // 4. The players see Confirmed or Rejected (read through their entries).
  const rejected = await peek(page, async (mock) => {
    await mock.organiser();
    const e = await mock.api.entries.get({ entryId: 'diwali-e090' });
    return e.ok ? e.data.status : null;
  });
  expect(rejected).toBe('rejected');
  expect(errors).toEqual([]);
});
