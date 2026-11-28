import { expect, test } from '@playwright/test';

import { asOrganiserDo, backend, dayFrom, evidence, go, openTab, peek, startAsOrganiser, testTournament, watchErrors } from './_orgrun';

const A = ['Bose', 'Dutta', 'Ghosh', 'Lahiri', 'Mitra', 'Nandi'];
const B = ['Sur', 'Pal', 'Sen', 'Roy', 'Das', 'Saha'];

test('ORG-063 Draw tab for a knockout-only category: seeded bracket with byes, swap, confirm', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'draw');
  const id = await testTournament(page, (now) => ({
    clientId: 'org063-ko',
    name: 'Test Knockout',
    startsOn: dayFrom(now, 10),
    endsOn: dayFrom(now, 10),
    format: { stage: 'ko', groupCount: 1, qualifiersPerGroup: 1, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '09:00', walkoverAfterMinutes: 10 },
    categories: [{ name: "Men's doubles", discipline: 'doubles', eligibility: 'men', maxEntries: 8, feePaise: 100_000, feeUnit: 'pair' }],
  }));
  let categoryId = '';
  await backend(page, async (mock) => {
    await mock.organiser();
    const t = await mock.api.tournaments.get({ tournamentId: id });
    if (!t.ok) throw new Error(t.error.message);
    categoryId = t.data.categories[0]?.id ?? '';
    const ids: string[] = [];
    for (let i = 1; i <= 6; i++) {
      const r = await mock.api.entries.addAtDesk({ tournamentId: id, categoryId, players: [{ name: `Amit ${A[i - 1]}`, mobile: `+91987650${String(i).padStart(2, '0')}11` }, { name: `Bimal ${B[i - 1]}`, mobile: `+91987650${String(i).padStart(2, '0')}22` }], teamName: null, isPaidAtDesk: true });
      if (!r.ok) throw new Error(r.error.message);
      ids.push(r.data.id);
    }
    const seeds = await mock.api.draw.setSeeds({ categoryId, entryIds: ids });
    if (!seeds.ok) throw new Error(seeds.error.message);
    const closed = await mock.api.tournaments.setEntriesClosed({ tournamentId: id, isClosed: true });
    if (!closed.ok) throw new Error(closed.error.message);
  });
  await openTab(page, id, 'draw');
  await expect(page.getByTestId('draw-groups-seg')).toHaveCount(0);
  await expect(page.getByTestId('draw-through-seg')).toHaveCount(0);
  await page.getByTestId('draw-generate').click();
  const ko = page.getByTestId('knockout');
  await expect(ko).toBeVisible();
  await expect(ko).toContainText('Bye');
  const r1 = await peek(page, async (mock) => {
    await mock.organiser();
    const b = await mock.api.draw.getBracket({ categoryId });
    if (!b.ok) throw new Error(b.error.message);
    return b.data.rounds[0]?.map((c) => ({ id: c.id, names: c.names, bye: c.slots.map((s) => s.bye) })) ?? [];
  });
  expect(r1.filter((c) => c.bye.includes(true))).toHaveLength(2);
  const byeMatches = r1.map((c, i) => (c.bye.includes(true) ? i : -1)).filter((i) => i >= 0);
  // Seeds 1 and 2 are in different halves: they can meet only in the final.
  expect(byeMatches.some((i) => i < r1.length / 2)).toBe(true);
  expect(byeMatches.some((i) => i >= r1.length / 2)).toBe(true);
  await evidence(page, info, 'ORG-063', 'bracket', { full: true });

  // Swap two first-round sides.
  const playable = r1.filter((c) => !c.bye.includes(true));
  const [m1, m2] = [playable[0], playable[1]];
  if (!m1 || !m2) throw new Error('no playable matches');
  await page.getByTestId('draw-edit').click();
  await page.getByTestId(`knockout-${m1.id}-0`).click();
  await page.getByTestId(`knockout-${m2.id}-1`).click();
  await expect(page.getByTestId('run-notice')).toContainText('Swapped');
  await expect(page.getByTestId(`knockout-${m1.id}-0`)).toContainText(m2.names[1] ?? '');
  await page.getByTestId('draw-edit').click();
  await go(page, '/play');
  await openTab(page, id, 'draw');
  await expect(page.getByTestId(`knockout-${m1.id}-0`)).toContainText(m2.names[1] ?? '');
  await evidence(page, info, 'ORG-063', 'swapped', { full: true });

  await page.getByTestId('draw-confirm').click();
  await expect(page.getByTestId('draw-status')).toHaveText('Confirmed and in use');
  await expect(page.getByTestId('draw-edit')).toHaveCount(0);
  const step = await peek(page, async (mock) => {
    await mock.organiser();
    const t = await mock.api.tournaments.get({ tournamentId: id });
    return t.ok ? t.data.progress.steps.find((s) => s.key === 'make_draw')?.state : null;
  });
  expect(step).toBe('done');
  await go(page, `/play/t/${id}?tab=bracket`);
  await expect(page.getByRole('tab', { name: 'Bracket' })).toBeVisible();
  await expect(page.locator('body')).toContainText(m2.names[1] ?? '');
  expect(errors).toEqual([]);
});

test('ORG-063 negative: fewer than two entries cannot be generated', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'draw');
  const id = await testTournament(page, (now) => ({
    clientId: 'org063-one',
    name: 'Lonely Knockout',
    startsOn: dayFrom(now, 10),
    endsOn: dayFrom(now, 10),
    format: { stage: 'ko', groupCount: 1, qualifiersPerGroup: 1, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '09:00', walkoverAfterMinutes: 10 },
  }));
  await asOrganiserDo(page, [(api) => api.tournaments.setEntriesClosed({ tournamentId: id, isClosed: true })]);
  await openTab(page, id, 'draw');
  await page.getByTestId('draw-generate').click();
  await expect(page.getByTestId('draw-error')).toContainText('at least two confirmed entries');
  expect(errors).toEqual([]);
});
