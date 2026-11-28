/**
 * Shared steps of the team owner specs (OWN-*, ORG-047, ORG-055, NEW-002). Organiser actions that have no
 * view yet run through the real mock handlers with `backend` (see `_play.ts`).
 */
import { expect, type Page } from '@playwright/test';

import { go } from './_play';

export const AARAV = '9830012345';
export const KABIR = '9830022211';
export const HOWRAH = '9831177788';
export const SLS = 'team-sls';
export const NTD = 'team-ntd';
export const HH = 'team-hh';
export const TIE = 'tie-03';
export const LEAGUE = 'league1';
/** The lineup every spec submits for Salt Lake Smashers. */
export const SLS_LINEUP = { md: ['as', 'km'], wd: ['ab', 'ir'], xd: ['nb', 'kp'] } as const;
export const NTD_LINEUP = { md: ['arnab-ghosh', 'sourav-dutta'], wd: ['shreya-ray', 'diya-bose'], xd: ['joy-paul', 'trisha-dasgupta'] } as const;

/** Moves the mock's frozen clock to a venue time on the matchday and saves it. */
export async function setTime(page: Page, time: string, dayOffset = 0): Promise<void> {
  await page.evaluate(
    async ([t, d]) => {
      const m = globalThis.__FLEXON_MOCK__;
      await m?.clock.setVenueTime(t as string, d as number);
      await m?.clock.freeze();
      await m?.flush();
    },
    [time, dayOffset] as const,
  );
}

/** Moves the frozen clock on by `ms`. */
export async function advance(page: Page, ms: number): Promise<void> {
  await page.evaluate(async (n) => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.clock.advance(n);
    await m?.flush();
  }, ms);
}

/** Logs in at /owner with a registered mobile and the demo helper; lands on /owner/tie. */
export async function ownerLogin(page: Page, mobile = AARAV): Promise<void> {
  await go(page, '/owner');
  const input = page.getByTestId('owner-mobile').locator('input');
  const helper = page.getByTestId('demo-helper');
  // The form can re-render once the session read settles after a load: type again if the number was lost.
  await expect(async () => {
    if (!(await helper.isVisible())) {
      await input.fill(mobile);
      await expect(input).toHaveValue(/^\d{5} \d{5}$/);
      await page.getByTestId('owner-send').click();
    }
    await expect(helper).toBeVisible({ timeout: 2000 });
  }).toPass({ timeout: 15_000 });
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/owner\/tie$/);
}

/** Picks the lineup on /owner/lineup and submits it; back on /owner/tie. */
export async function pickLineup(page: Page, picks: Record<string, readonly string[]> = SLS_LINEUP): Promise<void> {
  await go(page, '/owner/lineup');
  for (const [match, players] of Object.entries(picks)) {
    for (const player of players) {
      const chip = page.getByTestId(`pick-${match}-${player}`);
      if ((await chip.getAttribute('aria-pressed')) !== 'true') await chip.click();
    }
  }
  await page.getByTestId('lineup-submit').click();
  await page.waitForURL(/\/owner\/tie$/);
}

/** The navigation of the owner view at this width: the side rail from 1024 px, else the tab bar. */
export const ownerNav = (page: Page) => ((page.viewportSize()?.width ?? 0) >= 1024 ? page.getByTestId('owner-siderail').getByRole('link') : page.getByTestId('owner-tabbar').getByRole('tab'));

/** The ISO instant of a venue time (Asia/Kolkata, UTC+5:30) on the matchday, or `dayOffset` days from it. */
export async function venueInstant(page: Page, time: string, dayOffset = 0): Promise<string> {
  const matchday = await page.evaluate(async () => {
    const snap = (await globalThis.__FLEXON_MOCK__?.snapshot.export()) as { db: { anchor: { matchday: string } } } | undefined;
    return snap?.db.anchor.matchday ?? '';
  });
  const day = new Date(Date.parse(`${matchday}T00:00:00Z`) + dayOffset * 86_400_000).toISOString().slice(0, 10);
  return new Date(`${day}T${time.length === 5 ? `${time}:00` : time}+05:30`).toISOString();
}

/** Logs out through the account sheet and waits for the login. */
export async function ownerLogout(page: Page): Promise<void> {
  await page.getByTestId('owner-appbar').getByRole('button', { name: /^Account/ }).click();
  await page.getByTestId('owner-account-logout').click();
  await expect(page.getByTestId('owner-login-form')).toBeVisible();
}

/** Runs `fn` as another team's owner in the Node mock, then puts Aarav's owner session back for the browser tab. */
export const restoreAarav = async (mock: { owner: (mobile?: string) => Promise<unknown> }) => {
  await mock.owner(`+91${AARAV}`);
};

/** A real 1 x 1 PNG, for the photo controls. */
export const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');

/** As the organiser in the Node mock: walkovers on the tie's matches (`winners[i]` for match i), after their walkover time. */
export async function walkovers(page: Page, tieId: string, winners: readonly (0 | 1 | null)[], at: string): Promise<void> {
  const { backend, asOrganiser } = await import('./_play');
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    await mock.controls.clock.set(at);
    const ties = await api.teams.listTies({ tournamentId: LEAGUE, limit: 50 });
    const tie = ties.ok ? ties.data.items.find((t) => t.id === tieId) : undefined;
    if (!tie) throw new Error(`no ${tieId}`);
    for (const [i, winner] of winners.entries()) {
      const matchId = tie.matchIds[i];
      if (winner === null || !matchId) continue;
      const r = await api.matches.awardWalkover({ matchId, winner, reason: 'Test: result' });
      if (!r.ok) throw new Error(`${matchId}: ${r.error.message}`);
    }
  });
}
