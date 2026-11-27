import { expect, test } from '@playwright/test';

import { backend, evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-040 Draw tab: knockout from the groups, editable by hand', async ({ page }, info) => {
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
  console.log(JSON.stringify(bracket));
  expect(errors).toEqual([]);
});
