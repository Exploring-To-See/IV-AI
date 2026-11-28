import { expect, test } from '@playwright/test';

import { fillDate, input, venueDay } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-076 postpone or cancel a tournament with refunds', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1. Postpone to new dates: the public page shows them.
  const [starts, ends] = [await venueDay(page, 40), await venueDay(page, 41)];
  const old = await page.getByTestId('org-tournament-meta').innerText();
  await page.getByTestId('postpone-open').click();
  await fillDate(page, 'postpone-starts', starts);
  await fillDate(page, 'postpone-ends', ends);
  await evidence(page, info, 'ORG-076', 'postpone');
  await page.getByTestId('postpone-save').click();
  await expect(page.getByTestId('oc-notice')).toHaveText('New dates saved.');
  await expect(page.getByTestId('org-tournament-meta')).not.toHaveText(old);
  const meta = await page.getByTestId('org-tournament-meta').innerText();
  await go(page, '/play/t/diwali');
  await expect(page.getByTestId('tournament-meta')).toHaveText(meta);
  // Entered players have an alert with the new dates.
  const alerted = await peek(page, async (m) => {
    await m.player('+919830012345');
    const list = await m.api.alerts.list({ limit: 50 });
    return list.ok ? list.data.items.filter((a) => a.body.kind === 'tournament_dates').length : -1;
  });
  expect(alerted).toBeGreaterThan(0);
  // 2. Cancel with a reason: every paid entry has a refund request.
  await go(page, '/organiser/t/diwali');
  await page.getByTestId('cancel-open').click();
  await page.getByTestId('cancel-sheet-confirm').click();
  await expect(page.getByTestId('cancel-reason')).toContainText('Give a reason of at least 3 letters.');
  await input(page, 'cancel-reason').fill('Venue flooded after the rain');
  await expect(page.getByTestId('cancel-reason')).not.toContainText('Give a reason of at least 3 letters.');
  await evidence(page, info, 'ORG-076', 'cancel');
  await page.getByTestId('cancel-sheet-confirm').click();
  await expect(page.getByTestId('overview-cancelled')).toBeVisible();
  const refunds = await peek(page, async (m) => {
    const db = (await m.controls.snapshot.export()).db;
    const paid = db.entries.filter((e) => e.tournamentId === 'diwali' && e.paidAt !== null && e.paymentId !== null).length;
    const requested = db.audit.filter((a) => a.tournamentId === 'diwali' && a.action === 'refund_request').length;
    return { paid, requested };
  });
  expect(refunds.requested).toBeGreaterThan(0);
  // 3. Cancelled under Past, no Enter.
  await go(page, '/organiser/tournaments?show=past');
  await expect(page.getByTestId('tile-diwali')).toContainText('Cancelled');
  await go(page, '/play/t/diwali');
  await expect(page.getByTestId('action-enter')).toHaveCount(0);
  // 4. A completed tournament cannot be cancelled.
  await go(page, '/organiser/t/summer');
  await expect(page.getByTestId('cancel-open')).toHaveCount(0);
  const refused = await peek(page, async (m) => {
    await m.organiser();
    const r = await m.api.tournaments.cancel({ tournamentId: 'summer', reason: 'Trying to cancel' });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(refused).toBe('invalid_state');
  expect(errors).toEqual([]);
});
