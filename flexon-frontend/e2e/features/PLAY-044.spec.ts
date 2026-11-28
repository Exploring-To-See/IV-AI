import { expect, test } from '@playwright/test';

import { asOrganiser, backend, evidence, go, login, pay, start, watchErrors } from './_play';

const DAY = 86_400_000;

test('PLAY-044 entering a singles category: four steps, no partner step', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/play');
  // 1. The organiser publishes "Test Singles Open": one category "Men's singles open", ₹800, entries open today.
  let id = '';
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const now = Date.parse(await mock.controls.clock.now());
    const day = (n: number) => new Date(now + n * DAY).toISOString().slice(0, 10);
    const field = (key: string, state: 'required' | 'optional' | 'off', isLocked = false) => ({ key, state, isLocked });
    const r = await api.tournaments.create({
      clientId: 'e2e-singles-0001',
      name: 'Test Singles Open',
      type: 'singles',
      startsOn: day(20),
      endsOn: day(21),
      venueName: 'Flexon Arena, Salt Lake',
      courtCount: 4,
      format: { stage: 'ko', groupCount: 1, qualifiersPerGroup: 2, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '10:00', walkoverAfterMinutes: 10 },
      league: null,
      categories: [{ name: "Men's singles open", discipline: 'singles', eligibility: 'men', maxEntries: 32, feePaise: 80_000, feeUnit: 'player' }],
      form: {
        fields: [field('name', 'required', true), field('mobile', 'required', true), field('email', 'off'), field('rules', 'required', true)],
        questions: [],
        controls: { opensAt: new Date(now - 3_600_000).toISOString(), closesAt: new Date(now + 10 * DAY).toISOString(), closedByOrganiserAt: null, approval: 'auto', whenFull: 'waitlist', collectsFee: true, refundPolicy: 'until_close', allowsPartnerRequests: false, partnerHoldHours: 48 },
      },
    } as never);
    if (!r.ok) throw new Error(r.error.message);
    id = r.data.id;
  });

  // 2. Aarav Sen: Category, Your details, Verify mobile and Pay; step 1 of 4.
  await login(page);
  await go(page, `/play/enter/${id}`);
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 1 of 4');
  const steps = page.getByTestId('enter-steps').getByRole('listitem');
  await expect(steps).toHaveCount(4);
  for (const [i, title] of ['Category', 'Your details', 'Verify mobile', 'Pay'].entries()) await expect(steps.nth(i)).toHaveAccessibleName(new RegExp(`^${title},`));
  await evidence(page, info, 'PLAY-044', 'steps');
  await page.locator('[data-testid^="category-"][role="radio"]').first().click();
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('field-name').locator('input')).toHaveValue('Aarav Sen');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('verify-done')).toBeVisible();

  // 3. After Verify mobile comes Pay: Men's singles open, ₹800, no partner.
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 4 of 4');
  await expect(page.getByTestId('enter-step-title')).toHaveText('Pay');
  await expect(page.getByTestId('pay-step')).toContainText("Men's singles open");
  await expect(page.getByTestId('pay-total')).toHaveText('₹800');
  // 5. Negative: no partner fields and no "Find me a partner instead" anywhere.
  await expect(page.getByTestId('pay-partner')).toHaveCount(0);
  await expect(page.getByTestId('partner-name')).toHaveCount(0);
  await expect(page.getByText('Find me a partner instead')).toHaveCount(0);
  await evidence(page, info, 'PLAY-044', 'pay');

  // 4. Paid: the ticket names Aarav Sen alone and waits for no partner.
  await pay(page);
  await expect(page.getByTestId('ticket-player')).toHaveText('Aarav Sen');
  await expect(page.getByTestId('ticket-status')).not.toHaveText('Waiting for the partner');
  await evidence(page, info, 'PLAY-044', 'ticket');
  expect(errors).toEqual([]);
});
