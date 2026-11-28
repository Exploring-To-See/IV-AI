import { expect, test } from '@playwright/test';

import { AARAV, HOWRAH } from './_owner';
import { evidence, go, start, watchErrors } from './_play';

test('OWN-001 owner login: registered mobile, WhatsApp code, links', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Logged out, /owner asks for the registered mobile and offers "Send code on WhatsApp".
  await start(page, '/owner');
  await expect(page.getByRole('heading', { name: 'Team owner' })).toBeVisible();
  await expect(page.getByText('Log in with the mobile number the organiser registered for your team.')).toBeVisible();
  await expect(page.getByTestId('owner-send')).toHaveText(/Send code on WhatsApp/);
  // 6. No channel other than WhatsApp is offered.
  await expect(page.getByText(/\bSMS\b/)).toHaveCount(0);
  await expect(page.getByRole('radio', { name: 'Email' })).toHaveCount(0);
  await evidence(page, info, 'OWN-001', 'login');
  // 4. 90000 00000 is not registered: the same code step as any number (D-C33, no enumeration), and no code comes.
  await page.getByTestId('owner-mobile').locator('input').fill('9000000000');
  await page.getByTestId('owner-send').click();
  await expect(page.getByTestId('code-sent')).toHaveText(/^If .+ is registered to a team, a 6-digit code is on its way on WhatsApp\.$/);
  await expect(page.getByTestId('demo-paste')).toHaveCount(0);
  await page.getByTestId('owner-login-change').click();
  // 3. The code 000000: invalid, with the attempts left.
  await page.getByTestId('owner-mobile').locator('input').fill(AARAV);
  await page.getByTestId('owner-send').click();
  await expect(page.getByTestId('code-sent')).toContainText('WhatsApp');
  await page.getByTestId('code-input-input').fill('000000');
  await expect(page.getByText('That code is wrong. 4 tries left.')).toBeVisible();
  await evidence(page, info, 'OWN-001', 'code');
  // 2. The demo helper logs in: /owner/tie names Salt Lake Smashers.
  await page.getByTestId('code-input-input').fill('');
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-title').locator('..')).toContainText('Salt Lake Smashers');
  // 5. The links open /organiser and /play (C-08).
  await page.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.session.actAs(null);
    await m?.flush();
  });
  await go(page, '/owner');
  await page.getByTestId('owner-link-organiser').click();
  await expect(page).toHaveURL(/\/organiser$/);
  await go(page, '/owner');
  await page.getByTestId('owner-link-hub').click();
  await expect(page).toHaveURL(/\/play$/);
  // OWN-017.1 on the login: a paused team is told so, with no code step.
  await go(page, '/owner');
  await page.getByTestId('owner-mobile').locator('input').fill(HOWRAH);
  await page.getByTestId('owner-send').click();
  await expect(page.getByText(/paused access for this team/)).toBeVisible();
  await expect(page.getByTestId('code-step')).toHaveCount(0);
  expect(errors).toEqual([]);
});
