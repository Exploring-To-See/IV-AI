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

  // 1. Home loads; the boot script put the router at "/" whatever path served the file.
  await page.goto('/x/y/z/index.html');
  await expect(page.getByTestId('flexon-home')).toBeVisible({ timeout: 20_000 });
  expect(new URL(page.url()).pathname).toBe('/');
  const family = await page
    .getByTestId('flexon-home')
    .evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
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
