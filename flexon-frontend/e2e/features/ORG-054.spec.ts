import { expect, test } from '@playwright/test';

import { evidence, finishTies, go, openTab, peek, startAsOrganiser, testLeague, watchErrors } from './_orgrun';

test('ORG-054 League playoffs from the top four of the table', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'draw');
  // Negative first: league1's round robin is not finished.
  await expect(page.getByTestId('playoffs-wait')).toContainText(/\d+ ties? (is|are) still to play/);
  await expect(page.getByTestId('playoffs-make')).toBeDisabled();
  await evidence(page, info, 'ORG-054', 'wait');

  const id = await testLeague(page, 'org054-league', 4, 'rr_playoffs');
  await openTab(page, id, 'draw');
  await page.getByTestId('ties-generate').click();
  await expect(page.getByTestId('run-notice')).toContainText('6 ties made');
  const rr = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.teams.listTies({ tournamentId: id, limit: 50 });
    return r.ok ? r.data.items.map((t) => t.id) : [];
  });
  await finishTies(page, rr, () => 0);
  await openTab(page, id, 'draw');
  await page.getByTestId('playoffs-make').click();
  await expect(page.getByTestId('run-notice')).toContainText('Semi-finals and the final are made');
  await expect(page.getByTestId('playoffs')).toContainText('Semi-final');
  await expect(page.getByTestId('playoffs')).toContainText('Final');
  await evidence(page, info, 'ORG-054', 'made', { full: true });

  const made = await peek(page, async (mock) => {
    await mock.organiser();
    const table = await mock.api.teams.getTable({ tournamentId: id });
    const ties = await mock.api.teams.listTies({ tournamentId: id, limit: 50 });
    if (!table.ok || !ties.ok) throw new Error('read failed');
    const order = table.data.rows.map((r) => r.team.name);
    const semis = ties.data.items.filter((t) => t.stage === 'semi_final').map((t) => [t.teamA?.name, t.teamB?.name]);
    return { order, semis, final: ties.data.items.filter((t) => t.stage === 'final').length, perTie: ties.data.items.filter((t) => t.stage !== 'round_robin').map((t) => t.matchIds.length) };
  });
  expect(made.semis).toEqual([
    [made.order[0], made.order[3]],
    [made.order[1], made.order[2]],
  ]);
  expect(made.final).toBe(1);
  info.annotations.push({ type: 'playoff matches per tie', description: made.perTie.join(',') });

  await go(page, `/play/t/${id}?tab=bracket`);
  await expect(page.getByRole('tab', { name: 'Bracket' })).toBeVisible();
  expect(errors).toEqual([]);
});
