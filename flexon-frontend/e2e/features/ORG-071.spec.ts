import { expect, test } from '@playwright/test';

import { asOrganiserDo, evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-071 Seeding: Flexon rating by default, reorder by hand, before the draw', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  await asOrganiserDo(page, [(api) => api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: true })]);
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('seeding-open').click();
  const sheet = page.getByTestId('seeding-sheet');
  await expect(page.getByTestId('seed-row-1')).toBeVisible();
  await expect(page.getByTestId('seed-rating-1')).toHaveText(/^\d\.\d\d$/);

  await page.getByTestId('seed-by-rating').click();
  const ratings = await sheet.locator('[data-testid^="seed-rating-"]').allInnerTexts();
  // D-28: rated pairs by rating, then the unseeded pairs (a player not rated yet), last.
  const nums = ratings.filter((r) => r !== 'Not rated yet').map(Number);
  expect(nums).toEqual([...nums].sort((a, b) => b - a));
  expect(ratings.slice(nums.length).every((r) => r === 'Not rated yet')).toBe(true);
  await evidence(page, info, 'ORG-071', 'by-rating', { full: true });

  // Move the pair at 3 up by two places: it is seed 1.
  const third = await page.getByTestId('seed-name-3').innerText();
  await page.getByTestId('seed-up-3').click();
  await page.getByTestId('seed-up-2').click();
  await expect(page.getByTestId('seed-name-1')).toHaveText(third);
  const order = await sheet.locator('[data-testid^="seed-name-"]').allInnerTexts();
  await page.getByTestId('seeding-save').click();
  await expect(page.getByTestId('run-notice')).toContainText('Seeding saved');
  await expect(page.getByTestId('entries-list').locator('[data-testid^="entry-name-"]').first()).toHaveText(third);

  // Generate spreads the seeds in this order: 1 and 4 in Group A, 2 and 3 in Group B.
  await openTab(page, 'diwali', 'draw');
  await page.getByTestId('draw-groups-seg').getByRole('radio', { name: '2 groups' }).click();
  await page.getByTestId('draw-generate').click();
  await expect(page.getByTestId('draw-group-1')).toBeVisible();
  const a = await page.getByTestId('draw-group-0').innerText();
  const b = await page.getByTestId('draw-group-1').innerText();
  expect(a).toContain(order[0]);
  expect(a).toContain(order[3]);
  expect(b).toContain(order[1]);
  expect(b).toContain(order[2]);

  // Once the draw is confirmed the order cannot change.
  await page.getByTestId('draw-confirm').click();
  await expect(page.getByTestId('draw-status')).toHaveText('Confirmed and in use');
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('seeding-open').click();
  await expect(page.getByTestId('seeding-sheet')).toContainText('the seed order can no longer change');
  await expect(page.getByTestId('seeding-save')).toHaveCount(0);
  await evidence(page, info, 'ORG-071', 'locked');
  const named = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.audit.list({ tournamentId: 'diwali', limit: 30 });
    return r.ok ? r.data.items.some((x) => x.actor.name === 'S. Mukherjee' && JSON.stringify(x.after ?? '').includes('seed')) : false;
  });
  expect(named).toBe(true);
  // The tournament history names the seed change and who made it.
  await go(page, '/organiser/t/diwali');
  await page.getByTestId('history-open').click();
  await expect(page.getByTestId('history-rows')).toContainText('Seed order, ');
  await expect(page.getByTestId('history-rows')).toContainText(`Seed 1: `);
  await expect(page.getByTestId('history-rows')).toContainText('S. Mukherjee');
  await evidence(page, info, 'ORG-071', 'history');
  expect(errors).toEqual([]);
});
