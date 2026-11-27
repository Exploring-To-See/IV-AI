import { expect, test } from '@playwright/test';

import { backend, evidence, openTab, peek, playerEnters, startAsOrganiser, watchErrors } from './_orgrun';

const AARAV = { mobile: '+919830012345', gender: 'M' as const };
const TANVI = { mobile: '+919830040097', gender: 'F' as const };
const KABIR = { mobile: '+919830022211', gender: 'M' as const };

test('ORG-031 Players tab: pair up players who asked for a partner', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  const a = await playerEnters(page, AARAV, 'diwali-xd30', null);
  const t = await playerEnters(page, TANVI, 'diwali-xd30', null);
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('run-cat-diwali-xd30').click();
  const requests = page.getByTestId('partner-requests');
  await expect(requests).toContainText('Aarav Sen');
  await expect(requests).toContainText('Tanvi Shah');
  await expect(requests).toContainText(/Flexon rating \d\.\d\d/);
  await expect(page.getByTestId('places-count')).toHaveText('9 of 20');
  await evidence(page, info, 'ORG-031', 'requests', { full: true });

  await page.getByTestId(`request-${a}`).click();
  await page.getByTestId(`request-${t}`).click();
  await page.getByTestId('pair-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('Paired: Sen / Shah');
  await expect(page.getByTestId('entries-list')).toContainText('Sen / Shah');
  await expect(page.getByTestId('places-count')).toHaveText('8 of 20');
  await expect(page.getByTestId('partner-requests')).toHaveCount(0);
  await evidence(page, info, 'ORG-031', 'paired', { full: true });

  const alerted = await peek(page, async (mock) => {
    const out: boolean[] = [];
    for (const m of [AARAV.mobile, TANVI.mobile]) {
      await mock.player(m);
      const r = await mock.api.alerts.list({ limit: 50 });
      out.push(r.ok && r.data.items.some((x) => x.body.kind === 'entry_update'));
    }
    return out;
  });
  expect(alerted).toEqual([true, true]);
  expect(errors).toEqual([]);
});

test('ORG-031 negative: two men in a mixed category, and pairing after the draw is confirmed', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  const a = await playerEnters(page, AARAV, 'diwali-xd30', null);
  const k = await playerEnters(page, KABIR, 'diwali-xd30', null);
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('run-cat-diwali-xd30').click();
  await page.getByTestId(`request-${a}`).click();
  await page.getByTestId(`request-${k}`).click();
  await page.getByTestId('pair-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('does not admit');
  await expect(page.getByTestId('partner-requests')).toContainText('Kabir Mehta');

  await backend(page, async (mock) => {
    await mock.organiser();
    for (const call of [
      () => mock.api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: true }),
      () => mock.api.draw.generate({ categoryId: 'diwali-xd30', groupCount: 1, qualifiersPerGroup: 2 }),
      () => mock.api.draw.confirm({ categoryId: 'diwali-xd30' }),
    ]) {
      const r = await call();
      if (!r.ok) throw new Error(r.error.message);
    }
  });
  await openTab(page, 'diwali', 'players');
  await page.getByTestId('run-cat-diwali-xd30').click();
  await expect(page.getByTestId('partner-requests')).toContainText('pairing is closed');
  await expect(page.getByTestId('pair-submit')).toHaveCount(0);
  await evidence(page, info, 'ORG-031', 'closed');
  expect(errors).toEqual([]);
});
