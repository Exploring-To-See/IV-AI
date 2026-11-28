import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-022 tournament view header and tabs', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. Name, dates and venue; Overview, Registration, Players, Draw, Schedule.
  await go(page, '/organiser/t/diwali');
  await expect(page.getByTestId('org-tournament-name')).toHaveText('Diwali Doubles Bash 2026');
  await expect(page.getByTestId('org-tournament-meta')).toContainText('Flexon Arena, Salt Lake');
  const tabs = page.getByTestId('org-tournament-tabs').getByRole('tab');
  await expect(tabs).toHaveText(['Overview', 'Registration', 'Players', 'Draw', 'Schedule']);
  await evidence(page, info, 'ORG-022', 'diwali');
  // 2. A league has Teams in place of Players.
  await go(page, '/organiser/t/league1');
  await expect(tabs).toHaveText(['Overview', 'Registration', 'Teams', 'Draw', 'Schedule']);
  // 3. Registration: the URL carries the tab and a reload keeps it.
  await go(page, '/organiser/t/diwali');
  await page.getByTestId('org-tournament-tabs').getByRole('tab', { name: 'Registration' }).click();
  await expect(page).toHaveURL(/\/organiser\/t\/diwali\?tab=registration$/);
  await go(page, '/organiser/t/diwali?tab=registration');
  await expect(page.getByTestId('tab-registration')).toBeVisible();
  await expect(page.getByTestId('org-tournament-tabs').getByRole('tab', { name: 'Registration' })).toHaveAttribute('aria-selected', 'true');
  await evidence(page, info, 'ORG-022', 'registration-tab');
  // 4. An unknown id: the not-found state.
  await go(page, '/organiser/t/does-not-exist');
  await expect(page.getByTestId('org-tournament-not-found')).toContainText('There is no tournament at this address.');
  await evidence(page, info, 'ORG-022', 'not-found');
  expect(errors).toEqual([]);
});
