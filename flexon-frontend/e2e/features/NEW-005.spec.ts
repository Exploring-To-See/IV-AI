import { expect, test } from '@playwright/test';

import { actor, start, watchErrors } from './_browse';
import { settleHome, shoot } from './_eco';

/** The ticker's facts in order, as [tag, text]: read from its first copy (the second is the crawl's repeat, hidden). */
const facts = (page: import('@playwright/test').Page) =>
  page
    .getByTestId('home-ticker')
    .locator('.fx-tick-list:not([aria-hidden]) li')
    .evaluateAll((lis) => lis.map((li) => Array.from(li.children).map((c) => c.textContent ?? '')));

// D-33, D-35: what is on now is the home's ticker, built from FLEXON PLAY's API (no invented numbers): the live
// tournaments and their live courts, today's matches played, what is next and its entries, then the organiser's message.
test('NEW-005 The home shows what is on now, from the live API', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Kolkata Open 2026 is live: its day and venue, then its three live courts, then today's matches played.
  await start(page, '/');
  await settleHome(page);
  const ticker = page.getByTestId('home-ticker');
  await expect(ticker).toHaveAccessibleName('Live at FLEXON PLAY');
  await expect.poll(() => facts(page).then((f) => f.some(([t]) => t === 'Today') && f.some(([t]) => t === 'Entries open'))).toBe(true);
  const list = await facts(page);
  const at = (tag: string) => list.findIndex(([t]) => t === tag);
  expect(list[0]).toEqual(['Kolkata Open 2026', 'Day 3 of 4 · Flexon Arena, Salt Lake']);
  expect(list.slice(1, 4).map(([t, s]) => [t, s?.split(' · ')[0]])).toEqual([
    ['Live', 'Court 1'],
    ['Live', 'Court 2'],
    ['Live', 'Court 3'],
  ]);
  expect(list[at('Today')]?.[1]).toBe('19 of 42 matches played');
  // The ticker sits under the businesses, on the first screen.
  const tick = await ticker.boundingBox();
  const tiles = await page.getByTestId('pillars-list').boundingBox();
  expect(tick && tiles && tick.y >= tiles.y + tiles.height - 1 && tick.y + tick.height <= (page.viewportSize()?.height ?? 0) + 1).toBe(true);
  await shoot(page, info, 'NEW-005', 'ticker', ticker);

  // 2. Next up: Diwali Doubles Bash 2026, with entries open: ₹1,400 per pair and 30 places left.
  expect(list[at('Next up')]?.[1]).toMatch(/^Diwali Doubles Bash 2026 · in \d+ days$/);
  expect(list[at('Entries open')]).toEqual(['Entries open', 'Diwali Doubles Bash 2026 · ₹1,400 per pair · 30 places left']);
  // The organiser's seeded message closes the order, from the seed's own date (D-35).
  expect(list.at(-1)?.join('')).toMatch(/^Diwali Doubles Bash 2026: entries close \d{1,2} [A-Z][a-z]{2}$/);

  // 3. A desk entry to Diwali: the ticker reads 29 places left, without a reload.
  const org = await actor(page, 'organiser');
  await org.call('entries', 'addAtDesk', {
    tournamentId: 'diwali',
    categoryId: 'diwali-md35',
    players: [
      { name: 'Desk Player One', mobile: '+919876500001' },
      { name: 'Desk Player Two', mobile: '+919876500002' },
    ],
    teamName: null,
    isPaidAtDesk: true,
  });
  await org.close();
  await expect.poll(async () => (await facts(page)).find(([t]) => t === 'Entries open')?.[1], { timeout: 10_000 }).toBe('Diwali Doubles Bash 2026 · ₹1,400 per pair · 29 places left');
  // 4. Nothing live and nothing next: covered by src/features/home/broadcast.test.ts (tickerOf).
  expect(errors).toEqual([]);
});
