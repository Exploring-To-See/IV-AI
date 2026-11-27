/**
 * Shared steps of the organiser operations specs: the seeded matchday at 12:10 PM and the organiser login.
 * Clock moves go through the mock's test hook; backend actions (rallies, a referee's confirm) through `backend`.
 */
import { expect, type Page } from '@playwright/test';

import { playOut } from '../../src/api/mock/__tests__/harness';

import { backend, go, peek, start } from './_play';

export const ORGANISER_EMAIL = 'ops@flexonventures.in';

/** Reset, freeze at 12:10 PM, open /organiser and log in with the demo paste helper. Ends on /organiser/today. */
export async function loginOrganiser(page: Page): Promise<void> {
  await start(page, '/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/organiser\/today$/);
  await expect(page.getByTestId('today-tiles')).toBeVisible();
}

/** Moves the mock's clock to a venue time today and waits for the save. */
export async function venueTime(page: Page, time: string): Promise<void> {
  await page.evaluate(async (t) => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.clock.setVenueTime(t);
    await m?.clock.freeze();
    await m?.flush();
  }, time);
}

/** Opens an organiser URL as a fresh load. */
export const open = (page: Page, url: string) => go(page, url);

/** Plays a live match out for `winner` as its court's referee and, with `confirm`, confirms the result. */
export async function finish(page: Page, matchId: string, court: number, opts: { winner?: 0 | 1; confirm?: boolean } = {}): Promise<void> {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const deviceId = `e2e-ref-${court}`;
    await playOut(mock, matchId, deviceId, opts.winner ?? 0);
    if (opts.confirm) {
      const done = await mock.api.scoring.confirm({ matchId, deviceId });
      if (!done.ok) throw new Error(done.error.message);
    }
    await mock.api.scoring.release({ matchId, deviceId });
  });
}

/** Confirms a finished match as its court's referee. */
export async function confirmResult(page: Page, matchId: string, court: number): Promise<void> {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const deviceId = `e2e-ref-${court}`;
    const claim = await mock.api.scoring.claim({ matchId, deviceId });
    if (!claim.ok) throw new Error(claim.error.message);
    const done = await mock.api.scoring.confirm({ matchId, deviceId });
    if (!done.ok) throw new Error(done.error.message);
  });
}

/** The referee's scoring device on a court sends one heartbeat. */
export async function heartbeat(page: Page, court: number): Promise<void> {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const sent = await mock.api.scoring.heartbeat({ court, deviceId: `e2e-ref-${court}`, queuedCount: 0 });
    if (!sent.ok) throw new Error(sent.error.message);
  });
}

/** Wins of one entry in its category's group table, read as anyone. */
export async function winsOf(page: Page, categoryId: string, entryId: string): Promise<number> {
  return peek(page, async (mock) => {
    const st = await mock.api.draw.getStandings({ categoryId });
    const row = st.ok ? st.data.groups.flatMap((g) => g.rows).find((r) => r.id === entryId) : undefined;
    return row?.won ?? -1;
  });
}
