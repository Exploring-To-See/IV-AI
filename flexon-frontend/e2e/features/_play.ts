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
import type { RegistrationForm } from '../../src/contract';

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
  await page.route(/youtube(-nocookie)?\.com/, (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }),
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
export async function rallies(
  page: Page,
  matchId: string,
  court: number,
  winners: (0 | 1)[],
): Promise<void> {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const deviceId = 'e2e-device-1';
    const claim = await mock.api.scoring.claim({ matchId, deviceId });
    if (!claim.ok) throw new Error(claim.error.message);
    let seq = (claim.data.lastSeq ?? -1) + 1;
    const at = await mock.controls.clock.now();
    const events = winners.map((winner) => ({
      type: 'rally' as const,
      winner,
      clientId: `e2e-${matchId}-${seq}`,
      seq: seq++,
      at,
    }));
    const sent = await mock.api.scoring.submit({ matchId, scorerToken: claim.data.scorerToken, events });
    if (!sent.ok) throw new Error(sent.error.message);
    await mock.api.scoring.release({ matchId, scorerToken: claim.data.scorerToken });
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
    const sent = await mock.api.scoring.submit({
      matchId,
      scorerToken: claim.data.scorerToken,
      events: [
        {
          type: 'undo',
          clientId: `e2e-undo-${seq}`,
          seq,
          at: await mock.controls.clock.now(),
          undoes: last,
        },
      ],
    });
    if (!sent.ok) throw new Error(sent.error.message);
    await mock.api.scoring.release({ matchId, scorerToken: claim.data.scorerToken });
  });
}

/** Log in at /play/login with a mobile and the demo paste helper. */
export async function login(page: Page, mobile = AARAV.mobile, name = NEW_PLAYER.name): Promise<void> {
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  await page.goto('/play/login');
  await page.getByTestId('login-mobile').locator('input').fill(mobile);
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  // A new mobile is asked for a name before the code is checked (D-C30).
  const asked = page.getByTestId('login-name');
  if (await asked.isVisible()) await asked.locator('input').fill(name);
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  // NEW-002: a player who also owns a team chooses the role; these helpers log in as the player.
  const landed = /\/play\/me|\/owner|\/organiser/;
  const choice = page.getByTestId('role-choice-player');
  await Promise.race([page.waitForURL(landed), choice.waitFor()]);
  if (await choice.isVisible()) await choice.click();
  await page.waitForURL(landed);
}

/** A new player logs in through the entry's verify step; this does it through Log in with a name. */
export async function loginNew(page: Page): Promise<void> {
  await login(page, NEW_PLAYER.mobile);
}

/** Screenshots of the page as it stands, light and dark, into docs/evidence/<feature>/. */
export async function evidence(
  page: Page,
  info: TestInfo,
  feature: string,
  name: string,
  opts: { full?: boolean } = {},
): Promise<void> {
  const dir = path.join(__dirname, '..', '..', 'docs', 'evidence', feature);
  fs.mkdirSync(dir, { recursive: true });
  const width = page.viewportSize()?.width ?? 0;
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.waitForTimeout(150);
    await page.screenshot({
      path: path.join(dir, `${name}-${width}-${scheme}.png`),
      fullPage: opts.full ?? false,
    });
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

export const XD30 = 'diwali-xd30';
export const MD35 = 'diwali-md35';
export const TANVI = { name: 'Tanvi Shah', mobile: '9830040097' };

/** Step 1: choose a category and continue. */
export async function chooseCategory(page: Page, categoryId: string): Promise<void> {
  await page.getByTestId(`category-${categoryId}`).click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 2 of/);
}

/** Step 2: the details Diwali asks for. Name and mobile only when they are not pre-filled. */
export async function fillDetails(
  page: Page,
  who?: { name: string; mobile: string },
): Promise<void> {
  await expect(page.getByTestId('details-step')).toBeVisible();
  await expect(page.getByTestId('field-name')).toBeVisible();
  if (who) {
    await page.getByTestId('field-name').locator('input').fill(who.name);
    await page.getByTestId('field-mobile').locator('input').fill(who.mobile);
  }
  const email = page.getByTestId('field-email').locator('input');
  if ((await email.count()) > 0 && !(await email.inputValue()))
    await email.fill('player@example.com');
  // The form's optional fields (gender) can render a moment after the name
  // field on a loaded machine; retry the last fill and Continue until step 3.
  await expect(async () => {
    const gender = page.getByTestId('field-gender-trigger');
    if (
      (await gender.count()) > 0 &&
      (await gender.getAttribute('aria-label'))?.endsWith('Choose one')
    ) {
      await gender.click();
      await page.getByRole('radio', { name: 'Woman', exact: true }).click();
    }
    if ((await page.getByTestId('enter-step-of').textContent())?.startsWith('Step 2'))
      await page.getByTestId('enter-continue').click();
    await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 3 of/, { timeout: 2000 });
  }).toPass({ timeout: 15000 });
}

/** Step 3: continue when verified, or paste the demo code and verify. */
export async function verifyStep(page: Page): Promise<void> {
  const done = page.getByTestId('verify-done');
  const step = page.getByTestId('code-step');
  await expect(done.or(step)).toBeVisible();
  if (await done.isVisible()) await page.getByTestId('enter-continue').click();
  else {
    await page.getByTestId('demo-paste').click();
    await page.getByTestId('code-verify').click();
  }
  await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 4 of/);
}

/** Step 4: the partner, or "find me a partner". */
export async function partnerStep(
  page: Page,
  partner: { name: string; mobile: string } | 'find',
): Promise<void> {
  if (partner === 'find') await page.getByTestId('partner-find').click();
  else {
    await page.getByTestId('partner-name').locator('input').fill(partner.name);
    await page.getByTestId('partner-mobile').locator('input').fill(partner.mobile);
  }
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 5 of/);
}

/** Steps 1 to 4 for Aarav (logged in) or a new player, ending on Pay. */
export async function toPay(
  page: Page,
  opts: {
    category?: string;
    who?: { name: string; mobile: string };
    partner?: { name: string; mobile: string } | 'find';
  } = {},
): Promise<void> {
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, opts.category ?? XD30);
  await fillDetails(page, opts.who);
  await verifyStep(page);
  await partnerStep(page, opts.partner ?? TANVI);
}

/** Ticks the box, pays, and in the checkout pays by `method` (UPI on desktop: "I have paid"). */
export async function pay(
  page: Page,
  method: 'upi' | 'card' | 'netbanking' = 'upi',
): Promise<void> {
  const tick = page.getByTestId('pay-accept');
  if ((await tick.getAttribute('aria-checked')) !== 'true') await tick.click();
  await page.getByTestId('enter-pay').click();
  await expect(page.getByTestId('checkout')).toBeVisible();
  if (method === 'upi') {
    const desk = page.getByTestId('upi-paid');
    if (await desk.isVisible()) await desk.click();
    else await page.getByTestId('upi-app-googlepay').click();
  } else if (method === 'card') {
    await page.getByTestId('checkout-method').getByRole('radio', { name: 'Card' }).click();
    await page.getByTestId('card-number').locator('input').fill('4111111111111111');
    await page.getByTestId('card-expiry').locator('input').fill('12/29');
    await page.getByTestId('card-cvv').locator('input').fill('123');
    await page.getByTestId('card-pay').click();
  } else {
    await page.getByTestId('checkout-method').getByRole('radio', { name: 'Net banking' }).click();
    await page.getByTestId('bank-select-trigger').click();
    await page.getByRole('radio', { name: 'HDFC Bank' }).click();
    await page.getByTestId('bank-pay').click();
  }
}

/** Places taken in a Diwali category, as the API has it. */
export const placesOf = (page: Page, categoryId: string) =>
  peek(page, async (mock) => {
    const t = await mock.api.tournaments.get({ tournamentId: 'diwali' });
    return t.ok ? (t.data.categories.find((c) => c.id === categoryId)?.places.taken ?? -1) : -1;
  });

/** Changes Diwali's entry controls or form fields as the organiser. */
export async function diwaliForm(
  page: Page,
  change: (form: RegistrationForm) => void,
): Promise<void> {
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const form = await api.tournaments.getForm({ tournamentId: 'diwali' });
    if (!form.ok) throw new Error(form.error.message);
    change(form.data);
    const r = await api.tournaments.updateForm({
      tournamentId: 'diwali',
      form: form.data as never,
    });
    if (!r.ok) throw new Error(r.error.message);
  });
}
