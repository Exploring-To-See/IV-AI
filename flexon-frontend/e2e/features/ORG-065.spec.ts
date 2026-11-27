import { expect, test } from '@playwright/test';

import { draft } from '../../src/api/mock/__tests__/harness';
import { loginOrganiser, open } from './_org';
import { backend, evidence, peek, watchErrors } from './_play';

const MOBILE = '+919876543210';

test('ORG-065 approve or reject a league team entry', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. A league "Test Team League" (8 teams, ₹9,600 a team, squads of 6 to 10); Test Player enters Lake Town Lobbers and pays.
  await loginOrganiser(page);
  let leagueId = '';
  await backend(page, async (mock) => {
    await mock.organiser();
    const now = Date.parse(await mock.controls.clock.now());
    const day = (n: number) => new Date(now + n * 86_400_000).toISOString();
    const league = await mock.api.tournaments.create(
      draft(
        {
          clientId: 'wizard-ttl',
          name: 'Test Team League',
          startsOn: day(20).slice(0, 10),
          endsOn: day(40).slice(0, 10),
          type: 'league',
          format: { stage: 'rr_playoffs', groupCount: 1, qualifiersPerGroup: 2, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '17:00', walkoverAfterMinutes: 10 },
          league: { teamCount: 8, squadMin: 6, squadMax: 10, tieMatches: [{ id: 'md', category: 'mens', players: 2, name: "Men's doubles" }], lineupWindowMinutes: 30, playoffTeamCount: 4 },
          categories: [{ name: 'Team league', discipline: 'team', eligibility: 'open', maxEntries: 8, feePaise: 960_000, feeUnit: 'team' }],
        },
        { approval: 'manual', opensAt: day(-1), closesAt: day(10) },
      ),
    );
    if (!league.ok) throw new Error(league.error.message);
    leagueId = league.data.id;
    for (const [mobile, name, team] of [[MOBILE, 'Test Player', 'Lake Town Lobbers'], ['+919876500077', 'Second Player', 'Dum Dum Drivers']] as const) {
      await mock.player(mobile, name);
      const made = await mock.api.entries.create({ tournamentId: league.data.id, categoryId: league.data.categories[0]?.id ?? '', answers: {}, partner: null, wantsPartner: false, team: { name: team }, acceptsRules: true });
      if (!made.ok) throw new Error(made.error.message);
      const paid = await mock.api.payments.pay({ orderId: made.data.order?.id ?? '', method: 'upi' });
      if (!paid.ok) throw new Error(paid.error.message);
    }
  });
  // 3. Before approval the owner login refuses the mobile.
  const before = await peek(page, async (mock) => {
    const r = await mock.api.auth.requestCode({ channel: 'whatsapp', role: 'owner', mobile: MOBILE });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(before).toBe('not_registered');
  // 2. To review: Lake Town Lobbers, the league, the entrant, Paid ₹9,600, Approve and Reject.
  await open(page, '/organiser/entries');
  const row = page.locator('[data-testid^="review-"]', { hasText: 'Lake Town Lobbers' });
  await expect(row).toContainText('Test Team League');
  await expect(row).toContainText('League team');
  await expect(row).toContainText('Paid ₹9,600');
  await evidence(page, info, 'ORG-065', 'review');
  // 4. Approve: Confirmed; the owner login opens the team.
  await row.getByRole('button', { name: /^Approve/ }).click();
  await expect(row).toHaveCount(0);
  const owner = await peek(page, async (mock) => {
    const s = await mock.owner(MOBILE);
    const mine = await mock.api.teams.listMine();
    return { teams: s.teamIds.length, name: mine.ok ? mine.data[0]?.name : null };
  });
  expect(owner).toEqual({ teams: 1, name: 'Lake Town Lobbers' });
  // 5. Reject another team with a reason: a refund of ₹9,600 under Refunds.
  const other = page.locator('[data-testid^="review-"]', { hasText: 'Dum Dum Drivers' });
  await other.getByRole('button', { name: /^Reject/ }).click();
  await page.getByTestId('reason-field').locator('input').fill('League is full of local teams');
  await page.getByTestId('reason-confirm').click();
  await expect(other).toHaveCount(0);
  await page.getByTestId('entries-tabs').getByRole('tab', { name: 'Refunds' }).click();
  await expect(page.getByText('Requested ₹9,600')).toBeVisible();
  void leagueId;
  expect(errors).toEqual([]);
});
