import { expect, test } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { shoot } from './_eco';

const pillars = [
  { key: 'play', title: 'FLEXON PLAY', line: 'Tournaments, player profiles, registrations, live scores and rankings.', url: /\/play$/ },
  { key: 'builds', title: 'FLEXON BUILDS', line: 'Sports court construction, design, flooring, lighting and infrastructure.', url: /\/builds$/ },
  { key: 'events', title: 'FLEXON EVENTS', line: 'Tournament planning, leagues, competitions and sports events.', url: /\/events$/ },
  { key: 'venues', title: 'FLEXON VENUES', line: 'Venue listings, court discovery, bookings and venue partnerships.', url: /\/venues$/ },
];

test('ECO-002 Four pillars with their lines and links', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/');
  const band = page.getByTestId('pillars');
  // 1. The four titles, each with its line, as the seeded FLEXON home has them (D-31, D-32: no "App").
  for (const p of pillars) {
    const card = band.getByTestId(`pillar-${p.key}`);
    await expect(card).toContainText(p.title);
    await expect(card).toContainText(p.line);
  }
  await shoot(page, info, 'ECO-002', 'pillars', band);

  // 2. Each pillar opens its view.
  for (const p of pillars) {
    await page.goto('/');
    await page.getByTestId(`pillar-${p.key}`).click();
    await expect(page).toHaveURL(p.url);
  }

  // 3. Each link is named with its title and works from the keyboard.
  for (const p of pillars) {
    await page.goto('/');
    const link = page.getByRole('link', { name: new RegExp(`^${p.title}\\.`) });
    await expect(link).toHaveCount(1);
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(p.url);
  }

  // 4. Negative: no "App" on / (L-15); "web app" is the only use of the word.
  await page.goto('/');
  await expect(page.getByTestId('pillars')).toBeVisible();
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/\bApp\b/);
  expect(text.replace(/web app/gi, '')).not.toMatch(/\bapps?\b/i);
  expect(errors).toEqual([]);
});
