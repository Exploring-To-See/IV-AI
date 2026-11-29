import { expect, test, type Page } from '@playwright/test';

import { actor, evidence, shown, watchErrors } from './_browse';
import { settleHome } from './_eco';
import { loginOrganiser } from './_org';

const MESSAGE = 'Watch every live court of Kolkata Open 2026 on FLEXON PLAY';

/** The ticker's items on the home, as text: read from its first copy (the second is the crawl's repeat, hidden). */
const homeItems = (home: Page) =>
  home
    .getByTestId('home-ticker')
    .locator('.fx-tick-list:not([aria-hidden]) li')
    .evaluateAll((lis) => lis.map((li) => Array.from(li.children).map((c) => c.textContent ?? '').join(' | ')));
/** The editor's rows in order, by test id. */
const editorOrder = (page: Page) => page.getByTestId('ticker-list').locator('[data-testid^="ticker-row-"]').evaluateAll((els) => els.map((el) => el.getAttribute('data-testid')?.replace('ticker-row-', '') ?? ''));

// D-35: the organiser manages the home's sliding text from Set-up: own messages and switches for the automatic facts,
// in one order; an open home follows without a reload; a message's link works.
test('ORG-TICKER The organiser manages the sliding text and an open home follows without a reload', async ({ page, context }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  // 1. Organiser logs in; a second tab of the same browser is on the public home, nobody logged in there.
  await loginOrganiser(page);
  const home = await context.newPage();
  const homeErrors = watchErrors(home);
  await home.goto('/');
  await settleHome(home);
  await expect.poll(() => homeItems(home).then((l) => l.some((t) => t.startsWith('Today')))).toBe(true);

  // 2. Setup, Sliding text: the four facts on, then the seeded message; switches and move buttons of at least 44 px.
  await shown(page.getByRole('navigation').getByText('Setup', { exact: true })).click();
  await page.getByTestId('setup-ticker').click();
  await expect(page).toHaveURL(/\/organiser\/setup\/ticker$/);
  await expect.poll(() => editorOrder(page)).toEqual(['fact-live_courts', 'fact-matches_today', 'fact-upcoming', 'fact-entries_open', 'msg-seed-diwali-entries']);
  for (const id of ['ticker-switch-fact-matches_today', 'ticker-up-fact-upcoming', 'ticker-down-fact-upcoming']) {
    const box = await page.getByTestId(id).boundingBox();
    expect(box && box.height >= 44 && box.width >= 44).toBe(true);
  }
  await expect(page.getByTestId('ticker-switch-fact-matches_today')).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('ticker-preview')).toContainText('Kolkata Open 2026');
  await evidence(page, info, 'ORG-TICKER', 'editor');

  // 3. Add a message: the count follows the text; an over-long one is refused and announced; a link to a view.
  await page.getByTestId('ticker-add').click();
  const text = page.getByTestId('ticker-text').locator('input');
  await text.fill('x'.repeat(121));
  await expect(page.getByTestId('ticker-text-count')).toHaveText('121 of 120 characters, 1 too many');
  await page.getByTestId('ticker-save').click();
  await expect(page.getByTestId('ticker-text').getByRole('alert')).toHaveText('Keep it to 120 characters.');
  await text.fill(MESSAGE);
  await expect(page.getByTestId('ticker-text').getByRole('alert')).toHaveCount(0);
  await expect(page.getByTestId('ticker-text-count')).toHaveText(`${MESSAGE.length} of 120 characters`);
  await page.getByTestId('ticker-link-trigger').click();
  await page.getByTestId('ticker-link-sheet').getByRole('radio', { name: 'Live and recent matches' }).click();
  await expect(page.getByTestId('ticker-link-trigger')).toHaveAccessibleName('Link (optional): Live and recent matches');
  await evidence(page, info, 'ORG-TICKER', 'sheet');
  await page.getByTestId('ticker-save').click();
  await expect(page.getByTestId('org-toast')).toContainText('Saved');
  await expect(page.getByTestId('ticker-sheet')).toHaveCount(0);
  // A new message goes first.
  await expect.poll(() => editorOrder(page).then((o) => o[0] ?? '')).toMatch(/^msg-msg-[a-z0-9-]+$/);
  const added = (await editorOrder(page))[0] ?? '';
  await expect(page.getByTestId(`ticker-name-${added}`)).toHaveText(MESSAGE);
  await expect(page.getByTestId(`ticker-row-${added}`)).toContainText('Opens Live and recent matches');
  // The open home shows it first, with no reload.
  await expect.poll(() => homeItems(home).then((l) => l[0])).toBe(MESSAGE);
  // Paused at once, the crawl stands where it restarted for the new list: the message first, for the evidence.
  await home.getByTestId('home-pause').click();
  await expect(home.getByTestId('home-pause')).toHaveAccessibleName('Play moving pictures and ticker');
  await expect(home.getByTestId(`ticker-link-${added}`)).toBeInViewport();
  await evidence(home, info, 'ORG-TICKER', 'home');

  // 4. Turn off "Matches played today": the home drops it.
  await page.getByTestId('ticker-switch-fact-matches_today').click();
  await expect(page.getByTestId('ticker-switch-fact-matches_today')).toHaveAttribute('aria-checked', 'false');
  await expect.poll(() => homeItems(home).then((l) => l.some((t) => t.startsWith('Today')))).toBe(false);
  expect((await homeItems(home)).some((t) => t.startsWith('Entries open'))).toBe(true);

  // 5. Reorder: the message moves down one place, after the live courts; the home follows.
  await page.getByTestId(`ticker-down-${added}`).click();
  await expect(page.getByTestId('org-toast')).toContainText(`${MESSAGE} moved to place 2`);
  await expect.poll(() => editorOrder(page)).toEqual(['fact-live_courts', added, 'fact-matches_today', 'fact-upcoming', 'fact-entries_open', 'msg-seed-diwali-entries']);
  await expect(page.getByTestId(`ticker-up-fact-live_courts`)).toBeDisabled();
  await expect.poll(async () => {
    const l = await homeItems(home);
    const at = l.indexOf(MESSAGE);
    // After every live tournament and its courts, before what is next.
    return at > 0 && l.slice(0, at).every((t) => !t.startsWith('Next up')) && l.slice(at + 1).some((t) => t.startsWith('Next up'));
  }).toBe(true);
  await expect(page.getByTestId('ticker-preview')).toContainText(MESSAGE);
  await expect(page.getByTestId('ticker-history')).toContainText('Sliding text changed');
  await evidence(page, info, 'ORG-TICKER', 'saved');

  // 6. Every change is one line of the activity log.
  const org = await actor(page, 'organiser');
  const log = await org.call<{ total: number }>('audit', 'list', { action: 'ticker_edit' });
  await org.close();
  expect(log.total).toBe(3);

  // 7. The message's link (the ticker still paused) opens Live and recent matches.
  await expect(home.getByTestId('home-pause')).toHaveAccessibleName('Play moving pictures and ticker');
  const link = home.getByTestId(`ticker-link-${added}`);
  await expect(link).toHaveText(MESSAGE);
  await expect(link).toHaveAttribute('href', '/play/matches');
  await link.click();
  await expect(home).toHaveURL(/\/play\/matches$/);

  // 8. Negative: a player and a referee may not read or change the settings.
  const refused: string[] = [];
  for (const role of ['player', { referee: 1 }] as const) {
    const a = await actor(home, role);
    for (const [method, input] of [['getTickerSettings', undefined], ['updateTickerSettings', { items: ['live_courts', 'matches_today', 'upcoming', 'entries_open'].map((fact) => ({ kind: 'fact', fact, enabled: false })) }]] as const) {
      refused.push(await a.call('site', method, input).then(() => 'ok', (e: unknown) => (String(e).match(/forbidden|unauthenticated/) ?? ['other'])[0]));
    }
    await a.close();
  }
  expect(refused).toEqual(['forbidden', 'forbidden', 'forbidden', 'forbidden']);
  expect(errors).toEqual([]);
  expect(homeErrors).toEqual([]);
});
