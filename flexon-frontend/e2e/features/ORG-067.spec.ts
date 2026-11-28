import { expect, test } from '@playwright/test';

import { evidence, go, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-067 Withdraw an entry from a category in play (D-21)', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'kol26', 'players');
  await page.getByTestId('run-cat-kol26-xd35').click();
  await page.getByRole('button', { name: 'Edit Jain / Pillai' }).click();
  const sheet = page.getByTestId('withdraw-in-play');
  await expect(sheet).toContainText('Withdraw from the category');
  for (const r of ['Injury', 'Retired', 'No-show']) await expect(page.getByTestId('edit-entry-sheet').getByRole('button', { name: r })).toBeVisible();
  // Negative: a reason is needed.
  await page.getByTestId('withdraw-in-play-submit').click();
  await expect(page.getByTestId('edit-entry-error')).toHaveText('Choose the reason');
  await page.getByTestId('withdraw-reason-injury').click();
  await evidence(page, info, 'ORG-067', 'sheet');
  await page.getByTestId('withdraw-in-play-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('Jain / Pillai withdrawn');
  await expect(page.getByTestId('withdrawn-list')).toContainText('Jain / Pillai');
  await evidence(page, info, 'ORG-067', 'withdrawn', { full: true });

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const s = await mock.api.draw.getStandings({ categoryId: 'kol26-xd35' });
    const audit = await mock.api.audit.list({ tournamentId: 'kol26', action: 'entry_withdraw', limit: 5 });
    const row = s.ok ? s.data.groups.flatMap((g) => g.rows).find((r) => r.name === 'Jain / Pillai') : undefined;
    const matches = await mock.api.matches.list({ tournamentId: 'kol26', categoryId: 'kol26-xd35', limit: 100 });
    const left = matches.ok ? matches.data.items.filter((m) => m.sideNames.includes('Jain / Pillai') && m.status !== 'completed') : [];
    return { removed: row?.removed, qualifies: row?.qualifies, audit: audit.ok ? audit.data.items.some((a) => a.reason === 'Injury') : false, remaining: left.map((m) => m.status) };
  });
  expect(facts.removed).toBe(true);
  expect(facts.qualifies).toBe(false);
  expect(facts.audit).toBe(true);
  info.annotations.push({ type: 'remaining matches', description: facts.remaining.join(',') });

  await go(page, '/play/t/kol26?tab=standings');
  await expect(page.getByRole('tab', { name: 'Standings' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('ORG-067 step 2: the withdrawn entry\'s remaining matches read withdrawn and cannot start', async ({ page }) => {
  await startAsOrganiser(page, 'kol26', 'players');
  await page.getByTestId('run-cat-kol26-xd35').click();
  await page.getByRole('button', { name: 'Edit Jain / Pillai' }).click();
  await page.getByTestId('withdraw-reason-injury').click();
  await page.getByTestId('withdraw-in-play-submit').click();
  await expect(page.getByTestId('run-notice')).toBeVisible();
  const scheduled = await peek(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.list({ tournamentId: 'kol26', categoryId: 'kol26-xd35', limit: 100 });
    return m.ok ? m.data.items.filter((x) => x.sideNames.includes('Jain / Pillai') && x.status === 'scheduled').length : -1;
  });
  expect(scheduled).toBe(0);
  // 4. The withdrawn matches leave the court board and Up next.
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/organiser/today');
  await expect(page.getByTestId('up-next')).toBeVisible();
  await expect(page.getByTestId('queue-m104')).toHaveCount(0);
  await expect(page.getByTestId('court-board')).not.toContainText('Jain / Pillai');
});
