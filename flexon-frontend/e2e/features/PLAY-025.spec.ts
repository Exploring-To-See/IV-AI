import { expect, test } from '@playwright/test';

import { actor, evidence, login, moveBy, start, watchErrors } from './_browse';

test('PLAY-025 Alerts', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. As Aarav Sen: note the count; follow m104; the organiser moves m104 to 1:00 PM on Court 3 and a
  //    match he does not follow (Women's doubles; m102 is live, so its quarter-final 4, m106, is moved).
  await start(page, '/play');
  await login(page);
  await page.goto('/play');
  const bell = page.getByTestId('play-appbar-bell');
  await expect(bell).toHaveAccessibleName('Alerts, 2 unread');
  const me = await actor(page, 'player');
  await me.call('alerts', 'follow', { type: 'match', matchId: 'm104' });
  await me.close();
  const org = await actor(page, 'organiser');
  await moveBy(org, 'm104', 30, 3);
  await moveBy(org, 'm106', 225, 4);

  // 2. One new alert about m104 first, unread, naming 1:00 PM, Court 3, tournament and category; none about m106.
  await page.goto('/play/alerts');
  const rows = page.getByTestId('alerts-list').locator('[data-testid^="alert-a"]');
  const first = rows.first();
  await expect(first).toContainText('1:00 PM on Court 3');
  await expect(first).toContainText('Kolkata Open 2026, Mixed doubles 3.5');
  await expect(first.getByTestId('alert-new')).toBeVisible();
  await expect(page.getByTestId('alerts-list')).not.toContainText("Women's doubles");
  await evidence(page, info, 'PLAY-025', 'list');

  // 3. It opens /play/match/m104; back on the list it is read and the bell shows no count.
  await first.click();
  await expect(page).toHaveURL(/\/play\/match\/m104$/);
  await page.goBack();
  await expect(rows.first()).toContainText('1:00 PM on Court 3');
  await expect(rows.first().getByTestId('alert-new')).toHaveCount(0);
  await expect(bell).toHaveAccessibleName('Alerts');

  // 4. A second alert while the list is open appears first, with no reload.
  await moveBy(org, 'm104', 30, 3);
  await expect(rows.first()).toContainText('1:30 PM on Court 3', { timeout: 4000 });
  await org.close();

  // 5. A logged-out visitor who follows nothing sees an empty state that explains alerts.
  const visitor = await page.context().browser()?.newContext({ viewport: page.viewportSize() ?? undefined });
  if (visitor) {
    const other = await visitor.newPage();
    await other.goto('/play/alerts');
    await expect(other.getByTestId('alerts-visitor')).toContainText('Alerts tell you when a match you follow');
    await evidence(other, info, 'PLAY-025', 'visitor');
    await visitor.close();
  }
  expect(errors).toEqual([]);
});
