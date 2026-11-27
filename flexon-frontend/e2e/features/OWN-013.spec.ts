import { expect, test } from '@playwright/test';

import { TIE, ownerLogin, venueInstant, walkovers } from './_owner';
import { asOrganiser, backend, evidence, go, start, watchErrors } from './_play';

test('OWN-013 fixtures: the season as cards to swipe', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  await go(page, '/owner/fixtures');
  // 1. v Howrah Heat, Won 2–1; v New Town Dinks, today at 3:00 PM, Next up.
  await expect(page.getByTestId('fixture-tie-01')).toContainText('v Howrah Heat');
  await expect(page.getByTestId('fixture-tie-01-line')).toHaveText('Won 2–1');
  await expect(page.getByTestId('fixture-tie-03')).toContainText('v New Town Dinks');
  await expect(page.getByTestId('fixture-tie-03-line')).toHaveText(/^Today, 3:00 PM, Court \d$/);
  await expect(page.getByTestId('fixture-tie-03-next')).toHaveText('Next up');
  // 2. Later ties with date, opponent, time and court.
  await expect(page.getByTestId('fixture-tie-07')).toContainText('v Ballygunge Blasters');
  await expect(page.getByTestId('fixture-tie-07-line')).toHaveText(/^\d{1,2} [A-Z][a-z]{2}, 5:00 PM, Court 1$/);
  await expect(page.getByTestId('fixture-tie-09')).toContainText('v Park Street Picklers');
  // 5. Negative: ties between two other teams are not listed.
  for (const other of ['tie-02', 'tie-04', 'tie-05', 'tie-06', 'tie-08', 'tie-10']) await expect(page.getByTestId(`fixture-${other}`)).toHaveCount(0);
  await evidence(page, info, 'OWN-013', 'fixtures', { full: true });
  // 3. Today's three matches confirmed, Salt Lake Smashers winning two: Won 2–1 with no reload; the next tie is Next up.
  await walkovers(page, TIE, [0, 1, 0], await venueInstant(page, '16:31'));
  await expect(page.getByTestId('fixture-tie-03-line')).toHaveText('Won 2–1');
  await expect(page.getByTestId('fixture-tie-07-next')).toHaveText('Next up');
  // 4. The organiser moves a later tie: its card shows the new time with no reload.
  const later = await venueInstant(page, '18:00', 4);
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.moveTie({ tieId: 'tie-07', startsAt: later, court: 1 });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('fixture-tie-07-line')).toHaveText(/6:00 PM, Court 1$/);
  expect(errors).toEqual([]);
});
