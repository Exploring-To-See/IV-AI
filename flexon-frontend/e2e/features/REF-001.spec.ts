import { expect, test } from '@playwright/test';

import { evidence, go, start, watchErrors } from './_play';
import { PIN, stubWakeLock, reopen } from './_ref';

test('REF-001 referee login: court and 4-digit PIN', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');

  // 1. Asks for the court (1 to 4) and the PIN; says referees only see their court's scoring view.
  for (const n of [1, 2, 3, 4]) await expect(page.getByTestId(`ref-court-${n}`)).toHaveText(`Court ${n}`);
  await expect(page.getByTestId('ref-pin')).toContainText('Court PIN from the organiser');
  await expect(page.getByText('Referees only see the scoring view of their court.')).toBeVisible();
  await page.getByTestId('ref-court-1').click();
  await evidence(page, info, 'REF-001', 'login');

  // 3. Three digits cannot be submitted; 0000 is refused and stays on /ref.
  await page.getByTestId('ref-pin-input').fill('258');
  await expect(page.getByTestId('ref-start')).toBeDisabled();
  await page.getByTestId('ref-pin-input').fill('0000');
  await page.getByTestId('ref-start').click();
  await expect(page.getByRole('alert')).toContainText("That PIN is not right for this court. 4 tries left before this court's login locks on this phone for 1 minute.");
  await expect(page).toHaveURL(/\/ref$/);
  await evidence(page, info, 'REF-001', 'wrong-pin');

  // 4. Five wrong PINs lock the court's login on this phone (SEC-02: 1 minute first, then longer); the right PIN is refused until then.
  for (const left of ['3 tries', '2 tries', '1 try']) {
    await page.getByTestId('ref-pin-input').fill('0000');
    await page.getByTestId('ref-start').click();
    await expect(page.getByRole('alert')).toContainText(`${left} left`);
  }
  await page.getByTestId('ref-pin-input').fill('0000');
  await page.getByTestId('ref-start').click();
  await expect(page.getByRole('alert')).toContainText("Too many wrong PINs. This court's login is locked until 12:11 PM.");
  await page.getByTestId('ref-pin-input').fill(PIN);
  await page.getByTestId('ref-start').click();
  await expect(page.getByRole('alert')).toContainText('locked until 12:11 PM');
  await expect(page).toHaveURL(/\/ref$/);
  await evidence(page, info, 'REF-001', 'locked');

  // 2. Another court with the right PIN: the scorer for its match.
  await page.getByTestId('ref-court-2').click();
  await page.getByTestId('ref-pin-input').fill(PIN);
  await page.getByTestId('ref-start').click();
  await page.waitForURL(/\/ref\/court\/2$/);
  await expect(page.getByTestId('ref-title')).toHaveText("Court 2: Women's doubles");

  // 6. Reload: the session is kept and the scorer shows again.
  await reopen(page, '/ref/court/2');
  await expect(page.getByTestId('ref-title')).toHaveText("Court 2: Women's doubles");

  // 5. The organiser link opens /organiser.
  await go(page, '/ref');
  await page.getByTestId('ref-organiser-link').click();
  await expect(page).toHaveURL(/\/organiser/);
  expect(errors).toEqual([]);
});

test('REF-001 Court 1 lands on m101', async ({ page }) => {
  test.setTimeout(90_000);
  await stubWakeLock(page);
  await start(page, '/ref');
  await page.getByTestId('ref-court-1').click();
  await page.getByTestId('ref-pin-input').fill(PIN);
  await page.getByTestId('ref-start').click();
  await page.waitForURL(/\/ref\/court\/1$/);
  await expect(page.getByTestId('ref-title')).toHaveText("Court 1: Men's doubles open");
  await expect(page.getByTestId('ref-sub')).toHaveText('Quarter-final 1, earlier games 11–5');
});
