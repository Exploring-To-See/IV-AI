import { expect, test } from '@playwright/test';

import { asOrganiser, backend, evidence, go, login, pay, start, watchErrors } from './_play';

const DAY = 86_400_000;

test('PLAY-030 entry for a league: the team, and its owner', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  // 1. The organiser publishes "Test Team League": 8 teams, ₹9,600 a team, squads of 6 to 10, entries open.
  let id = '';
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const now = Date.parse(await mock.controls.clock.now());
    const day = (n: number) => new Date(now + n * DAY).toISOString().slice(0, 10);
    const field = (key: string, state: 'required' | 'optional' | 'off', isLocked = false) => ({ key, state, isLocked });
    const r = await api.tournaments.create({
      clientId: 'e2e-league-0001',
      name: 'Test Team League',
      type: 'league',
      startsOn: day(20),
      endsOn: day(22),
      venueName: 'Flexon Arena, Salt Lake',
      courtCount: 4,
      format: { stage: 'rr_playoffs', groupCount: 1, qualifiersPerGroup: 4, matchMinutes: 40, pointsPerWin: 2, firstMatchTime: '10:00', walkoverAfterMinutes: 10 },
      league: { teamCount: 8, squadMin: 6, squadMax: 10, tieMatches: [{ id: 'md', category: 'mens', players: 2, name: "Men's doubles" }, { id: 'wd', category: 'womens', players: 2, name: "Women's doubles" }, { id: 'xd', category: 'mixed', players: 2, name: 'Mixed doubles' }], lineupWindowMinutes: 30, playoffTeamCount: 4 },
      categories: [{ name: 'Team league', discipline: 'team', eligibility: 'open', maxEntries: 8, feePaise: 960_000, feeUnit: 'team' }],
      form: {
        fields: [field('name', 'required', true), field('mobile', 'required', true), field('email', 'off'), field('team', 'required', true), field('rules', 'required', true)],
        questions: [],
        controls: { opensAt: new Date(now - DAY).toISOString(), closesAt: new Date(now + 10 * DAY).toISOString(), closedByOrganiserAt: null, approval: 'manual', whenFull: 'waitlist', collectsFee: true, refundPolicy: 'until_close', allowsPartnerRequests: false, partnerHoldHours: 48 },
      },
    } as never);
    if (!r.ok) throw new Error(r.error.message);
    id = r.data.id;
  });
  // 2. Aarav Sen: step 4 is Team, he becomes the owner, a name, squads of 6 to 10 (C-20).
  await login(page);
  await go(page, `/play/enter/${id}`);
  await page.locator('[data-testid^="category-"][role="radio"]').first().click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('details-step')).toBeVisible();
  await expect(page.getByTestId('field-name').locator('input')).toHaveValue('Aarav Sen');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('verify-done')).toBeVisible();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-title')).toHaveText('Team');
  await expect(page.getByTestId('team-step')).toContainText('You become the team owner');
  await expect(page.getByTestId('team-squad')).toHaveText('Squads are 6 to 10 players.');
  // 5. An empty name is refused.
  await page.getByTestId('enter-continue').click();
  await expect(page.getByText('Give the team a name.')).toBeVisible();
  await evidence(page, info, 'PLAY-030', 'team');
  // 3. Lake Town Lobbers: step 5 shows ₹9,600 for the team.
  await page.getByTestId('team-name').locator('input').fill('Lake Town Lobbers');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('pay-total')).toHaveText('₹9,600');
  // 6. No text uses the single word "app" (C-06).
  expect(await page.locator('body').innerText()).not.toMatch(/\bapps?\b/i);
  // 4. Paid: waiting for the organiser's approval, pointing to /owner (C-37).
  await pay(page, 'upi');
  await expect(page.getByTestId('ticket-status')).toHaveText('Waiting for approval');
  await expect(page.getByTestId('ticket-status-line')).toContainText('team owner view');
  await evidence(page, info, 'PLAY-030', 'ticket');
  await page.getByTestId('ticket-owner').click();
  await expect(page).toHaveURL(/\/owner$/);
  // 5. The name of a team already in the league is refused.
  await go(page, `/play/enter/${id}`);
  await page.locator('[data-testid^="category-"][role="radio"]').first().click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('field-name').locator('input')).toHaveValue('Aarav Sen');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('verify-done')).toBeVisible();
  await page.getByTestId('enter-continue').click();
  await page.getByTestId('team-name').locator('input').fill('Lake Town Lobbers');
  await page.getByTestId('enter-continue').click();
  await page.getByTestId('pay-accept').click();
  await page.getByTestId('enter-pay').click();
  await expect(page.getByText('A team with this name is already entered.')).toBeVisible();
  expect(await page.locator('body').innerText()).not.toMatch(/\bapps?\b/i);
  expect(errors).toEqual([]);
});
