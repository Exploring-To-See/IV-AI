import { expect, test } from '@playwright/test';

import { AARAV, SLS, SLS_LINEUP, TIE, advance, ownerLogin, setTime, venueInstant } from './_owner';
import { asOrganiser, backend, evidence, go, peek, start, watchErrors } from './_play';

const ring = (page: import('@playwright/test').Page) => page.getByTestId('tie-ring').getByRole('timer');

test('OWN-004 countdown ring and the window states', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  // 1. 12:10 PM: opens at 2:30 PM, 30 minutes before the tie; Pick lineup cannot be used.
  await expect(page.getByTestId('tie-window-state')).toHaveText('Lineup window opens at 2:30 PM');
  await expect(page.getByTestId('tie-window-detail')).toContainText('30 minutes before the tie');
  await expect(page.getByTestId('tie-pick-lineup')).toBeDisabled();
  // 6. Negative: with the window not open, submit is refused with window_closed.
  const early = await peek(page, async (mock) => {
    await mock.owner(`+91${AARAV}`);
    const r = await mock.api.teams.submitLineup({ tieId: TIE, teamId: SLS, picks: { ...SLS_LINEUP, md: [...SLS_LINEUP.md], wd: [...SLS_LINEUP.wd], xd: [...SLS_LINEUP.xd] } });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(early).toBe('window_closed');
  // 2. 2:41:18 PM: 18:42 left to submit, the window is open, Pick lineup can be used.
  await setTime(page, '14:41:18');
  await go(page, '/owner/tie');
  await expect(ring(page)).toHaveText('18:42');
  await expect(page.getByTestId('tie-window-state')).toHaveText('Lineup window open');
  await expect(page.getByTestId('tie-pick-lineup')).toBeEnabled();
  await expect(page.getByTestId('tie-window')).toContainText('Open now');
  // Below 1024 px the one action sits in the tie card, above the fold.
  if ((page.viewportSize()?.width ?? 0) < 1024) {
    await expect(page.getByTestId('tie-card').getByTestId('tie-pick-lineup')).toBeInViewport();
  }
  await evidence(page, info, 'OWN-004', 'open');
  // 3. One second at a time: 18:41, 18:40, 18:39.
  for (const left of ['18:41', '18:40', '18:39']) {
    await advance(page, 1000);
    await go(page, '/owner/tie');
    await expect(ring(page)).toHaveText(left);
  }
  // 4. 3:00 PM with no lineup: closed and missed; Pick lineup cannot be used; the organiser can reschedule.
  await setTime(page, '15:00:00');
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-window-state')).toHaveText('Window closed, lineup missed');
  await expect(page.getByTestId('tie-window-detail')).toContainText('The organiser can reschedule the tie and a new window opens.');
  await expect(page.getByTestId('tie-pick-lineup')).toBeDisabled();
  // The window steps no longer say "Open now" once it has closed.
  await expect(page.getByTestId('tie-window')).toContainText('Was open');
  await expect(page.getByTestId('tie-window')).not.toContainText('Open now');
  await evidence(page, info, 'OWN-004', 'missed');
  // 5. At 3:05 PM the organiser moves the tie to 4:00 PM: "opens at 3:30 PM" again, with no reload.
  await setTime(page, '15:05:00');
  const four = await venueInstant(page, '16:00');
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.moveTie({ tieId: TIE, startsAt: four, court: 4 });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('tie-window-state')).toHaveText('Lineup window opens at 3:30 PM');
  expect(errors).toEqual([]);
});
