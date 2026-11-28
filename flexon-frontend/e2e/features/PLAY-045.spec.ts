import { expect, test } from '@playwright/test';

import { evidence, go, login, peek, start, watchErrors } from './_play';

test('PLAY-045 Me: edit my details', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Aarav Sen: Edit details, area "New Town", Save: /play/p/as shows New Town.
  await start(page, '/play');
  await login(page);
  await go(page, '/play/me');
  const before = await page.locator('[data-testid^="entry-number-"]').count();
  await page.getByTestId('me-edit').click();
  await expect(page.getByTestId('edit-details-sheet')).toBeVisible();
  await expect(page.getByTestId('edit-name').locator('input')).toHaveValue('Aarav Sen');
  // Negative: an empty area is refused with its message and nothing is saved.
  await page.getByTestId('edit-area').locator('input').fill('');
  await page.getByTestId('edit-save').click();
  await expect(page.getByText('Enter your area.')).toBeVisible();
  await page.getByTestId('edit-area').locator('input').fill('New Town');
  await evidence(page, info, 'PLAY-045', 'edit');
  await page.getByTestId('edit-save').click();
  await expect(page.getByTestId('edit-details-sheet')).toHaveCount(0);
  await go(page, '/play/p/as');
  await expect(page.getByTestId('player-area')).toContainText('New Town');
  await evidence(page, info, 'PLAY-045', 'profile');

  // 3. Entries, follows and receipts are still listed.
  await go(page, '/play/me');
  await expect(page.getByTestId('me-name')).toHaveText('Aarav Sen');
  expect(await page.locator('[data-testid^="entry-number-"]').count()).toBe(before);

  // 5. Negative: no other player's details can be edited from a player session.
  const refused = await peek(page, async (mock) => {
    await mock.player();
    const r = await mock.api.players.update({ playerId: 'rk', patch: { area: 'Elsewhere' } } as never);
    return r.ok ? 'ok' : r.error.code;
  });
  expect(refused).toBe('forbidden');
  expect(errors).toEqual([]);
});

// 2 and 4: a player changing their own mobile with a new code needs an API method (`players.changeMobile`
// is organiser only, and `updateMe` says the mobile is not editable). Reported in docs/api-gaps.md.
test('PLAY-045 change my mobile with a new code', async () => {
  test.fixme(true, 'No player method to change the own mobile (api-gaps, Play)');
});
