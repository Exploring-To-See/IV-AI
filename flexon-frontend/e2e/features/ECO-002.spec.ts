import { expect, test, type Page } from '@playwright/test';

import { actor, start, watchErrors } from './_browse';
import { form, settleHome, shoot } from './_eco';

const businesses = [
  { key: 'play', title: 'FLEXON PLAY', line: 'Tournaments, player profiles, registrations, live scores and rankings.', status: 'Open now' },
  { key: 'builds', title: 'FLEXON BUILDS', line: 'Sports court construction, design, flooring, lighting and infrastructure.', status: 'Taking enquiries' },
  { key: 'events', title: 'FLEXON EVENTS', line: 'Tournament planning, leagues, competitions and sports events.', status: 'Taking enquiries' },
  { key: 'venues', title: 'FLEXON VENUES', line: 'Venue listings, court discovery, bookings and venue partnerships.', status: 'Taking enquiries' },
] as const;

/** The home's businesses in the order its tiles show (the big one first). */
const order = (page: Page) => page.getByTestId('pillars-list').locator('[data-testid^="pillar-"]').evaluateAll((els) => els.map((el) => el.getAttribute('data-testid')?.replace('pillar-', '')));
/** Which pillar the enquiry form has chosen, and whether its Name field has the cursor. */
const enquiryState = (page: Page) =>
  page.evaluate(() => ({
    chosen: Array.from(document.querySelectorAll('[data-testid^="enquiry-pillar-"][aria-checked="true"]')).map((el) => el.getAttribute('data-testid')),
    nameFocused: document.activeElement === document.querySelector('[data-testid="enquiry-name"] input'),
  }));

test('ECO-002 The four businesses with their lines, status and actions', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/');
  await settleHome(page);
  // 1. The four, PLAY big and first, each with its line as the FLEXON home has it (site.getHome, D-32) and its status (D-33).
  expect(await order(page)).toEqual(['play', 'builds', 'events', 'venues']);
  for (const b of businesses) {
    const tile = page.getByTestId(`pillar-${b.key}`);
    await expect(tile).toContainText(b.title);
    await expect(tile).toContainText(b.line);
    await expect(tile).toContainText(b.status);
  }
  const hero = await page.getByTestId('pillar-play').boundingBox();
  const builds = await page.getByTestId('pillar-builds').boundingBox();
  expect(hero && builds && hero.width * hero.height > 2 * builds.width * builds.height).toBe(true);
  await shoot(page, info, 'ECO-002', 'businesses');

  // 2. PLAY opens /play, by pointer and by keyboard; its link is named with its title.
  await page.getByTestId('pillar-play').click();
  await expect(page).toHaveURL(/\/play$/);
  await page.goto('/');
  await settleHome(page);
  const play = page.getByRole('link', { name: /^FLEXON PLAY\./ });
  await expect(play).toHaveCount(1);
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/play$/);

  // 3. Each Enquire tile is a button named with its title; it opens the enquiry with that business chosen and the cursor in Name.
  for (const b of businesses.slice(1)) {
    await page.goto('/');
    await settleHome(page);
    const button = page.getByRole('button', { name: new RegExp(`^${b.title}\\.`) });
    await expect(button).toHaveCount(1);
    if (b.key === 'events') {
      await button.focus();
      await page.keyboard.press('Enter');
    } else await page.getByTestId(`pillar-${b.key}`).click();
    await expect.poll(() => enquiryState(page)).toEqual({ chosen: [`enquiry-pillar-${b.key}`], nameFocused: true });
    await expect(form(page)).toBeInViewport();
    expect(new URL(page.url()).pathname).toBe('/');
  }
  await shoot(page, info, 'ECO-002', 'enquire-venues');

  // 4. Negative: no "App" on / (L-15); "web app" is the only use of the word.
  await page.goto('/');
  await settleHome(page);
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/\bApp\b/);
  expect(text.replace(/web app/gi, '')).not.toMatch(/\bapps?\b/i);
  expect(errors).toEqual([]);
});

test('ECO-002 A Coming soon tile is dark, says so and opens nothing', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/');
  await settleHome(page);
  // The organiser sets VENUES to Coming soon (ORG-HOME); the open home follows without a reload.
  const org = await actor(page, 'organiser');
  await org.call('site', 'updateBusiness', { key: 'venues', title: 'FLEXON VENUES', line: businesses[3].line, status: 'coming_soon', photoId: 'media-home-venues' });
  await org.close();
  const venues = page.getByTestId('pillar-venues');
  await expect(venues).toContainText('Coming soon');
  await expect(venues).not.toContainText('Enquire');
  // Not a link, not a button: nothing to activate, and a click does nothing.
  await expect(venues.locator('a, button')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /^FLEXON VENUES\./ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^FLEXON VENUES\./ })).toHaveCount(0);
  await venues.click();
  await page.waitForTimeout(300);
  expect(new URL(page.url()).pathname).toBe('/');
  expect((await enquiryState(page)).chosen).toEqual([]);
  // And the enquiry form below no longer offers it (D-32): only the businesses taking enquiries.
  await expect(page.getByTestId('enquiry-pillar-venues')).toHaveCount(0);
  await expect(page.getByTestId('enquiry-pillar-builds')).toBeVisible();
  // Lights off: a grey still, no loop.
  await expect(venues).toHaveClass(/fx-tile--soon/);
  await expect(venues.locator('video')).toHaveCount(0);
  expect(await venues.locator('.fx-media img').evaluate((img) => getComputedStyle(img).filter)).toContain('grayscale');
  await shoot(page, info, 'ECO-002', 'coming-soon');
  expect(errors).toEqual([]);
});
