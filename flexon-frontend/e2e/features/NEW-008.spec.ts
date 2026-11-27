import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_browse';

test('NEW-008 the tab that fits the state', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play/t/diwali');
  await expect(page.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('tab-overview')).toBeVisible();
  await evidence(page, info, 'NEW-008', 'upcoming-overview');

  await page.goto('/play/t/kol26');
  await expect(page.getByRole('tab', { name: 'Schedule' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-testid^="schedule-day-"]').first()).toContainText(/^Today/);
  await evidence(page, info, 'NEW-008', 'live-schedule');

  await page.goto('/play/t/summer');
  await expect(page.getByRole('tab', { name: 'Results' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('overview-results')).toContainText('Champions');
  await expect(page.getByTestId('overview-results')).toContainText('Finals');
  await evidence(page, info, 'NEW-008', 'completed-results');

  await page.goto('/play/t/kol26?tab=rules');
  await expect(page.getByRole('tab', { name: 'Rules' })).toHaveAttribute('aria-selected', 'true');
  expect(errors).toEqual([]);
});
