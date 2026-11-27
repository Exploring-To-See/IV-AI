import { expect, test } from '@playwright/test';

import { confirmDiwaliDraws, evidence, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-041 Schedule tab: build from first match time, match length and courts', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'schedule');
  await expect(page.getByTestId('schedule-gate')).toContainText('Confirm the draw of every category first');
  await expect(page.getByTestId('schedule-build')).toHaveCount(0);
  await evidence(page, info, 'ORG-041', 'gate');

  await confirmDiwaliDraws(page);
  await openTab(page, 'diwali', 'schedule');
  await page.getByTestId('first-09:00').click();
  await page.getByTestId('length-seg').getByRole('radio', { name: '30 min' }).click();
  await page.getByTestId('schedule-build').click();
  await expect(page.getByTestId('schedule-summary')).toHaveText(/^4 courts\. \d+ matches fit into \d+ rounds\.$/);
  const first = await page.getByTestId('schedule-summary').innerText();
  const firstTimes = await page.locator('[data-testid^="slot-time-"], [data-testid^="cell-"]').count();
  expect(firstTimes).toBeGreaterThan(0);
  await evidence(page, info, 'ORG-041', 'built', { full: true });

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const d = await mock.api.schedule.getDraft({ tournamentId: 'diwali' });
    if (!d.ok || !d.data) throw new Error('no draft');
    const slots = d.data.slots;
    let twice = 0;
    for (const s of slots)
      for (const o of slots)
        if (s !== o && Date.parse(s.startsAt) < Date.parse(o.endsAt) && Date.parse(o.startsAt) < Date.parse(s.endsAt) && s.participants.some((p) => o.participants.includes(p))) twice += 1;
    const late = slots.filter((s) => new Date(Date.parse(s.endsAt) + 330 * 60_000).toISOString().slice(11, 16) > '21:00').length;
    return { minutes: d.data.matchMinutes, twice, late, cats: new Set(slots.map((s) => s.categoryId)).size, days: new Set(slots.map((s) => new Date(Date.parse(s.startsAt) + 330 * 60_000).toISOString().slice(0, 10))).size, unscheduled: d.data.unscheduled.length };
  });
  expect(facts).toMatchObject({ minutes: 30, twice: 0, late: 0, cats: 4, days: 2, unscheduled: 0 });
  await page.getByTestId('length-seg').getByRole('radio', { name: '40 min' }).click();
  await expect(page.getByTestId('schedule-summary')).not.toHaveText(first);

  await expect(page.locator('[data-testid^="slot-time-"], [data-testid^="cell-"]').first()).toBeVisible();
  await evidence(page, info, 'ORG-041', 'forty', { full: true });
  expect(errors).toEqual([]);
});
