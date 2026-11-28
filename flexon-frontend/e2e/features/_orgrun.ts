/**
 * Shared steps of the organiser running-tab specs (ORG-028 to ORG-078): reset and freeze the mock, log in as
 * the organiser through the login view, and open a tab of a tournament.
 */
import { expect, type Page } from '@playwright/test';

import { backend, peek, start } from './_play';

export { backend, evidence, go, peek, start, watchErrors } from './_play';

/** Logs in at /organiser with the work email and the code from the demo paste helper. */
export async function loginOrganiser(page: Page): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/organiser');
  await page.getByTestId('login-email').locator('input').fill('ops@flexonventures.in');
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-paste')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/organiser\/today/);
}

/** Reset to the seed at 12:10 PM, log in as organiser, then open a tab of a tournament. */
export async function startAsOrganiser(page: Page, tournamentId: string, tab: 'players' | 'teams' | 'draw' | 'schedule'): Promise<void> {
  await start(page, '/play');
  await loginOrganiser(page);
  await openTab(page, tournamentId, tab);
}

/** A tab of the organiser's tournament view. */
export async function openTab(page: Page, tournamentId: string, tab: 'players' | 'teams' | 'draw' | 'schedule'): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  const url = `/organiser/t/${tournamentId}?tab=${tab}`;
  // A navigation the web app starts on its own (a redirect after login) can abort the first try.
  await page.goto(url).catch(() => page.goto(url));
}

/** Publishes a small tournament through the API as organiser, dated from the mock's clock; answers its id. */
export async function testTournament(page: Page, make: (now: number) => Record<string, unknown>, controls: Record<string, unknown> = {}): Promise<string> {
  let id = '';
  await backend(page, async (mock) => {
    await mock.organiser();
    const now = Date.parse(await mock.controls.clock.now());
    const { draft } = await import('../../src/api/mock/__tests__/harness');
    const made = await mock.api.tournaments.create(draft(make(now) as never, controls as never) as never);
    if (!made.ok) throw new Error(made.error.message);
    id = made.data.id;
  });
  return id;
}

/** A calendar date `days` after the instant `now`, at the venue. */
export const dayFrom = (now: number, days: number) => new Date(now + 330 * 60_000 + days * 86_400_000).toISOString().slice(0, 10);

/** A player enters a category through the API and pays online; answers the entry id. `partner: null` asks for a partner. */
export async function playerEnters(page: Page, who: { mobile: string; name?: string; gender: 'M' | 'F' }, categoryId: string, partner: { name: string; mobile: string } | null, tournamentId = 'diwali'): Promise<string> {
  let id = '';
  await backend(page, async (mock) => {
    await mock.player(who.mobile, who.name);
    const made = await mock.api.entries.create({ tournamentId, categoryId, answers: { email: 'player@example.com', gender: who.gender }, partner, wantsPartner: partner === null, team: null, acceptsRules: true });
    if (!made.ok) throw new Error(made.error.message);
    if (made.data.order) {
      const paid = await mock.api.payments.pay({ orderId: made.data.order.id, method: 'upi' });
      if (!paid.ok) throw new Error(paid.error.message);
    }
    id = made.data.entry.id;
  });
  return id;
}

/** Organiser calls through the API (test hook), each of which must succeed. */
export async function asOrganiserDo(page: Page, calls: ((api: Awaited<ReturnType<typeof import('../../src/api/mock/__tests__/harness').createTestMock>>['api']) => Promise<{ ok: boolean; error?: { message: string } }>)[]): Promise<void> {
  await backend(page, async (mock) => {
    await mock.organiser();
    for (const call of calls) {
      const r = await call(mock.api);
      if (!r.ok) throw new Error(r.error?.message ?? 'refused');
    }
  });
}

export const DIWALI_CATS = ['diwali-md35', 'diwali-wd35', 'diwali-xdo', 'diwali-xd30'];

/** Closes Diwali's entries and generates and confirms a draw of two groups (top 2) in every category. */
export async function confirmDiwaliDraws(page: Page): Promise<void> {
  await asOrganiserDo(page, [
    (api) => api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: true }),
    ...DIWALI_CATS.flatMap((categoryId) => [
      (api: Api) => api.draw.generate({ categoryId, groupCount: 2, qualifiersPerGroup: 2 }),
      (api: Api) => api.draw.confirm({ categoryId }),
    ]),
  ]);
}
type Api = Awaited<ReturnType<typeof import('../../src/api/mock/__tests__/harness').createTestMock>>['api'];

const TIE_MATCHES = [
  { id: 'md', category: 'mens', players: 2, name: "Men's doubles" },
  { id: 'wd', category: 'womens', players: 2, name: "Women's doubles" },
  { id: 'xd', category: 'mixed', players: 2, name: 'Mixed doubles' },
];

/** Publishes a test league of `teams` teams (test hook), with entries closed; answers its id. */
export async function testLeague(page: Page, clientId: string, teams: number, stage: 'rr' | 'rr_playoffs' = 'rr'): Promise<string> {
  const id = await testTournament(page, (now) => ({
    clientId,
    name: `Test League ${clientId}`,
    type: 'league',
    startsOn: dayFrom(now, 10),
    endsOn: dayFrom(now, 16),
    courtCount: 2,
    format: { stage, groupCount: 1, qualifiersPerGroup: 4, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '17:00', walkoverAfterMinutes: 10 },
    league: { teamCount: 8, squadMin: 6, squadMax: 10, tieMatches: TIE_MATCHES, lineupWindowMinutes: 30, playoffTeamCount: stage === 'rr_playoffs' ? 4 : 0 },
    categories: [{ name: 'Team league', discipline: 'team', eligibility: 'open', maxEntries: 8, feePaise: 0, feeUnit: 'team' }],
  }));
  await asOrganiserDo(page, [
    ...['Alpha Aces', 'Bravo Blasters', 'Charlie Chargers', 'Delta Dinks', 'Echo Eagles'].slice(0, teams).map((name) => (api: Api) => api.teams.create({ tournamentId: id, name, owner: null })),
    (api: Api) => api.tournaments.setEntriesClosed({ tournamentId: id, isClosed: true }),
  ]);
  return id;
}

/** Awards every match of these ties to `winner(match)` by walkover, with the clock moved past the ties (test hook). */
export async function finishTies(page: Page, tieIds: string[], winner: (tieMatchId: string) => 0 | 1): Promise<void> {
  await backend(page, async (mock) => {
    await mock.organiser();
    const ties = [];
    for (const tieId of tieIds) {
      const r = await mock.api.matches.list({ tieId, limit: 20 });
      if (!r.ok) throw new Error(r.error.message);
      ties.push(...r.data.items);
    }
    const last = Math.max(...ties.map((m) => Date.parse(m.scheduledAt)));
    const now = Date.parse(await mock.controls.clock.now());
    if (last + 3 * 3_600_000 > now) {
      await mock.controls.clock.set(new Date(last + 3 * 3_600_000).toISOString());
      // Days later the organiser session has run out (SEC-11): log in again.
      await mock.organiser();
    }
    for (const m of ties) {
      const r = await mock.api.matches.awardWalkover({ matchId: m.id, winner: winner(m.tieMatchId ?? ''), reason: 'Test hook result' });
      if (!r.ok) throw new Error(`${m.id}: ${r.error.message}`);
    }
  });
}

/**
 * SEC-06: the owner login answers every mobile alike at "Send code"; whether the mobile may log in shows only at
 * the code. Answers 'ok', 'access_paused' (a session whose only teams are paused) or the refusal's code.
 */
export async function ownerLoginOutcome(page: Page, mobile: string): Promise<string> {
  return peek(page, async (mock) => {
    await mock.controls.session.actAs(null);
    const request = await mock.api.auth.requestCode({ channel: 'whatsapp', role: 'owner', mobile });
    if (!request.ok) return request.error.code;
    const hint = await mock.api.auth.demoCodeHint({ kind: 'login_code', requestId: request.data.id });
    const code = hint.ok && hint.data.code ? hint.data.code : '482913';
    const session = await mock.api.auth.verifyCode({ requestId: request.data.id, code });
    if (!session.ok) return session.error.code;
    return session.data.teamIds.length === 0 && session.data.pausedTeamIds.length > 0 ? 'access_paused' : 'ok';
  });
}

/** Logs the organiser in again when the session ran out (SEC-11), for example after the clock moved days on. */
export async function ensureOrganiser(page: Page): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/organiser/today');
  const tiles = page.getByTestId('today-tiles');
  const email = page.getByTestId('login-email');
  await expect(tiles.or(email)).toBeVisible({ timeout: 15_000 });
  // The session is read from the device first: give a kept session the moment it takes to land on Today.
  await page.waitForTimeout(1000);
  if (await tiles.isVisible()) return;
  await loginOrganiser(page);
}
