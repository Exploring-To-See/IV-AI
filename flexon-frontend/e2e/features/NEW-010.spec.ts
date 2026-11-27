import { expect, test } from '@playwright/test';

import { evidence, login, start, watchErrors , go } from './_play';

test('NEW-010 matches grouped by tournament and court, followed pinned first', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Live grouped under Kolkata Open 2026, then Court 1, 2, 3; the count reads 3.
  await start(page, '/play/matches');
  const kol = page.getByTestId('group-kol26');
  await expect(kol).toContainText('Kolkata Open 2026');
  await expect(kol.getByTestId('group-kol26-court-1').getByTestId('match-row-m101')).toBeVisible();
  await expect(kol.getByTestId('group-kol26-court-2').getByTestId('match-row-m102')).toBeVisible();
  await expect(kol.getByTestId('group-kol26-court-3').getByTestId('match-row-m103')).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Live, 3 matches' })).toBeVisible();
  // 5. Logged out with nothing followed: no Following group.
  await expect(page.getByTestId('group-following')).toHaveCount(0);
  // 2. As Aarav Sen, follow m104: Following is listed first and holds it.
  await login(page);
  await go(page, '/play/match/m104');
  await page.getByTestId('match-follow').click();
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
  await go(page, '/play/matches?show=upcoming');
  const following = page.getByTestId('group-following');
  await expect(following.getByTestId('match-row-m104')).toBeVisible();
  const [fy, ky] = await Promise.all([following.boundingBox(), page.getByTestId('group-kol26').boundingBox()]);
  expect(fy && ky && fy.y < ky.y).toBe(true);
  await expect(page.getByTestId('group-kol26').getByTestId('match-row-m104')).toHaveCount(0);
  await evidence(page, info, 'NEW-010', 'following');
  // 3. Unfollow: the group goes and m104 is back under its tournament.
  await go(page, '/play/match/m104');
  await page.getByTestId('match-follow').click();
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Follow(?!ing)/);
  await go(page, '/play/matches?show=upcoming');
  await expect(page.getByTestId('group-kol26').getByTestId('match-row-m104')).toBeVisible();
  await expect(page.getByTestId('group-following')).toHaveCount(0);
  // 4. The league's matches under their own heading.
  await go(page, '/play/matches?show=results');
  await expect(page.getByTestId('group-league1')).toContainText('Flexon Team League 2026');
  await evidence(page, info, 'NEW-010', 'results');
  expect(errors).toEqual([]);
});
