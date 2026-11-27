import { expect, test } from '@playwright/test';

import { actor, evidence, moveBy, start, watchErrors } from './_browse';

test('PLAY-011 Schedule tab', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Today in time order with court and time: m104 12:30 PM Court 4, m105 3:00 PM Court 2.
  await start(page, '/play/t/kol26?tab=schedule');
  const m104 = page.getByTestId('schedule-m104');
  await expect(m104).toContainText('12:30 PM');
  await expect(m104).toHaveAccessibleName(/Court 4/);
  await expect(page.getByTestId('schedule-m105')).toContainText('3:00 PM');
  await expect(page.getByTestId('schedule-m105')).toHaveAccessibleName(/Court 2/);
  const today = page.locator('[data-testid^="schedule-day-"]').first();
  await expect(today).toContainText(/^Today/);
  await evidence(page, info, 'PLAY-011', 'today');

  // 2. Tomorrow's semi-finals and final are matches with times.
  const tomorrow = page.locator('[data-testid^="schedule-day-"]').nth(1);
  await expect(tomorrow).toContainText(/^Tomorrow/);
  await expect(tomorrow.getByTestId('schedule-m133')).toHaveAccessibleName(/Semi-final 1/);
  await expect(tomorrow.getByTestId('schedule-m144')).toHaveAccessibleName(/Final/);
  await expect(tomorrow.getByTestId('schedule-m144')).toContainText(/\d+:\d\d (AM|PM)/);

  // 3. The organiser moves m104 to 1:00 PM on Court 3: the open page follows within 2 s.
  const org = await actor(page, 'organiser');
  await moveBy(org, 'm104', 30, 3);
  await expect(m104).toContainText('1:00 PM', { timeout: 2000 });
  await expect(m104).toHaveAccessibleName(/Court 3/);
  await org.close();

  // 4. A row opens its match.
  await page.getByTestId('schedule-m101').click();
  await expect(page).toHaveURL(/\/play\/match\/m101$/);

  // 5. Diwali: no matches yet, and why.
  await page.goto('/play/t/diwali?tab=schedule');
  await expect(page.getByTestId('schedule-not-published')).toContainText('published after entries close');
  await expect(page.locator('[data-testid^="schedule-m"]')).toHaveCount(0);
  await evidence(page, info, 'PLAY-011', 'diwali-unpublished');
  expect(errors).toEqual([]);
});
