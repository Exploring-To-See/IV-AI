import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, refLogin, stubWakeLock } from './_ref';

test('REF-003 scorer layout: court and category, call, two named tap areas, serving marker, games won', async ({ page }, info) => {
  test.setTimeout(90_000);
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

  // No label is cut short, the named Undo included (768: api-gaps UI follow-up).
  const cut = await page.evaluate(() =>
    [...document.querySelectorAll('[data-testid="ref-scorer"] *')]
      .filter((el) => el instanceof HTMLElement && getComputedStyle(el).textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1)
      .map((el) => el.textContent),
  );
  expect(cut).toEqual([]);

  await evidence(page, info, 'REF-003', 'scorer');
  expect(errors).toEqual([]);
});

test('REF-003 small phone and landscape: one screen, big zones, controls in reach', async ({ page }, info) => {
  test.setTimeout(90_000);
  test.skip(info.project.name !== 'phone-390', 'sizes set by the test');
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  for (const size of [
    { width: 360, height: 640 },
    { width: 844, height: 390 },
    { width: 640, height: 360 },
  ]) {
    await page.setViewportSize(size);
    await page.waitForTimeout(300);
    const scroll = await page.evaluate(() => document.scrollingElement?.scrollHeight ?? 0);
    expect(scroll).toBeLessThanOrEqual(size.height);
    for (const id of ['ref-zone-0', 'ref-zone-1', 'ref-undo']) {
      const box = await page.getByTestId(id).boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(size.height);
    }
    // At least 24 px between the zones and the controls, so a rally tap never lands on Undo.
    const zones = await page.getByTestId('ref-zones').boundingBox();
    const undo = await page.getByTestId('ref-undo').boundingBox();
    expect((undo?.y ?? 0) - ((zones?.y ?? 0) + (zones?.height ?? 0))).toBeGreaterThanOrEqual(24);
    // No label on the scorer is cut short.
    const cut = await page.evaluate(() =>
      [...document.querySelectorAll('[data-testid="ref-scorer"] *')]
        .filter((el) => el instanceof HTMLElement && getComputedStyle(el).textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1)
        .map((el) => el.textContent),
    );
    expect(cut).toEqual([]);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.screenshot({ path: `docs/evidence/REF-003/scorer-${size.width}x${size.height}.png` });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: `docs/evidence/REF-003/scorer-${size.width}x${size.height}-dark.png` });
  }
});
