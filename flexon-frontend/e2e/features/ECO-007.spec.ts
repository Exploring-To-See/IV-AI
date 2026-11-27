import { expect, test } from '@playwright/test';

import { flush, start, watchErrors } from './_browse';
import { enquiriesAsOrganiser, fieldErrors, fillEnquiry, form, shoot, TEST_PERSON } from './_eco';

test('ECO-007 Enquiry form: fields, checks, one save, confirmation, failure kept', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/builds');
  const f = form(page);
  // 1. Name, mobile, email, message and pillar, each with a label.
  for (const label of ['Name', 'Mobile', 'Email', 'Message']) await expect(f.getByLabel(label, { exact: true })).toBeVisible();
  await expect(f.getByRole('radiogroup', { name: 'About' })).toBeVisible();
  await expect(f.getByRole('radio')).toHaveCount(3);

  // 2. Negative: nine-digit mobile, email with no @, empty message: each its own error, announced; nothing saved.
  await fillEnquiry(page, { name: 'Test Person', mobile: '983000000', email: 'test.example.com', message: '' });
  await f.getByTestId('enquiry-send').click();
  expect(await fieldErrors(page)).toEqual(['mobile', 'email', 'message']);
  await expect(f.getByTestId('enquiry-mobile').getByRole('alert')).toHaveText('Enter a 10-digit mobile number.');
  await expect(f.getByTestId('enquiry-email').getByRole('alert')).toHaveText('Enter an email address like name@example.com.');
  await expect(f.getByTestId('enquiry-message').getByRole('alert')).toHaveText('Write at least 10 characters about what you need.');
  await expect(f.getByLabel('Mobile', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  await shoot(page, info, 'ECO-007', 'errors', f.getByTestId('enquiry-mobile'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 5. The next write fails: an error with a retry, the typed values kept; the retry sends it.
  await fillEnquiry(page, TEST_PERSON);
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.network.failNext('enquiries.create'));
  await f.getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-failed')).toBeVisible();
  await expect(f.getByTestId('enquiry-name').locator('input')).toHaveValue('Test Person');
  await expect(f.getByTestId('enquiry-mobile').locator('input')).toHaveValue('98300 00000');
  await expect(f.getByTestId('enquiry-message').locator('textarea')).toHaveValue(TEST_PERSON.message);
  await shoot(page, info, 'ECO-007', 'failed', page.getByTestId('enquiry-failed'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 3. A valid enquiry (the retry): the confirmation shows +91 98300 00000; the form is empty after a reload.
  await page.getByTestId('enquiry-retry').click();
  await expect(page.getByTestId('enquiry-sent')).toContainText('+91 98300 00000');
  await shoot(page, info, 'ECO-007', 'sent', page.getByTestId('enquiry-sent'));
  await flush(page);
  await page.reload();
  await expect(form(page).getByTestId('enquiry-name').locator('input')).toHaveValue('');
  await expect(form(page).getByTestId('enquiry-message').locator('textarea')).toHaveValue('');

  // 4. Send activated twice quickly: one enquiry saved.
  await fillEnquiry(page, { ...TEST_PERSON, name: 'Twice Quick' });
  await form(page).getByTestId('enquiry-send').dblclick();
  await expect(page.getByTestId('enquiry-sent')).toBeVisible();
  const saved = await enquiriesAsOrganiser(page);
  expect(saved.filter((e) => e.name === 'Twice Quick')).toHaveLength(1);
  expect(saved).toHaveLength(2);
  expect(errors).toEqual([]);
});
