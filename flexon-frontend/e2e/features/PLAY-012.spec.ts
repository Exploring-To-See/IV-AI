import { expect, test, type Locator } from '@playwright/test';

import { actor, evidence, start, watchErrors } from './_browse';

const cells = async (row: Locator) => row.getByRole('cell').allInnerTexts();

test('PLAY-012 Standings tab', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Mixed doubles 3.5, Group A: P, W, L, games, points, table points; Das / Roy credited with m090.
  await start(page, '/play/t/kol26?tab=standings');
  await page.getByTestId('cat-kol26-xd35').click();
  const groupA = page.getByTestId('standings-group-0');
  await expect(groupA.getByRole('columnheader')).toHaveText(['#', 'Team', 'P', 'W', 'L', 'GD', 'PD', 'Pts']);
  const dasRoy = groupA.getByRole('row', { name: /Das \/ Roy/ });
  await expect(dasRoy).toBeVisible();
  const [, name, played, won] = await cells(dasRoy);
  expect(name).toBe('Das / Roy');
  expect(Number(won)).toBeGreaterThanOrEqual(1);
  expect(Number(played)).toBeGreaterThanOrEqual(Number(won));
  // 2. Qualifiers marked per the setting (top 2) and the tie-break note.
  await expect(groupA.getByRole('row', { name: /Qualifies/ })).toHaveCount(2);
  await expect(page.getByTestId('tiebreak-note')).toContainText('The top 2 of each group go through');
  await expect(page.getByTestId('tiebreak-note')).toContainText(
    'matches won, then head to head among all tied pairs, point difference over all games, point difference in head-to-head games, point difference against the next-highest pair, then points scored',
  );
  await expect(page.getByTestId('tiebreak-note')).not.toContainText('game difference');
  await evidence(page, info, 'PLAY-012', 'mixed-3-5');

  // 3. Men's singles, Group B: a different table.
  await page.getByTestId('cat-kol26-ms').click();
  const msB = page.getByTestId('standings-group-1');
  await expect(msB).toContainText('Banerjee');
  await expect(msB).not.toContainText('Das / Roy');
  await expect(msB.getByRole('row', { name: /\bDas\b/ })).toBeVisible();
  const before = await cells(msB.getByRole('row', { name: /\bDas\b/ }));

  // 4. m103 finished and confirmed with Das winning: his played and won rise by one, no reload.
  const ref = await actor(page, { referee: 3 });
  await ref.finish('m103', 0);
  await ref.close();
  await expect
    .poll(async () => (await cells(msB.getByRole('row', { name: /\bDas\b/ }))).slice(2, 4).map(Number), { timeout: 4000 })
    .toEqual([Number(before[2]) + 1, Number(before[3]) + 1]);

  // 5. The league table: Salt Lake Smashers played 1, won 1, 2 points.
  await page.goto('/play/t/league1?tab=standings');
  const slsRow = page.getByTestId('league-table').getByRole('row', { name: /Salt Lake Smashers/ });
  await expect(slsRow).toBeVisible();
  const sls = await cells(slsRow);
  expect([sls[2], sls[3], sls[sls.length - 1]]).toEqual(['1', '1', '2']);
  await evidence(page, info, 'PLAY-012', 'league');

  // 6. Diwali has no Standings tab.
  await page.goto('/play/t/diwali');
  await expect(page.getByRole('tab', { name: 'Standings' })).toHaveCount(0);
  expect(errors).toEqual([]);
});
