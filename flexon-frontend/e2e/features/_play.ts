/**
 * Shared steps of the Play match, entry and account specs.
 *
 * `backend(page, fn)` runs organiser or referee actions that have no view yet through the real mock
 * handlers: it exports the browser's store, imports it into a mock in Node, runs `fn` there with the API
 * (as organiser, referee or player), and imports the result back into the browser, whose views then read
 * everything again. The browser's own sessions are kept.
 */
import fs from 'node:fs';
import path from 'node:path';

import { expect, type Page, type TestInfo } from '@playwright/test';

import { createTestMock, type TestMock } from '../../src/api/mock/__tests__/harness';

export const AARAV = { mobile: '9830012345', name: 'Aarav Sen' };
export const NEW_PLAYER = { mobile: '9876543210', name: 'Test Player' };

export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => {
    // A refused read (403 from the mock is not HTTP) never logs; anything that does is a fault.
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

/** Reset to the seed, ticker off, clock frozen at 12:10 PM on the matchday, no latency; then open `to`. */
export async function start(page: Page, to: string): Promise<void> {
  await page.route(/youtube(-nocookie)?\.com/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }));
  await page.goto('/play');
  await page.waitForFunction(() => Boolean(globalThis.__FLEXON_MOCK__));
  await page.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    if (!m) throw new Error('no mock');
    await m.ready();
    await m.reset();
    await m.ticker.disable();
    await m.clock.setVenueTime('12:10:00');
    await m.clock.freeze();
    m.network.setLatency(0);
    await m.flush();
  });
  await page.goto(to);
}

type Snap = unknown;
/** Runs `fn` against the browser's store through the API in Node, then puts the store back in the browser. */
export async function backend(page: Page, fn: (mock: TestMock) => Promise<void>): Promise<void> {
  const snap = await page.evaluate(() => globalThis.__FLEXON_MOCK__?.snapshot.export());
  const mock = createTestMock();
  await mock.controls.snapshot.import(snap as Snap);
  await fn(mock);
  const after = await mock.controls.snapshot.export();
  await page.evaluate(async (s) => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.snapshot.import(s);
    await m?.flush();
  }, after as never);
}

/** Organiser session in the Node mock. */
export async function asOrganiser(mock: TestMock) {
  await mock.organiser();
  return mock.api;
}

/** Adds rallies to a live match as its court's referee. */
export async function rallies(page: Page, matchId: string, court: number, winners: (0 | 1)[]): Promise<void> {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const deviceId = 'e2e-device-1';
    const claim = await mock.api.scoring.claim({ matchId, deviceId });
    if (!claim.ok) throw new Error(claim.error.message);
    let seq = (claim.data.lastSeq ?? -1) + 1;
    const at = await mock.controls.clock.now();
    const events = winners.map((winner) => ({ type: 'rally' as const, winner, clientId: `e2e-${matchId}-${seq}`, seq: seq++, at }));
    const sent = await mock.api.scoring.submit({ matchId, deviceId, events });
    if (!sent.ok) throw new Error(sent.error.message);
    await mock.api.scoring.release({ matchId, deviceId });
  });
}

/** Undoes the last rally of a live match as its court's referee. */
export async function undoLast(page: Page, matchId: string, court: number): Promise<void> {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const deviceId = 'e2e-device-1';
    const claim = await mock.api.scoring.claim({ matchId, deviceId });
    if (!claim.ok) throw new Error(claim.error.message);
    const feed = await mock.api.matches.getFeed({ matchId, limit: 1 });
    if (!feed.ok || !feed.data.items[0]) throw new Error('no feed');
    const last = feed.data.items[0].event.clientId;
    const seq = (claim.data.lastSeq ?? -1) + 1;
    const sent = await mock.api.scoring.submit({ matchId, deviceId, events: [{ type: 'undo', clientId: `e2e-undo-${seq}`, seq, at: await mock.controls.clock.now(), undoes: last }] });
    if (!sent.ok) throw new Error(sent.error.message);
    await mock.api.scoring.release({ matchId, deviceId });
  });
}

/** Log in at /play/login with a mobile and the demo paste helper. */
export async function login(page: Page, mobile = AARAV.mobile): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/play/login');
  await page.getByTestId('login-mobile').locator('input').fill(mobile);
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/play\/me|\/owner|\/organiser/);
}

/** A new player logs in through the entry's verify step; this does it through Log in with a name. */
export async function loginNew(page: Page): Promise<void> {
  await login(page, NEW_PLAYER.mobile);
}

/** Screenshots of the page as it stands, light and dark, into docs/evidence/<feature>/. */
export async function evidence(page: Page, info: TestInfo, feature: string, name: string, opts: { full?: boolean } = {}): Promise<void> {
  const dir = path.join(__dirname, '..', '..', 'docs', 'evidence', feature);
  fs.mkdirSync(dir, { recursive: true });
  const width = page.viewportSize()?.width ?? 0;
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(dir, `${name}-${width}-${scheme}.png`), fullPage: opts.full ?? false });
  }
  await page.emulateMedia({ colorScheme: 'light' });
  void info;
}

/** The text of a test id. */
export const textOf = (page: Page, id: string) => page.getByTestId(id).innerText();

/** Reads through the API in Node without changing the browser's store. */
export async function peek<T>(page: Page, fn: (mock: TestMock) => Promise<T>): Promise<T> {
  const snap = await page.evaluate(() => globalThis.__FLEXON_MOCK__?.snapshot.export());
  const mock = createTestMock();
  await mock.controls.snapshot.import(snap as Snap);
  return fn(mock);
}

/** Opens a URL as a fresh load, after the mock has saved what changed (it saves a quarter second later). */
export async function go(page: Page, url: string): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto(url);
}
