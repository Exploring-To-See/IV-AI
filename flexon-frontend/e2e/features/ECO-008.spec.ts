import { expect, test } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { enquiriesAsOrganiser, fieldErrors, fillEnquiry, form, settleHome, shoot, TEST_PERSON } from './_eco';

test('ECO-008 The home enquiry band', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. In order (D-33): the four businesses, the ticker of what is on now, and below the fold the enquiry band with the form.
  await start(page, '/');
  await settleHome(page);
  const ys: number[] = [];
  for (const id of ['pillars-list', 'home-ticker', 'enquiry-band']) ys.push((await page.getByTestId(id).boundingBox())?.y ?? -1);
  expect([...ys].sort((a, b) => a - b)).toEqual(ys);
  expect(new Set(ys).size).toBe(3);
  // The first screen is the businesses and the ticker; the enquiry is below the fold.
  expect(ys[2] ?? 0).toBeGreaterThanOrEqual(page.viewportSize()?.height ?? Infinity);
  await expect(page.getByTestId('enquiry-band').getByTestId('enquiry-form')).toBeVisible();

  // 4. Negative: the empty form shows an error on each required field, the pillar too, and saves nothing.
  await form(page).getByTestId('enquiry-send').click();
  expect(await fieldErrors(page)).toEqual(['name', 'mobile', 'email', 'message', 'pillar']);
  await shoot(page, info, 'ECO-008', 'errors', page.getByTestId('enquiry-send'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 2. No pillar preset on /; send with Venues: a confirmation, and the list holds it as Venues.
  for (const p of ['builds', 'events', 'venues']) await expect(form(page).getByTestId(`enquiry-pillar-${p}`)).toHaveAttribute('aria-checked', 'false');
  await fillEnquiry(page, { ...TEST_PERSON, pillar: 'venues' });
  await form(page).getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-sent')).toContainText('FLEXON VENUES');
  await shoot(page, info, 'ECO-008', 'sent', page.getByTestId('enquiry-sent'));
  const saved = await enquiriesAsOrganiser(page);
  expect(saved.map((e) => [e.name, e.pillar])).toEqual([['Test Person', 'venues']]);
  expect(errors).toEqual([]);
});

// 3. Needs Flexon's WhatsApp and call number: no document gives it, so `eco.contactMobile` is null and the
// links stay hidden until it is set in src/copy/eco.ts.
test.fixme('ECO-008 WhatsApp and call links to the number set for Flexon', async ({ page }) => {
  await start(page, '/');
  const contact = page.getByTestId('enquiry-contact');
  await expect(contact.getByRole('link', { name: 'WhatsApp Flexon' })).toHaveAttribute('href', /^https:\/\/wa\.me\/91\d{10}$/);
  await expect(contact.getByRole('link', { name: 'Call Flexon' })).toHaveAttribute('href', /^tel:\+91\d{10}$/);
});
