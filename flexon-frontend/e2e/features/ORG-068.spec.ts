import { expect, test, type Page } from '@playwright/test';

import { cont, expectStep, fillDate, input, seg, typeAndDetails, venueDay, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

const checked = (page: Page, id: string, name: string) => expect(page.getByTestId(id).getByRole('radio', { name, exact: true })).toHaveAttribute('aria-checked', 'true');

test('ORG-068 wizard step 4: golden point, time-outs, third place, minimum rest', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page, 'Winter Open Third');
  await typeAndDetails(page, t);
  await cont(page);
  await cont(page);
  await expectStep(page, 4);
  // 1. Win by 2 or golden point, 2 time-outs for games to 11, third place, 10 minutes' rest.
  await checked(page, 'format-winby', 'Win by 2');
  await checked(page, 'format-timeouts', '2');
  await checked(page, 'format-third', 'None');
  await expect(input(page, 'format-rest')).toHaveValue('10');
  // 2. Games to 21: 3 time-outs, still editable.
  await seg(page, 'format-target', '21');
  await checked(page, 'format-timeouts', '3');
  await seg(page, 'format-timeouts', '2');
  await checked(page, 'format-timeouts', '2');
  await seg(page, 'format-target', '11');
  // 6. Rest below 0 or above 60 is refused (D-C27).
  await input(page, 'format-rest').fill('61');
  await cont(page);
  await expect(page.getByTestId('format-rest')).toContainText('Rest must be between 0 and 60 minutes.');
  await input(page, 'format-rest').fill('-1');
  await cont(page);
  await expect(page.getByTestId('format-rest')).toContainText('Rest must be between 0 and 60 minutes.');
  // 4, 5. Third place a match, 20 minutes' rest: published as rules lines.
  await seg(page, 'format-third', 'A match');
  await input(page, 'format-rest').fill('20');
  await evidence(page, info, 'ORG-068', 'format', { full: true });
  await cont(page);
  await fillDate(page, 'controls-closes', t.closesOn);
  await cont(page);
  await expect(page.getByTestId('review-format')).toContainText('A match between the semi-final losers.');
  await expect(page.getByTestId('review-format')).toContainText('At least 20 minutes between a side’s matches.');
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-open-third/);
  const extra = await peek(page, async (m) => {
    const got = await m.api.tournaments.get({ tournamentId: 'winter-open-third' });
    return got.ok ? { lines: got.data.extraRules.map((r) => r.label), third: got.data.format.thirdPlace, rest: got.data.format.minRestMinutes } : null;
  });
  // In the format (D-C27) and as public rules lines for the players.
  expect(extra).toEqual({ lines: ['Third place', 'Rest between matches'], third: 'match', rest: 20 });
  // 3. Golden point for a league's tie matches: Review reads "Golden point at 10–10".
  await go(page, '/organiser/new');
  await page.getByTestId('type-league').click();
  await cont(page);
  await input(page, 'details-name').fill('Golden League');
  await fillDate(page, 'details-starts', await venueDay(page, 20));
  await fillDate(page, 'details-ends', await venueDay(page, 27));
  await cont(page);
  await cont(page);
  await seg(page, 'format-winby', 'Golden point');
  await expect(page.getByTestId('format-golden-note')).toHaveText('At 10–10 the next point wins the game.');
  await cont(page);
  await fillDate(page, 'controls-closes', await venueDay(page, 19));
  await cont(page);
  await expect(page.getByTestId('review-format')).toContainText('Golden point at 10–10');
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/golden-league/);
  const golden = await peek(page, async (m) => {
    const got = await m.api.tournaments.get({ tournamentId: 'golden-league' });
    return got.ok ? got.data.categories[0]?.rules.goldenPointAt : null;
  });
  expect(golden).toBe(10);
  // The public Rules tab prints it.
  await go(page, '/play/t/golden-league?tab=rules');
  await expect(page.getByText('Golden point at 10–10.').first()).toBeVisible();
  await evidence(page, info, 'ORG-068', 'public-rules');
  expect(errors).toEqual([]);
});
