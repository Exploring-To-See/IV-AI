import { expect, test } from '@playwright/test';

import { backend, evidence, go, openTab, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-034 Teams tab: Add a team', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'teams');
  await page.getByTestId('team-add').click();
  await page.getByTestId('add-team-name').locator('input').fill('Lake Town Lobbers');
  await evidence(page, info, 'ORG-034', 'sheet');
  await page.getByTestId('add-team-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('Lake Town Lobbers added');
  await expect(page.getByTestId('teams-list')).toContainText('Lake Town Lobbers');
  await expect(page.getByTestId('teams-count')).toHaveText('6 of 8');
  await go(page, '/play');
  await openTab(page, 'league1', 'teams');
  await expect(page.getByTestId('teams-list')).toContainText('Lake Town Lobbers');
  await expect(page.getByTestId('teams-list').getByText('Lake Town Lobbers').locator('xpath=..')).toContainText('No owner assigned yet');
  await evidence(page, info, 'ORG-034', 'added', { full: true });

  // Negative: empty name, a name already in the league.
  await page.getByTestId('team-add').click();
  await page.getByTestId('add-team-submit').click();
  await expect(page.getByTestId('add-team-sheet')).toContainText('Enter the team name');
  await page.getByTestId('add-team-name').locator('input').fill('Howrah Heat');
  await page.getByTestId('add-team-submit').click();
  await expect(page.getByTestId('add-team-sheet')).toContainText('already in the league');
  await page.getByTestId('add-team-sheet-close').click();

  // Negative: 8 of 8.
  await backend(page, async (mock) => {
    await mock.organiser();
    for (const name of ['Dum Dum Drops', 'Behala Bangers']) {
      const r = await mock.api.teams.create({ tournamentId: 'league1', name, owner: null });
      if (!r.ok) throw new Error(r.error.message);
    }
  });
  await openTab(page, 'league1', 'teams');
  await expect(page.getByTestId('teams-count')).toHaveText('8 of 8');
  await page.getByTestId('team-add').click();
  await expect(page.getByTestId('run-notice')).toContainText('The league has all 8 teams.');
  await expect(page.getByTestId('add-team-sheet')).toHaveCount(0);
  expect(errors).toEqual([]);
});
