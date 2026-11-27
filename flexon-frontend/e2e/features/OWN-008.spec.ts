import { expect, test } from '@playwright/test';

import { SLS, ownerLogin, setTime } from './_owner';
import { backend, evidence, go, start, watchErrors } from './_play';

test('OWN-008 eligibility: one doubles match plus the mixed', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  // 5 (set-up). A player whose WhatsApp invite is not confirmed yet.
  await backend(page, async (mock) => {
    await mock.owner('+919830012345');
    const r = await mock.api.teams.addSquadPlayer({ teamId: SLS, name: 'Rohit Verma', mobile: '+919876511111', playsIn: 'mens', photoUrl: null });
    if (!r.ok) throw new Error(r.error.message);
  });
  await go(page, '/owner/lineup');
  // 1. The rule is stated.
  await expect(page.getByTestId('lineup-rule')).toHaveText('A player can play one doubles match plus the mixed doubles.');
  // 2. Aarav Sen in men's doubles and in mixed doubles: both accepted.
  await page.getByTestId('pick-md-as').click();
  await page.getByTestId('pick-xd-as').click();
  await expect(page.getByTestId('pick-md-as')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('pick-xd-as')).toHaveAttribute('aria-pressed', 'true');
  // 3. Women's doubles offers nobody who plays in Men's.
  for (const man of ['as', 'km', 'aj', 'nb']) await expect(page.getByTestId(`pick-wd-${man}`)).toHaveCount(0);
  // 4. Aarav Sen and Neel Banerjee for mixed doubles: refused, one men's and one women's player.
  await page.getByTestId('pick-xd-nb').click();
  await expect(page.getByTestId('pick-xd-nb')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByTestId('lineup-error-xd')).toHaveText('Mixed doubles needs one men’s and one women’s player.');
  // 5. The unconfirmed player is listed as not eligible and cannot be chosen.
  const rohit = page.getByTestId('lineup-block-md').getByRole('button', { name: /Rohit Verma, invite waiting/ });
  await expect(rohit).toBeVisible();
  await expect(rohit).toBeDisabled();
  await evidence(page, info, 'OWN-008', 'eligibility', { full: true });
  expect(errors).toEqual([]);
});
