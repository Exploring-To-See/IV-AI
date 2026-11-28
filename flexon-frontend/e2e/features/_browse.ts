/**
 * Shared steps of the Play browse specs (home, tournaments, tournament page, players, alerts, rules, court).
 *
 * `actor(page, role)` opens a second tab of the same browser, finds the web app's own API client in it and
 * logs that tab in as the role. Its writes go through the real mock handlers and reach the first tab as
 * realtime events over the tabs' BroadcastChannel, exactly as a referee's or organiser's device would, so
 * "updates without a reload" is tested for real. The first tab keeps its own session (D-C14).
 */
import fs from 'node:fs';
import path from 'node:path';

import { expect, type Locator, type Page, type TestInfo } from '@playwright/test';

/** Console errors and page errors of a page: every spec ends by expecting none. */
export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

/** Reset to the seed, ticker off, clock frozen at 12:10 PM on the matchday, no latency; then open `to`. */
export async function start(page: Page, to: string): Promise<void> {
  await page.route(
    /youtube(-nocookie)?\.com|usapickleball\.org|globalpickleballfederation\.org/,
    (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }),
  );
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
  });
  await page.goto(to);
}

/** Screenshots of the viewport, light and dark, into docs/evidence/<feature>/<name>-<width>-<scheme>.png. */
export async function evidence(
  page: Page,
  info: TestInfo,
  feature: string,
  name: string,
): Promise<void> {
  const dir = path.join(__dirname, '..', '..', 'docs', 'evidence', feature);
  fs.mkdirSync(dir, { recursive: true });
  const width = page.viewportSize()?.width ?? 0;
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(dir, `${name}-${width}-${scheme}.png`) });
  }
  await page.emulateMedia({ colorScheme: 'light' });
  void info;
}

/** Log in at /play/login (the account view) with the demo paste helper. */
async function loginAtPlay(page: Page, mobile = '9830012345'): Promise<void> {
  await page.goto('/play/login');
  await page.getByTestId('login-mobile').locator('input').fill(mobile);
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  // NEW-002: a player who also owns a team chooses the role; these helpers log in as the player.
  const landed = /\/play\/me|\/owner|\/organiser/;
  const choice = page.getByTestId('role-choice-player');
  await Promise.race([page.waitForURL(landed), choice.waitFor()]);
  if (await choice.isVisible()) await choice.click();
  await page.waitForURL(landed);
}

/** Everything the mock changed is saved, so a reload that follows reads it (the mock saves on a short debounce). */
export async function flush(page: Page): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  // The hooks' writes are saved on the mock's 250 ms debounce, which `flush()` of the test hook does not
  // always cover (reported to the contract keeper): wait it out before a reload.
  await page.waitForTimeout(400);
}

/** Log in at /play/login as Aarav Sen with the demo paste helper, then let the session be saved. */
export async function login(page: Page): Promise<void> {
  await loginAtPlay(page);
  await flush(page);
}

export const ORGANISER_EMAIL = 'ops@flexonventures.in';
export const AARAV_MOBILE = '+919830012345';

/** The first visible match of a locator (rails render a phone rail and a desktop grid; one is hidden). */
export const shown = (l: Locator) => l.filter({ visible: true }).first();

type Role = 'organiser' | 'player' | { referee: number } | { player: string; name?: string };
export type Actor = {
  page: Page;
  call: <T = unknown>(namespace: string, method: string, input?: unknown) => Promise<T>;
  /** Plays a live match to its end for one side and confirms it, as the court's referee would. */
  finish: (matchId: string, winner: 0 | 1) => Promise<void>;
  close: () => Promise<void>;
};

async function bindClient(page: Page): Promise<void> {
  await page.waitForFunction(() => Boolean(globalThis.__FLEXON_MOCK__));
  await page.evaluate(async () => {
    await globalThis.__FLEXON_MOCK__?.ready();
    type Fiber = {
      memoizedProps?: { value?: { client?: { adapter?: string } } };
      return: Fiber | null;
    };
    for (const el of Array.from(document.querySelectorAll('body *'))) {
      const key = Object.keys(el).find((k) => k.startsWith('__reactFiber$'));
      if (!key) continue;
      let fiber = (el as unknown as Record<string, Fiber | null>)[key] ?? null;
      while (fiber) {
        const client = fiber.memoizedProps?.value?.client;
        if (client?.adapter) {
          (globalThis as Record<string, unknown>).__e2eClient = client;
          return;
        }
        fiber = fiber.return;
      }
    }
    throw new Error('API client not found');
  });
}

async function callIn<T>(
  page: Page,
  namespace: string,
  method: string,
  input?: unknown,
): Promise<T> {
  return page.evaluate(
    async ([ns, m, arg]) => {
      const client = (globalThis as Record<string, unknown>).__e2eClient as Record<
        string,
        Record<
          string,
          (
            i: unknown,
          ) => Promise<{ ok: boolean; data?: unknown; error?: { code: string; message: string } }>
        >
      >;
      const result = await client[ns as string]?.[m as string]?.(arg);
      if (!result) throw new Error(`${String(ns)}.${String(m)} is missing`);
      if (!result.ok)
        throw new Error(
          `${String(ns)}.${String(m)}: ${result.error?.code} ${result.error?.message}`,
        );
      return result.data as T;
    },
    [namespace, method, input] as const,
  ) as Promise<T>;
}

/** A second tab logged in as `role`, calling the API as that role. */
export async function actor(page: Page, role: Role): Promise<Actor> {
  // A tab opened within a quarter of a second of another tab's write may start from the store before it
  // (src/api/mock/README.md, known limits): let the last write be saved first.
  await page.waitForTimeout(400);
  const tab = await page.context().newPage();
  await tab.goto('/');
  await bindClient(tab);
  const call = <T>(ns: string, m: string, input?: unknown) => callIn<T>(tab, ns, m, input);
  if (typeof role === 'object' && 'player' in role) {
    const request = await call<{ id: string }>('auth', 'requestCode', {
      channel: 'whatsapp',
      role: 'player',
      mobile: role.player,
    });
    const hint = await call<{ code: string }>('auth', 'demoCodeHint', {
      kind: 'login_code',
      requestId: request.id,
    });
    await call('auth', 'verifyCode', {
      requestId: request.id,
      code: hint.code,
      ...(role.name ? { name: role.name } : {}),
    });
  } else if (typeof role === 'object') {
    const hint = await call<{ code: string }>('auth', 'demoCodeHint', {
      kind: 'court_pin',
      court: role.referee,
    });
    await call('auth', 'loginReferee', { court: role.referee, pin: hint.code });
  } else {
    const request = await call<{ id: string }>(
      'auth',
      'requestCode',
      role === 'organiser'
        ? { channel: 'email', role, email: ORGANISER_EMAIL }
        : { channel: 'whatsapp', role, mobile: AARAV_MOBILE },
    );
    const hint = await call<{ code: string }>('auth', 'demoCodeHint', {
      kind: 'login_code',
      requestId: request.id,
    });
    await call('auth', 'verifyCode', { requestId: request.id, code: hint.code });
  }
  const finish = async (matchId: string, winner: 0 | 1) => {
    const deviceId = `e2e-${matchId}`;
    const claim = await call<{ lastSeq: number | null; scorerToken: string; score: { matchOver: boolean } }>(
      'scoring',
      'claim',
      { matchId, deviceId, force: true },
    );
    const { scorerToken } = claim;
    let state: { lastSeq: number | null; score: { matchOver: boolean } } = claim;
    let seq = (state.lastSeq ?? -1) + 1;
    const at = await tab.evaluate(() => globalThis.__FLEXON_MOCK__?.clock.now());
    while (!state.score.matchOver) {
      state = await call('scoring', 'submit', {
        matchId,
        scorerToken,
        events: [{ type: 'rally', winner, clientId: `e2e-${matchId}:${seq}`, seq, at }],
      });
      seq += 1;
    }
    await call('scoring', 'confirm', { matchId, scorerToken });
  };
  // Closing waits out the mock's save debounce, so the tab's last writes reach storage for the next tab.
  const close = async () => {
    await tab.waitForTimeout(400);
    await tab.close();
  };
  return { page: tab, call, finish, close };
}

/** Moves a match by minutes from where it is now, to a court, as the organiser. Returns the new instant. */
export async function moveBy(
  org: Actor,
  matchId: string,
  minutes: number,
  court: number,
): Promise<string> {
  const m = await org.call<{ scheduledAt: string }>('matches', 'get', { matchId });
  const at = new Date(Date.parse(m.scheduledAt) + minutes * 60_000).toISOString();
  await org.call('matches', 'move', { matchId, scheduledAt: at, court });
  return at;
}

/** The whole page's text must not scroll sideways at this width. */
export async function expectNoSideScroll(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

export const isPhone = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;
export const isWide = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;
