import { expect, test } from '@playwright/test';

import { start, watchErrors } from './_browse';
import { enquiriesAsOrganiser, fieldErrors, fillEnquiry, form, shoot, TEST_PERSON } from './_eco';

test('ECO-005 FLEXON EVENTS information view with enquiry form', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Titled FLEXON EVENTS with its line; sections what we do, how it works and enquiry.
  await start(page, '/events');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FLEXON EVENTS');
  await expect(page.getByTestId('pillar-line')).toHaveText('Tournament planning, leagues, competitions and sports events.');
  await expect(page.getByRole('heading', { name: 'What we do' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Enquiry', exact: true })).toBeAttached();
  await expect(page.getByTestId('photo-placeholder').first()).toHaveAccessibleName('Photo from Flexon’s projects');
  await shoot(page, info, 'ECO-005', 'top');
  await shoot(page, info, 'ECO-005', 'how', page.getByTestId('how-it-works'));

  // 4 (negative). The empty form: an error on each required field; nothing saved.
  await form(page).getByTestId('enquiry-send').click();
  expect(await fieldErrors(page)).toEqual(['name', 'mobile', 'email', 'message']);
  await shoot(page, info, 'ECO-005', 'errors', page.getByTestId('enquiry-send'));
  expect(await enquiriesAsOrganiser(page)).toHaveLength(0);

  // 2. The pillar is preset to Events; a valid enquiry is saved with it and confirmed.
  await expect(form(page).getByTestId('enquiry-pillar-events')).toHaveAttribute('aria-checked', 'true');
  await fillEnquiry(page, TEST_PERSON);
  await form(page).getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-sent')).toContainText('Thanks, Test Person.');
  await shoot(page, info, 'ECO-005', 'sent', page.getByTestId('enquiry-sent'));
  const saved = await enquiriesAsOrganiser(page);
  expect(saved.map((e) => [e.name, e.mobile, e.email, e.pillar])).toEqual([['Test Person', '+919830000000', 'test@example.com', 'events']]);

  // 3. Players are sent to the tournaments of FLEXON PLAY; the pillar is always "FLEXON EVENTS" (C-32).
  await page.goto('/events');
  await page.getByTestId('events-play-link').click();
  await expect(page).toHaveURL(/\/play\/tournaments$/);
  await page.goto('/events');
  const words = await page.getByTestId('pillar-events').innerText();
  expect(words.match(/FLEXON EVENTS/g)?.length ?? 0).toBeGreaterThan(0);
  expect(words.replace(/FLEXON EVENTS/g, '')).not.toMatch(/Flexon Events/i);
  // The FLEXON home link returns to /.
  await page.goto('/events');
  await page.getByTestId('back-home').click();
  await expect(page).toHaveURL(/\/$/);
  expect(errors).toEqual([]);
});
