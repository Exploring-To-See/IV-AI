import { expect, test } from '@playwright/test';

import { evidence, startAsOrganiser, watchErrors } from './_orgrun';

const PRIVATE = /\+91|₹|\bPIN\b/;

test('ORG-078 Printable sheets: draw, schedule by court, match scoresheet', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'kol26', 'draw');
  await page.getByTestId('print-draw').click();
  const view = page.getByTestId('print-view');
  await expect(view).toContainText("Men's doubles open");
  await expect(view).toContainText('Group A');
  await expect(view).toContainText('Knockout');
  // The print view covers the whole window: no navigation shows.
  const box = await view.boundingBox();
  expect(box?.width).toBe(page.viewportSize()?.width);
  expect(box?.y).toBe(0);
  expect(await view.innerText()).not.toMatch(PRIVATE);
  await evidence(page, info, 'ORG-078', 'draw');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByTestId('print-toolbar')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.getByTestId('print-close').click();

  await page.goto('/organiser/t/kol26?tab=schedule');
  await page.getByTestId('print-schedule').click();
  for (let c = 1; c <= 4; c++) await expect(page.getByTestId(`print-court-${c}`)).toContainText(`Court ${c}`);
  expect(await page.getByTestId('print-view').innerText()).not.toMatch(PRIVATE);
  await evidence(page, info, 'ORG-078', 'schedule');
  await page.getByTestId('print-close').click();

  // The scoresheet of a completed match.
  // From xl the schedule is a grid of one day: find the day of m090.
  await expect(page.locator('[data-testid^="slot-"], [data-testid^="cell-"]').first()).toBeVisible();
  for (const day of await page.locator('[data-testid^="grid-day-"]').all()) {
    if ((await page.getByTestId('sheet-m090').count()) > 0) break;
    await day.click();
  }
  await page.getByTestId('sheet-m090').click();
  const sheet = page.getByTestId('scoresheet');
  await expect(sheet).toContainText('Game 1');
  await expect(sheet).toContainText('First server');
  await expect(sheet).toContainText('Time-outs');
  await expect(sheet).toContainText('Referee');
  await expect(sheet).toContainText('Confirmed');
  expect(await sheet.innerText()).not.toMatch(PRIVATE);
  await evidence(page, info, 'ORG-078', 'scoresheet');
  expect(errors).toEqual([]);
});
