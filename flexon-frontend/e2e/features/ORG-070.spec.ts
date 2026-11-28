import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { backend, evidence, peek, watchErrors } from './_play';

test('ORG-070 match-day check-in: present at the desk, shown on Up next and match control', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const sides = await peek(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.get({ matchId: 'm104' });
    if (!m.ok) throw new Error(m.error.message);
    return m.data.sides.map((s) => s.entryId ?? '');
  });
  const [jain, qureshi] = sides as [string, string];

  // 1. Today, Check-in: today's entries with a Present control and a search.
  await page.getByTestId('today-checkin').click();
  await expect(page.getByTestId('checkin-sheet')).toBeVisible();
  await expect(page.getByTestId('checkin-count')).toContainText(/0 of \d+ here/);
  await page.getByTestId('checkin-search').locator('input').fill('Pillai');
  await expect(page.getByTestId(`checkin-${jain}`)).toBeVisible();
  await evidence(page, info, 'ORG-070', 'sheet');

  // 2. Mark Jain / Pillai present: Up next for m104 says they are here, the other side not yet.
  await page.getByTestId(`checkin-switch-${jain}`).click();
  await expect(page.getByTestId(`checkin-switch-${jain}`)).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('checkin-sheet')).toHaveCount(0);
  await expect(page.getByTestId('presence-m104')).toHaveText('Jain / Pillai: here. Qureshi / Gupta: not here yet');
  await expect(page.getByTestId('court-4')).toContainText('Jain / Pillai: here');
  await evidence(page, info, 'ORG-070', 'one-side');

  // 3. The other side checks in through the test hook: m104 reads ready to call.
  await backend(page, async (mock) => {
    await mock.organiser();
    const done = await mock.api.entries.checkIn({ entryId: qureshi, isPresent: true });
    if (!done.ok) throw new Error(done.error.message);
  });
  await open(page, '/organiser/today');
  await expect(page.getByTestId('presence-m104')).toHaveText('Both sides here: ready to call');
  await evidence(page, info, 'ORG-070', 'ready');
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('match-ready')).toHaveText('Both sides here: ready to call');

  // 4. Negative: no result and no clock; taking a check-in back is logged.
  const state = await peek(page, async (mock) => {
    await mock.organiser();
    const m = await mock.api.matches.get({ matchId: 'm104' });
    return m.ok ? { status: m.data.status, calledAt: m.data.calledAt, games: m.data.score.games.length } : null;
  });
  expect(state).toEqual({ status: 'scheduled', calledAt: null, games: 0 });
  await open(page, '/organiser/today');
  await page.getByTestId('today-checkin').click();
  await page.getByTestId('checkin-search').locator('input').fill('Pillai');
  await page.getByTestId(`checkin-switch-${jain}`).click();
  await expect(page.getByTestId(`checkin-switch-${jain}`)).toHaveAttribute('aria-checked', 'false');
  await expect(page.getByTestId(`checkin-switch-${jain}`)).toBeEnabled();
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
  const logged = await peek(page, async (mock) => {
    await mock.organiser();
    const log = await mock.api.audit.list({ tournamentId: 'kol26', limit: 100 });
    if (!log.ok) throw new Error(log.error.message);
    return log.data.items.filter((e) => e.action === 'check_in' && e.entryId === jain).map((e) => (e.after as { isPresent?: boolean } | null)?.isPresent);
  });
  expect(logged).toEqual([false, true]);
  expect(errors).toEqual([]);
});

test('ORG-070 the Players tab opens the same check-in', async ({ page }, info) => {
  await loginOrganiser(page);
  await open(page, '/organiser/t/kol26?tab=players');
  await page.getByTestId('players-checkin').click();
  await expect(page.getByTestId('checkin-sheet')).toBeVisible();
  await expect(page.getByTestId('checkin-count')).toContainText(' here');
  await evidence(page, info, 'ORG-070', 'players-tab');
});
