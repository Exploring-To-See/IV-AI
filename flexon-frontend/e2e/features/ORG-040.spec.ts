import { expect, test } from '@playwright/test';

import { backend, evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-040 Draw tab: knockout from the groups, editable by hand', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'kol26', 'draw');
  await page.getByTestId('run-cat-kol26-md').click();
  const ko = page.getByTestId('knockout');
  await expect(ko).toBeVisible();
  await evidence(page, info, 'ORG-040', 'knockout', { full: true });
  const bracket = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.draw.getBracket({ categoryId: 'kol26-md' });
    if (!r.ok) throw new Error(r.error.message);
    return r.data.rounds[0]?.map((c) => ({ id: c.id, status: c.status, src: c.slots.map((s) => (s.source.type === 'group' ? `${'ABCD'[s.source.group]}${s.source.position}` : s.source.type)), names: c.names, matchId: c.matchId })) ?? [];
  });
  expect(bracket.map((c) => c.src.join(' v '))).toEqual(['A1 v B2', 'C1 v D2', 'B1 v A2', 'D1 v C2']);

  // A category whose groups are not finished shows where each side comes from.
  await page.getByTestId('run-cat-kol26-xd35').click();
  await expect(page.getByTestId('knockout')).toContainText(/Winner Group [A-D]|Runner-up Group [A-D]/);
  await page.getByTestId('run-cat-kol26-md').click();

  // Negative: sides of a live or completed match are not buttons.
  await page.getByTestId('knockout-edit').click();
  await expect(page.getByTestId('knockout-r1m1-0')).not.toHaveAttribute('role', 'button');
  await expect(page.getByTestId('knockout-r1m2-1')).not.toHaveAttribute('role', 'button');

  // Swap two quarter-final sides whose matches have not started.
  await page.getByTestId('knockout-r1m3-0').click();
  await page.getByTestId('knockout-r1m4-1').click();
  await expect(page.getByTestId('run-notice')).toContainText('Swapped Banerjee / Malhotra and Mitra / Sen');
  await expect(page.getByTestId('knockout-r1m3-0')).toContainText('Mitra / Sen');
  await expect(page.getByTestId('knockout-r1m4-1')).toContainText('Banerjee / Malhotra');
  await evidence(page, info, 'ORG-040', 'swapped', { full: true });
  await go(page, '/play/t/kol26?tab=bracket');
  await expect(page.locator('body')).toContainText('Mitra / Sen');
  const logged = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.audit.list({ tournamentId: 'kol26', limit: 10 });
    return r.ok ? r.data.items.filter((a) => a.action === 'draw_edit').length : 0;
  });
  expect(logged).toBeGreaterThan(0);

  // m101 finished and confirmed: its winner is in semi-final 1 with no action here.
  await backend(page, async (mock) => {
    const { playOut } = await import('../../src/api/mock/__tests__/harness');
    const m = await mock.api.matches.get({ matchId: 'm101' });
    if (!m.ok) throw new Error(m.error.message);
    await mock.referee(m.data.court);
    await playOut(mock, 'm101', 'e2e-org040', 0);
    const c = await mock.api.scoring.confirm({ matchId: 'm101', deviceId: 'e2e-org040' });
    if (!c.ok) throw new Error(c.error.message);
  });
  await openTab(page, 'kol26', 'draw');
  await page.getByTestId('run-cat-kol26-md').click();
  await expect(page.getByTestId('knockout-r2m1-0')).toContainText('Sen / Mehta');
  expect(errors).toEqual([]);
});
