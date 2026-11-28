import { expect, test } from '@playwright/test';

import { asOrganiserDo, confirmDiwaliDraws, evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

const tid = (fixtureId: string) => fixtureId.replace(/[^a-z0-9-]/gi, '-');
const local = (iso: string) => new Date(Date.parse(iso) + 330 * 60_000).toISOString();

test('ORG-042 Schedule tab: move any slot before publishing, with clash warnings', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'schedule');
  await confirmDiwaliDraws(page);
  await asOrganiserDo(page, [(api) => api.schedule.build({ tournamentId: 'diwali', firstMatchTime: '09:00', matchMinutes: 30 })]);
  const plan = await peek(page, async (mock) => {
    await mock.organiser();
    const d = await mock.api.schedule.getDraft({ tournamentId: 'diwali' });
    if (!d.ok || !d.data) throw new Error('no draft');
    const slots = d.data.slots;
    const a = slots.find((s) => s.sideNames.includes('Sen / Mehta'));
    if (!a) throw new Error('no Sen / Mehta slot');
    const b = slots.find((s) => s !== a && s.participants.includes(a.participants[0] ?? ''));
    const taken = slots.find((s) => s.court === 1 && s !== a && s !== b);
    await mock.player('+919830012345');
    const alerts = await mock.api.alerts.list({ limit: 100 });
    const days = [...new Set(slots.map((s) => local(s.startsAt).slice(0, 10)))].sort();
    return { a, b, taken, days, alerts: alerts.ok ? alerts.data.total : -1 };
  });
  if (!plan.b || !plan.taken) throw new Error('no second slot');
  const lastDay = plan.days[plan.days.length - 1] ?? '';
  await openTab(page, 'diwali', 'schedule');

  // 1. To a free court and time.
  await page.getByTestId(`move-${tid(plan.a.fixtureId)}`).click();
  await page.getByTestId(`move-day-${lastDay}`).click();
  await page.getByTestId('move-time-18:00').click();
  await page.getByTestId('move-court-1').click();
  await expect(page.getByTestId('move-clash')).toHaveCount(0);
  await expect(page.getByTestId('move-slot-sheet')).toContainText('Nobody is alerted');
  await evidence(page, info, 'ORG-042', 'sheet');
  await page.getByTestId('move-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('moved to');
  await expect(page.getByTestId('run-notice')).toContainText('6:00 PM, Court 1');

  // 2. Onto a taken court and time: a warning names the other match and asks first.
  await page.getByTestId(`move-${tid(plan.b.fixtureId)}`).click();
  const t = local(plan.taken.startsAt);
  await page.getByTestId(`move-day-${t.slice(0, 10)}`).click();
  await page.getByTestId(`move-time-${t.slice(11, 16)}`).click();
  await page.getByTestId('move-court-1').click();
  await expect(page.getByTestId('move-clash')).toContainText(`Court taken: ${plan.taken.sideNames[0]} v ${plan.taken.sideNames[1]}`);
  await page.getByTestId('move-submit').click();
  await expect(page.getByTestId('move-clash')).toContainText('Move it there anyway?');
  await expect(page.getByTestId('move-submit')).toHaveText('Move anyway');
  await evidence(page, info, 'ORG-042', 'court-clash');

  // 3. To a time when one of its pairs plays on another court.
  await page.getByTestId(`move-day-${lastDay}`).click();
  await page.getByTestId('move-time-18:00').click();
  await page.getByTestId('move-court-2').click();
  await expect(page.getByTestId('move-clash')).toContainText('Sen / Mehta');
  await expect(page.getByTestId('move-clash')).toContainText('on another court then');
  await evidence(page, info, 'ORG-042', 'pair-clash');
  await page.getByTestId('move-slot-sheet-close').click();

  // 4. Reload: the move is kept.
  await go(page, '/play');
  await openTab(page, 'diwali', 'schedule');
  await page.getByTestId(`grid-day-${lastDay}`).or(page.getByTestId('schedule-list')).first().click();
  const kept = await peek(page, async (mock) => {
    await mock.organiser();
    const d = await mock.api.schedule.getDraft({ tournamentId: 'diwali' });
    const s = d.ok ? d.data?.slots.find((x) => x.fixtureId === plan.a.fixtureId) : undefined;
    await mock.player('+919830012345');
    const alerts = await mock.api.alerts.list({ limit: 100 });
    return { at: s ? local(s.startsAt).slice(0, 16) : '', court: s?.court, alerts: alerts.ok ? alerts.data.total : -1 };
  });
  expect(kept).toEqual({ at: `${lastDay}T18:00`, court: 1, alerts: plan.alerts });
  expect(errors).toEqual([]);
});
