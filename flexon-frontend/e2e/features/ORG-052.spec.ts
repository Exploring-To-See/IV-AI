import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, watchErrors } from './_play';

const channels = (page: import('@playwright/test').Page) =>
  peek(page, async (mock) => {
    const c = await mock.api.auth.getLoginChannels();
    return c.ok ? c.data.channels.slice().sort() : [];
  });

test('ORG-052 login codes', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/setup/logins');
  // 1. Email, WhatsApp and SMS codes with a cost each; the setting is for player logins.
  await expect(page.getByTestId('logins-screen')).toContainText('For player logins.');
  await expect(page.getByTestId('login-email')).toContainText('Free');
  await expect(page.getByTestId('login-whatsapp')).toContainText('a code');
  await expect(page.getByTestId('login-sms')).toContainText('a code');
  await evidence(page, info, 'ORG-052', 'logins');
  // 2. SMS on: the player login offers SMS as well as WhatsApp.
  await page.getByTestId('switch-sms').click();
  await page.getByTestId('logins-save').click();
  await expect(page.getByTestId('org-toast')).toBeVisible();
  expect(await channels(page)).toEqual(['email', 'sms', 'whatsapp']);
  // 3. WhatsApp and SMS off: email only.
  await page.getByTestId('switch-sms').click();
  await page.getByTestId('switch-whatsapp').click();
  await page.getByTestId('logins-save').click();
  await expect(page.getByTestId('org-toast')).toBeVisible();
  expect(await channels(page)).toEqual(['email']);
  // 4. All three off: refused.
  await page.getByTestId('switch-email').click();
  await page.getByTestId('logins-save').click();
  await expect(page.getByTestId('logins-error')).toHaveText('At least one way stays on.');
  expect(await channels(page)).toEqual(['email']);
  // 5. The owner login still sends by WhatsApp.
  const owner = await peek(page, async (mock) => {
    const r = await mock.api.auth.requestCode({ channel: 'whatsapp', role: 'owner', mobile: '+919830012345' });
    return r.ok ? r.data.channel : r.error.code;
  });
  expect(owner).toBe('whatsapp');
  expect(errors).toEqual([]);
});
