import { expect, test } from '@playwright/test';

import { asOrganiserDo, confirmDiwaliDraws, evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-043 Schedule tab: Publish schedule, then the published list with Move, Live and Done', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'schedule');
  await confirmDiwaliDraws(page);
  await asOrganiserDo(page, [(api) => api.schedule.build({ tournamentId: 'diwali', firstMatchTime: '09:00', matchMinutes: 30 })]);
  await openTab(page, 'diwali', 'schedule');
  await page.getByTestId('schedule-publish').click();
  await expect(page.getByTestId('publish-sheet')).toContainText('Entered players and followers get an alert');
  await evidence(page, info, 'ORG-043', 'confirm');
  await page.getByTestId('publish-confirm').click();
  await expect(page.getByTestId('schedule-state')).toHaveText('Published');
  await expect(page.locator('[data-testid^="move-diwali-m"]').first()).toBeVisible();
  await evidence(page, info, 'ORG-043', 'published', { full: true });

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const t = await mock.api.tournaments.get({ tournamentId: 'diwali' });
    const audit = await mock.api.audit.list({ tournamentId: 'diwali', action: 'schedule_publish', limit: 5 });
    const again = await mock.api.schedule.publish({ tournamentId: 'diwali' });
    const matches = await mock.api.matches.list({ tournamentId: 'diwali', limit: 100 });
    await mock.player('+919830012345');
    const alerts = await mock.api.alerts.list({ limit: 100 });
    return {
      step: t.ok ? t.data.progress.steps.find((s) => s.key === 'publish_schedule')?.state : null,
      audit: audit.ok ? audit.data.items.length : 0,
      once: again.ok && matches.ok ? again.data.matchCount === matches.data.total : false,
      alert: alerts.ok && alerts.data.items.some((a) => a.tournamentId === 'diwali' && a.body.kind === 'schedule_published'),
      kinds: alerts.ok ? [...new Set(alerts.data.items.map((a) => a.body.kind))] : [],
    };
  });
  expect(facts.step).toBe('done');
  expect(facts.audit).toBe(1);
  expect(facts.once).toBe(true);
  expect(facts.alert, `alert kinds: ${facts.kinds.join(', ')}`).toBe(true);

  // Move on a published row opens the Move match sheet for that match.
  await page.locator('[data-testid^="move-diwali-m"]').first().click();
  await expect(page.getByTestId('move-match-sheet')).toBeVisible();
  await page.locator('[data-testid^="move-day-"]').last().click();
  await page.getByTestId('move-time-20:30').click();
  await expect(page.getByTestId('move-match-sheet')).toContainText(/\d+ (person is|people are) alerted/);
  await evidence(page, info, 'ORG-043', 'move');
  await page.getByTestId('move-match-sheet-close').click();

  await go(page, '/play/t/diwali?tab=schedule');
  await expect(page.locator('body')).toContainText('Court 1');

  // Kolkata Open: Live and Done.
  await openTab(page, 'kol26', 'schedule');
  await expect(page.getByTestId('schedule-published')).toBeVisible();
  const live = page.getByTestId('slot-m101').or(page.getByTestId('cell-m101'));
  await expect(live).toContainText('Live');
  await expect(live).toBeVisible();
  for (const day of await page.locator('[data-testid^="grid-day-"]').all()) {
    if ((await page.getByTestId('cell-m090').count()) > 0) break;
    await day.click();
  }
  await expect(page.getByTestId('slot-m090').or(page.getByTestId('cell-m090'))).toContainText('Done');
  await evidence(page, info, 'ORG-043', 'kol26', { full: true });
  await expect(page.getByTestId('move-m101')).toHaveCount(0);
  expect(errors).toEqual([]);
});
