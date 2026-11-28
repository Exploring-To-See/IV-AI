import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, rallies, watchErrors } from './_play';

test('ORG-050 courts and referees', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await open(page, '/organiser/setup/courts');
  // 1. Courts 1 to 4 with their referees and when the PIN was set; no PIN shown.
  for (const [n, name] of [[1, 'S. Ghosh'], [2, 'P. Dutta'], [3, 'A. Paul'], [4, 'R. Sarkar']] as const) {
    await expect(page.getByTestId(`referee-${n}`)).toHaveText(name);
    await expect(page.getByTestId(`pin-state-${n}`)).toContainText('PIN set');
  }
  expect(await page.content()).not.toMatch(/\b2580\b/);
  await evidence(page, info, 'ORG-050', 'courts');
  // 6. A PIN that is not four digits is refused.
  await page.getByTestId('new-pin-4').click();
  await page.getByTestId('pin-field').locator('input').fill('12');
  await page.getByTestId('pin-save').click();
  await expect(page.getByText('A PIN is four digits.')).toBeVisible();
  // A PIN that is easy to guess is refused too (SEC-02); the error goes as soon as the PIN changes.
  await page.getByTestId('pin-field').locator('input').fill('4321');
  await expect(page.getByText('A PIN is four digits.')).toHaveCount(0);
  await page.getByTestId('pin-save').click();
  await expect(page.getByText(/harder to guess/)).toBeVisible();
  // 2. Court 4, New PIN 4718: a PIN message to R. Sarkar and a PIN reset in the history, with no PIN in it.
  await page.getByTestId('pin-field').locator('input').fill('4718');
  await page.getByTestId('pin-save').click();
  await expect(page.getByTestId('pin-sheet')).toHaveCount(0);
  const after = await peek(page, async (mock) => {
    await mock.organiser();
    const out = await mock.api.alerts.listOutbox({ limit: 20 });
    const log = await mock.api.audit.list({ action: 'pin_reset', limit: 5 });
    const old = await mock.api.auth.loginReferee({ court: 4, pin: '2580' });
    const fresh = await mock.api.auth.loginReferee({ court: 4, pin: '4718' });
    return { msg: out.ok && out.data.items.some((m) => m.kind === 'court_pin'), logged: log.ok && log.data.items.length > 0 && !JSON.stringify(log.data.items).includes('4718'), old: old.ok, fresh: fresh.ok };
  });
  // 3. The referee login refuses 2580 and accepts 4718.
  expect(after).toEqual({ msg: true, logged: true, old: false, fresh: true });
  // 4. Rename Court 4's referee to T. Bose: Today's card names T. Bose.
  await page.getByTestId('edit-4').click();
  await page.getByTestId('referee-name').locator('input').fill('T. Bose');
  await page.getByTestId('referee-save').click();
  await expect(page.getByTestId('referee-4')).toHaveText('T. Bose');
  await open(page, '/organiser/today');
  await expect(page.getByTestId('court-4')).toContainText('T. Bose');
  // 5. Add Court 5 with a referee and a PIN: listed and offered on the referee login.
  await open(page, '/organiser/setup/courts');
  await page.getByTestId('add-court').click();
  await page.getByTestId('referee-name').locator('input').fill('M. Roy');
  await page.getByTestId('referee-mobile').locator('input').fill('9831160555');
  // A repeated-digit PIN is refused with the reason (SEC-02); a stronger one is kept.
  await page.getByTestId('referee-pin').locator('input').fill('5555');
  await page.getByTestId('referee-save').click();
  await expect(page.getByText(/harder to guess/)).toBeVisible();
  await page.getByTestId('referee-pin').locator('input').fill('5182');
  await expect(page.getByText(/harder to guess/)).toHaveCount(0);
  await page.getByTestId('referee-save').click();
  await expect(page.getByTestId('referee-5')).toHaveText('M. Roy');
  const offered = await peek(page, async (mock) => {
    const courts = await mock.api.matches.listCourts();
    return courts.ok ? courts.data.map((c) => c.number) : [];
  });
  expect(offered).toContain(5);
  // 6. A court with a live match cannot be removed.
  await rallies(page, 'm101', 1, [0]);
  await page.getByTestId('remove-1').click();
  await expect(page.getByTestId('remove-error-1')).toHaveText('A court with a match left on it cannot be removed.');
  await evidence(page, info, 'ORG-050', 'added');
  expect(errors).toEqual([]);
});
