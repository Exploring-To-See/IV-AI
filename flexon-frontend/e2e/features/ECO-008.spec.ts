import { expect, test } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { enquiriesAsOrganiser, fieldErrors, fillEnquiry, form, settleHome, shoot, tapEnquire, TEST_PERSON } from './_eco';

// D-35 supersedes the home's enquiry band: the home is one screen (the four tiles and the ticker), and the enquiry
// form, with the WhatsApp and call links, lives on each business's own view.
test('ECO-008 The enquiry lives on the business views, not on the home', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. / has no enquiry band and no form, and does not scroll: the tiles and the ticker are the whole page.
  await start(page, '/');
  await settleHome(page);
  await expect(page.getByTestId('enquiry-band')).toHaveCount(0);
  await expect(form(page)).toHaveCount(0);
  const fit = await page.evaluate(() => ({ scroll: document.scrollingElement?.scrollHeight ?? 0, height: innerHeight }));
  expect(fit.scroll).toBeLessThanOrEqual(fit.height);
  const tick = await page.getByTestId('home-ticker').boundingBox();
  expect(tick && tick.y + tick.height <= fit.height + 0.5).toBe(true);
  await shoot(page, info, 'ECO-008', 'home-one-screen');

  // 2. Enquire on BUILDS opens /builds with the form set to Builds.
  await tapEnquire(page, 'builds');
  await expect(page).toHaveURL(/\/builds$/);
  await expect(page.getByTestId('enquiry-band').getByTestId('enquiry-form')).toBeVisible();
  await expect(form(page).getByTestId('enquiry-pillar-builds')).toHaveAttribute('aria-checked', 'true');

  // 4. Negative: the empty form shows an error on each required field and saves nothing.
  await form(page).getByTestId('enquiry-send').click();
  expect(await fieldErrors(page)).toEqual(['name', 'mobile', 'email', 'message']);
  await shoot(page, info, 'ECO-008', 'errors', page.getByTestId('enquiry-send'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 3. On /venues the form is set to Venues: send it, a confirmation, and the list holds it as Venues.
  await page.goto('/venues');
  await expect(form(page).getByTestId('enquiry-pillar-venues')).toHaveAttribute('aria-checked', 'true');
  await fillEnquiry(page, TEST_PERSON);
  await form(page).getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-sent')).toContainText('FLEXON VENUES');
  await shoot(page, info, 'ECO-008', 'sent', page.getByTestId('enquiry-sent'));
  const saved = await enquiriesAsOrganiser(page);
  expect(saved.map((e) => [e.name, e.pillar])).toEqual([['Test Person', 'venues']]);
  expect(errors).toEqual([]);
});

// 5. Needs Flexon's WhatsApp and call number: no document gives it, so `eco.contactMobile` is null and the
// links stay hidden until it is set in src/copy/eco.ts. They sit beside the form on each business's view.
test.fixme('ECO-008 WhatsApp and call links to the number set for Flexon', async ({ page }) => {
  await start(page, '/builds');
  const contact = page.getByTestId('enquiry-contact');
  await expect(contact.getByRole('link', { name: 'WhatsApp Flexon' })).toHaveAttribute('href', /^https:\/\/wa\.me\/91\d{10}$/);
  await expect(contact.getByRole('link', { name: 'Call Flexon' })).toHaveAttribute('href', /^tel:\+91\d{10}$/);
});
