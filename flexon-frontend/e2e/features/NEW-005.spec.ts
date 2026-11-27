import { expect, test } from '@playwright/test';

import { actor, flush, start, watchErrors } from './_browse';
import { shoot } from './_eco';

test('NEW-005 The home shows what is on now', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Before the pillars, Kolkata Open 2026 as live, with a link to /play/matches.
  await start(page, '/');
  const hero = page.getByTestId('home-hero');
  await expect(hero.getByRole('heading', { name: 'Kolkata Open 2026' })).toBeVisible();
  await expect(hero.getByText('Live', { exact: true })).toBeVisible();
  const onNow = await page.getByTestId('on-now').boundingBox();
  const pillars = await page.getByTestId('pillars').boundingBox();
  expect(onNow && pillars && onNow.y < pillars.y).toBe(true);
  await shoot(page, info, 'NEW-005', 'live');
  await hero.getByRole('button', { name: 'Live matches' }).click();
  await expect(page).toHaveURL(/\/play\/matches$/);

  // 2. Diwali Doubles Bash 2026: Entries open, ₹1,400 per pair, 30 places left, linking to /play/t/diwali.
  await page.goto('/');
  const diwali = page.getByTestId('open-diwali');
  await expect(diwali).toContainText('Diwali Doubles Bash 2026');
  await expect(diwali).toContainText('Entries open');
  await expect(page.getByTestId('open-diwali-fee')).toHaveText('₹1,400 per pair');
  await expect(page.getByTestId('open-diwali-places')).toContainText('30 places left');
  await shoot(page, info, 'NEW-005', 'entries-open', diwali);
  await page.getByTestId('open-diwali-page').click();
  await expect(page).toHaveURL(/\/play\/t\/diwali$/);
  await page.goto('/');
  await page.getByTestId('open-diwali-enter').click();
  await expect(page).toHaveURL(/\/play\/enter\/diwali$/);

  // 3. A desk entry to Diwali: 29 places left after a reload.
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
  await flush(page);
  await page.goto('/');
  await expect(page.getByTestId('open-diwali-places')).toContainText('29 places left');
  // 4. Nothing live and no entries open: covered by src/features/home/onNow.test.ts.
  expect(errors).toEqual([]);
});
