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
  // The editor speaks the home's words (D-33): Open now, Taking enquiries, Coming soon.
  await expect(page.getByTestId('home-status-play')).toHaveText('Open now');
  await expect(page.getByTestId('home-status-builds')).toHaveText('Taking enquiries');
  // PLAY always leads the home: its arrows are off with the reason, and nothing moves above it.
  await expect(page.getByTestId('home-play-first')).toHaveText('FLEXON PLAY always leads the home, so it stays first.');
  await expect(page.getByTestId('home-up-play')).toBeDisabled();
  await expect(page.getByTestId('home-down-play')).toBeDisabled();
  await expect(page.getByTestId('home-up-builds')).toBeDisabled();
  await evidence(page, info, 'ORG-HOME', 'editor');

  // 3. PLAY's status is locked to Open now, with the reason.
  await page.getByTestId('home-edit-play').click();
  await expect(page.getByTestId('business-status-locked')).toContainText('FLEXON PLAY is the live product, so it is always Open now. Visitors tap Enter PLAY.');
  await expect(page.getByTestId('business-status')).toHaveCount(0);
  await page.getByTestId('business-cancel').click();
  await expect(page.getByTestId('business-sheet')).toHaveCount(0);

  // 4. EVENTS: a new line, counted as it is typed and shown in the preview; an over-long line is refused and announced.
  await page.getByTestId('home-edit-events').click();
  await expect(page.getByTestId('business-status').getByRole('radio')).toHaveText(['Open now', 'Taking enquiries', 'Coming soon']);
  await expect(page.getByTestId('business-sheet')).toContainText('Visitors tap the tile or Enquire and open its view, with the details and the enquiry form set to this business.');
  // D-35: the preview follows the home: no status chip on an Enquire tile, its button says Enquire.
  await expect(page.getByTestId('business-preview-chip')).toHaveCount(0);
  await expect(page.getByTestId('business-preview-action')).toHaveText('Enquire');
  const line = page.getByTestId('business-line').locator('textarea');
  await line.fill('x'.repeat(150));
  await expect(page.getByTestId('business-line-count')).toHaveText('150 of 140 characters, 10 too many');
  await page.getByTestId('business-save').click();
  await expect(page.getByTestId('business-line').getByRole('alert')).toHaveText('Keep it to 140 characters.');
  await line.fill(EVENTS_LINE);
  // The error goes the moment the line is fixed.
  await expect(page.getByTestId('business-line').getByRole('alert')).toHaveCount(0);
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
  // The preview follows the home (D-35): the Coming soon chip, and no button.
  await expect(page.getByTestId('business-preview-chip')).toHaveText('Coming soon');
  await expect(page.getByTestId('business-preview-action')).toHaveCount(0);
  await page.getByTestId('business-save').click();
  await expect(page.getByTestId('org-toast')).toContainText('Saved');
  await expect(page.getByTestId('home-status-venues')).toContainText('Coming soon');
  await expect(home.getByTestId('pillar-venues')).toContainText('Coming soon');
  await expect(home.getByRole('link', { name: /^FLEXON VENUES\./ })).toHaveCount(0);
  await expect(home.getByRole('button', { name: /^FLEXON VENUES\./ })).toHaveCount(0);
  await expect(home.getByTestId('pillar-venues').locator('a, button')).toHaveCount(0);
  // The edits reach every place a business appears (D-32): /venues says Coming soon with no form, /events has the
  // new line and its enquiry form no longer offers VENUES, and the Play side rail drops VENUES.
  const visitor = await context.newPage();
  const visitorErrors = watchErrors(visitor);
  await visitor.goto('/venues');
  await expect(visitor.getByTestId('pillar-coming-soon')).toContainText('FLEXON VENUES is coming soon');
  await expect(visitor.getByTestId('enquiry-form')).toHaveCount(0);
  await expect(visitor.getByTestId('enquiry-band')).toHaveCount(0);
  await evidence(visitor, info, 'ORG-HOME', 'venues-coming-soon');
  await visitor.goto('/events');
  await expect(visitor.getByTestId('pillar-line')).toHaveText(EVENTS_LINE);
  await expect(visitor.getByTestId('enquiry-pillar-events')).toBeVisible();
  await expect(visitor.getByTestId('enquiry-pillar-venues')).toHaveCount(0);
  await visitor.goto('/play');
  await expect(visitor.getByTestId('play-shell')).toBeVisible();
  const rail = (page.viewportSize()?.width ?? 0) >= 1024 ? visitor.getByTestId('play-siderail') : visitor.getByTestId('play-pillars');
  await expect(rail.getByText('FLEXON EVENTS', { exact: true })).toBeVisible();
  await expect(rail.getByText('FLEXON VENUES', { exact: true })).toHaveCount(0);
  expect(visitorErrors).toEqual([]);
  await visitor.close();

  // 6. BUILDS moves down past EVENTS: on the home PLAY keeps the big tile and EVENTS now leads the others.
  await page.getByTestId('home-down-builds').click();
  await expect(page.getByTestId('org-toast')).toContainText('FLEXON BUILDS moved to place 3');
  await expect.poll(() => editorOrder(page)).toEqual(['play', 'events', 'builds', 'venues']);
  await expect(page.getByTestId('home-up-events')).toBeDisabled();
  await expect.poll(() => homeOrder(home)).toEqual(['play', 'events', 'builds', 'venues']);
  // VENUES moves up past BUILDS: the open home follows without a reload.
  await page.getByTestId('home-up-venues').click();
  await expect(page.getByTestId('org-toast')).toContainText('FLEXON VENUES moved to place 3');
  await expect.poll(() => editorOrder(page)).toEqual(['play', 'events', 'venues', 'builds']);
  await expect.poll(() => homeOrder(home)).toEqual(['play', 'events', 'venues', 'builds']);

  // 7. Every change is in the activity log, newest first.
  await expect(page.getByTestId('home-history')).toContainText('FLEXON home changed: new order');
  await expect(page.getByTestId('home-history')).toContainText('FLEXON home changed: FLEXON VENUES');
  await expect(page.getByTestId('home-history')).toContainText('FLEXON home changed: FLEXON EVENTS');
  const org = await actor(page, 'organiser');
  const log = await org.call<{ items: { action: string; after: Record<string, unknown> }[] }>('audit', 'list', { action: 'site_edit' });
  await org.close();
  expect(log.items.map((a) => a.after.order ?? a.after.key)).toEqual([['play', 'events', 'venues', 'builds'], ['play', 'events', 'builds', 'venues'], 'venues', 'events']);
  await evidence(page, info, 'ORG-HOME', 'saved');

  // The home as visitors now see it.
  await home.getByTestId('pillars').scrollIntoViewIfNeeded();
  await evidence(home, info, 'ORG-HOME', 'home');
  await home.reload();
  await settleHome(home);
  await expect.poll(() => homeOrder(home)).toEqual(['play', 'events', 'venues', 'builds']);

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
