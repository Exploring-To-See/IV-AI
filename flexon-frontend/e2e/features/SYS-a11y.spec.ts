/**
 * SYS-a11y: axe-core (WCAG 2.1 A and AA rules) on the main routes of every view, in light and dark, at 390 and 1440.
 * Fails on any serious or critical violation (label-content-name-mismatch through `labelInName`, see below).
 * Method and results: docs/accessibility.md.
 *
 * A11Y_OUT=<dir> also writes every violation (any impact) to <dir>/<role>-<width>.json for the report.
 */
import fs from 'node:fs';
import path from 'node:path';

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

import { settleHome } from './_eco';
import { loginOrganiser } from './_org';
import { ownerLogin } from './_owner';
import { go, start } from './_play';
import { refLogin } from './_ref';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

type Found = { route: string; scheme: string; id: string; impact: string; nodes: number; targets: string[] };

/** Scans the page as it stands in light, then dark. Returns every violation. */
async function scan(page: Page, route: string): Promise<Found[]> {
  const found: Found[] = [];
  await page.waitForLoadState('networkidle').catch(() => {});
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    // The theme follows the device scheme on the next render; let it and any entrance motion settle.
    await page.waitForTimeout(400);
    const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    for (const v of result.violations) {
      found.push({ route, scheme, id: v.id, impact: v.impact ?? 'unknown', nodes: v.nodes.length, targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')) });
      if (v.id !== 'label-content-name-mismatch') continue;
      // axe joins the text of sibling elements with no space ("Matches" + badge "3" reads "matches3"), so on
      // React Native Web, where every text is its own block, it flags names that do hold the visible label.
      // The real test of WCAG 2.5.3 here: some visible line of the control must appear, word for word, in its name.
      const missing: string[] = [];
      for (const n of v.nodes) if (!(await labelInName(page, n.target.join(' ')))) missing.push(n.target.join(' '));
      if (missing.length) found.push({ route, scheme, id: 'label-not-in-name', impact: 'serious', nodes: missing.length, targets: missing.slice(0, 5) });
    }
  }
  await page.emulateMedia({ colorScheme: 'light' });
  return found;
}

/** True when at least one visible line of the element (as the browser lays it out) is a run of words in its name. */
function labelInName(page: Page, selector: string): Promise<boolean> {
  return page.evaluate((sel) => {
    const el = document.querySelector<HTMLElement>(sel);
    if (!el) return true;
    const words = (t: string) => t.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(Boolean);
    const name = words(el.getAttribute('aria-label') ?? '');
    const has = (w: string[]) => w.length > 0 && name.some((_, i) => w.every((x, j) => name[i + j] === x));
    return el.innerText.split('\n').map(words).filter((w) => w.join('').replace(/\d/g, '').length > 1).some(has);
  }, selector);
}

async function sweep(page: Page, role: string, routes: readonly string[], width: number) {
  const all: Found[] = [];
  for (const route of routes) {
    if (page.url() !== new URL(route, page.url()).href) await go(page, route);
    // The home's intro (D-33) plays once per visit: scan the settled screen.
    if (route === '/') await settleHome(page);
    all.push(...(await scan(page, route)));
  }
  if (process.env.A11Y_OUT) {
    fs.mkdirSync(process.env.A11Y_OUT, { recursive: true });
    fs.writeFileSync(path.join(process.env.A11Y_OUT, `${role}-${width}.json`), JSON.stringify(all, null, 1));
  }
  // label-content-name-mismatch is judged by labelInName (above): its own serious rows are the axe heuristic's.
  const blocking = all.filter((f) => (f.impact === 'serious' || f.impact === 'critical') && f.id !== 'label-content-name-mismatch').map((f) => `${f.route} (${f.scheme}) ${f.impact} ${f.id}: ${f.targets.join(' | ')}`);
  expect(blocking, 'serious or critical axe violations').toEqual([]);
}

const VISITOR = ['/', '/builds', '/events', '/venues', '/play', '/play/matches', '/play/tournaments', '/play/players', '/play/t/kol26', '/play/match/m101', '/play/rules', '/play/login', '/organiser', '/ref', '/owner'];
const ORGANISER = ['/organiser/today', '/organiser/board', '/organiser/t/kol26', '/organiser/new', '/organiser/setup/ticker'];
const REFEREE = ['/ref/court/1'];
const OWNER = ['/owner/tie', '/owner/lineup'];

test.describe('SYS-a11y: axe, WCAG 2.1 AA', () => {
  test.beforeEach(({ page }, info) => {
    // 390 and 1440 only: the tablet width shares the phone or desktop layout of every scanned view.
    test.skip(info.project.name === 'tablet-768', 'axe runs at 390 and 1440');
    test.setTimeout(240_000);
    void page;
  });

  test('visitor views', async ({ page }) => {
    await start(page, '/');
    await sweep(page, 'visitor', VISITOR, page.viewportSize()?.width ?? 0);
  });

  test('organiser, logged in', async ({ page }) => {
    await loginOrganiser(page);
    await sweep(page, 'organiser', ORGANISER, page.viewportSize()?.width ?? 0);
  });

  test('referee, court 1', async ({ page }) => {
    await start(page, '/play');
    await refLogin(page, 1);
    await sweep(page, 'referee', REFEREE, page.viewportSize()?.width ?? 0);
  });

  test('team owner, logged in', async ({ page }) => {
    await start(page, '/play');
    await ownerLogin(page);
    await sweep(page, 'owner', OWNER, page.viewportSize()?.width ?? 0);
  });
});
