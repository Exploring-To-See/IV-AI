import { expect, test, type Page } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { shoot } from './_eco';

/** Running animations, and whether each is the Live dot's pulse (1.6 s, endless: `src/ui/motion/Pulse`). */
async function running(page: Page): Promise<{ name: string; live: boolean }[]> {
  return page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => a.playState === 'running')
      .map((a) => {
        const timing = a.effect?.getTiming();
        return { name: (a as CSSAnimation).animationName ?? a.constructor.name, live: timing?.duration === 1600 && timing.iterations === Infinity };
      }),
  );
}

/** Tags the elements the Live pulse runs on, so a screenshot can mask the one thing allowed to move. */
async function masks(page: Page) {
  await page.evaluate(() => {
    for (const a of document.getAnimations()) {
      const t = a.effect?.getTiming();
      const el = (a.effect as KeyframeEffect | null)?.target;
      if (el && t?.duration === 1600 && t.iterations === Infinity) el.setAttribute('data-e2e-pulse', '');
    }
  });
  return [page.locator('[data-e2e-pulse]')];
}

test('ECO-001 No splash: the home opens straight into its content', async ({ page, browser }, info) => {
  const errors = watchErrors(page);
  // 1. A new browser session: no intro screen, the three bands at once.
  const fresh = await browser.newContext({ viewport: page.viewportSize() ?? undefined });
  const first = await fresh.newPage();
  const firstErrors = watchErrors(first);
  await first.goto('/', { waitUntil: 'load' });
  await expect(first.getByTestId('pillars')).toBeVisible({ timeout: 3000 });
  await expect(first.getByTestId('enquiry-band')).toBeAttached();
  await expect(first.getByText(/sports hub|ventures/i)).toHaveCount(0);

  // 2. Nothing animates but the Live dots: the same content at 100, 500 and 1500 ms.
  await first.goto('/', { waitUntil: 'load' });
  await first.waitForTimeout(100);
  // At 100 ms the frame and the pillars are up; the live band may still be reading the mock backend as it
  // boots after the reload (its loading block, no motion). Once it is in (about 500 ms), the page does not change at all.
  await expect(first.getByTestId('eco-appbar')).toBeVisible();
  await expect(first.getByTestId('pillars')).toBeAttached();
  expect((await running(first)).every((a) => a.live)).toBe(true);
  await expect(first.getByTestId('on-now')).toBeVisible();
  const settled = await first.screenshot({ mask: await masks(first) });
  await first.waitForTimeout(1000);
  const later = await first.screenshot({ mask: await masks(first) });
  expect(settled.equals(later)).toBe(true);
  const anims = await running(first);
  expect(anims.every((a) => a.live)).toBe(true);
  expect(firstErrors).toEqual([]);
  await fresh.close();

  // 3. To /play and back, then reload: the content each time at once.
  await start(page, '/');
  await expect(page.getByTestId('home-hero')).toBeVisible();
  await shoot(page, info, 'ECO-001', 'home');
  await page.goto('/play');
  await expect(page.getByTestId('play-home')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('pillars')).toBeVisible({ timeout: 1500 });
  await page.reload();
  await expect(page.getByTestId('pillars')).toBeVisible({ timeout: 1500 });
  expect(errors).toEqual([]);
});

test('ECO-001 Negative: reduced motion, and /play first, show content at once', async ({ browser, page }) => {
  // 4. Reduced motion: the same content at once and nothing moves.
  const calm = await browser.newContext({ viewport: page.viewportSize() ?? undefined, reducedMotion: 'reduce' });
  const p = await calm.newPage();
  const errors = watchErrors(p);
  await p.goto('/', { waitUntil: 'load' });
  await expect(p.getByTestId('pillars')).toBeVisible({ timeout: 3000 });
  await p.waitForTimeout(500);
  expect(await running(p)).toEqual([]);
  await calm.close();

  // 5. /play first in a new session: the Sports Hub home at once, no brand moment over it.
  const other = await browser.newContext({ viewport: page.viewportSize() ?? undefined });
  const q = await other.newPage();
  await q.goto('/play', { waitUntil: 'load' });
  await expect(q.getByTestId('play-home')).toBeVisible({ timeout: 3000 });
  expect((await running(q)).every((a) => a.live)).toBe(true);
  await other.close();
  expect(errors).toEqual([]);
});
