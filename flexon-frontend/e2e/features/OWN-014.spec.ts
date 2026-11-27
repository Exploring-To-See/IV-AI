import { expect, test, type Page } from '@playwright/test';

import { TIE, ownerLogin, venueInstant, walkovers } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

/** P, W, L and Pts of a team's row (the table's cells: rank, team, P, W, L, GD, Pts). */
async function row(page: Page, scope: string, team: string): Promise<string[]> {
  const cells = await page.getByTestId(scope).getByRole('row', { name: new RegExp(team) }).getByRole('cell').allInnerTexts();
  return [cells[2], cells[3], cells[4], cells[6]].map((c) => (c ?? '').trim());
}
const allRows = (page: Page, scope: string) => page.getByTestId(scope).getByRole('row').allInnerTexts();

test('OWN-014 league table: P, W, L, Pts, playoff places, tie-breaks', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  await go(page, '/owner/fixtures');
  // 1. P, W, L and Pts for all five teams.
  const table = page.getByTestId('owner-table');
  for (const col of ['P', 'W', 'L', 'Pts']) await expect(table.getByRole('columnheader', { name: col, exact: true })).toBeVisible();
  await expect(table.getByRole('row')).toHaveCount(6);
  expect(await row(page, 'owner-table', 'Salt Lake Smashers')).toEqual(['1', '1', '0', '2']);
  expect(await row(page, 'owner-table', 'Howrah Heat')).toEqual(['1', '0', '1', '0']);
  // 2. The first four rows are playoff places; the note.
  await expect(table.getByRole('row', { name: /Qualifies/ })).toHaveCount(4);
  await expect(page.getByTestId('owner-table-note')).toHaveText('Top 4 go to the playoffs. 2 points for a tie won.');
  await expect(page.getByTestId('owner-tiebreaks')).toContainText('1. Head to head');
  await evidence(page, info, 'OWN-014', 'table', { full: true });
  // 4. The same table as /play/t/league1?tab=standings, row for row.
  const mine = await allRows(page, 'owner-table');
  await go(page, '/play/t/league1?tab=standings');
  await expect.poll(() => allRows(page, 'league-table')).toEqual(mine);
  await go(page, '/owner/fixtures');
  // 5. Negative: a tie in play changes nothing until it is completed.
  await walkovers(page, TIE, [0, null, null], await venueInstant(page, '16:31'));
  await expect(page.getByTestId('fixture-tie-03-next')).toBeVisible();
  expect(await row(page, 'owner-table', 'Salt Lake Smashers')).toEqual(['1', '1', '0', '2']);
  // 3. Today's tie confirmed as a Salt Lake Smashers win: 2, 2, 0, 4 with no reload.
  await walkovers(page, TIE, [null, 0, 1], await venueInstant(page, '16:32'));
  await expect.poll(() => row(page, 'owner-table', 'Salt Lake Smashers')).toEqual(['2', '2', '0', '4']);
  expect(errors).toEqual([]);
});
