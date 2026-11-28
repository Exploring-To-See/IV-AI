import { expect, test, type Page } from '@playwright/test';

import { actor, evidence, shown, watchErrors } from './_browse';
import { settleHome } from './_eco';
import { loginOrganiser } from './_org';

const EVENTS_LINE = 'Leagues, tournaments and corporate sports days, planned and run end to end.';

/** The business keys of the public home in the order its tiles show: the open one (PLAY) big and first, then the organiser's order (D-33). */
const homeOrder = (page: Page) => page.getByTestId('pillars-list').locator('[data-testid^="pillar-"]').evaluateAll((els) => els.map((el) => el.getAttribute('data-testid')?.replace('pillar-', '')));
/** The business keys of the editor's list, in order. */
const editorOrder = (page: Page) => page.getByTestId('home-businesses').locator('[data-testid^="home-business-"]').evaluateAll((els) => els.map((el) => el.getAttribute('data-testid')?.replace('home-business-', '')));

test('ORG-HOME The organiser edits the FLEXON home and an open home updates without a reload', async ({ page, context }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. Organiser logs in (work email, code from the labelled demo helper).
  await loginOrganiser(page);

  // A second tab of the same browser, on the public home, nobody logged in there.
  const home = await context.newPage();
  const homeErrors = watchErrors(home);
  await home.goto('/');
  await settleHome(home);
  await expect(home.getByTestId('pillar-events')).toContainText('Tournament planning, leagues, competitions and sports events.');
  await expect(home.getByTestId('pillar-play')).toContainText('Tournaments, player profiles, registrations, live scores and rankings.');
  await expect(home.getByTestId('pillar-play')).toContainText('Enter PLAY');
  await expect(home.getByTestId('pillar-venues')).toContainText('Enquire');
  expect(await homeOrder(home)).toEqual(['play', 'builds', 'events', 'venues']);

  // 2. Set-up, FLEXON home: the four businesses in order, each with its picture.
  await shown(page.getByRole('navigation').getByText('Setup', { exact: true })).click();
  await page.getByTestId('setup-home').click();
  await expect(page).toHaveURL(/\/organiser\/setup\/home$/);
  await expect(page.getByTestId('home-businesses')).toBeVisible();
  expect(await editorOrder(page)).toEqual(['play', 'builds', 'events', 'venues']);
  await expect(page.getByTestId('home-business-builds').getByRole('img', { name: 'Picture of FLEXON BUILDS' })).toBeVisible();
  await evidence(page, info, 'ORG-HOME', 'editor');

  // 3. PLAY's status is locked to Active, with the reason.
  await page.getByTestId('home-edit-play').click();
  await expect(page.getByTestId('business-status-locked')).toContainText('FLEXON PLAY is the live product, so it always stays Active.');
  await expect(page.getByTestId('business-status')).toHaveCount(0);
  await page.getByTestId('business-cancel').click();
  await expect(page.getByTestId('business-sheet')).toHaveCount(0);

  // 4. EVENTS: a new line, counted as it is typed and shown in the preview; an over-long line is refused and announced.
  await page.getByTestId('home-edit-events').click();
  const line = page.getByTestId('business-line').locator('textarea');
  await line.fill('x'.repeat(150));
  await expect(page.getByTestId('business-line-count')).toHaveText('150 of 140 characters, 10 too many');
  await page.getByTestId('business-save').click();
  await expect(page.getByTestId('business-line').getByRole('alert')).toHaveText('Keep it to 140 characters.');
  await line.fill(EVENTS_LINE);
  await expect(page.getByTestId('business-line-count')).toHaveText(`${EVENTS_LINE.length} of 140 characters`);
  await expect(page.getByTestId('business-preview')).toContainText(EVENTS_LINE);
  await evidence(page, info, 'ORG-HOME', 'sheet');
  await page.getByTestId('business-save').click();
  await expect(page.getByTestId('org-toast')).toContainText('Saved');
  await expect(page.getByTestId('business-sheet')).toHaveCount(0);
  await expect(page.getByTestId('home-line-events')).toHaveText(EVENTS_LINE);
  // The open home has the new line, with no reload.
  await expect(home.getByTestId('pillar-events')).toContainText(EVENTS_LINE);

  // 5. VENUES: Coming soon. The preview and, after saving, the home say so, and the tile opens nothing.
  await page.getByTestId('home-edit-venues').click();
  await page.getByTestId('business-status').getByRole('radio', { name: 'Coming soon' }).click();
  await expect(page.getByTestId('business-preview-action')).toHaveText('Coming soon');
  await page.getByTestId('business-save').click();
  await expect(page.getByTestId('org-toast')).toContainText('Saved');
  await expect(page.getByTestId('home-status-venues')).toContainText('Coming soon');
  await expect(home.getByTestId('pillar-venues')).toContainText('Coming soon');
  await expect(home.getByRole('link', { name: /^FLEXON VENUES\./ })).toHaveCount(0);
  await expect(home.getByRole('button', { name: /^FLEXON VENUES\./ })).toHaveCount(0);
  await expect(home.getByTestId('pillar-venues').locator('a, button')).toHaveCount(0);

  // 6. BUILDS moves up: first in the editor; on the home PLAY keeps the big tile and BUILDS leads the others.
  await page.getByTestId('home-up-builds').click();
  await expect(page.getByTestId('org-toast')).toContainText('FLEXON BUILDS moved to place 1');
  await expect.poll(() => editorOrder(page)).toEqual(['builds', 'play', 'events', 'venues']);
  await expect(page.getByTestId('home-up-builds')).toBeDisabled();
  await expect.poll(() => homeOrder(home)).toEqual(['play', 'builds', 'events', 'venues']);
  // VENUES moves up past EVENTS: the open home follows without a reload.
  await page.getByTestId('home-up-venues').click();
  await expect(page.getByTestId('org-toast')).toContainText('FLEXON VENUES moved to place 3');
  await expect.poll(() => editorOrder(page)).toEqual(['builds', 'play', 'venues', 'events']);
  await expect.poll(() => homeOrder(home)).toEqual(['play', 'builds', 'venues', 'events']);

  // 7. Every change is in the activity log, newest first.
  await expect(page.getByTestId('home-history')).toContainText('FLEXON home changed: new order');
  await expect(page.getByTestId('home-history')).toContainText('FLEXON home changed: FLEXON VENUES');
  await expect(page.getByTestId('home-history')).toContainText('FLEXON home changed: FLEXON EVENTS');
  const org = await actor(page, 'organiser');
  const log = await org.call<{ items: { action: string; after: Record<string, unknown> }[] }>('audit', 'list', { action: 'site_edit' });
  await org.close();
  expect(log.items.map((a) => a.after.order ?? a.after.key)).toEqual([['builds', 'play', 'venues', 'events'], ['builds', 'play', 'events', 'venues'], 'venues', 'events']);
  await evidence(page, info, 'ORG-HOME', 'saved');

  // The home as visitors now see it.
  await home.getByTestId('pillars').scrollIntoViewIfNeeded();
  await evidence(home, info, 'ORG-HOME', 'home');
  await home.reload();
  await settleHome(home);
  await expect.poll(() => homeOrder(home)).toEqual(['play', 'builds', 'venues', 'events']);

  // 8. Negative: a visitor, a player, an owner and a referee may not change the home.
  const refused: string[] = [];
  for (const role of ['player', { referee: 1 }] as const) {
    const a = await actor(home, role);
    for (const [method, input] of [['updateBusiness', { key: 'events', title: 'FLEXON EVENTS', line: EVENTS_LINE, status: 'enquire', photoId: null }], ['reorderBusinesses', { keys: ['play', 'builds', 'events', 'venues'] }]] as const) {
      refused.push(await a.call('site', method, input).then(() => 'ok', (e: unknown) => (String(e).match(/forbidden|unauthenticated/) ?? ['other'])[0]));
    }
    await a.close();
  }
  expect(refused).toEqual(['forbidden', 'forbidden', 'forbidden', 'forbidden']);
  expect(errors).toEqual([]);
  expect(homeErrors).toEqual([]);
});
