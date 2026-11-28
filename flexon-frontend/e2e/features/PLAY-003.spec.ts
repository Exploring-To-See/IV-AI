import { expect, test } from '@playwright/test';

import { actor, evidence, shown, start, watchErrors } from './_browse';

test('PLAY-003 Tournaments rail with places left', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Diwali first, with its dates, "30 of 80 places left" and the closing date.
  await start(page, '/play');
  const rail = page.getByTestId('tournaments-rail');
  const tiles = rail.locator('[data-testid^="tile-"]').filter({ visible: true });
  await expect(tiles.first()).toHaveAttribute('data-testid', 'tile-diwali');
  const diwali = shown(rail.getByTestId('tile-diwali'));
  await expect(diwali).toContainText(/30 of 80 places left, closes \d+ \w{3}/);
  await expect(diwali).toContainText('Flexon Arena, Salt Lake');
  // The rail itself, scrolled to the top of the view (the hero is above it).
  await rail.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(200);
  await evidence(page, info, 'PLAY-003', 'rail');

  // 2. A desk entry to Men's doubles 3.5: 29 of 80, no reload.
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
  await expect(diwali).toContainText('29 of 80 places left', { timeout: 4000 });
  await org.close();

  // 3. The tile opens the tournament; See all opens the list.
  await diwali.getByRole('link').first().click();
  await expect(page).toHaveURL(/\/play\/t\/diwali$/);
  await page.goBack();
  await shown(page.getByTestId('see-all-tournaments')).click();
  await expect(page).toHaveURL(/\/play\/tournaments$/);

  // 4. Kolkata Open, entries closed: no places-left line.
  await page.goto('/play');
  await expect(shown(page.getByTestId('tile-kol26'))).not.toContainText('places left');
  expect(errors).toEqual([]);
});
