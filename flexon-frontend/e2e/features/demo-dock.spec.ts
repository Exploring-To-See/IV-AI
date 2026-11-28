/**
 * D-27: the Demo dock of the review build. One tap makes this tab a visitor, Aarav Sen as a player or as the
 * owner of Salt Lake Smashers, the organiser or a court's referee (through the real login flow); "Go to" jumps
 * to any view; the matchday controls move the mock's ticker and clock and reset it.
 */
import { expect, test, type Page } from '@playwright/test';

import { settleHome } from './_eco';
import { evidence, start, watchErrors } from './_play';

async function dock(page: Page, testID: string): Promise<void> {
  if (!(await page.getByTestId('demo-sheet').isVisible()))
    await page.getByTestId('demo-dock').click();
  await expect(page.getByTestId('demo-sheet')).toBeVisible();
  await page.getByTestId(testID).click();
}

test('Demo dock: one-tap roles, each lands in its own view', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/');
  // The home's intro (D-33) skips on a tap without opening anything: let it settle before tapping the dock.
  await settleHome(page);
  await expect(page.getByTestId('demo-dock')).toBeVisible();
  await page.getByTestId('demo-dock').click();
  await expect(page.getByTestId('demo-intro')).toContainText('Nothing is sent to anyone');
  await expect(page.getByTestId('demo-who')).toHaveText('You are: a visitor');
  await evidence(page, info, 'SYS-demo-dock', 'sheet');

  await dock(page, 'demo-be-organiser');
  await expect(page).toHaveURL(/\/organiser\/today$/);
  await expect(page.getByTestId('today-screen')).toBeVisible();
  await page.getByTestId('demo-dock').click();
  await expect(page.getByTestId('demo-who')).toHaveText('You are: S. Mukherjee (organiser)');

  await dock(page, 'demo-be-player');
  await expect(page).toHaveURL(/\/play\/me$/);
  await page.getByTestId('demo-dock').click();
  await expect(page.getByTestId('demo-who')).toHaveText('You are: Aarav Sen (player)');

  await dock(page, 'demo-be-owner');
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-card')).toBeVisible();

  // The referee of the court picked; on the scorer the dock sits in the header, clear of the tap zones.
  await page.getByTestId('demo-dock').click();
  await page.getByTestId('demo-court').getByRole('radio', { name: 'Court 2' }).click();
  await dock(page, 'demo-be-referee');
  await expect(page).toHaveURL(/\/ref\/court\/2$/);
  await expect(page.getByTestId('ref-header').getByTestId('demo-dock')).toBeVisible();
  await expect(page.getByTestId('demo-dock')).toHaveCount(1);
  await evidence(page, info, 'SYS-demo-dock', 'referee-header');
  await page.getByTestId('demo-dock').click();
  await expect(page.getByTestId('demo-who')).toHaveText('You are: Referee, Court 2');

  await dock(page, 'demo-be-visitor');
  await expect(page).toHaveURL(/\/play$/);
  await page.getByTestId('demo-dock').click();
  await expect(page.getByTestId('demo-who')).toHaveText('You are: a visitor');
  expect(errors).toEqual([]);
});

test('Demo dock: Go to jumps to views', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/');
  // The home's intro (D-33) skips on a tap without opening anything: let it settle before tapping the dock.
  await settleHome(page);
  // Organiser and owner views ask a visitor to log in, so the role comes first.
  const jumps: [string, RegExp][] = [
    ['demo-go-play-kolkata', /\/play\/t\/kol26$/],
    ['demo-go-play-live-match', /\/play\/match\/m\d+$/],
    ['demo-go-play-diwali-entry', /\/play\/enter\/diwali$/],
    ['demo-be-organiser', /\/organiser\/today$/],
    ['demo-go-org-tab-draw', /\/organiser\/t\/kol26\?tab=draw$/],
    ['demo-go-org-players', /\/organiser\/players$/],
    ['demo-be-owner', /\/owner\/tie$/],
    ['demo-go-owner-squad', /\/owner\/squad$/],
    ['demo-go-venues', /\/venues$/],
  ];
  for (const [id, url] of jumps) {
    await dock(page, id);
    await expect(page).toHaveURL(url);
    await expect(page.getByTestId('demo-sheet')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('Demo dock: matchday controls move the ticker and the clock, and reset', async ({
  page,
}, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await page.getByTestId('demo-dock').click();
  // start() leaves the ticker off and the clock at 12:10 PM.
  await expect(page.getByTestId('demo-state')).toHaveText('Clock 12:10 PM. Live ticker paused');
  await page.getByTestId('demo-ticker').click();
  await expect(page.getByTestId('demo-state')).toHaveText('Clock 12:10 PM. Live ticker on');
  expect(
    await page.evaluate(async () => (await globalThis.__FLEXON_MOCK__?.ticker.state())?.isOn),
  ).toBe(true);
  await page.getByTestId('demo-ticker').click();
  await expect(page.getByTestId('demo-state')).toContainText('Live ticker paused');

  const step = await page.evaluate(
    async () => (await globalThis.__FLEXON_MOCK__?.ticker.state())?.step ?? 0,
  );
  await page.getByTestId('demo-step').click();
  await expect(page.getByTestId('demo-done')).toHaveText('5 rallies played');
  expect(
    await page.evaluate(async () => (await globalThis.__FLEXON_MOCK__?.ticker.state())?.step ?? 0),
  ).toBe(step + 5);

  await page.getByTestId('demo-jump').click();
  await expect(page.getByTestId('demo-state')).toContainText('Clock 12:40 PM');
  await evidence(page, info, 'SYS-demo-dock', 'matchday');

  await page.getByTestId('demo-reset').click();
  await expect(page.getByTestId('demo-reset')).toContainText('Yes, reset everything');
  await page.getByTestId('demo-reset').click();
  await expect(page.getByTestId('demo-done')).toHaveText('Demo reset to the start');
  await expect(page.getByTestId('demo-state')).toContainText('Clock 12:06 PM');
  expect(errors).toEqual([]);
});
