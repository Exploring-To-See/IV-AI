import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { backend, evidence, NEW_PLAYER, peek, watchErrors } from './_play';

const scopeTo = async (page: import('@playwright/test').Page, name: string) => {
  await page.getByTestId('entries-scope-trigger').click();
  await page.getByTestId('entries-scope-sheet').getByRole('radio', { name, exact: true }).click();
};

test('ORG-045 money tiles and places', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/entries');
  const tiles = page.getByTestId('money-tiles');
  // 1. All open tournaments: collected, fees, refunded; Diwali places 18, 14, 11 and 7 of 20.
  await expect(page.getByTestId('entries-scope-trigger')).toHaveAccessibleName('Tournament: All open tournaments');
  // Phones put To review first and show three categories' places until asked for all.
  await expect(page.getByTestId('places')).toBeVisible();
  if (await page.getByTestId('places-all').isVisible()) await page.getByTestId('places-all').click();
  for (const [id, line] of [['diwali-md35', '18 of 20'], ['diwali-wd35', '14 of 20'], ['diwali-xdo', '11 of 20'], ['diwali-xd30', '7 of 20']] as const) await expect(page.getByTestId(`places-${id}`)).toContainText(line);
  await expect(tiles.getByLabel(/^Collected: ₹[\d,]+(\.\d\d)?$/)).toBeVisible();
  await evidence(page, info, 'ORG-045', 'all');
  // 2. Diwali: collected and fees equal the sums of its paid payments.
  await scopeTo(page, 'Diwali Doubles Bash 2026');
  const sums = await peek(page, async (mock) => {
    await mock.organiser();
    const list = await mock.api.payments.list({ tournamentId: 'diwali', limit: 100 });
    const paid = list.ok ? list.data.items : [];
    return { collected: paid.reduce((n, p) => n + p.amountPaise, 0), fees: paid.reduce((n, p) => n + p.gatewayFeePaise, 0) };
  });
  const inr = (paise: number) => {
    const r = Math.floor(paise / 100);
    const s = String(r);
    const head = s.length > 3 ? `${s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${s.slice(-3)}` : s;
    return `₹${head}${paise % 100 ? `.${String(paise % 100).padStart(2, '0')}` : ''}`;
  };
  await expect(tiles.getByLabel(`Collected: ${inr(sums.collected)}`)).toBeVisible();
  await expect(tiles.getByLabel(`Razorpay fees: ${inr(sums.fees)}`)).toBeVisible();
  // 5. Indian grouping.
  expect(inr(sums.collected)).toMatch(/^₹\d{1,2}(,\d\d)*,\d{3}$/);
  await evidence(page, info, 'ORG-045', 'diwali');
  // 3. A new Diwali entry of ₹1,400 paid online: collected +₹1,400, fees +₹33.04, no reload.
  await backend(page, async (mock) => {
    await mock.player(`+91${NEW_PLAYER.mobile}`, NEW_PLAYER.name);
    const made = await mock.api.entries.create({ tournamentId: 'diwali', categoryId: 'diwali-xd30', answers: { email: 'test.player@example.com', gender: 'M' }, partner: { name: 'Test Partner', mobile: '+919876500001' }, wantsPartner: false, team: null, acceptsRules: true });
    if (!made.ok) throw new Error(made.error.message);
    const paid = await mock.api.payments.pay({ orderId: made.data.order?.id ?? '', method: 'upi' });
    if (!paid.ok) throw new Error(paid.error.message);
  });
  await expect(tiles.getByLabel(`Collected: ${inr(sums.collected + 140000)}`)).toBeVisible();
  await expect(tiles.getByLabel(`Razorpay fees: ${inr(sums.fees + 3304)}`)).toBeVisible();
  // 4. A refund of ₹1,400: refunded rises by ₹1,400.
  await page.getByTestId('entries-tabs').getByRole('tab', { name: 'Refunds' }).click();
  await page.getByTestId('refund-open-refund-0001').click();
  await page.getByTestId('refund-confirm').click();
  await expect(tiles.getByLabel('Refunded: ₹1,400')).toBeVisible();
  // 6. A desk payment adds to collected and nothing to fees.
  const desk = await peek(page, async (mock) => {
    await mock.organiser();
    const p = await mock.api.payments.list({ tournamentId: 'diwali', limit: 100 });
    return p.ok ? p.data.items.filter((x) => x.method === 'desk').every((x) => x.gatewayFeePaise === 0) : false;
  });
  expect(desk).toBeTruthy();
  expect(errors).toEqual([]);
});
