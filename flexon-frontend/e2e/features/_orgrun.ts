/**
 * Shared steps of the organiser running-tab specs (ORG-028 to ORG-078): reset and freeze the mock, log in as
 * the organiser through the login view, and open a tab of a tournament.
 */
import { expect, type Page } from '@playwright/test';

import { backend, start } from './_play';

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

/** The tournament view's tab, through the dev preview route until the tab shell imports the tabs. */
export async function openTab(page: Page, tournamentId: string, tab: 'players' | 'teams' | 'draw' | 'schedule'): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto(`/organiser/run-preview/${tournamentId}?tab=${tab}`);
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
