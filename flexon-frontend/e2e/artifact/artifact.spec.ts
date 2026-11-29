/**
 * The review artifact (D-27) as a claude.ai artifact frame serves it: one file, wrapped in a document skeleton,
 * at a deep path, under `script-src 'self' 'unsafe-inline'; connect-src 'self'`. Every step is reached by clicking,
 * never by loading a deep URL (the frame does not serve one). No console error, no failed or refused request.
 */
import path from 'node:path';

import { expect, test, type Page, type TestInfo } from '@playwright/test';

const DIR = path.join(__dirname, '..', '..', 'docs', 'evidence', 'SYS-artifact');

function watch(page: Page): string[] {
  const problems: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => problems.push(`page error: ${String(e)}`));
  page.on('requestfailed', (r) =>
    problems.push(`failed: ${r.url()} ${r.failure()?.errorText ?? ''}`),
  );
  page.on('response', (r) => {
    if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`);
  });
  return problems;
}

async function shot(page: Page, info: TestInfo, name: string): Promise<void> {
  const width = page.viewportSize()?.width ?? 0;
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(DIR, `${name}-${width}-${scheme}.png`) });
  }
  await page.emulateMedia({ colorScheme: 'light' });
  void info;
}

/** Opens the Demo dock and taps one of its controls. */
async function dock(page: Page, testID: string): Promise<void> {
  if (!(await page.getByTestId('demo-sheet').isVisible()))
    await page.getByTestId('demo-dock').click();
  await page.getByTestId(testID).click();
}

test('the one-file artifact runs from a deep path under the artifact CSP', async ({
  page,
}, info) => {
  test.setTimeout(180_000);
  const problems = watch(page);

  // 0. A role link (D-30): no dock; the organiser logs in by the real flow.
  await page.goto('/x/y/z/index.html#organiser');
  await expect(page).toHaveURL(/\/organiser/);
  await page.waitForTimeout(1500);
  await expect(page.getByTestId('demo-dock')).toHaveCount(0);
  await shot(page, info, '0-organiser-link');

  // 1. Home loads in a #tools tab (the dock shows there only); the boot script put the router at "/".
  await page.goto('/x/y/z/index.html#tools');
  await expect(page.getByTestId('flexon-home')).toBeVisible({ timeout: 20_000 });
  expect(new URL(page.url()).pathname).toBe('/');
  // The home's intro (D-33) plays once per visit: skip it with its control; the loops then play from the inlined files.
  const fx = page.getByTestId('home-broadcast');
  await expect(fx).toHaveAttribute('data-phase', /^(waiting|intro|settled)$/, { timeout: 20_000 });
  if ((await fx.getAttribute('data-phase')) !== 'settled') await page.getByTestId('intro-skip').click({ timeout: 5000 }).catch(() => undefined);
  await expect(fx).toHaveAttribute('data-phase', 'settled');
  await expect
    .poll(() => page.evaluate(() => Array.from(document.querySelectorAll('video')).filter((v) => !v.paused && v.readyState >= 2).length), { timeout: 15_000 })
    .toBeGreaterThan(0);
  const family = await page
    .getByTestId('flexon-home')
    .evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
  // D-35: one screen, no enquiry band, and nothing scrolls (the artifact frame included).
  await expect(page.getByTestId('enquiry-band')).toHaveCount(0);
  const fit = await page.evaluate(() => ({ scroll: document.scrollingElement?.scrollHeight ?? 0, height: innerHeight, ticker: document.querySelector('[data-testid="home-ticker"]')?.getBoundingClientRect().bottom ?? Infinity }));
  expect(fit.scroll).toBeLessThanOrEqual(fit.height);
  expect(fit.ticker).toBeLessThanOrEqual(fit.height + 0.5);
  await shot(page, info, '1-home');

  // 2. Into Play, by the pillar.
  await page.getByTestId('pillar-play').click();
  await expect(page).toHaveURL(/\/play$/);
  await expect(page.getByTestId('play-home')).toBeVisible();
  await shot(page, info, '2-play');

  // 3. A live match updates on its own (the ticker, about every 4 seconds).
  await dock(page, 'demo-go-play-live-match');
  await expect(page).toHaveURL(/\/play\/match\/m\d+$/);
  const board = page.getByTestId('scoreboard');
  await expect(board).toBeVisible();
  const before = await board.innerText();
  await expect
    .poll(() => board.innerText(), { timeout: 30_000, intervals: [1000] })
    .not.toBe(before);
  await shot(page, info, '3-live-match');

  // 4. The organiser, through the Demo dock.
  await dock(page, 'demo-be-organiser');
  await expect(page).toHaveURL(/\/organiser\/today$/);
  await expect(page.getByTestId('today-screen')).toBeVisible({ timeout: 15_000 });
  await shot(page, info, '4-organiser');

  // 5. The referee of court 1 scores a rally.
  await dock(page, 'demo-be-referee');
  await expect(page).toHaveURL(/\/ref\/court\/1$/);
  const zones = page.getByTestId('ref-zones');
  await expect(zones).toBeVisible({ timeout: 15_000 });
  const call = page.getByTestId('ref-call');
  const was = await call.getAttribute('aria-label');
  await page.getByTestId('ref-zone-0').click();
  await expect(call).not.toHaveAttribute('aria-label', was ?? '');
  await expect(page.getByTestId('demo-dock')).toBeVisible();
  await shot(page, info, '5-referee');

  // 6. The owner submits a lineup: the window opens 30 minutes before the 3:00 PM tie, so the clock moves on first.
  await dock(page, 'demo-be-owner');
  await expect(page).toHaveURL(/\/owner\/tie$/);
  for (let i = 0; i < 5; i += 1) {
    await dock(page, 'demo-jump');
    await expect(page.getByTestId('demo-done')).toHaveText('Clock moved on 30 minutes');
  }
  await expect(page.getByTestId('demo-state')).toContainText('PM');
  await dock(page, 'demo-go-owner-lineup');
  await expect(page).toHaveURL(/\/owner\/lineup$/);
  for (const [match, players] of Object.entries({
    md: ['as', 'km'],
    wd: ['ab', 'ir'],
    xd: ['nb', 'kp'],
  })) {
    for (const player of players) {
      const chip = page.getByTestId(`pick-${match}-${player}`);
      if ((await chip.getAttribute('aria-pressed')) !== 'true') await chip.click();
    }
  }
  await page.getByTestId('lineup-submit').click();
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-submitted')).toContainText('Submitted');
  await shot(page, info, '6-owner-lineup');

  expect(family.length).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});

/** Pastes the labelled helper's code (or PIN) and checks it. */
async function paste(page: Page, verify: string): Promise<void> {
  await expect(page.getByTestId('demo-helper')).toBeVisible({ timeout: 15_000 });
  await page.getByTestId('demo-paste').click();
  await page.getByTestId(verify).click();
}

// D-30: every role link signs in by its own flow, with no Demo dock. Each link opens in its own tab of one browser, as
// a reviewer would open them; the tabs share the one demo backend but each keeps its own signed-in person, so after
// all four sign in, a reload of each tab still shows its own role.
test('each role link signs in by its own flow in its own tab, with no dock', async ({ context }, info) => {
  test.setTimeout(240_000);
  const tabs: string[][] = [];
  const open = async (hash: string): Promise<Page> => {
    const tab = await context.newPage();
    tabs.push(watch(tab));
    await tab.goto(`/x/y/z/index.html#${hash}`);
    return tab;
  };
  const noDock = (tab: Page) => expect(tab.getByTestId('demo-dock')).toHaveCount(0);

  // Organiser: work email, then the emailed code.
  const organiser = await open('organiser');
  await organiser.getByTestId('login-email').locator('input').fill('ops@flexonventures.in');
  await organiser.getByTestId('login-send').click();
  await paste(organiser, 'code-verify');
  await expect(organiser).toHaveURL(/\/organiser\/today$/);
  await expect(organiser.getByTestId('today-tiles')).toBeVisible({ timeout: 15_000 });
  await noDock(organiser);
  await shot(organiser, info, '7-organiser-today');

  // Referee: court 1 and its PIN.
  const referee = await open('referee');
  await referee.getByTestId('ref-court-1').click();
  await paste(referee, 'ref-start');
  await expect(referee).toHaveURL(/\/ref\/court\/1$/);
  await expect(referee.getByTestId('ref-zones').or(referee.getByTestId('ref-check'))).toBeVisible({ timeout: 15_000 });
  await noDock(referee);
  await shot(referee, info, '8-referee-court');

  // Captain (team owner): mobile, then the WhatsApp code.
  const captain = await open('captain');
  await expect(captain).toHaveURL(/\/owner/);
  await captain.getByTestId('owner-mobile').locator('input').fill('9830012345');
  await captain.getByTestId('owner-send').click();
  await paste(captain, 'code-verify');
  await expect(captain).toHaveURL(/\/owner\/tie$/, { timeout: 15_000 });
  await noDock(captain);
  await shot(captain, info, '9-captain-tie');

  // Player: Tanvi Shah, who owns no team, from Play home's Log in.
  const player = await open('player');
  await expect(player.getByTestId('play-home')).toBeVisible({ timeout: 20_000 });
  await noDock(player);
  await player.getByTestId('play-appbar-login').filter({ visible: true }).first().click();
  await player.getByTestId('login-mobile').locator('input').fill('9830040097');
  await player.getByTestId('login-send').click();
  await paste(player, 'code-verify');
  await expect(player).toHaveURL(/\/play\/me/, { timeout: 15_000 });
  await shot(player, info, '10-player-me');

  // Each tab still has its own person after the others signed in.
  await organiser.bringToFront();
  await expect(organiser.getByTestId('today-tiles')).toBeVisible();
  await expect(organiser).toHaveURL(/\/organiser\/today$/);
  await referee.bringToFront();
  await expect(referee).toHaveURL(/\/ref\/court\/1$/);
  await captain.bringToFront();
  await expect(captain).toHaveURL(/\/owner\/tie$/);

  expect(tabs.flat()).toEqual([]);
});
