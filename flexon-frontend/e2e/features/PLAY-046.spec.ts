import { expect, test } from '@playwright/test';

import { TANVI, backend, evidence, go, login, pay, start, toPay, watchErrors } from './_play';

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

  // 4. Negative: once the partner confirms, no countdown.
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
  expect(errors).toEqual([]);
});

// 2 and 3: "Resend link" needs an API method to send the partner link again (none in `entries`).
test('PLAY-046 resend the partner link', async () => {
  test.fixme(true, 'No API method to resend a partner link (api-gaps, Play)');
});
