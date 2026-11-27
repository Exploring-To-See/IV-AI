import { expect, test } from '@playwright/test';

import { actor, flush, start, watchErrors } from './_browse';
import { fillEnquiry, form, loginOrganiser, shoot, TEST_PERSON } from './_eco';

test('ORG-056 Setup lists the enquiries for the organiser', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. An enquiry from /builds as Test Person; then log in as the organiser.
  await start(page, '/builds');
  await fillEnquiry(page, TEST_PERSON);
  await form(page).getByTestId('enquiry-send').click();
  await expect(page.getByTestId('enquiry-sent')).toBeVisible();
  await flush(page);
  await loginOrganiser(page);
  await flush(page);

  // 2. Setup offers Enquiries; newest first with name, mobile, email, pillar, message and time.
  await page.goto('/organiser/setup');
  await page.getByText(/enquiries/i).first().click();
  await expect(page).toHaveURL(/\/organiser\/setup\/enquiries$/);
  const list = page.getByTestId('enquiries-list');
  const first = list.locator('[data-testid^="enquiry-enq"]').first();
  await expect(first).toContainText('Test Person');
  await expect(first).toContainText('+91 98300 00000');
  await expect(first).toContainText('test@example.com');
  await expect(first).toContainText('Builds');
  await expect(first).toContainText(TEST_PERSON.message);
  await expect(first.getByTestId('enquiry-time')).toHaveText(/^\d{1,2} \w{3}, \d{1,2}:\d{2} (AM|PM)$/);

  // 3. Another from a second tab (Venues): first in the list with no reload.
  const other = await actor(page, 'organiser');
  await other.call('enquiries', 'create', { clientId: 'e2e-org056-venues', name: 'Second Person', mobile: '+919830000001', email: 'second@example.com', message: 'Looking for a venue partnership.', pillar: 'venues' });
  await other.close();
  await expect(list.locator('[data-testid^="enquiry-enq"]').first()).toContainText('Second Person', { timeout: 5000 });
  await shoot(page, info, 'ORG-056', 'list', page.getByTestId('setup-enquiries'));

  // 4. Filter by Venues: only that one.
  await page.getByTestId('enquiries-filter').getByText('Venues', { exact: true }).click();
  await expect(list.locator('[data-testid^="enquiry-enq"]')).toHaveCount(1);
  await expect(list).toContainText('Second Person');
  await shoot(page, info, 'ORG-056', 'filtered', page.getByTestId('setup-enquiries'));

  // 5. Negative: a player's session is refused with forbidden.
  const player = await actor(page, 'player');
  await expect(player.call('enquiries', 'list', {})).rejects.toThrow(/forbidden/);
  await player.close();
  expect(errors).toEqual([]);
});
