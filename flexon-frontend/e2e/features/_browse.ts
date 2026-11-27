/**
 * Shared steps of the Play browse specs (home, tournaments, tournament page, players, alerts, rules, court).
 *
 * `actor(page, role)` opens a second tab of the same browser, finds the web app's own API client in it and
 * logs that tab in as the role. Its writes go through the real mock handlers and reach the first tab as
 * realtime events over the tabs' BroadcastChannel, exactly as a referee's or organiser's device would, so
 * "updates without a reload" is tested for real. The first tab keeps its own session (D-C14).
 */
import { expect, type Locator, type Page } from '@playwright/test';

import { login as loginAtPlay } from './_play';

export { evidence, start, watchErrors } from './_play';

/** Everything the mock changed is saved, so a reload that follows reads it (the mock saves on a short debounce). */
export async function flush(page: Page): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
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

type Role = 'organiser' | 'player' | { referee: number };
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
    type Fiber = { memoizedProps?: { value?: { client?: { adapter?: string } } }; return: Fiber | null };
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

async function callIn<T>(page: Page, namespace: string, method: string, input?: unknown): Promise<T> {
  return page.evaluate(
    async ([ns, m, arg]) => {
      const client = (globalThis as Record<string, unknown>).__e2eClient as Record<string, Record<string, (i: unknown) => Promise<{ ok: boolean; data?: unknown; error?: { code: string; message: string } }>>>;
      const result = await client[ns as string]?.[m as string]?.(arg);
      if (!result) throw new Error(`${String(ns)}.${String(m)} is missing`);
      if (!result.ok) throw new Error(`${String(ns)}.${String(m)}: ${result.error?.code} ${result.error?.message}`);
      return result.data as T;
    },
    [namespace, method, input] as const,
  ) as Promise<T>;
}

/** A second tab logged in as `role`, calling the API as that role. */
export async function actor(page: Page, role: Role): Promise<Actor> {
  const tab = await page.context().newPage();
  await tab.goto('/');
  await bindClient(tab);
  const call = <T,>(ns: string, m: string, input?: unknown) => callIn<T>(tab, ns, m, input);
  if (typeof role === 'object') {
    const hint = await call<{ code: string }>('auth', 'demoCodeHint', { kind: 'court_pin', court: role.referee });
    await call('auth', 'loginReferee', { court: role.referee, pin: hint.code });
  } else {
    const request = await call<{ id: string }>(
      'auth',
      'requestCode',
      role === 'organiser' ? { channel: 'email', role, email: ORGANISER_EMAIL } : { channel: 'whatsapp', role, mobile: AARAV_MOBILE },
    );
    const hint = await call<{ code: string }>('auth', 'demoCodeHint', { kind: 'login_code', requestId: request.id });
    await call('auth', 'verifyCode', { requestId: request.id, code: hint.code });
  }
  const finish = async (matchId: string, winner: 0 | 1) => {
    const deviceId = `e2e-${matchId}`;
    let state = await call<{ lastSeq: number | null; score: { matchOver: boolean } }>('scoring', 'claim', { matchId, deviceId, force: true });
    let seq = (state.lastSeq ?? -1) + 1;
    const at = await tab.evaluate(() => globalThis.__FLEXON_MOCK__?.clock.now());
    while (!state.score.matchOver) {
      state = await call('scoring', 'submit', { matchId, deviceId, events: [{ type: 'rally', winner, clientId: `${deviceId}:${seq}`, seq, at }] });
      seq += 1;
    }
    await call('scoring', 'confirm', { matchId, deviceId });
  };
  return { page: tab, call, finish, close: () => tab.close() };
}

/** Moves a match by minutes from where it is now, to a court, as the organiser. Returns the new instant. */
export async function moveBy(org: Actor, matchId: string, minutes: number, court: number): Promise<string> {
  const m = await org.call<{ scheduledAt: string }>('matches', 'get', { matchId });
  const at = new Date(Date.parse(m.scheduledAt) + minutes * 60_000).toISOString();
  await org.call('matches', 'move', { matchId, scheduledAt: at, court });
  return at;
}

/** The whole page's text must not scroll sideways at this width. */
export async function expectNoSideScroll(page: Page): Promise<void> {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

export const isPhone = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;
export const isWide = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;
