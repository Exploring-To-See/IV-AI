import { expect, test } from '@playwright/test';

import { evidence, login, start, watchErrors } from './_browse';

test('NEW-006 action bar stays in reach', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Scrolled to the end of Diwali's page, the bar is still in the viewport with fee, places, closing date, Enter.
  await start(page, '/play/t/diwali');
  const scroller = page.getByTestId('tournament-scroll');
  await scroller.evaluate((el) => {
    const inner = el.querySelector('div') ?? el;
    (el as HTMLElement).scrollTop = 99999;
    (inner as HTMLElement).scrollTop = 99999;
  });
  await page.mouse.wheel(0, 5000);
  const bar = page.getByTestId('action-bar');
  await expect(bar).toBeInViewport();
  await expect(bar).toContainText('₹1,400 per pair');
  await expect(bar).toContainText(/30 places left, closes \d+ \w{3}/);
  await expect(page.getByTestId('action-enter')).toBeInViewport();
  await evidence(page, info, 'NEW-006', 'diwali-scrolled');

  // 2. On Schedule and Rules the bar stays; Enter opens the entry.
  for (const tab of ['Schedule', 'Rules']) {
    await page.getByRole('tab', { name: tab }).click();
    await expect(bar).toBeInViewport();
  }
  await page.getByTestId('action-enter').click();
  await expect(page).toHaveURL(/\/play\/enter\/diwali$/);

  // 3. As Aarav Sen on Kolkata Open: his match m101 on Court 1 in place of Enter; it opens the match.
  await login(page);
  await page.goto('/play/t/kol26');
  await expect(bar).toContainText('Court 1');
  await expect(page.getByTestId('action-enter')).toHaveCount(0);
  await evidence(page, info, 'NEW-006', 'your-match');
  await bar.click();
  await expect(page).toHaveURL(/\/play\/match\/m101$/);

  // 4. Summer Slam, completed: no bar.
  await page.goto('/play/t/summer');
  await expect(page.getByTestId('tournament-name')).toBeVisible();
  await expect(bar).toHaveCount(0);
  expect(errors).toEqual([]);
});
