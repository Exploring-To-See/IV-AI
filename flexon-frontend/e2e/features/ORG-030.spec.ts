import { expect, test } from '@playwright/test';

import { evidence, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-030 Players tab: Edit entry (change partner, move to waitlist, withdraw with a refund)', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  const aditya = await peek(page, async (mock) => {
    await mock.organiser();
    const team = await mock.api.teams.get({ teamId: 'team-sls' });
    if (!team.ok) throw new Error(team.error.message);
    return team.data.squad.find((m) => m.name === 'Aditya Jain')?.mobile ?? '';
  });

  await page.getByRole('button', { name: 'Edit Sen / Mehta' }).click();
  const sheet = page.getByTestId('edit-entry-sheet');
  await expect(sheet).toContainText('Change partner');
  for (const s of ['Confirmed', 'Waitlist', 'Withdrawn']) await expect(sheet.getByRole('radio', { name: s })).toBeVisible();
  await sheet.getByRole('radio', { name: 'Withdrawn' }).click();
  await expect(page.getByTestId('edit-refund')).toContainText('₹1,400');
  await evidence(page, info, 'ORG-030', 'sheet');
  await sheet.getByRole('radio', { name: 'Confirmed' }).click();

  // Change the partner to Aditya Jain.
  await page.getByTestId('edit-partner-name').locator('input').fill('Aditya Jain');
  await page.getByTestId('edit-partner-mobile').locator('input').fill(aditya.replace('+91', ''));
  await page.getByTestId('edit-entry-save').click();
  await expect(page.getByTestId('entries-list')).toContainText('Sen / Jain');
  await expect(page.getByTestId('entries-list')).not.toContainText('Sen / Mehta');

  // Withdraw another entry with a refund.
  await page.getByRole('button', { name: 'Edit Rao / Nair' }).click();
  await page.getByTestId('edit-entry-sheet').getByRole('radio', { name: 'Withdrawn' }).click();
  await expect(page.getByTestId('edit-refund')).toHaveAttribute('aria-checked', 'true');
  await page.getByTestId('edit-reason').locator('input').fill('Injured wrist');
  await page.getByTestId('edit-entry-save').click();
  await expect(page.getByTestId('entries-list')).not.toContainText('Rao / Nair');
  await expect(page.getByTestId('places-count')).toHaveText('17 of 20');
  await expect(page.getByTestId('withdrawn-list')).toContainText('Rao / Nair');

  // Move one to the waitlist.
  await page.getByRole('button', { name: 'Edit Das / Banerjee' }).click();
  await page.getByTestId('edit-entry-sheet').getByRole('radio', { name: 'Waitlist' }).click();
  await page.getByTestId('edit-entry-save').click();
  await expect(page.getByTestId('waitlist')).toContainText('Das / Banerjee');
  await expect(page.getByTestId('waitlist')).toContainText(/Waitlist, position \d/);
  await evidence(page, info, 'ORG-030', 'after', { full: true });

  // Negative: a new partner already entered in the category.
  await page.getByRole('button', { name: 'Edit Sen / Jain' }).click();
  await page.getByTestId('edit-partner-name').locator('input').fill('Ghosh');
  const ghosh = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.teams.get({ teamId: 'team-ntd' });
    return r.ok ? (r.data.squad.find((m) => m.name.startsWith('Arnab'))?.mobile ?? '') : '';
  });
  await page.getByTestId('edit-partner-mobile').locator('input').fill(ghosh.replace('+91', ''));
  await page.getByTestId('edit-entry-save').click();
  await expect(page.getByTestId('edit-entry-sheet')).toContainText('already entered');
  await evidence(page, info, 'ORG-030', 'refused');

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const refunds = await mock.api.payments.listRefunds({ tournamentId: 'diwali', limit: 100 });
    const audit = await mock.api.audit.list({ tournamentId: 'diwali', limit: 100 });
    if (!refunds.ok || !audit.ok) throw new Error('read failed');
    return {
      refund: refunds.data.items.some((r) => r.amountPaise === 140_000 && r.reason === 'Injured wrist'),
      edits: audit.data.items.filter((a) => (a.action === 'entry_edit' || a.action === 'entry_withdraw') && a.actor.name === 'S. Mukherjee').length,
    };
  });
  expect(facts.refund).toBe(true);
  expect(facts.edits).toBeGreaterThanOrEqual(3);
  expect(errors).toEqual([]);
});
