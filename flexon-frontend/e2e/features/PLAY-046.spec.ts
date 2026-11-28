import { expect, test, type Page } from '@playwright/test';

import { ORGANISER_EMAIL } from './_org';
import { TANVI, XD30, backend, evidence, go, login, pay, peek, start, toPay, watchErrors } from './_play';

test('PLAY-046 partner hold countdown on My entries', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Aarav enters Mixed doubles 3.0 with Tanvi Shah and pays: /play/me shows the time left on the 48-hour hold.
  await start(page, '/play');
  await login(page);
  await toPay(page);
  await pay(page, 'upi');
  const number = (await page.getByTestId('ticket-number').innerText()).slice(1);
  await go(page, '/play/me');
  const hold = page.getByTestId(`entry-hold-${number}-left`);
  await hold.scrollIntoViewIfNeeded();
  await expect(hold).toHaveText(/^Partner has (4[78]|\d{1,2}):\d\d:\d\d to confirm$/);
  await expect(page.getByTestId(`entry-hold-${number}`)).toContainText('Place held until');
  await evidence(page, info, 'PLAY-046', 'hold');

  // 4. Negative: once the partner confirms, no countdown and no resend.
  const token = await page.evaluate(async (n) => {
    const m = globalThis.__FLEXON_MOCK__;
    const snap = (await m?.snapshot.export()) as { db: { entries: { id: string; number: string }[] } } | undefined;
    const entry = snap?.db.entries.find((e) => e.number === n);
    return entry ? ((await m?.links.partner(entry.id)) ?? '') : '';
  }, number);
  let status = '';
  await backend(page, async (mock) => {
    await mock.player(`+91${TANVI.mobile}`);
    const r = await mock.api.entries.confirmPartner({ token } as never);
    status = r.ok ? r.data.status : r.error.code;
  });
  expect(status).not.toBe('pending_partner');
  await go(page, '/play/me');
  await expect(page.getByTestId(`entry-number-${number}`)).toBeVisible();
  await expect(page.getByTestId(`entry-hold-${number}`)).toHaveCount(0);
  await expect(page.getByTestId(`entry-resend-${number}`)).toHaveCount(0);
  expect(errors).toEqual([]);
});

/** Partner links in the mock outbox to a mobile. */
const linksTo = (page: Page, mobile: string) =>
  peek(page, async (mock) => {
    await mock.organiser();
    const out = await mock.api.alerts.listOutbox({ limit: 100 });
    // The outbox masks the middle of a mobile: its last four digits name it.
    return out.ok ? out.data.items.filter((m) => m.kind === 'partner_link' && m.sentTo.endsWith(mobile.slice(-4))).length : -1;
  });

test('PLAY-046 resend the partner link', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  await login(page);
  await toPay(page);
  await pay(page, 'upi');
  const number = (await page.getByTestId('ticket-number').innerText()).slice(1);
  const first = await linksTo(page, TANVI.mobile);
  expect(first).toBeGreaterThan(0);

  // 2. Resend is offered at once; it sends a second link to 98300 40097 and then waits 10 minutes.
  await go(page, '/play/me');
  const button = page.getByTestId(`entry-resend-${number}-button`);
  await button.scrollIntoViewIfNeeded();
  await expect(button).toHaveText('Resend link');
  await expect(button).toHaveAccessibleName('Send the partner link to Tanvi Shah again');
  await button.click();
  await expect(page.getByTestId(`entry-resend-${number}-note`)).toHaveText('Link sent again to +91 98300 40097. You can send it again in 10 minutes.');
  await expect(button).toHaveText(/^Resend in (10:00|0?9:[0-5]\d)$/);
  await expect(button).toBeDisabled();
  expect(await linksTo(page, TANVI.mobile)).toBe(first + 1);
  await evidence(page, info, 'PLAY-046', 'resent');
  // The wait holds after a reload: it is the backend's.
  await go(page, '/play/me');
  await expect(page.getByTestId(`entry-resend-${number}-button`)).toBeDisabled();

  // Ten minutes on, it can be sent again.
  await page.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.clock.setVenueTime('12:21:00');
    await m?.clock.freeze();
    await m?.flush();
  });
  await go(page, '/play/me');
  await expect(page.getByTestId(`entry-resend-${number}-button`)).toHaveText('Resend link');
  await expect(page.getByTestId(`entry-resend-${number}-button`)).toBeEnabled();

  // 3. The organiser's Players tab offers the same resend on that entry.
  const entryId = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.entries.list({ tournamentId: 'diwali', categoryId: XD30, limit: 100 });
    return r.ok ? (r.data.items.find((e) => e.number === number)?.id ?? '') : '';
  });
  await page.getByTestId('me-logout').click();
  await page.waitForURL(/\/play\/login/);
  await page.goto('/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/organiser\/today$/);
  await go(page, `/organiser/t/diwali?tab=players`);
  await page.getByTestId(`run-cat-${XD30}`).click();
  const orgResend = page.getByTestId(`entry-resend-${entryId}`);
  await orgResend.scrollIntoViewIfNeeded();
  await expect(orgResend).toHaveAccessibleName('Send the partner link to Tanvi Shah again');
  await orgResend.click();
  await expect(page.getByTestId('run-notice')).toContainText('Partner link sent again to Tanvi Shah, +91 98300 40097.');
  await expect(orgResend).toBeDisabled();
  await expect(orgResend).toHaveText('Resend after 12:31 PM');
  expect(await linksTo(page, TANVI.mobile)).toBe(first + 2);
  await evidence(page, info, 'PLAY-046', 'organiser-resend');
  expect(errors).toEqual([]);
});
