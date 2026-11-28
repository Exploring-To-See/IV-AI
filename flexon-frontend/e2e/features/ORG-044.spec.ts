import { expect, test } from '@playwright/test';

import { asOrganiserDo, ensureOrganiser, evidence, finishTies, go, openTab, peek, startAsOrganiser, testLeague, watchErrors } from './_orgrun';

test('ORG-044 League: ties and their matches, tie results, league table', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'schedule');
  const ties = page.getByTestId('league-ties');
  await expect(ties).toContainText('Round 1');
  const hh = ties.getByRole('listitem').filter({ hasText: 'Salt Lake Smashers v Howrah Heat' });
  await expect(hh).toContainText('Completed 2–1');
  const today = ties.getByRole('listitem').filter({ hasText: 'Salt Lake Smashers v New Town Dinks' });
  await expect(today).toContainText('3:00 PM');
  for (const name of ["Men's doubles", "Women's doubles", 'Mixed doubles']) await expect(today.getByRole('link', { name: `Open ${name}` })).toBeVisible();
  await evidence(page, info, 'ORG-044', 'ties', { full: true });
  await today.getByRole('link', { name: "Open Men's doubles" }).click();
  await page.waitForURL(/\/organiser\/match\//);

  // Today's tie: Salt Lake Smashers win two of three (test hook).
  const tie = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.teams.listTies({ tournamentId: 'league1', limit: 50 });
    const t = r.ok ? r.data.items.find((x) => x.teamA?.name === 'Salt Lake Smashers' && x.teamB?.name === 'New Town Dinks') : undefined;
    return t?.id ?? '';
  });
  await finishTies(page, [tie], (m) => (m === 'xd' ? 1 : 0));
  await ensureOrganiser(page);
  await openTab(page, 'league1', 'schedule');
  await expect(page.getByTestId(`tie-result-${tie}`)).toHaveText('Completed 2–1');
  await openTab(page, 'league1', 'draw');
  const row = page.getByTestId('league-row-team-sls');
  await expect(row).toContainText('Salt Lake Smashers');
  // Phones drop P and D so the team name has room (design critique).
  const phone = (page.viewportSize()?.width ?? 0) < 768;
  // +/- is point difference, the one difference column of every table (D-34), as the API reads it.
  const pointDiff = await peek(page, async (mock) => {
    const r = await mock.api.teams.getTable({ tournamentId: 'league1' });
    return r.ok ? (r.data.rows.find((x) => x.team.name === 'Salt Lake Smashers')?.pointDiff ?? null) : null;
  });
  expect(pointDiff).toBeGreaterThan(0);
  const diff = `+${pointDiff}`;
  await expect(row.getByRole('cell')).toHaveText(phone ? ['1', 'Salt Lake Smashers', '2', '0', diff, '4'] : ['1', 'Salt Lake Smashers', '2', '2', '0', '0', diff, '4']);
  await expect(page.getByTestId('league-legend')).toContainText('+/-: point difference');
  await expect(page.getByTestId('league-table').getByRole('columnheader', { name: 'Point difference' })).toHaveText('+/-');
  await expect(page.getByTestId('tie-break-order')).toContainText('head to head among all tied teams');
  await evidence(page, info, 'ORG-044', 'table', { full: true });
  await go(page, '/play/t/league1?tab=standings');
  await expect(page.locator('body')).toContainText('Salt Lake Smashers');

  // Negative: a second generation is refused; no control types a tie result.
  await openTab(page, 'league1', 'draw');
  await expect(page.getByTestId('ties-generate')).toHaveCount(0);
  await openTab(page, 'league1', 'schedule');
  await expect(page.getByTestId('league-ties').locator('input')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('ORG-044 League: generate the ties of a new league', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'draw');
  const one = await testLeague(page, 'org044-one', 1);
  await openTab(page, one, 'draw');
  await page.getByTestId('ties-generate').click();
  await expect(page.getByTestId('run-notice')).toContainText('at least two');

  const id = await testLeague(page, 'org044-four', 4);
  await openTab(page, id, 'draw');
  await page.getByTestId('ties-generate').click();
  await expect(page.getByTestId('run-notice')).toContainText('6 ties made');
  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const t = await mock.api.teams.listTies({ tournamentId: id, limit: 50 });
    const m = await mock.api.matches.list({ tournamentId: id, limit: 100 });
    if (!t.ok || !m.ok) throw new Error('read failed');
    const twice = t.data.items.some((a) => t.data.items.some((b) => a !== b && a.round === b.round && [a.teamAId, a.teamBId].some((x) => x === b.teamAId || x === b.teamBId)));
    const again = await mock.api.teams.generateTies({ tournamentId: id });
    return { ties: t.data.items.length, perTie: t.data.items.map((x) => x.matchIds.length), matches: m.data.total, twice, again: again.ok ? 'ok' : again.error.code };
  });
  expect(facts).toEqual({ ties: 6, perTie: [3, 3, 3, 3, 3, 3], matches: 18, twice: false, again: 'invalid_state' });
  await openTab(page, id, 'schedule');
  await expect(page.getByTestId('league-ties').getByRole('listitem')).toHaveCount(6);
  await evidence(page, info, 'ORG-044', 'generated', { full: true });
  void asOrganiserDo;
  expect(errors).toEqual([]);
});
