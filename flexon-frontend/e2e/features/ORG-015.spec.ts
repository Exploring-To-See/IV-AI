import { expect, test } from '@playwright/test';

import { cont, expectStep, fillDate, input, venueDay } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-015 wizard step 3 for leagues: teams, fee, squad, matches in a tie', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  await page.getByTestId('type-league').click();
  await cont(page);
  await input(page, 'details-name').fill('Winter League');
  await fillDate(page, 'details-starts', await venueDay(page, 20));
  await fillDate(page, 'details-ends', await venueDay(page, 27));
  await cont(page);
  await expectStep(page, 3);
  // 1. Teams 4, 6 or 8; ₹9,600; 6 and 10; the tie.
  await expect(page.getByTestId('league-teams-trigger')).toHaveAccessibleName('Number of teams: 8 teams');
  await expect(input(page, 'league-fee')).toHaveValue('9600');
  await expect(input(page, 'league-min')).toHaveValue('6');
  await expect(input(page, 'league-max')).toHaveValue('10');
  // 2. Five matches offered, the three doubles chosen.
  const tie = page.getByTestId('league-tie');
  for (const [k, on] of [['md', true], ['wd', true], ['xd', true], ['ms', false], ['ws', false]] as const) {
    await expect(tie.getByTestId(`tie-${k}`)).toHaveAttribute('aria-pressed', on ? 'true' : 'false');
  }
  await evidence(page, info, 'ORG-015', 'league');
  // 4. Fewest above most is refused.
  await input(page, 'league-min').fill('11');
  await cont(page);
  await expect(page.getByTestId('league-min')).toContainText('The fewest players cannot be more than the most.');
  await input(page, 'league-min').fill('6');
  // 5. A tie with no match is refused.
  for (const k of ['md', 'wd', 'xd']) await page.getByTestId(`tie-${k}`).click();
  await cont(page);
  await expect(page.getByTestId('league-tie-error')).toHaveText('Choose at least one match for each tie.');
  for (const k of ['md', 'wd', 'xd']) await page.getByTestId(`tie-${k}`).click();
  // 3. 6 teams and ₹8,000: Review shows 6 teams, ₹8,000 per team and "Teams of 6 to 10 players".
  await page.getByTestId('league-teams-trigger').click();
  await page.getByTestId('league-teams-sheet').getByRole('radio', { name: '6 teams' }).click();
  await input(page, 'league-fee').fill('8000');
  await cont(page);
  await cont(page);
  await fillDate(page, 'controls-closes', await venueDay(page, 19));
  await cont(page);
  await expectStep(page, 6);
  await expect(page.getByTestId('review-categories')).toContainText('6 teams, ₹8,000 per team');
  await expect(page.getByTestId('review-categories')).toContainText('Teams of 6 to 10 players');
  await evidence(page, info, 'ORG-015', 'review', { full: true });
  expect(errors).toEqual([]);
});
