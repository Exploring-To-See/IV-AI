import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { backend, evidence, go, watchErrors } from './_play';

test('ORG-011 tournaments list: Live, Upcoming, Past, next step, New', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Live, Upcoming and Past.
  await go(page, '/organiser/tournaments');
  await page.getByTestId('tournaments-filter').getByRole('radio', { name: 'Live' }).click();
  await expect(page.getByTestId('tournaments-live')).toContainText('Kolkata Open 2026');
  await expect(page.getByTestId('tournaments-live')).toContainText('Flexon Team League 2026');
  await evidence(page, info, 'ORG-011', 'live');
  await page.getByTestId('tournaments-filter').getByRole('radio', { name: 'Upcoming' }).click();
  await expect(page.getByTestId('tournaments-upcoming')).toContainText('Diwali Doubles Bash 2026');
  // 2. Diwali's next step is 3 of 6, Close entries.
  await expect(page.getByTestId('tile-diwali')).toContainText('Next: step 3 of 6, Close entries');
  await evidence(page, info, 'ORG-011', 'upcoming');
  await page.getByTestId('tournaments-filter').getByRole('radio', { name: 'Past' }).click();
  await expect(page.getByTestId('tournaments-past')).toContainText('Summer Slam 2026');
  await expect(page.getByTestId('tournaments-past')).toContainText('Flexon Invitational 2025');
  await expect(page.getByTestId('tile-summer')).toContainText('All steps done');
  await expect(page.getByTestId('tile-inv25')).toContainText('All steps done');
  await evidence(page, info, 'ORG-011', 'past');
  // 3. The Diwali tile opens /organiser/t/diwali; New opens /organiser/new.
  await page.getByTestId('tournaments-filter').getByRole('radio', { name: 'Upcoming' }).click();
  await page.getByTestId('tile-diwali').getByRole('link').first().click();
  await expect(page).toHaveURL(/\/organiser\/t\/diwali$/);
  await page.goBack();
  await page.getByTestId('tournaments-new').click();
  await expect(page).toHaveURL(/\/organiser\/new$/);
  // 4. A status with no tournament: "Nothing here yet."
  // Diwali is the only upcoming tournament: once it is cancelled (test hook), Upcoming is empty.
  await backend(page, async (mock) => {
    await mock.organiser();
    const done = await mock.api.tournaments.cancel({ tournamentId: 'diwali', reason: 'Test of the empty state' });
    if (!done.ok) throw new Error(done.error.message);
  });
  await go(page, '/organiser/tournaments?show=upcoming');
  await expect(page.getByTestId('tournaments-empty')).toContainText('Nothing here yet.');
  await evidence(page, info, 'ORG-011', 'empty');
  expect(errors).toEqual([]);
});
