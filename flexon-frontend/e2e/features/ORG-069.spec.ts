import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { backend, evidence, go, peek, watchErrors } from './_play';

test('ORG-069 tournament history with filters', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1. Newest first, with what, who and when.
  await page.getByTestId('history-open').click();
  const rows = page.getByTestId('history-rows').getByRole('listitem');
  await expect(rows.last()).toContainText('Tournament published');
  await evidence(page, info, 'ORG-069', 'history');
  await page.getByTestId('history-sheet').getByRole('button', { name: 'Close' }).first().click();
  // 2. Close entries and approve one entry: two new rows, with S. Mukherjee, no reload.
  await page.getByTestId('step-action').click();
  await page.getByTestId('close-sheet-confirm').click();
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, done');
  const pending = await peek(page, async (m) => {
    await m.organiser();
    const r = await m.api.entries.list({ tournamentId: 'diwali', status: 'pending_review' });
    return r.ok ? (r.data.items[0]?.id ?? '') : '';
  });
  await backend(page, async (m) => {
    await m.organiser();
    const r = await m.api.entries.decide({ entryIds: [pending], decision: 'approve' });
    if (!r.ok) throw new Error(r.error.message);
  });
  await page.getByTestId('history-open').click();
  await expect(rows.nth(0)).toContainText('Entry approved');
  await expect(rows.nth(0)).toContainText('S. Mukherjee');
  await expect(rows.nth(1)).toContainText('Entries closed');
  // 3. Filter by kind: only those rows.
  await page.getByTestId('history-kind-money').click();
  for (const text of await rows.allInnerTexts()) expect(text).toMatch(/Refund|Paid at the desk/);
  await page.getByTestId('history-kind-entries').click();
  for (const text of await rows.allInnerTexts()) expect(text).toMatch(/Entr|waitlist/);
  await evidence(page, info, 'ORG-069', 'filtered');
  // A match row opens its match control.
  await go(page, '/organiser/t/kol26');
  await page.getByTestId('history-open').click();
  await page.getByTestId('history-kind-matches').click();
  await page.getByTestId('history-rows').getByRole('link').first().click();
  await expect(page).toHaveURL(/\/organiser\/match\//);
  // 5. Read only for organisers: a player, owner or referee is refused.
  const refused = await peek(page, async (m) => {
    const codes: string[] = [];
    await m.player();
    let r = await m.api.audit.list({ tournamentId: 'diwali' });
    codes.push(r.ok ? 'ok' : r.error.code);
    await m.owner();
    r = await m.api.audit.list({ tournamentId: 'diwali' });
    codes.push(r.ok ? 'ok' : r.error.code);
    await m.referee(1);
    r = await m.api.audit.list({ tournamentId: 'diwali' });
    codes.push(r.ok ? 'ok' : r.error.code);
    return codes;
  });
  expect(refused).toEqual(['forbidden', 'forbidden', 'forbidden']);
  expect(errors).toEqual([]);
});
