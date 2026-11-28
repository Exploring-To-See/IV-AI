import { expect, test } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { enquiriesAsOrganiser, fieldErrors, fillEnquiry, form, shoot, TEST_PERSON } from './_eco';

test('ECO-004 FLEXON BUILDS information view with enquiry form', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Titled FLEXON BUILDS with its line; sections what we do, how it works and enquiry.
  await start(page, '/builds');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FLEXON BUILDS');
  await expect(page.getByTestId('pillar-line')).toHaveText('Sports court construction, design, flooring, lighting and infrastructure.');
  await expect(page.getByRole('heading', { name: 'What we do' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Enquiry', exact: true })).toBeAttached();
  await expect(page.getByTestId('photo-placeholder').first()).toHaveAccessibleName('Photo from Flexon’s projects');
  await shoot(page, info, 'ECO-004', 'top');
  await shoot(page, info, 'ECO-004', 'how', page.getByTestId('how-it-works'));

  // 4 (negative). The empty form: an error on each required field; nothing saved.
  await form(page).getByTestId('enquiry-send').click();
  expect(await fieldErrors(page)).toEqual(['name', 'mobile', 'email', 'message']);
  await shoot(page, info, 'ECO-004', 'errors', page.getByTestId('enquiry-send'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 2. The pillar is preset to Builds; a valid enquiry is saved with it and confirmed.
  await expect(form(page).getByTestId('enquiry-pillar-builds')).toHaveAttribute('aria-checked', 'true');
  await fillEnquiry(page, TEST_PERSON);
  await form(page).getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-sent')).toContainText('Thanks, Test Person.');
  await shoot(page, info, 'ECO-004', 'sent', page.getByTestId('enquiry-sent'));
  const saved = await enquiriesAsOrganiser(page);
  expect(saved.map((e) => [e.name, e.mobile, e.email, e.pillar])).toEqual([['Test Person', '+919830000000', 'test@example.com', 'builds']]);

  // SEC-12: the form says what it collects and why, and links to the Privacy view.
  await page.goto('/builds');
  await expect(page.getByTestId('privacy-notice-enquiry')).toContainText('Flexon uses these details only to answer your enquiry.');
  await page.getByTestId('privacy-link-enquiry').click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByTestId('privacy-draft')).toContainText('legal review');
  await shoot(page, info, 'ECO-004', 'privacy');

  // The FLEXON home link returns to /.
  await page.goto('/builds');
  await page.getByTestId('back-home').click();
  await expect(page).toHaveURL(/\/$/);
  expect(errors).toEqual([]);
});
