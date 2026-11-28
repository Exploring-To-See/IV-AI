import { expect, test } from '@playwright/test';

import { dayFrom, playerEnters, evidence, openTab, peek, startAsOrganiser, testTournament, watchErrors } from './_orgrun';

test('ORG-028 Players tab: entries by category with seed and status', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  await expect(page.getByTestId('players-tab')).toBeVisible();
  for (const name of ["Men's doubles 3.5", "Women's doubles 3.5", 'Mixed doubles open', 'Mixed doubles 3.0']) await expect(page.getByRole('button', { name: new RegExp(`^${name.replace(/[.']/g, '.')}`) })).toBeVisible();
  await expect(page.getByTestId('entries-count')).toHaveText('18 entries');
  const list = page.getByTestId('entries-list');
  await expect(list).toContainText('Sen / Mehta');
  await expect(list).toContainText('Confirmed, paid');
  await evidence(page, info, 'ORG-028', 'md35', { full: true });

  await page.getByTestId('run-cat-diwali-xd30').click();
  await expect(page.getByTestId('entries-count')).toHaveText('7 entries');
  const names = await list.locator('[data-testid^="entry-name-"]').allInnerTexts();
  expect(names).toHaveLength(7);
  expect(new Set(names).size).toBe(7);

  // No player in two entries of one category (C-16), in every category, read through the API.
  const repeats = await peek(page, async (mock) => {
    await mock.organiser();
    const out: string[] = [];
    for (const categoryId of ['diwali-md35', 'diwali-wd35', 'diwali-xdo', 'diwali-xd30']) {
      const r = await mock.api.entries.list({ tournamentId: 'diwali', categoryId, limit: 100 });
      if (!r.ok) throw new Error(r.error.message);
      const ids = r.data.items.filter((e) => !['withdrawn', 'rejected'].includes(e.status)).flatMap((e) => e.playerIds);
      if (new Set(ids).size !== ids.length) out.push(categoryId);
    }
    return out;
  });
  expect(repeats).toEqual([]);

  // A pair whose partner has not confirmed (a new entry through the test hook).
  const id = await playerEnters(page, { mobile: '+919876500041', name: 'Ravi Kumar', gender: 'M' }, 'diwali-xd30', { name: 'Meera Kumar', mobile: '+919876500042' });
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('run-cat-diwali-xd30').click();
  await expect(page.getByTestId(`entry-status-${id}`)).toHaveText('Waiting for partner to confirm');
  expect(errors).toEqual([]);
});

test('ORG-028 edge: a category with no entries shows the empty state with Add entry', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  const id = await testTournament(page, (now) => ({ clientId: 'org028-empty', name: 'Empty Cup', startsOn: dayFrom(now, 10), endsOn: dayFrom(now, 11) }));
  await openTab(page, id, 'players');
  await expect(page.getByTestId('entries-empty')).toBeVisible();
  await expect(page.getByTestId('entries-empty').getByRole('button', { name: 'Add entry' })).toBeVisible();
  await evidence(page, info, 'ORG-028', 'empty');
  expect(errors).toEqual([]);
});

test('ORG-028 a league lists its team entries on the Players tab', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'players');
  await expect(page.getByTestId('players-tab')).toBeVisible();
  await expect(page.getByTestId('entries-list')).toContainText('Salt Lake Smashers');
  await evidence(page, info, 'ORG-028', 'league');
  expect(errors).toEqual([]);
});
