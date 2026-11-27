import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, watchErrors } from './_play';

test('ORG-051 live stream links', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/setup/streams');
  // 1. One YouTube link field per court; Courts 1 to 3 filled, Court 4 empty.
  for (const n of [1, 2, 3]) await expect(page.getByTestId(`stream-${n}`).locator('input')).toHaveValue(/youtube\.com/);
  await expect(page.getByTestId('stream-4').locator('input')).toHaveValue('');
  await evidence(page, info, 'ORG-051', 'streams');
  // 4. Not a YouTube link: refused, nothing saved.
  await page.getByTestId('stream-4').locator('input').fill('https://example.com/live');
  await page.getByTestId('streams-save').click();
  await expect(page.getByText('Use a YouTube link that starts with https://')).toBeVisible();
  // 2. A YouTube link for Court 4, saved; after a reload it is there and Today says Court 4 has a stream.
  await page.getByTestId('stream-4').locator('input').fill('https://youtube.com/live/flexon-court-4');
  // 3. Clear Court 2.
  await page.getByTestId('stream-2').locator('input').fill('');
  await page.getByTestId('streams-save').click();
  await expect(page.getByTestId('org-toast')).toContainText('Links saved');
  await open(page, '/organiser/setup/streams');
  await expect(page.getByTestId('stream-4').locator('input')).toHaveValue('https://youtube.com/live/flexon-court-4');
  await expect(page.getByTestId('stream-2').locator('input')).toHaveValue('');
  await open(page, '/organiser/today');
  await expect(page.getByTestId('court-4')).toContainText('Stream on');
  const m102 = await peek(page, async (mock) => {
    const m = await mock.api.matches.get({ matchId: 'm102' });
    return m.ok ? m.data.streamUrl : 'error';
  });
  expect(m102).toBeNull();
  expect(errors).toEqual([]);
});
