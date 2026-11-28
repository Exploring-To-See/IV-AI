import { expect, test, type Page } from '@playwright/test';

import { ORGANISER_EMAIL } from './_org';
import { AARAV, evidence, start, TANVI, watchErrors } from './_play';

/** The code field of the code step: one input, numeric, one-time-code autofill. */
async function expectOneInput(page: Page) {
  const field = page.getByTestId('code-input-input');
  await expect(field).toHaveCount(1);
  await expect(field).toHaveAttribute('autocomplete', 'one-time-code');
  await expect(field).toHaveAttribute('inputmode', 'numeric');
}

test('NEW-020 the code field is one input with one-time-code autofill, on every login', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. In the catalogue: one input, autocomplete one-time-code, a numeric keyboard; typing fills it.
  await start(page, '/_catalogue');
  const pin = page.getByRole('textbox', { name: /^Court PIN/ });
  await pin.scrollIntoViewIfNeeded();
  await expect(pin).toHaveAttribute('autocomplete', 'one-time-code');
  await expect(pin).toHaveAttribute('inputmode', 'numeric');
  await pin.fill('4829');
  await expect(pin).toHaveValue('4829');
  await expect(page.getByText('PIN 4829 complete')).toBeVisible();
  // 4, 5. Plain typed input works with no WebOTP; letters are ignored and a fifth digit is not taken.
  await pin.fill('');
  await pin.pressSequentially('4a8b2c9d7');
  await expect(pin).toHaveValue('4829');

  // Organiser login: the code step.
  await page.goto('/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  await expectOneInput(page);
  await page.getByTestId('code-input-input').pressSequentially('48x29133');
  await expect(page.getByTestId('code-input-input')).toHaveValue('482913');
  await evidence(page, info, 'NEW-020', 'organiser');

  // Team owner login.
  await page.goto('/owner');
  await page.getByTestId('owner-mobile').locator('input').fill(AARAV.mobile);
  await page.getByTestId('owner-send').click();
  await expectOneInput(page);
  await evidence(page, info, 'NEW-020', 'owner');

  // Player login.
  await page.goto('/play/login');
  await page.getByTestId('login-mobile').locator('input').fill(TANVI.mobile);
  await page.getByTestId('login-send').click();
  await expectOneInput(page);
  await evidence(page, info, 'NEW-020', 'player');
  expect(errors).toEqual([]);
});
