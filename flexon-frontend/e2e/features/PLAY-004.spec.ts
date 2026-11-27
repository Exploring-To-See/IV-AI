import { expect, test } from '@playwright/test';

import { evidence, shown, start, watchErrors } from './_browse';

test('PLAY-004 Champions and Top players', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Champions: Summer Slam (Rao / Nair; Banerjee) and Flexon Invitational (Sen / Mehta).
  await start(page, '/play');
  const summer = shown(page.getByTestId('champions-summer'));
  await expect(summer).toContainText("Men's doubles open");
  await expect(summer).toContainText('Rao / Nair');
  await expect(summer).toContainText("Men's singles");
  await expect(summer).toContainText('Banerjee');
  await expect(shown(page.getByTestId('champions-inv25'))).toContainText('Sen / Mehta');
  // 4. Kolkata Open, not completed, has no Champions card.
  await expect(page.getByTestId('champions-kol26')).toHaveCount(0);
  await shown(page.getByTestId('champions')).scrollIntoViewIfNeeded();
  await evidence(page, info, 'PLAY-004', 'champions');

  // 2. Eight players by win rate, Riya Kapoor (78%) then Aarav Sen (76%).
  const top = page.getByTestId('top-players');
  const cards = top.locator('[data-testid^="top-player-"]').filter({ visible: true });
  await expect(cards).toHaveCount(8);
  await expect(cards.nth(0)).toHaveAccessibleName(/^1\. Riya Kapoor.*78%/);
  await expect(cards.nth(1)).toHaveAccessibleName(/^2\. Aarav Sen.*76%/);
  await top.scrollIntoViewIfNeeded();
  await evidence(page, info, 'PLAY-004', 'top-players');

  // 3. Aarav Sen opens his profile; All players and Past events.
  await cards.nth(1).click();
  await expect(page).toHaveURL(/\/play\/p\/as$/);
  await page.goBack();
  await shown(page.getByTestId('all-players')).click();
  await expect(page).toHaveURL(/\/play\/players$/);
  await page.goBack();
  await shown(page.getByTestId('past-events')).click();
  await expect(page).toHaveURL(/\/play\/tournaments\?status=past$/);
  await expect(page.getByTestId('tile-summer')).toBeVisible();
  expect(errors).toEqual([]);
});
