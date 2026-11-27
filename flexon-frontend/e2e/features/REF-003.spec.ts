import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, refLogin, stubWakeLock } from './_ref';

test('REF-003 scorer layout: court and category, call, two named tap areas, serving marker, games won', async ({ page }, info) => {
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);

  // 1. Court 1, Men's doubles open, Quarter-final 1, earlier game 11–5, call 6–6–2.
  await expect(page.getByTestId('ref-title')).toHaveText("Court 1: Men's doubles open");
  await expect(page.getByTestId('ref-sub')).toHaveText('Quarter-final 1, earlier games 11–5');
  await expectCall(page, 'Score call 6–6–2, game 2');

  // 2. Full names, and an accessible name that says tapping gives that side the rally.
  const a = page.getByTestId('ref-zone-0');
  const b = page.getByTestId('ref-zone-1');
  await expect(a).toHaveAccessibleName(/^Rally to Aarav Sen and Kabir Mehta\./);
  await expect(b).toHaveAccessibleName(/^Rally to Vikram Rao and Arjun Nair\./);
  await expect(a).toContainText('Aarav Sen');
  await expect(a).toContainText('Kabir Mehta');
  await expect(b).toContainText('Vikram Rao');
  await expect(b).toContainText('Arjun Nair');

  // 3. Serving side marked "Serving, second server"; games won 1 and 0.
  await expect(page.getByTestId('ref-zone-0-status')).toHaveText('Serving, second server');
  await expect(page.getByTestId('ref-zone-1-status')).toHaveText('Receiving');
  await expect(a).toHaveAccessibleName(/Serving, second server\. 1 game won$/);
  await expect(b).toHaveAccessibleName(/Receiving\. 0 games won$/);

  // 4. Undo, Time-out and Confirm offered; Online; each tap area at least 44 by 44.
  await expect(page.getByTestId('ref-undo')).toBeVisible();
  await expect(page.getByTestId('ref-timeout-open')).toBeVisible();
  const more = page.getByTestId('ref-more');
  if (await more.isVisible()) {
    await more.click();
    await expect(page.getByTestId('ref-confirm-early')).toBeVisible();
    await page.getByTestId('ref-more-sheet-close').click();
  } else await expect(page.getByTestId('ref-confirm-early')).toBeVisible();
  await expect(page.getByTestId('ref-connection')).toHaveText('Online');
  for (const zone of [a, b]) {
    const box = await zone.boundingBox();
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
  // One screen: no page scroll on a phone.
  const scroll = await page.evaluate(() => document.scrollingElement?.scrollHeight ?? 0);
  expect(scroll).toBeLessThanOrEqual(page.viewportSize()?.height ?? 0);

  // 5. No navigation to another court, the organiser view or Setup.
  await expect(page.getByRole('link')).toHaveCount(0);
  await expect(page.getByText(/Court 2|Court 3|Court 4|Setup|Organiser/)).toHaveCount(0);

  await evidence(page, info, 'REF-003', 'scorer');
  expect(errors).toEqual([]);
});
