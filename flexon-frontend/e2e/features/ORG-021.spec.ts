import { expect, test } from '@playwright/test';

import { choose, cont, expectStep, fixture, restOfWizard, typeAndDetails, venueDay, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-021 review with Edit links, then Publish (cover photo from a fixture)', async ({ page, browser }, info) => {
  test.setTimeout(180_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = { ...(await winterOpen(page)), opensOn: await venueDay(page, 2) };
  await typeAndDetails(page, t);
  await choose(page, () => page.getByTestId('photos-cover-add').click(), fixture('cover.jpg'));
  await page.getByTestId('crop-confirm').click();
  await expect(page.getByTestId('photos-cover')).toBeVisible();
  await cont(page);
  await restOfWizard(page, t);
  // 1. Name, type, dates, categories, format and entry form, each with Edit.
  for (const row of ['name', 'type', 'dates', 'categories', 'format', 'form']) await expect(page.getByTestId(`review-${row}-edit`)).toBeVisible();
  await expect(page.getByTestId('review-name')).toContainText('Winter Open');
  await expect(page.getByTestId('review-type')).toContainText('Doubles');
  await evidence(page, info, 'ORG-021', 'review', { full: true });
  // 2. Edit on Dates: step 2 with the values kept; back to Review.
  await page.getByTestId('review-dates-edit').click();
  await expectStep(page, 2);
  await expect(page.getByTestId('details-starts-input')).toHaveValue(t.startsOn);
  await page.getByTestId('wizard-continue').click();
  await expectStep(page, 6);
  // 3, 6. Publish (twice): one tournament; its view opens with the opening date and Published done.
  const before = await peek(page, async (m) => (await m.controls.snapshot.export()).db.tournaments.length);
  await page.getByTestId('wizard-publish').dblclick();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-open\?published=1$/);
  await expect(page.getByTestId('oc-notice')).toContainText('Published. Entries open on');
  await expect(page.getByTestId('step-published')).toHaveAccessibleName('Published, done');
  await expect(page.getByTestId('published-title')).toContainText('Registration opens on');
  expect(await peek(page, async (m) => (await m.controls.snapshot.export()).db.tournaments.length)).toBe(before + 1);
  await evidence(page, info, 'ORG-021', 'published');
  // 4. Another browser: Upcoming on /play/tournaments, categories and fees, no Enter before the opening date.
  const ctx = await browser.newContext({ viewport: page.viewportSize() ?? undefined });
  const player = await ctx.newPage();
  const snapshot = await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.snapshot.export());
  await player.goto('/play');
  await player.waitForFunction(() => Boolean(globalThis.__FLEXON_MOCK__));
  await player.evaluate(async (s) => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.ready();
    await m?.snapshot.import(s);
    await m?.session.actAs(null);
    await m?.flush();
  }, snapshot as never);
  await player.goto('/play/tournaments');
  await player.getByTestId('status-seg').getByRole('radio', { name: 'Upcoming' }).click();
  await expect(player.getByText('Winter Open', { exact: true }).first()).toBeVisible();
  await player.goto('/play/t/winter-open');
  await expect(player.getByTestId('overview-categories')).toContainText("Men's doubles");
  await expect(player.getByTestId('overview-categories')).toContainText('₹1,400');
  await expect(player.getByTestId('action-enter')).toHaveCount(0);
  // 5. Two days on: Enter and "Entries open".
  await player.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.clock.advance(2 * 86_400_000);
    await m?.flush();
  });
  await player.goto('/play/t/winter-open');
  await expect(player.getByTestId('action-enter')).toBeVisible();
  await expect(player.getByTestId('tournament-state')).toContainText('places left');
  await ctx.close();
  // 7. A player session cannot create a tournament.
  const refused = await peek(page, async (m) => {
    await m.player();
    const made = await m.api.tournaments.create({
      clientId: 'player-try-0001',
      name: 'Not allowed',
      type: 'doubles',
      startsOn: t.startsOn,
      endsOn: t.endsOn,
      venueName: 'X',
      courtCount: 1,
      format: { stage: 'rr', groupCount: 1, qualifiersPerGroup: 1, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '09:00', walkoverAfterMinutes: 10 },
      league: null,
      categories: [{ name: 'A', discipline: 'doubles', eligibility: 'open', maxEntries: 4, feePaise: 0, feeUnit: 'pair' }],
      form: { fields: [], questions: [], controls: { opensAt: `${t.opensOn}T03:30:00.000Z`, closesAt: `${t.closesOn}T18:29:00.000Z`, closedByOrganiserAt: null, approval: 'auto', whenFull: 'close', collectsFee: false, refundPolicy: 'none', allowsPartnerRequests: false, partnerHoldHours: 48 } },
    });
    return made.ok ? 'ok' : made.error.code;
  });
  expect(refused).toBe('forbidden');
  expect(errors).toEqual([]);
});
