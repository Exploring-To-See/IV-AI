import { expect, test } from '@playwright/test';

import { backend, evidence, go, login, start, watchErrors } from './_play';

test('PLAY-039 me: following with unfollow', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  // 5. With nothing followed, the section explains how to follow (the seed has Aarav following some: unfollow them).
  const seeded = page.locator('[data-testid$="-unfollow"]');
  await expect(page.getByTestId('me-following')).toBeVisible();
  await page.waitForTimeout(500);
  while ((await seeded.count()) > 0) {
    const n = await seeded.count();
    await seeded.first().click();
    await expect(seeded).toHaveCount(n - 1);
  }
  await expect(page.getByTestId('me-following-empty')).toContainText('choose Follow');
  // 1. Follow m104 here, and Men's doubles open of Kolkata Open (the tournament view's follow, through the API).
  await go(page, '/play/match/m104');
  await page.getByTestId('match-follow').click();
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
  await backend(page, async (mock) => {
    await mock.as('player');
    const r = await mock.api.alerts.follow({ type: 'tournament', tournamentId: 'kol26', categories: ['kol26-md'] });
    if (!r.ok) throw new Error(r.error.message);
  });
  // 2. Both under Following: the match with names and start time; the tournament with the category.
  await go(page, '/play/me');
  await expect(page.getByTestId('follow-match-m104')).toContainText(/ v /);
  await expect(page.getByTestId('follow-match-m104')).toContainText('12:30 PM');
  await expect(page.getByTestId('follow-tournament-kol26')).toContainText('Kolkata Open 2026');
  await expect(page.getByTestId('follow-tournament-kol26')).toContainText("Men's doubles open");
  await evidence(page, info, 'PLAY-039', 'following');
  // 4. Unfollow the tournament: it leaves the list; the tournament reads Follow tournament again.
  await page.getByTestId('follow-tournament-kol26-unfollow').click();
  await expect(page.getByTestId('follow-tournament-kol26')).toHaveCount(0);
  // 3. The followed match opens /play/match/m104.
  await page.getByTestId('follow-match-m104-open').click();
  await expect(page).toHaveURL(/\/play\/match\/m104$/);
  await go(page, '/play/t/kol26');
  await expect(page.getByText('Follow tournament').first()).toBeVisible();
  expect(errors).toEqual([]);
});
