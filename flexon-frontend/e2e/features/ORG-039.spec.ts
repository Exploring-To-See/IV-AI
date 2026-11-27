import { expect, test } from '@playwright/test';

import { asOrganiserDo, evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

const CATS = ['diwali-md35', 'diwali-wd35', 'diwali-xdo', 'diwali-xd30'];

test('ORG-039 Draw tab: Confirm draw and the confirmed view', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'draw');
  await asOrganiserDo(page, [(api) => api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: true }), ...CATS.map((c) => (api: Parameters<Parameters<typeof asOrganiserDo>[1][number]>[0]) => api.draw.generate({ categoryId: c, groupCount: 2, qualifiersPerGroup: 2 }))]);
  await openTab(page, 'diwali', 'draw');

  for (const [i, c] of CATS.entries()) {
    await page.getByTestId(`run-cat-${c}`).click();
    await page.getByTestId('draw-confirm').click();
    await expect(page.getByTestId('draw-status')).toHaveText('Confirmed and in use');
    await expect(page.getByTestId('draw-generate')).toHaveCount(0);
    await expect(page.getByTestId('draw-edit')).toHaveCount(0);
    if (i === 2) {
      const step = await peek(page, async (mock) => {
        await mock.organiser();
        const t = await mock.api.tournaments.get({ tournamentId: 'diwali' });
        return t.ok ? t.data.progress.steps.find((s) => s.key === 'make_draw')?.state : null;
      });
      expect(step).not.toBe('done');
    }
  }
  await evidence(page, info, 'ORG-039', 'confirmed', { full: true });
  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const t = await mock.api.tournaments.get({ tournamentId: 'diwali' });
    const audit = await mock.api.audit.list({ tournamentId: 'diwali', action: 'draw_confirm', limit: 20 });
    return { steps: t.ok ? t.data.progress.steps.map((s) => `${s.key}:${s.state}`) : [], confirms: audit.ok ? audit.data.items.length : 0 };
  });
  expect(facts.steps).toContain('make_draw:done');
  expect(facts.steps).toContain('publish_schedule:current');
  expect(facts.confirms).toBe(4);

  await go(page, '/play/t/diwali?tab=standings');
  await expect(page.getByRole('tab', { name: 'Standings' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Bracket' })).toBeVisible();
  await openTab(page, 'diwali', 'draw');
  expect(errors).toEqual([]);
});
