import { expect, test } from '@playwright/test';

import { ORGANISER_EMAIL } from './_org';
import { AARAV, LEAGUE, SLS, TIE, ownerLogin, ownerLogout, pickLineup, restoreAarav, setTime } from './_owner';
import { asOrganiser, backend, evidence, go, peek, start, watchErrors } from './_play';

/** The organiser's review list as the API has it; the organiser's Entries view is captured in step 2. */
const lineupReviews = (page: import('@playwright/test').Page) =>
  peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.entries.listReviews({ tournamentId: LEAGUE });
    return r.ok ? r.data.items.filter((i) => i.kind === 'lineup') : [];
  });

/** Logs in at /organiser without resetting the mock (the lineup stays). */
async function organiserLogin(page: import('@playwright/test').Page): Promise<void> {
  await go(page, '/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/organiser\/today$/);
}

test('ORG-047 entries: review owners’ lineups (the organiser in Entries, the owner in Next tie)', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. 2:41:18 PM: Aarav Sen submits the lineup.
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  await pickLineup(page);
  // 2. To review lists "Salt Lake Smashers lineup" against New Town Dinks, with no amount; it holds three matches and their players.
  const [item] = await lineupReviews(page);
  expect(item?.names).toEqual(['Salt Lake Smashers']);
  expect(item?.opponentName).toBe('New Town Dinks');
  expect(item?.amountPaise).toBe(0);
  const picks = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.getLineup({ tieId: TIE, teamId: SLS });
    return r.ok ? r.data?.picks : null;
  });
  expect(picks).toEqual({ md: ['as', 'km'], wd: ['ab', 'ir'], xd: ['nb', 'kp'] });
  // 3. Valid as it is: the owner's view reads submitted, nothing waits for approval (C-25).
  await expect(page.getByTestId('tie-submitted')).toBeVisible();
  // 4. Reject with "Player not registered": the owner has an alert, /owner/tie shows it with the reason, the history has it.
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.rejectLineup({ tieId: TIE, teamId: SLS, reason: 'Player not registered' });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('tie-rejected')).toContainText('Player not registered');
  await evidence(page, info, 'ORG-047', 'rejected');
  const after = await peek(page, async (mock) => {
    await mock.owner(`+91${AARAV}`);
    const alerts = await mock.api.alerts.list({ audience: 'owner' });
    const api = await asOrganiser(mock);
    const log = await api.audit.list({ tournamentId: LEAGUE });
    return { alerts: alerts.ok ? alerts.data.items.map((a) => a.body.kind) : [], log: log.ok ? log.data.items.map((a) => a.action) : [] };
  });
  expect(after.alerts).toContain('lineup_rejected');
  expect(after.log).toContain('lineup_reject');
  // 5. The owner resubmits before 3:00 PM: the item reads submitted again.
  await pickLineup(page);
  await expect(page.getByTestId('tie-rejected')).toHaveCount(0);
  expect((await lineupReviews(page)).map((i) => i.names[0])).toEqual(['Salt Lake Smashers']);
  // 2 (in the view). The organiser's Entries, To review, lists the lineup against New Town Dinks with no amount.
  await ownerLogout(page);
  await organiserLogin(page);
  await go(page, '/organiser/entries');
  await page.getByTestId('entries-scope-trigger').click();
  await page.getByTestId('entries-scope-sheet').getByRole('radio', { name: 'Flexon Team League 2026', exact: true }).click();
  const row = page.getByRole('listitem').filter({ hasText: 'Lineup v New Town Dinks' });
  await expect(row).toContainText('Salt Lake Smashers');
  await expect(row).not.toContainText('₹');
  await expect(row.getByRole('button', { name: 'Send back' })).toBeVisible();
  await row.scrollIntoViewIfNeeded();
  await evidence(page, info, 'ORG-047', 'review');
  // 6. Negative: at 3:00 PM no Reject is possible: the window is closed and the item has left To review (locked).
  await setTime(page, '15:00:00');
  const late = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.rejectLineup({ tieId: TIE, teamId: SLS, reason: 'Too late' });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(late).toBe('window_closed');
  expect(await lineupReviews(page)).toEqual([]);
  await go(page, '/organiser/entries');
  await expect(page.getByRole('listitem').filter({ hasText: 'Lineup v New Town Dinks' })).toHaveCount(0);
  void restoreAarav;
  expect(errors).toEqual([]);
});
