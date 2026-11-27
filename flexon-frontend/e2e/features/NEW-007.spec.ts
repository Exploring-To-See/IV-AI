import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('NEW-007 one category picker shared by Schedule, Standings and Bracket', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Standings, Men's singles.
  await start(page, '/play/t/kol26?tab=standings');
  await page.getByTestId('cat-kol26-ms').click();
  await expect(page.getByTestId('standings-group-1')).toContainText('Banerjee');

  // 2. Schedule shows only Men's singles; Bracket shows the Men's singles knockout.
  await page.getByRole('tab', { name: 'Schedule' }).click();
  await expect(page.getByTestId('schedule-m103')).toBeVisible();
  await expect(page.getByTestId('schedule-m107')).toBeVisible();
  await expect(page.getByTestId('schedule-m104')).toHaveCount(0);
  await expect(page.getByTestId('schedule-m101')).toHaveCount(0);
  await evidence(page, info, 'NEW-007', 'schedule-mens-singles');
  await page.getByRole('tab', { name: 'Bracket' }).click();
  await expect(page.getByTestId('cat-kol26-ms')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('bracket')).toBeVisible();

  // 3. Reload, and reopen without anything in the URL: still Men's singles.
  await page.reload();
  await expect(page.getByTestId('cat-kol26-ms')).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/play/t/kol26?tab=schedule');
  await expect(page.getByTestId('cat-kol26-ms')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('schedule-m104')).toHaveCount(0);

  // 4. All categories on Schedule: every match of the day again.
  await page.getByTestId('cat-all').click();
  await expect(page.getByTestId('schedule-m104')).toBeVisible();
  await expect(page.getByTestId('schedule-m101')).toBeVisible();

  // 5. The choice on kol26 does not filter league1.
  await page.getByTestId('cat-kol26-ms').click();
  await page.goto('/play/t/league1?tab=schedule');
  await expect(page.getByTestId('cat-all')).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});
