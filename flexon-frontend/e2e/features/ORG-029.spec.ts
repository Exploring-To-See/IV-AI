import { expect, test, type Page } from '@playwright/test';

import { dayFrom, evidence, openTab, peek, startAsOrganiser, testTournament, watchErrors } from './_orgrun';

async function fill(page: Page, cat: string, a: [string, string], b: [string, string], paid: boolean) {
  await page.getByTestId('entry-add').click();
  const sheet = page.getByTestId('add-entry-sheet');
  await expect(sheet).toBeVisible();
  if (cat) await page.getByTestId(`add-cat-${cat}`).click();
  await page.getByTestId('add-name-0').locator('input').fill(a[0]);
  await page.getByTestId('add-mobile-0').locator('input').fill(a[1]);
  await page.getByTestId('add-name-1').locator('input').fill(b[0]);
  await page.getByTestId('add-mobile-1').locator('input').fill(b[1]);
  const box = page.getByTestId('add-paid');
  if ((await box.getAttribute('aria-checked')) !== String(paid)) await box.click();
}

test('ORG-029 Players tab: Add an entry at the desk, marked paid at the desk', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  await page.getByTestId('run-cat-diwali-xd30').click();
  await page.getByTestId('entry-add').click();
  const sheet = page.getByTestId('add-entry-sheet');
  await expect(sheet).toContainText('Category');
  await expect(sheet).toContainText('Player 1 name');
  await expect(sheet).toContainText('Player 2 mobile');
  await expect(sheet).toContainText('Paid at the desk');
  await page.getByTestId(`add-cat-diwali-xd30`).click();
  await evidence(page, info, 'ORG-029', 'sheet');
  await page.getByTestId('add-entry-sheet-close').click();

  await fill(page, 'diwali-xd30', ['Rohit Verma', '9876511111'], ['Nisha Verma', '9876522222'], true);
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('Verma / Verma added, paid at the desk');
  const row = page.getByTestId('entries-list').getByText('Verma / Verma');
  await expect(row).toBeVisible();
  await expect(page.getByTestId('entries-list')).toContainText('Confirmed, paid at the desk');
  await expect(page.getByTestId('places-count')).toHaveText('8 of 20');
  await evidence(page, info, 'ORG-029', 'added', { full: true });

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const t = await mock.api.tournaments.get({ tournamentId: 'diwali' });
    const out = await mock.api.alerts.listOutbox({ limit: 100 });
    const pays = await mock.api.payments.list({ tournamentId: 'diwali', limit: 100 });
    if (!t.ok || !out.ok || !pays.ok) throw new Error('read failed');
    const desk = pays.data.items.filter((p) => p.method === 'desk');
    return {
      taken: t.data.categories.find((c) => c.id === 'diwali-xd30')?.places.taken,
      to: out.data.items.filter((m) => m.kind === 'entry_confirmation').map((m) => m.sentTo),
      deskFees: desk.map((p) => p.gatewayFeePaise),
      deskCount: desk.length,
    };
  });
  expect(facts.taken).toBe(8);
  expect(facts.deskCount).toBeGreaterThan(0);
  expect(facts.deskFees.every((f) => f === 0)).toBe(true);
  info.annotations.push({ type: 'outbox', description: facts.to.join(', ') });

  // The public entry view reads the same count.
  await page.goto('/play/enter/diwali');
  await expect(page.getByTestId('category-diwali-xd30')).toContainText('8 of 20');

  // Unticked: waiting for payment.
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('run-cat-diwali-xd30').click();
  await fill(page, 'diwali-xd30', ['Kunal Shah', '9876533333'], ['Priya Shah', '9876544444'], false);
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('waiting for payment');
  await expect(page.getByTestId('entries-list')).toContainText('Waiting for payment');

  // Negative: empty name, nine-digit mobile, a player already entered in the category.
  await fill(page, 'diwali-xd30', ['', '9876555555'], ['Asha Roy', '987655555'], true);
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('add-entry-sheet')).toContainText('Enter the name');
  await expect(page.getByTestId('add-entry-sheet')).toContainText('Enter a 10-digit mobile number');
  await evidence(page, info, 'ORG-029', 'errors');
  await page.getByTestId('add-entry-sheet-close').click();
  await fill(page, 'diwali-xd30', ['Rohit Verma', '9876511111'], ['Jaya Bose', '9876566666'], true);
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('add-entry-error')).toContainText('already entered');
  expect(errors).toEqual([]);
});

test('ORG-029 step 3: the outbox holds a confirmation for each desk mobile', async ({ page }) => {
  // Known mock gap, reported: a desk entry's confirmation goes to the user who made it (the organiser), not to the two players.
  test.fail();
  await startAsOrganiser(page, 'diwali', 'players');
  await fill(page, 'diwali-xd30', ['Rohit Verma', '9876511111'], ['Nisha Verma', '9876522222'], true);
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('run-notice')).toBeVisible();
  const to = await peek(page, async (mock) => {
    await mock.organiser();
    const out = await mock.api.alerts.listOutbox({ limit: 100 });
    return out.ok ? out.data.items.filter((m) => m.kind === 'entry_confirmation').map((m) => m.sentTo) : [];
  });
  expect(to.some((t) => t.endsWith('1111')) && to.some((t) => t.endsWith('2222'))).toBe(true);
});

test('ORG-029 negative: a full category set to close refuses Add entry', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  const id = await testTournament(
    page,
    (now) => ({ clientId: 'org029-full', name: 'Full Cup', startsOn: dayFrom(now, 10), endsOn: dayFrom(now, 11), categories: [{ name: "Men's doubles", discipline: 'doubles', eligibility: 'men', maxEntries: 1, feePaise: 100_000, feeUnit: 'pair' }] }),
    { whenFull: 'close' },
  );
  await openTab(page, id, 'players');
  await fill(page, '', ['Amit Das', '9876577777'], ['Bikash Das', '9876588888'], true);
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('places-count')).toHaveText('1 of 1');
  await fill(page, '', ['Chandan Das', '9876599999'], ['Dipak Das', '9876500001'], true);
  await expect(page.getByTestId('add-entry-sheet')).toContainText('This category is full and is set to close when full');
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('add-entry-error')).toContainText('full');
  await evidence(page, info, 'ORG-029', 'full');
  await page.getByTestId('add-entry-sheet-close').click();
  await expect(page.getByTestId('places-count')).toHaveText('1 of 1');
  expect(errors).toEqual([]);
});
