import { expect, test, type Browser, type Page } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';
import { settleHome } from './_eco';

/**
 * ECO-001 as D-31 and D-33 decided it: the "Serve" intro, a night match broadcast, about 2 s, once per visit, a tap,
 * any key or the Skip control skips it without opening a tile, and nothing under reduced motion.
 */

/** Records every phase the home goes through in this tab (pending, waiting, intro, settled). */
async function recordPhases(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const seen: string[] = [];
    (window as unknown as { __phases: string[] }).__phases = seen;
    new MutationObserver(() => {
      const p = document.querySelector('[data-testid="home-broadcast"]')?.getAttribute('data-phase');
      if (p && seen[seen.length - 1] !== p) seen.push(p);
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-phase'] });
  });
}
/** The phases after the first pass (`pending` is the static page before the script decides). */
const phases = (page: Page) => page.evaluate(() => (window as unknown as { __phases: string[] }).__phases.filter((p) => p !== 'pending'));

/** A new visit: a new browser context, the mock reset and its clock frozen, then `/`. */
async function newVisit(browser: Browser, page: Page, reducedMotion: 'reduce' | 'no-preference' = 'no-preference') {
  const ctx = await browser.newContext({ viewport: page.viewportSize() ?? undefined, reducedMotion });
  const tab = await ctx.newPage();
  const errors = watchErrors(tab);
  await recordPhases(tab);
  await start(tab, '/');
  return { ctx, tab, errors };
}

/** What moves: Web Animations and CSS animations that are running, and the loops that play. */
const motion = (page: Page) =>
  page.evaluate(() => ({
    running: document.getAnimations().filter((a) => a.playState === 'running').map((a) => (a as CSSAnimation).animationName || 'waapi'),
    playing: Array.from(document.querySelectorAll('video')).filter((v) => !v.paused).length,
    loaded: Array.from(document.querySelectorAll('video')).filter((v) => v.getAttribute('src')).length,
    actors: document.querySelectorAll('.fx-ia').length,
  }));

test('ECO-001 The Serve intro plays once per visit, then the settled screen', async ({ browser, page }, info) => {
  test.setTimeout(90_000);
  // 1. A new visit: the intro plays (the dark arena, the mark, the ball, the lights), about 2 s, then settles by itself.
  const { ctx, tab, errors } = await newVisit(browser, page);
  const fx = tab.getByTestId('home-broadcast');
  await expect(fx).toHaveAttribute('data-phase', 'intro', { timeout: 15_000 });
  const began = Date.now();
  await expect(tab.getByTestId('intro-skip')).toBeVisible();
  await expect.poll(async () => (await motion(tab)).actors).toBe(1);
  // Hold one frame of the intro for the evidence (the lights coming on), then let it run on.
  await tab.waitForTimeout(700);
  await tab.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  await evidence(tab, info, 'ECO-001', 'intro-frame');
  await tab.evaluate(() => document.getAnimations().forEach((a) => a.play()));
  await expect(fx).toHaveAttribute('data-phase', 'settled', { timeout: 6000 });
  expect(Date.now() - began).toBeLessThan(4500);
  // Settled: no actors left, the Skip control gone, the loops on screen play, the ticker crawls, the lights flicker.
  await expect(tab.getByTestId('intro-skip')).toHaveCount(0);
  await expect.poll(async () => (await motion(tab)).playing, { timeout: 10_000 }).toBeGreaterThan(0);
  const settled = await motion(tab);
  expect(settled.actors).toBe(0);
  expect(settled.running).toContain('waapi');
  expect(settled.running).toContain('fx-flick');
  expect(await phases(tab)).toEqual(['waiting', 'intro', 'settled']);
  expect(await tab.evaluate(() => sessionStorage.getItem('flexon/home-intro'))).toBe('1');
  await evidence(tab, info, 'ECO-001', 'home');

  // 2. Once per visit: into PLAY and back, and a reload, settle at once with no intro.
  await tab.getByTestId('pillar-play').click();
  await expect(tab).toHaveURL(/\/play$/);
  await expect(tab.getByTestId('play-home')).toBeVisible();
  await tab.goBack();
  await expect(fx).toHaveAttribute('data-phase', 'settled');
  await tab.reload();
  await expect(tab.getByTestId('pillar-play')).toContainText('Open now');
  await expect(fx).toHaveAttribute('data-phase', 'settled');
  expect(await phases(tab)).toEqual(['settled']);
  expect(errors).toEqual([]);
  await ctx.close();
});

test('ECO-001 A tap or a key skips the intro without opening a tile', async ({ browser, page }) => {
  test.setTimeout(60_000);
  // 3. A tap on PLAY while the intro runs: the settled screen at once, and still on /.
  const one = await newVisit(browser, page);
  const fx = one.tab.getByTestId('home-broadcast');
  await expect(fx).toHaveAttribute('data-phase', 'intro', { timeout: 15_000 });
  const box = await one.tab.getByTestId('pillar-play').boundingBox();
  if (!box) throw new Error('no PLAY tile');
  await one.tab.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(fx).toHaveAttribute('data-phase', 'settled', { timeout: 1000 });
  await one.tab.waitForTimeout(400);
  expect(new URL(one.tab.url()).pathname).toBe('/');
  expect((await motion(one.tab)).actors).toBe(0);
  // The next tap is a tap: PLAY opens.
  await one.tab.getByTestId('pillar-play').click();
  await expect(one.tab).toHaveURL(/\/play$/);
  expect(one.errors).toEqual([]);
  await one.ctx.close();

  // Any key skips it too.
  const two = await newVisit(browser, page);
  await expect(two.tab.getByTestId('home-broadcast')).toHaveAttribute('data-phase', 'intro', { timeout: 15_000 });
  await two.tab.keyboard.press('Shift');
  await expect(two.tab.getByTestId('home-broadcast')).toHaveAttribute('data-phase', 'settled', { timeout: 1000 });
  expect(new URL(two.tab.url()).pathname).toBe('/');
  expect(two.errors).toEqual([]);
  await two.ctx.close();
});

test('ECO-001 Negative: reduced motion shows the settled screen at once, and /play has no intro', async ({ browser, page }) => {
  test.setTimeout(60_000);
  // 4. Reduced motion: no intro, nothing moves, no loop is loaded.
  const calm = await newVisit(browser, page, 'reduce');
  const fx = calm.tab.getByTestId('home-broadcast');
  await expect(calm.tab.getByTestId('pillar-play')).toContainText('Open now', { timeout: 15_000 });
  await expect(fx).toHaveAttribute('data-phase', 'settled');
  await calm.tab.waitForTimeout(800);
  expect(await phases(calm.tab)).toEqual(['settled']);
  expect(await motion(calm.tab)).toEqual({ running: [], playing: 0, loaded: 0, actors: 0 });
  await expect(calm.tab.getByTestId('intro-skip')).toHaveCount(0);
  expect(calm.errors).toEqual([]);
  await calm.ctx.close();

  // 5. /play first in a new visit: the Sports Hub home at once, no brand moment over it.
  const other = await browser.newContext({ viewport: page.viewportSize() ?? undefined });
  const q = await other.newPage();
  await q.goto('/play', { waitUntil: 'load' });
  await expect(q.getByTestId('play-home')).toBeVisible({ timeout: 15_000 });
  expect((await motion(q)).actors).toBe(0);
  await expect(q.getByTestId('intro-skip')).toHaveCount(0);
  await other.close();
});

test('ECO-001 Pause stops the loops, the ticker crawl and the flicker', async ({ page }) => {
  const errors = watchErrors(page);
  await start(page, '/');
  await settleHome(page);
  await expect.poll(async () => (await motion(page)).playing, { timeout: 10_000 }).toBeGreaterThan(0);
  const pause = page.getByTestId('home-pause');
  await expect(pause).toHaveAccessibleName('Pause moving pictures and ticker');
  const box = await pause.boundingBox();
  expect(box && box.width >= 44 && box.height >= 44).toBe(true);
  await pause.click();
  await expect(pause).toHaveAccessibleName('Play moving pictures and ticker');
  await expect.poll(() => motion(page)).toMatchObject({ running: [], playing: 0 });
  // Paused stays paused: a second later nothing has moved.
  const x = () => page.locator('.fx-track').evaluate((el) => getComputedStyle(el).transform);
  const at = await x();
  await page.waitForTimeout(1000);
  expect(await x()).toBe(at);
  await pause.click();
  await expect(pause).toHaveAccessibleName('Pause moving pictures and ticker');
  await expect.poll(async () => (await motion(page)).playing).toBeGreaterThan(0);
  expect((await motion(page)).running).toContain('fx-flick');
  expect(errors).toEqual([]);
});
