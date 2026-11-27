import { expect, test } from '@playwright/test';

import { PNG, ownerLogin, pickLineup, setTime } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

async function removePlayer(page: import('@playwright/test').Page, id: string) {
  await page.getByTestId(`squad-card-${id}`).click();
  await page.getByTestId('squad-remove').click();
  await page.getByTestId('squad-remove-confirm').click();
}

test('OWN-011 edit player: photo, name, plays in, Remove, Save', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  await go(page, '/owner/squad');
  // 1. The sheet: photo, full name, the mobile read-only, plays in, Remove and Save.
  await page.getByTestId('squad-card-aj').click();
  const sheet = page.getByTestId('squad-edit');
  await expect(sheet).toContainText('Edit player');
  await expect(page.getByTestId('squad-photo-change')).toBeVisible();
  await expect(page.getByTestId('squad-mobile').locator('input')).not.toBeEditable();
  await expect(sheet).toContainText('Only the player can change their number.');
  await expect(page.getByTestId('squad-plays').getByRole('radio', { name: 'Men’s', exact: true })).toBeVisible();
  await expect(page.getByTestId('squad-remove')).toBeVisible();
  await evidence(page, info, 'OWN-011', 'edit');
  // 2. A new name is saved, also after a reload.
  await page.getByTestId('squad-name').locator('input').fill('Aditya K. Jain');
  // 3. A photo file: the card shows the photo.
  const chooser = page.waitForEvent('filechooser');
  await page.getByTestId('squad-photo-change').click();
  await (await chooser).setFiles({ name: 'aditya.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByTestId('squad-photo-preview').locator('img')).toHaveCount(1);
  await page.getByTestId('squad-save').click();
  await expect(page.getByTestId('squad-name-aj')).toHaveText('Aditya K. Jain');
  await expect(page.getByTestId('squad-avatar-aj').locator('img')).toHaveCount(1);
  await go(page, '/owner/squad');
  await expect(page.getByTestId('squad-name-aj')).toHaveText('Aditya K. Jain');
  await expect(page.getByTestId('squad-avatar-aj').locator('img')).toHaveCount(1);
  // 4. Remove Pooja Gupta: 7 players.
  await removePlayer(page, 'pg');
  await expect(page.getByTestId('squad-count')).toHaveText('7 players. The league allows 6 to 10.');
  // 6. Edge: removing a player in the submitted lineup marks that match incomplete on /owner/tie.
  await setTime(page, '14:41:18');
  await pickLineup(page);
  await go(page, '/owner/squad');
  await removePlayer(page, 'km');
  await expect(page.getByTestId('squad-count')).toHaveText('6 players. The league allows 6 to 10.');
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-incomplete')).toBeVisible();
  await expect(page.getByTestId('tie-lineup-rows-md')).toContainText('Incomplete');
  await evidence(page, info, 'OWN-011', 'incomplete');
  // 5. Negative: at 6, one more is refused with the league's minimum.
  await go(page, '/owner/squad');
  await page.getByTestId('squad-card-aj').click();
  await page.getByTestId('squad-remove').click();
  await page.getByTestId('squad-remove-confirm').click();
  await expect(page.getByTestId('squad-edit-error')).toHaveText('The league allows 6 to 10, so the squad cannot go below 6.');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('squad-count')).toHaveText('6 players. The league allows 6 to 10.');
  expect(errors).toEqual([]);
});
