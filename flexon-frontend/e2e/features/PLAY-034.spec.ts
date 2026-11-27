import { expect, test } from '@playwright/test';

import { XD30, evidence, go, login, pay, start, toPay, watchErrors } from './_play';

async function enterWithTanvi(page: import('@playwright/test').Page): Promise<{ entryId: string; number: string; token: string }> {
  await start(page, '/play');
  await login(page);
  await toPay(page);
  await pay(page, 'upi');
  await expect(page.getByTestId('entry-ticket')).toBeVisible();
  const number = (await page.getByTestId('ticket-number').innerText()).slice(1);
  const found = await page.evaluate(async (n) => {
    const m = globalThis.__FLEXON_MOCK__;
    const snap = (await m?.snapshot.export()) as { db: { entries: { id: string; number: string }[] } } | undefined;
    const entry = snap?.db.entries.find((e) => e.number === n);
    return entry ? { entryId: entry.id, token: (await m?.links.partner(entry.id)) ?? '' } : null;
  }, number);
  if (!found) throw new Error('entry');
  return { ...found, number };
}

/** A second browser: its own store, loaded with the first one's, logged out. */
async function freshBrowser(page: import('@playwright/test').Page, browser: import('@playwright/test').Browser) {
  const snap = await page.evaluate(() => globalThis.__FLEXON_MOCK__?.snapshot.export());
  const context = await browser.newContext({ viewport: page.viewportSize() ?? undefined });
  const other = await context.newPage();
  await other.goto('/play');
  await other.waitForFunction(() => Boolean(globalThis.__FLEXON_MOCK__));
  await other.evaluate(async (s) => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.ready();
    await m?.snapshot.import(s);
    await m?.session.actAs(null);
    await m?.flush();
  }, snap as never);
  return { other, context };
}
const back = async (from: import('@playwright/test').Page, to: import('@playwright/test').Page) => {
  const snap = await from.evaluate(() => globalThis.__FLEXON_MOCK__?.snapshot.export());
  await to.evaluate(async (s) => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.snapshot.import(s);
    await m?.session.actAs('player');
    await m?.flush();
  }, snap as never);
};

test('PLAY-034 partner confirmation from a link', async ({ page, browser }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1 and 2. The link names the tournament, category, inviter and the end of the hold.
  const { number, token } = await enterWithTanvi(page);
  const { other, context } = await freshBrowser(page, browser);
  await other.goto(`/play/enter/diwali?partner=${token}`);
  await expect(other.getByTestId('partner-tournament')).toHaveText('Diwali Doubles Bash 2026');
  await expect(other.getByTestId('partner-category')).toHaveText('Mixed doubles 3.0');
  await expect(other.getByTestId('partner-inviter')).toHaveText('Aarav Sen entered you as their partner.');
  await expect(other.getByTestId('partner-hold-ends')).toHaveText(/held until \d{1,2} [A-Z][a-z]{2}, \d{1,2}:\d{2} (AM|PM)/);
  await evidence(other, info, 'PLAY-034', 'link');
  // 5. Verifying with another mobile is refused.
  await other.getByTestId('partner-mobile-input').locator('input').fill('9876500001');
  await other.getByTestId('partner-send').click();
  await other.getByTestId('demo-paste').click();
  await other.getByTestId('code-verify').click();
  await expect(other.getByTestId('partner-error')).toHaveText('Log in with the mobile number the invite was sent to.');
  // 3. Tanvi verifies 98300 40097 and confirms; Aarav's entry moves to waiting for approval.
  await other.evaluate(async () => {
    await globalThis.__FLEXON_MOCK__?.session.actAs(null);
    await globalThis.__FLEXON_MOCK__?.flush();
  });
  await other.goto(`/play/enter/diwali?partner=${token}`);
  await other.getByTestId('partner-mobile-input').locator('input').fill('9830040097');
  await other.getByTestId('partner-send').click();
  await other.getByTestId('demo-paste').click();
  await other.getByTestId('code-verify').click();
  await expect(other.getByTestId('partner-done')).toContainText('You are paired');
  await evidence(other, info, 'PLAY-034', 'confirmed');
  await back(other, page);
  await go(page, '/play/me');
  await expect(page.getByTestId(`entry-status-${number}`)).toHaveText('Waiting for approval');
  // 4. A changed token: an invalid-link message and no details.
  await other.goto(`/play/enter/diwali?partner=${token.slice(0, -2)}xx`);
  await expect(other.getByTestId('partner-invalid')).toContainText('This link is not valid');
  await expect(other.getByTestId('partner-tournament')).toHaveCount(0);
  await context.close();
  expect(errors).toEqual([]);
});

test('PLAY-034 after the hold ends', async ({ page, browser }) => {
  test.setTimeout(90_000);
  // 6. 49 hours later: the hold has ended, the entry is on the waitlist, and Aarav has an alert.
  const { number, token } = await enterWithTanvi(page);
  await page.evaluate(async () => {
    await globalThis.__FLEXON_MOCK__?.clock.advance(49 * 3_600_000);
    await globalThis.__FLEXON_MOCK__?.flush();
  });
  await go(page, '/play/me');
  await expect(page.getByTestId(`entry-status-${number}`)).toHaveText(/Waitlist/);
  const { other, context } = await freshBrowser(page, browser);
  await other.goto(`/play/enter/diwali?partner=${token}`);
  await other.getByTestId('partner-mobile-input').locator('input').fill('9830040097');
  await other.getByTestId('partner-send').click();
  await other.getByTestId('demo-paste').click();
  await other.getByTestId('code-verify').click();
  await expect(other.getByTestId('partner-hold-ended')).toContainText('The hold has ended');
  await back(other, page);
  await go(page, '/play/alerts');
  const unread = await page.evaluate(async () => {
    const snap = (await globalThis.__FLEXON_MOCK__?.snapshot.export()) as { db: { alerts: { userId: string; body: { kind: string } }[] } } | undefined;
    return snap?.db.alerts.filter((a) => a.userId === 'u-as' && a.body.kind === 'entry_update').length ?? 0;
  });
  expect(unread).toBeGreaterThan(0);
  void XD30;
  await context.close();
});
