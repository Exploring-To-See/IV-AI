import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, watchErrors } from './_play';

test('NEW-003 court QR for referees', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/setup/courts');
  // 1. A QR code for each court; Court 3's encodes /ref/court/3.
  for (const n of [1, 2, 3, 4]) await expect(page.getByTestId(`qr-${n}`)).toBeVisible();
  const origin = new URL(page.url()).origin;
  await expect(page.getByTestId('qr-3')).toHaveAttribute('data-qr-value', `${origin}/ref/court/3`);
  // 3. The print control: the court number and the code, no PIN.
  await page.getByTestId('print-3').click();
  await expect(page).toHaveURL(/\/organiser\/setup\/qr\?court=3$/);
  await expect(page.getByTestId('qr-print-court')).toHaveText('Court 3');
  await expect(page.getByTestId('qr-print-code')).toHaveAttribute('data-qr-value', `${origin}/ref/court/3`);
  expect(await page.locator('body').innerText()).not.toMatch(/PIN\D*\d{4}|2580/);
  await evidence(page, info, 'NEW-003', 'print');
  // 4. The URL never carries a PIN.
  expect(page.url()).not.toMatch(/pin/i);
  expect(errors).toEqual([]);
});
