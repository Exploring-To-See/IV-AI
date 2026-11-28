import { expect, test } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { enquiriesAsOrganiser, fieldErrors, fillEnquiry, form, shoot, TEST_PERSON } from './_eco';

test('ECO-006 FLEXON VENUES information view with enquiry form', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Titled FLEXON VENUES with its line; sections what we do, how it works and enquiry.
  await start(page, '/venues');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FLEXON VENUES');
  await expect(page.getByTestId('pillar-line')).toHaveText('Venue listings, court discovery, bookings and venue partnerships.');
  await expect(page.getByRole('heading', { name: 'What we do' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Enquiry', exact: true })).toBeAttached();
  await expect(page.getByTestId('photo-placeholder').first()).toHaveAccessibleName('Photo from Flexon’s projects');
  await shoot(page, info, 'ECO-006', 'top');
  await shoot(page, info, 'ECO-006', 'how', page.getByTestId('how-it-works'));

  // 4 (negative). The empty form: an error on each required field; nothing saved.
  await form(page).getByTestId('enquiry-send').click();
  expect(await fieldErrors(page)).toEqual(['name', 'mobile', 'email', 'message']);
  await shoot(page, info, 'ECO-006', 'errors', page.getByTestId('enquiry-send'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 2. The pillar is preset to Venues; a valid enquiry is saved with it and confirmed.
  await expect(form(page).getByTestId('enquiry-pillar-venues')).toHaveAttribute('aria-checked', 'true');
  await fillEnquiry(page, TEST_PERSON);
  await form(page).getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-sent')).toContainText('Thanks, Test Person.');
  await shoot(page, info, 'ECO-006', 'sent', page.getByTestId('enquiry-sent'));
  const saved = await enquiriesAsOrganiser(page);
  expect(saved.map((e) => [e.name, e.mobile, e.email, e.pillar])).toEqual([['Test Person', '+919830000000', 'test@example.com', 'venues']]);

  // 3. Negative: information and enquiry only (L-01): no booking or payment control.
  await page.goto('/venues');
  await expect(page.getByTestId('pillar-header')).toBeVisible();
  const controls = page.getByRole('button').or(page.getByRole('link'));
  for (const name of await controls.allInnerTexts()) expect(name).not.toMatch(/\b(book|pay|checkout)/i);
  // The FLEXON home link returns to /.
  await page.goto('/venues');
  await page.getByTestId('back-home').click();
  await expect(page).toHaveURL(/\/$/);
  expect(errors).toEqual([]);
});
