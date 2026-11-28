/**
 * Shared steps of the referee specs: log in for a court through /ref, start a match as the organiser, finish
 * matches through the mock in Node, and read the audit log.
 */
import { expect, type Page } from '@playwright/test';

import { backend, peek } from './_play';

export const PIN = '2580';

/** At /ref: choose the court, type the PIN, start; lands on /ref/court/n. */
export async function refLogin(page: Page, court: number, pin = PIN): Promise<void> {
  await keepDeviceId(page);
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/ref');
  await page.getByTestId(`ref-court-${court}`).click();
  await page.getByTestId('ref-pin-input').fill(pin);
  await page.getByTestId('ref-start').click();
  await page.waitForURL(new RegExp(`/ref/court/${court}$`));
  await scorerReady(page);
}

/** The court view has loaded what it shows: the zones, the check, or a court state. */
export async function scorerReady(page: Page): Promise<void> {
  const shown = ['ref-zones', 'ref-check', 'ref-locked-state', 'ref-empty', 'ref-not-yours', 'ref-gate'].map((id) => page.getByTestId(id));
  await expect(shown.reduce((a, b) => a.or(b))).toBeVisible({ timeout: 15_000 });
}

/** The organiser starts a match (side A serves first unless told). */
export async function orgStart(page: Page, matchId: string, firstServer: 0 | 1 = 0): Promise<void> {
  await backend(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.matches.start({ matchId, firstServer });
    if (!r.ok) throw new Error(r.error.message);
  });
}

/** Audit entries of a match, newest first. */
export const auditOf = (page: Page, matchId: string) =>
  peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.audit.list({ matchId, limit: 50 } as never);
    if (!r.ok) throw new Error(r.error.message);
    return (r.data as { items: { action: string; by?: string; byName?: string; after?: unknown; reason?: string | null }[] }).items;
  });

/** The match as the API has it now. */
export const matchOf = (page: Page, matchId: string) =>
  peek(page, async (mock) => {
    const r = await mock.api.matches.get({ matchId });
    if (!r.ok) throw new Error(r.error.message);
    return r.data;
  });

/** The score call on the scorer. */
export const call = (page: Page) => page.getByTestId('ref-call').getAttribute('aria-label');

export async function expectCall(page: Page, text: string): Promise<void> {
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', text);
}

/** Taps a side's zone and waits for the tap to land (the 300 ms double-tap guard). */
export async function tapSide(page: Page, side: 0 | 1): Promise<void> {
  await page.getByTestId(`ref-zone-${side}`).click();
  await page.waitForTimeout(350);
}

/** Replaces navigator.wakeLock before the web app loads: `grant`, `reject` (refused) or `absent`. Counts in `__wake`. */
export async function stubWakeLock(page: Page, mode: 'grant' | 'reject' | 'absent' = 'grant'): Promise<void> {
  // The mock's network switch lives in the page: after a reload "no signal" is set again as soon as the mock is there.
  await page.addInitScript(() => {
    if (sessionStorage.getItem('e2e-offline') !== '1') return;
    const timer = setInterval(() => {
      const mock = (globalThis as unknown as { __FLEXON_MOCK__?: { network: { setOffline: (v: boolean) => void } } }).__FLEXON_MOCK__;
      if (!mock) return;
      mock.network.setOffline(true);
      clearInterval(timer);
    }, 1);
  });
  await page.addInitScript((m: string) => {
    const calls = { requests: 0, releases: 0, types: [] as string[] };
    (globalThis as unknown as { __wake: typeof calls }).__wake = calls;
    if (m === 'absent') {
      Object.defineProperty(navigator, 'wakeLock', { value: undefined, configurable: true });
      return;
    }
    Object.defineProperty(navigator, 'wakeLock', {
      configurable: true,
      value: {
        request: async (type: string) => {
          calls.requests += 1;
          calls.types.push(type);
          if (m === 'reject') throw new DOMException('Wake lock refused', 'NotAllowedError');
          return { released: false, release: async () => void (calls.releases += 1), addEventListener: () => undefined };
        },
      },
    });
  }, mode);
}

export const wakeCalls = (page: Page) => page.evaluate(() => (globalThis as unknown as { __wake: { requests: number; releases: number; types: string[] } }).__wake);

/** The organiser takes the scorer of a live match (force) and adds rallies; with `toEnd`, plays one side to the end and confirms. */
export async function orgScore(page: Page, matchId: string, winners: (0 | 1)[], opts: { toEnd?: 0 | 1; confirm?: boolean } = {}): Promise<void> {
  await backend(page, async (mock) => {
    await mock.organiser();
    const deviceId = 'e2e-organiser-device';
    const claim = await mock.api.scoring.claim({ matchId, deviceId, force: true });
    if (!claim.ok) throw new Error(claim.error.message);
    let seq = (claim.data.lastSeq ?? -1) + 1;
    let state = claim.data;
    const send = async (winner: 0 | 1) => {
      const r = await mock.api.scoring.submit({ matchId, deviceId, events: [{ type: 'rally', winner, clientId: `org-${matchId}-${seq}`, seq, at: await mock.controls.clock.now() }] });
      seq += 1;
      if (!r.ok) throw new Error(r.error.message);
      state = r.data;
    };
    for (const w of winners) await send(w);
    if (opts.toEnd !== undefined) while (!state.score.matchOver) await send(opts.toEnd);
    if (opts.confirm) {
      const done = await mock.api.scoring.confirm({ matchId, deviceId });
      if (!done.ok) throw new Error(done.error.message);
    }
    await mock.api.scoring.release({ matchId, deviceId });
  });
}

/** The rallies in a match's feed (newest first) as the API has them. */
export const ralliesOf = (page: Page, matchId: string) =>
  peek(page, async (mock) => {
    const r = await mock.api.matches.getFeed({ matchId, limit: 100 });
    return r.ok ? r.data.items.filter((i) => i.event.type === 'rally').map((i) => i.state.call) : [];
  });

/** Logs out at /ref and logs in for another court. */
export async function switchCourt(page: Page, court: number): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/ref');
  const out = page.getByTestId('ref-logout');
  const form = page.getByTestId('ref-pin-form');
  await expect(out.or(form)).toBeVisible();
  if (await out.isVisible()) await out.click();
  await expect(form).toBeVisible();
  await refLogin(page, court);
}

/** The zone of the side whose players include `name`. */
export const zoneOf = (page: Page, name: string) => page.getByRole('button', { name: new RegExp(`^Rally to ([^.]* and )?${name}`) });

/** Drags the slide's knob `fraction` of the way and lets go. */
export async function drag(page: Page, fraction: number): Promise<void> {
  const knob = page.getByTestId('ref-slide-knob');
  const track = await page.getByTestId('ref-slide').boundingBox();
  const box = await knob.boundingBox();
  if (!track || !box) throw new Error('no slide');
  const y = box.y + box.height / 2;
  const x0 = box.x + box.width / 2;
  const x1 = x0 + (track.width - box.width - 8) * fraction;
  await page.mouse.move(x0, y);
  await page.mouse.down();
  for (let i = 1; i <= 10; i += 1) await page.mouse.move(x0 + ((x1 - x0) * i) / 10, y);
  await page.mouse.up();
}

/** No signal: the mock refuses every call from this tab and the browser says it is offline. */
export async function goOffline(page: Page): Promise<void> {
  await page.evaluate(() => {
    sessionStorage.setItem('e2e-offline', '1');
    globalThis.__FLEXON_MOCK__?.network.setOffline(true);
  });
  await page.context().setOffline(true);
}
export async function goOnline(page: Page): Promise<void> {
  await page.evaluate(() => {
    sessionStorage.removeItem('e2e-offline');
    globalThis.__FLEXON_MOCK__?.network.setOffline(false);
  });
  await page.context().setOffline(false);
}

/** Reloads a court view: waits for the mock to save its store (its known limit), opens `url`, waits until it shows. */
export async function reopen(page: Page, url: string): Promise<void> {
  await page.waitForTimeout(800);
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto(url);
  await scorerReady(page);
}

/**
 * Stores this phone's scoring device id before the first scorer opens. Works around a race reported to the
 * contract keeper: on a device with no stored id, `useRallyQueue` makes two ids at once (`deviceIdOf` is
 * called from its memo and its effect), claims the scorer with one and keeps the other, so after a reload
 * the phone finds its own match "scored on another device" and its release never matches the lock.
 */
export async function keepDeviceId(page: Page): Promise<void> {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const open = indexedDB.open('keyval-store');
        open.onupgradeneeded = () => open.result.createObjectStore('keyval');
        open.onsuccess = () => {
          const db = open.result;
          const tx = db.transaction('keyval', 'readwrite');
          const store = tx.objectStore('keyval');
          const key = 'flexon:api/device-id';
          const got = store.get(key);
          got.onsuccess = () => {
            if (got.result === undefined) store.put(JSON.stringify('device-e2e-referee-phone'), key);
          };
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        };
        open.onerror = () => resolve();
      }),
  );
}
