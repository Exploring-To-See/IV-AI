import { expect, test } from '@playwright/test';

import { finish, loginOrganiser, venueTime } from './_org';
import { evidence, peek, watchErrors } from './_play';

test('ORG-003 day summary tiles', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1, 2. Kolkata Open 2026, day 3 of 4; played of total, on court 3 of 4, next start 12:30 PM, on time.
  await expect(page.getByTestId('today-subtitle')).toHaveText('Kolkata Open 2026, Day 3 of 4');
  const tiles = page.getByTestId('today-tiles');
  const day = await peek(page, async (mock) => {
    await mock.organiser();
    const b = await mock.api.organiser.getDayBoard({});
    return b.ok ? b.data.summary : null;
  });
  await expect(tiles.getByLabel(`Played: ${day?.played} of ${day?.total}`)).toBeVisible();
  await expect(tiles.getByLabel('On court: 3 of 4')).toBeVisible();
  await expect(tiles.getByLabel('Next start: 12:30 PM')).toBeVisible();
  await expect(tiles.getByLabel('Schedule: On time')).toBeVisible();
  await evidence(page, info, 'ORG-003', 'tiles');
  // 3. Finish and confirm m103: played rises by one, on court 2 of 4, no reload.
  await finish(page, 'm103', 3, { confirm: true });
  await expect(tiles.getByLabel(`Played: ${(day?.played ?? 0) + 1} of ${day?.total}`)).toBeVisible();
  await expect(tiles.getByLabel('On court: 2 of 4')).toBeVisible();
  // 4. 12:45 PM without starting m104: a delay, not On time.
  await venueTime(page, '12:45:00');
  await page.reload();
  await expect(tiles.getByLabel(/^Schedule: \d+ min late$/)).toBeVisible();
  await expect(tiles.getByLabel('Schedule: On time')).toHaveCount(0);
  // 5. Flexon Team League 2026: that tournament's day.
  await page.getByRole('radio', { name: 'Flexon Team League 2026' }).click();
  await expect(page.getByTestId('today-subtitle')).toHaveText(/Flexon Team League 2026, Day \d+ of \d+/);
  await evidence(page, info, 'ORG-003', 'league');
  expect(errors).toEqual([]);
});
