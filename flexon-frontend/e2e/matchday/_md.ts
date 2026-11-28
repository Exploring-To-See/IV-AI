/**
 * Helpers of the matchday simulation (phase 9, MD-001 to MD-006): several tabs of one browser context share
 * one mock store, so realtime and cross-tab sync are the web app's own. Each tab acts in its own role.
 */
import fs from 'node:fs';
import path from 'node:path';

import { expect, type Page } from '@playwright/test';

import { tapSide } from '../features/_ref';

export const EVIDENCE = path.join(__dirname, '..', '..', 'docs', 'evidence', '_matchday');

export type Role = 'organiser' | 'player' | 'owner' | 'referee' | 'viewer';

/** Console errors, page errors and React warnings of a tab, tagged with its role. */
export function watch(page: Page, role: Role, into: string[]): void {
  page.on('console', (m) => {
    const text = m.text();
    if (m.type() === 'error') into.push(`${role}: ${text}`);
    else if (m.type() === 'warning' && /react|warning:/i.test(text)) into.push(`${role} (warning): ${text}`);
  });
  page.on('pageerror', (e) => into.push(`${role}: ${String(e)}`));
}

/** Full-page screenshots of a tab, light and dark, as `<step>-<role>__<w>-<scheme>.png`. */
export async function shot(page: Page, step: string, role: Role): Promise<void> {
  fs.mkdirSync(EVIDENCE, { recursive: true });
  const width = page.viewportSize()?.width ?? 0;
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(EVIDENCE, `${step}-${role}__${width}-${scheme}.png`), fullPage: true });
  }
  await page.emulateMedia({ colorScheme: 'light' });
}

/** A tab of the same context, logged out (it acts in no role until it logs in). */
export async function tab(page: Page, to: string): Promise<Page> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.waitForTimeout(400);
  const next = await page.context().newPage();
  await next.route(/youtube(-nocookie)?\.com|usapickleball\.org|globalpickleballfederation\.org/, (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }),
  );
  await next.goto('/play');
  await next.waitForFunction(() => Boolean(globalThis.__FLEXON_MOCK__));
  await next.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.ready();
    await m?.session.actAs(null);
    await m?.flush();
  });
  await next.goto(to);
  return next;
}

/**
 * Fresh loads that landed somewhere else than asked: the view painted the session another tab saved last
 * (`api/session` in device storage) and its guard redirected before the tab's own session was confirmed.
 * Each one is a defect reproduction for the report; the load is then tried once more.
 */
export const bounces: string[] = [];

/** Saves what the tab changed, then opens `url` as a fresh load; a bounce is recorded and the load retried. */
export async function open(page: Page, url: string): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.waitForTimeout(300);
  await page.goto(url);
  const want = new URL(url, page.url()).pathname;
  const path = () => new URL(page.url()).pathname;
  await page.waitForTimeout(1500);
  if (path() === want) return;
  // The guard sends the tab to the login first and the login on to Today once the tab's own session lands.
  await page.waitForTimeout(1500);
  bounces.push(`${url} -> ${path()}`);
  await page.goto(url);
  await expect.poll(path, { message: `second load of ${url}`, timeout: 5000 }).toBe(want);
  await page.waitForTimeout(1000);
  expect(path(), `second load of ${url} stays`).toBe(want);
}

/** Moves the mock's frozen clock to a venue time, `day` days after the matchday. */
export async function at(page: Page, time: string, day = 0): Promise<void> {
  await page.evaluate(
    async ([t, d]) => {
      const m = globalThis.__FLEXON_MOCK__;
      await m?.clock.setVenueTime(t as string, d as number);
      await m?.clock.freeze();
      await m?.flush();
    },
    [time, day] as const,
  );
}

/** The venue date `days` after today on the mock's clock. */
export async function venueDay(page: Page, days = 0): Promise<string> {
  const raw: unknown = await page.evaluate(async () => (await globalThis.__FLEXON_MOCK__?.clock.now()) ?? '');
  const now = typeof raw === 'string' ? Date.parse(raw) : Number(raw);
  return new Date(now + 330 * 60_000 + days * 86_400_000).toISOString().slice(0, 10);
}

/** Logs the tab out of the player role through Me. */
export async function playerLogout(page: Page): Promise<void> {
  await open(page, '/play/me');
  await page.getByTestId('me-logout').click();
  await expect(page.getByTestId('me-logout')).toHaveCount(0);
}

export type Who = { name: string; mobile: string };

/** Step 2 of the entry flow for a logged-out man: name, mobile, email, gender. */
export async function details(page: Page, who: Who): Promise<void> {
  await expect(page.getByTestId('details-step')).toBeVisible();
  await page.getByTestId('field-name').locator('input').fill(who.name);
  await page.getByTestId('field-mobile').locator('input').fill(who.mobile);
  const email = page.getByTestId('field-email').locator('input');
  if ((await email.count()) > 0) await email.fill(`${who.name.split(' ')[0]?.toLowerCase()}@example.com`);
  const gender = page.getByTestId('field-gender-trigger');
  if ((await gender.count()) > 0) {
    await gender.click();
    await page.getByRole('radio', { name: 'Man', exact: true }).click();
  }
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 3 of/);
}

/** Taps rallies to a side; handles the end-change and between-games steps on the way. */
export async function rally(ref: Page, side: 0 | 1, count: number): Promise<void> {
  for (let i = 0; i < count; i += 1) {
    await steps(ref);
    await tapSide(ref, side);
  }
}

/** Clears an end-change or between-games step if the scorer shows one. */
async function steps(ref: Page): Promise<void> {
  if (await ref.getByTestId('ref-between').isVisible()) {
    await ref.getByTestId('ref-start-game').click();
    await expect(ref.getByTestId('ref-between')).toHaveCount(0);
  }
  if (await ref.getByTestId('ref-change-ends').isVisible()) {
    await ref.getByTestId('ref-ends-changed').click();
    await expect(ref.getByTestId('ref-change-ends')).toHaveCount(0);
  }
}

/** Taps rallies to `side` until the match is over (the slide to confirm is offered). */
export async function playOut(ref: Page, side: 0 | 1): Promise<number> {
  let taps = 0;
  const knob = ref.getByTestId('ref-slide-knob');
  while (!(await knob.isVisible())) {
    if (taps > 60) throw new Error('the match did not end after 60 rallies');
    await rally(ref, side, 1);
    taps += 1;
  }
  return taps;
}

/** The smallest touch target among the visible buttons and links of a tab (CSS px). */
export async function smallestTarget(page: Page): Promise<{ size: number; label: string }> {
  return page.evaluate(() => {
    let best = { size: Infinity, label: '' };
    for (const el of Array.from(document.querySelectorAll('[role="button"], button, a[href], [role="link"], [role="tab"], [role="radio"], [role="checkbox"]'))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      const size = Math.min(r.width, r.height);
      if (size < best.size) best = { size, label: (el.getAttribute('aria-label') ?? (el as HTMLElement).innerText ?? '').slice(0, 60) };
    }
    return best;
  });
}

/** The pre-match check: side A won the toss and serves; each team's first-named player starts. */
export async function preMatch(ref: Page): Promise<void> {
  await expect(ref.getByTestId('ref-check')).toBeVisible();
  await ref.getByTestId('toss-0').click();
  await ref.getByTestId('starting-0-0').click();
  await ref.getByTestId('starting-1-0').click();
  await ref.getByTestId('check-start').click();
  await expect(ref.getByTestId('ref-check')).toHaveCount(0);
}
