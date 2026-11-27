import { expect, test } from '@playwright/test';

import { NEW_PLAYER, XD30, chooseCategory, diwaliForm, evidence, go, login, start, watchErrors } from './_play';

test('PLAY-027 entry step 2, your details', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Logged out: name, mobile and Diwali's fields, with the own question (C-34).
  await start(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await expect(page.getByTestId('field-name')).toContainText('Full name');
  await expect(page.getByTestId('field-mobile')).toContainText('Mobile');
  await expect(page.getByTestId('field-email')).toContainText(/^Email$/m);
  await expect(page.getByTestId('field-dob')).toContainText('Date of birth (optional)');
  await expect(page.getByTestId('field-gender')).toContainText(/Gender/);
  await expect(page.getByTestId('field-tshirt')).toContainText('T-shirt size (optional)');
  await expect(page.getByTestId('field-dupr')).toContainText('DUPR ID (optional)');
  await expect(page.getByTestId('field-diwali-q1')).toContainText('Preferred playing time (optional)');
  // 2. Empty: each required field shows its error; a nine-digit mobile is refused.
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('field-name')).toContainText('This is required.');
  await expect(page.getByTestId('field-mobile')).toContainText('This is required.');
  await expect(page.getByTestId('field-email')).toContainText('This is required.');
  await expect(page.getByTestId('field-gender')).toContainText('This is required.');
  await evidence(page, info, 'PLAY-027', 'errors', { full: true });
  await page.getByTestId('field-mobile').locator('input').fill('987654321');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('field-mobile')).toContainText('Enter a 10-digit mobile number.');
  // 3. A new player: step 3 with +91 98765 43210.
  await page.getByTestId('field-name').locator('input').fill(NEW_PLAYER.name);
  await page.getByTestId('field-mobile').locator('input').fill(NEW_PLAYER.mobile);
  await page.getByTestId('field-email').locator('input').fill('test.player@example.com');
  await page.getByTestId('field-gender-trigger').click();
  await page.getByRole('radio', { name: 'Man', exact: true }).click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 3 of 5');
  await expect(page.getByTestId('code-sent')).toContainText('+91 98765 43210');
  // 4. The organiser sets T-shirt size to Not asked: a fresh visit does not show it.
  await diwaliForm(page, (form) => {
    const f = form.fields.find((x) => x.key === 'tshirt');
    if (f) f.state = 'off';
  });
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await expect(page.getByTestId('field-tshirt')).toHaveCount(0);
  // 5. Aarav Sen: name and mobile pre-filled.
  await login(page);
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);
  await expect(page.getByTestId('field-name').locator('input')).toHaveValue('Aarav Sen');
  await expect(page.getByTestId('field-mobile').locator('input')).toHaveValue(/98300\s?12345/);
  await evidence(page, info, 'PLAY-027', 'prefilled', { full: true });
  expect(errors).toEqual([]);
});
