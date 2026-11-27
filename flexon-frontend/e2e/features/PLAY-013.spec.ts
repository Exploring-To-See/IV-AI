import { expect, test } from '@playwright/test';

import { actor, evidence, start, watchErrors } from './_browse';

test('PLAY-013 Bracket tab', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Men's doubles open: quarter-finals, semi-finals, final; m101 live with its score; m105 at 3:00 PM.
  await start(page, '/play/t/kol26?tab=bracket');
  await page.getByTestId('cat-kol26-md').click();
  const bracket = page.getByTestId('bracket');
  for (const round of ['Quarter-finals', 'Semi-finals', 'Final']) await expect(bracket.getByRole('list', { name: round, exact: true })).toBeVisible();
  const qf1 = page.getByTestId('bracket-r1m1');
  await expect(qf1).toHaveAccessibleName(/Sen \/ Mehta v Rao \/ Nair, Live/);
  await expect(qf1).toContainText('11');
  await expect(qf1).toContainText('6');
  await expect(page.getByTestId('bracket-r1m3')).toContainText('3:00 PM');

  // 2. An undecided side names where it comes from.
  await expect(page.getByTestId('bracket-r2m1')).toContainText('Winner of quarter-final 1');
  await evidence(page, info, 'PLAY-013', 'mens-doubles');

  // 4. A box opens its match.
  await qf1.click();
  await expect(page).toHaveURL(/\/play\/match\/m101$/);
  await page.goBack();

  // 3. m101 finished and confirmed for Sen / Mehta: semi-final 1 names them, no reload.
  const ref = await actor(page, { referee: 1 });
  await ref.finish('m101', 0);
  await ref.close();
  await expect(page.getByTestId('bracket-r2m1')).toContainText('Sen / Mehta', { timeout: 4000 });
  await evidence(page, info, 'PLAY-013', 'after-m101');

  // 5. Diwali offers no Bracket tab. (Every Kolkata category has a knockout in the seed; the no-knockout
  //    message is shown for a category whose bracket has no rounds.)
  await page.goto('/play/t/diwali');
  await expect(page.getByRole('tab', { name: 'Bracket' })).toHaveCount(0);
  expect(errors).toEqual([]);
});
