import { expect, test } from '@playwright/test';

import { cont, expectStep, fillDate, input, venueDay } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-013 wizard steps 1 and 2: type and details', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  // 1. Singles, Doubles, League; League says only organisers create leagues.
  await expect(page.getByTestId('type-singles')).toBeVisible();
  await expect(page.getByTestId('type-league')).toContainText('Only organisers can create leagues.');
  // 2. Doubles; name, dates, venue and 4 courts: step 3 opens.
  await page.getByTestId('type-doubles').click();
  await cont(page);
  await input(page, 'details-name').fill('Winter Open');
  const [starts, ends] = [await venueDay(page, 16), await venueDay(page, 17)];
  // 4. An end before the start is refused.
  await fillDate(page, 'details-starts', ends);
  await fillDate(page, 'details-ends', starts);
  await cont(page);
  await expect(page.getByTestId('details-ends')).toContainText('The tournament cannot end before it starts.');
  await expectStep(page, 2);
  await fillDate(page, 'details-starts', starts);
  await fillDate(page, 'details-ends', ends);
  await input(page, 'details-venue').fill('Flexon Arena, Salt Lake');
  await expect(page.getByTestId('details-courts-trigger')).toHaveAccessibleName('Courts: 4 courts');
  await evidence(page, info, 'ORG-013', 'details', { full: true });
  // 5. An empty name is refused.
  await input(page, 'details-name').fill('');
  await cont(page);
  await expect(page.getByTestId('details-name')).toContainText('Give the tournament a name.');
  await input(page, 'details-name').fill('Winter Open');
  await cont(page);
  await expectStep(page, 3);
  await expect(page.getByTestId('cat-md')).toContainText("Men's doubles");
  // 3. Back to step 1, Singles: categories, form and stage reset to the singles defaults.
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('wizard-back').click();
  await page.getByTestId('type-singles').click();
  await cont(page);
  await expect(input(page, 'details-name')).toHaveValue('Winter Open');
  await cont(page);
  await expect(page.getByTestId('cat-ms')).toContainText("Men's singles");
  await expect(page.getByTestId('cat-md')).toHaveCount(0);
  await cont(page);
  await expect(page.getByTestId('format-scoring').getByRole('radio', { name: 'Rally' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('format-target').getByRole('radio', { name: '15' })).toHaveAttribute('aria-checked', 'true');
  await cont(page);
  await expect(page.getByTestId('field-partner')).toHaveCount(0);
  await expect(page.getByTestId('controls-partner')).toHaveCount(0);
  expect(errors).toEqual([]);
});
