import { expect, test } from '@playwright/test';

import { KABIR, ownerLogin, ownerLogout, pickLineup, setTime } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

const SLS_PLAYERS = ['as', 'km', 'aj', 'nb', 'ab', 'ir', 'kp', 'pg'];

test('OWN-010 squad: cards with photo and category, In lineup tags, the league limits', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  // 1. "8 players. The league allows 6 to 10." and a card for each with name and category.
  await go(page, '/owner/squad');
  await expect(page.getByTestId('squad-count')).toHaveText('8 players. The league allows 6 to 10.');
  for (const id of SLS_PLAYERS) await expect(page.getByTestId(`squad-card-${id}`)).toBeVisible();
  await expect(page.getByTestId('squad-card-as')).toContainText('Men’s and mixed');
  await expect(page.getByTestId('squad-card-ab')).toContainText('Women’s and mixed');
  await expect(page.getByTestId('squad-card-as')).toContainText('Aarav Sen');
  // 2. 2:41:18 PM, the lineup submitted: six cards say In lineup, two do not.
  await setTime(page, '14:41:18');
  await pickLineup(page);
  await go(page, '/owner/squad');
  for (const id of ['as', 'km', 'ab', 'ir', 'nb', 'kp']) await expect(page.getByTestId(`squad-inlineup-${id}`)).toHaveText('In lineup');
  for (const id of ['aj', 'pg']) await expect(page.getByTestId(`squad-inlineup-${id}`)).toHaveCount(0);
  await evidence(page, info, 'OWN-010', 'squad', { full: true });
  // 3. A card opens the edit sheet for that player.
  await page.getByTestId('squad-card-aj').click();
  await expect(page.getByTestId('squad-edit')).toBeVisible();
  await expect(page.getByTestId('squad-name').locator('input')).toHaveValue('Aditya Jain');
  await page.keyboard.press('Escape');
  // 4. Negative: New Town Dinks' owner sees New Town Dinks' players and none of Salt Lake Smashers'.
  await ownerLogout(page);
  await ownerLogin(page, KABIR);
  await go(page, '/owner/squad');
  await expect(page.getByTestId('squad-card-arnab-ghosh')).toBeVisible();
  for (const id of SLS_PLAYERS) await expect(page.getByTestId(`squad-card-${id}`)).toHaveCount(0);
  expect(errors).toEqual([]);
});
