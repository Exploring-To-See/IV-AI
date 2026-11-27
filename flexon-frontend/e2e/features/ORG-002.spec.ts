import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { evidence, go, peek, start, watchErrors } from './_play';

test('ORG-002 organiser navigation', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 4. Logged out: none of the four destinations.
  await start(page, '/organiser');
  await expect(page.getByTestId('organiser-login')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Today' })).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Today' })).toHaveCount(0);
  // 1, 2. Today, Tournaments, Entries, Setup; labelled Organiser with S. Mukherjee.
  await loginOrganiser(page);
  const wide = (page.viewportSize()?.width ?? 0) >= 1024;
  const nav = wide ? page.getByTestId('organiser-siderail') : page.getByTestId('organiser-tabbar');
  const item = (name: string) => nav.getByRole(wide ? 'link' : 'tab', { name: new RegExp(`^${name}`) });
  await expect(page.getByTestId('organiser-appbar')).toContainText('Organiser');
  await expect(page.getByTestId('organiser-appbar')).toContainText('S. Mukherjee');
  for (const [name, url] of [['Tournaments', /\/organiser\/tournaments$/], ['Entries', /\/organiser\/entries$/], ['Setup', /\/organiser\/setup$/], ['Today', /\/organiser\/today$/]] as const) {
    await item(name).click();
    await expect(page).toHaveURL(url);
  }
  // 3. Entries shows the API's review count; approving one lowers it with no reload.
  const count = await peek(page, async (mock) => {
    await mock.organiser();
    const s = await mock.api.entries.getSummary({});
    return s.ok ? s.data.reviewCount : -1;
  });
  expect(count).toBe(2);
  await expect(item('Entries')).toHaveAccessibleName('Entries, 2 to review');
  await evidence(page, info, 'ORG-002', 'nav');
  await item('Entries').click();
  await page.getByTestId('approve-diwali-e077').click();
  await expect(item('Entries')).toHaveAccessibleName('Entries, 1 to review');
  await go(page, '/organiser/today');
  expect(errors).toEqual([]);
});
