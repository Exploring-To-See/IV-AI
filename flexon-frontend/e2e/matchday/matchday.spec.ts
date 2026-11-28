/**
 * Matchday simulation (phase 9): one doubles tournament end to end on the mock backend, plus a league made in
 * the wizard and a lineup window on the matchday's league tie. Five tabs of one browser context share one mock
 * store: the organiser, the players (one after another), a team owner, the court's referee and a public viewer.
 * Everything a person does goes through the views; the mock's test hook only moves the clock, switches the
 * network, reads a partner link "from WhatsApp" and looks up ids. See docs/evidence/_matchday/report.md.
 */
import fs from 'node:fs';
import path from 'node:path';

import { test as base, expect, type Page } from '@playwright/test';

import { choose, cont, expectStep, fillDate, fixture, input, seg } from '../features/_create';
import { chooseCategory, partnerStep, pay, peek, start, verifyStep } from '../features/_play';
import { drag, goOffline, goOnline, refLogin, stubWakeLock } from '../features/_ref';
import { NTD_LINEUP, KABIR, ownerLogin, ownerLogout, pickLineup } from '../features/_owner';

import { EVIDENCE, at, bounces, details, open, playOut, playerLogout, preMatch, rally, shot, tab, venueDay, watch, type Who } from './_md';

const test = base.extend({
  // Phone evidence at 2x, the rest at 1x.
  deviceScaleFactor: async ({ viewport }, use) => use(viewport?.width === 390 ? 2 : 1),
});
test.describe.configure({ mode: 'serial' });
// A control that never appears fails the step in 20 s instead of hanging until the test's limit.
test.use({ actionTimeout: 20_000, navigationTimeout: 30_000 });

const CUP = 'Matchday Doubles Cup';
const TID = 'matchday-doubles-cup';
const CAT = `${TID}-c1`;
const LEAGUE = 'Matchday Team League';
const LID = 'matchday-team-league';
const ORGANISER_EMAIL = 'ops@flexonventures.in';

const P1: Who = { name: 'Arjun Rao', mobile: '9811120001' };
const P1B: Who = { name: 'Vikram Rao', mobile: '9811120002' };
const P2: Who = { name: 'Rahul Das', mobile: '9811120003' };
const P2B: Who = { name: 'Sanjay Das', mobile: '9811120004' };
const P3: Who = { name: 'Kiran Bose', mobile: '9811120005' };
const P4: Who = { name: 'Manoj Kar', mobile: '9811120006' };
const DESK: [Who, Who] = [
  { name: 'Dev Malik', mobile: '9811120007' },
  { name: 'Ravi Malik', mobile: '9811120008' },
];
const P5: Who = { name: 'Tarun Ghosh', mobile: '9811120009' };
const P5B: Who = { name: 'Amit Ghosh', mobile: '9811120010' };

/** Error text without the terminal colour codes. */
const plain = (t: string) => t.replace(/\u001b\[[0-9;]*m/g, '');

/** Step results for the report: PASS, or FAIL with the error; steps never reached stay NOT RUN. */
type Result = { step: string; status: 'PASS' | 'FAIL' | 'NOT RUN'; checks: string[]; error?: string };

test('matchday: one tournament from the wizard to the champions', async ({ page }, info) => {
  test.setTimeout(30 * 60_000);
  const width = page.viewportSize()?.width ?? 0;
  const problems: string[] = [];
  const results: Result[] = [];
  const until = Number(process.env.MD_UNTIL ?? 8);
  const step = async (n: number, name: string, fn: (checks: string[]) => Promise<void>) => {
    const r: Result = { step: `${n}. ${name}`, status: 'NOT RUN', checks: [] };
    results.push(r);
    if (n > until) return;
    const soft = info.errors.length;
    try {
      await test.step(r.step, () => fn(r.checks));
      // A soft expectation that failed (a product defect that does not block the steps after it) fails the step.
      const failed = info.errors.slice(soft);
      r.status = failed.length === 0 ? 'PASS' : 'FAIL';
      if (failed.length > 0) r.error = failed.map((f) => plain(f.message ?? '').slice(0, 800)).join('\n---\n');
    } catch (e) {
      r.status = 'FAIL';
      r.error = plain(String(e instanceof Error ? e.message : e)).slice(0, 1500);
      throw e;
    }
  };
  const save = () => {
    fs.mkdirSync(EVIDENCE, { recursive: true });
    fs.writeFileSync(path.join(EVIDENCE, `results-${width}.json`), `${JSON.stringify({ width, results, problems, bounces }, null, 2)}\n`);
  };

  // ---------- the tabs ----------
  const org = page;
  watch(org, 'organiser', problems);
  let player!: Page;
  let owner!: Page;
  let ref!: Page;
  let viewer!: Page;
  const shown: string[] = [];
  /** The organiser tab on Today: true when it shows the login (after the session read has landed). */
  const orgLoggedOut = async () => {
    await org.evaluate(async () => globalThis.__FLEXON_MOCK__?.flush());
    await org.goto('/organiser/today');
    const email = org.getByTestId('login-email');
    await expect(email.or(org.getByTestId('today-tiles'))).toBeVisible();
    // The view paints the session saved on the device first; give the adapter's answer a moment to land.
    await org.waitForTimeout(2500);
    return email.isVisible();
  };
  const orgLogin = async () => {
    await org.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
    await org.getByTestId('login-send').click();
    await org.getByTestId('demo-paste').click();
    await org.getByTestId('code-verify').click();
    await org.waitForURL(/\/organiser\/today/);
    await expect(org.getByTestId('today-tiles')).toBeVisible();
  };
  const ids = { g1: '', g2: '', final: '', g1Sides: ['', ''] as [string, string], g2Sides: ['', ''] as [string, string] };

  try {
    // ======================================================================================
    await step(1, 'The organiser creates a doubles event (with a cover photo) and a league in the wizard and publishes both', async (checks) => {
      await start(org, '/organiser');
      await org.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
      await org.getByTestId('login-send').click();
      await org.getByTestId('demo-paste').click();
      await org.getByTestId('code-verify').click();
      await org.waitForURL(/\/organiser\/today$/);
      await expect(org.getByTestId('today-tiles')).toBeVisible();
      checks.push('Organiser login lands on /organiser/today with the day tiles');

      // The doubles event: tomorrow, entries open today, close tomorrow.
      await open(org, '/organiser/new');
      const [today, tomorrow] = [await venueDay(org, 0), await venueDay(org, 1)];
      await expectStep(org, 1);
      await org.getByTestId('type-doubles').click();
      await cont(org);
      await expectStep(org, 2);
      await input(org, 'details-name').fill(CUP);
      await fillDate(org, 'details-starts', tomorrow);
      await fillDate(org, 'details-ends', tomorrow);
      await input(org, 'details-venue').fill('Flexon Arena, Salt Lake');
      await choose(org, () => org.getByTestId('photos-cover-add').click(), fixture('cover.jpg'));
      await org.getByTestId('crop-confirm').click();
      await expect(org.getByTestId('photos-cover')).toBeVisible();
      checks.push('Cover photo from e2e/fixtures/cover.jpg cropped and shown (photos-cover)');
      await cont(org);
      await expectStep(org, 3);
      // One category: Men's doubles, four pairs. The others are switched off.
      await org.getByTestId('cat-wd-on').click();
      await org.getByTestId('cat-xd-on').click();
      await input(org, 'cat-md-limit').fill('4');
      await cont(org);
      await expectStep(org, 4);
      // Two groups, the winner of each goes to the final.
      await seg(org, 'format-groups', '2');
      await seg(org, 'format-top', '1');
      await cont(org);
      await expectStep(org, 5);
      await fillDate(org, 'controls-opens', today);
      await fillDate(org, 'controls-closes', tomorrow);
      await cont(org);
      await expectStep(org, 6);
      await expect(org.getByTestId('review-name')).toContainText(CUP);
      await expect(org.getByTestId('review-type')).toContainText('Doubles');
      await shot(org, 's1a-review', 'organiser');
      await org.getByTestId('wizard-publish').click();
      await expect(org).toHaveURL(new RegExp(`/organiser/t/${TID}\\?published=1$`));
      await expect(org.getByTestId('published-title')).toHaveText('Registration is open');
      const origin = new URL(org.url()).origin;
      await expect(org.getByTestId('published-links-entry')).toHaveText(`${origin}/play/enter/${TID}`);
      checks.push(`"Registration is open" with the entry link ${origin}/play/enter/${TID} (published-links-entry)`);
      await shot(org, 's1b-published-cup', 'organiser');

      // The league.
      await open(org, '/organiser/new');
      await expectStep(org, 1);
      await org.getByTestId('type-league').click();
      await cont(org);
      await expectStep(org, 2);
      await input(org, 'details-name').fill(LEAGUE);
      await fillDate(org, 'details-starts', await venueDay(org, 7));
      await fillDate(org, 'details-ends', await venueDay(org, 14));
      await input(org, 'details-venue').fill('Flexon Arena, Salt Lake');
      await cont(org);
      await expectStep(org, 3);
      await expect(org.getByTestId('league-settings')).toBeVisible();
      await cont(org);
      await expectStep(org, 4);
      await cont(org);
      await expectStep(org, 5);
      await fillDate(org, 'controls-opens', today);
      await fillDate(org, 'controls-closes', await venueDay(org, 5));
      await cont(org);
      await expectStep(org, 6);
      await expect(org.getByTestId('review-type')).toContainText('League');
      await org.getByTestId('wizard-publish').click();
      await expect(org).toHaveURL(new RegExp(`/organiser/t/${LID}\\?published=1$`));
      await expect(org.getByTestId('published-title')).toHaveText('Registration is open');
      await expect(org.getByTestId('published-links-entry')).toHaveText(`${origin}/play/enter/${LID}`);
      checks.push(`League published: "Registration is open" with ${origin}/play/enter/${LID}`);
      await shot(org, 's1c-published-league', 'organiser');

      // The other tabs: a player, a team owner, the referee and a public viewer, all logged out.
      player = await tab(org, `/play/t/${TID}`);
      watch(player, 'player', problems);
      await expect(player.getByTestId('action-enter')).toBeVisible();
      await expect(player.getByTestId('tournament-state')).toContainText('places left');
      checks.push('Public page of the cup (player tab) offers Enter and reads "places left"');
      await shot(player, 's1d-public-cup', 'player');
      owner = await tab(org, '/owner');
      watch(owner, 'owner', problems);
      ref = await org.context().newPage();
      watch(ref, 'referee', problems);
      await stubWakeLock(ref);
      await ref.goto('/play');
      await ref.waitForFunction(() => Boolean(globalThis.__FLEXON_MOCK__));
      await ref.evaluate(async () => globalThis.__FLEXON_MOCK__?.session.actAs(null));
      viewer = await tab(org, '/play/tournaments');
      watch(viewer, 'viewer', problems);
      await viewer.getByTestId('status-seg').getByRole('radio', { name: 'Upcoming' }).click();
      await expect(viewer.getByText(CUP, { exact: true }).first()).toBeVisible();
      await expect(viewer.getByText(LEAGUE, { exact: true }).first()).toBeVisible();
      checks.push('Viewer tab: both new tournaments listed under Upcoming on /play/tournaments');
      await shot(viewer, 's1e-listing', 'viewer');
    });

    // ======================================================================================
    await step(2, 'Players enter and pay through the entry link; find-me-a-partner, a desk entry, the category fills, a waitlist', async (checks) => {
      const entry = `/play/enter/${TID}`;
      const enter = async (who: Who, partner: Who | 'find', method: 'upi' | 'card' | 'netbanking') => {
        await open(player, entry);
        await chooseCategory(player, CAT);
        await details(player, who);
        await verifyStep(player);
        await partnerStep(player, partner);
        await pay(player, method);
        await expect(player.getByTestId('entry-ticket')).toBeVisible();
        return (await player.getByTestId('ticket-number').innerText()).replace(/^#/, '');
      };
      const partnerConfirms = async (number: string, partner: Who) => {
        // The partner link goes out by WhatsApp: the test hook reads it from the mock.
        const token = await player.evaluate(async (n) => {
          const m = globalThis.__FLEXON_MOCK__;
          const snap = (await m?.snapshot.export()) as { db: { entries: { id: string; number: string }[] } } | undefined;
          const e = snap?.db.entries.find((x) => x.number === n);
          return e ? ((await m?.links.partner(e.id)) ?? '') : '';
        }, number);
        expect(token).not.toBe('');
        await playerLogout(player);
        await open(player, `${entry}?partner=${token}`);
        await expect(player.getByTestId('partner-tournament')).toHaveText(CUP);
        await player.getByTestId('partner-mobile-input').locator('input').fill(partner.mobile);
        await player.getByTestId('partner-send').click();
        await player.getByTestId('demo-paste').click();
        await player.getByTestId('code-verify').click();
        await expect(player.getByTestId('partner-done')).toContainText('You are paired');
      };

      // Pair 1: Arjun Rao with Vikram Rao, UPI; Vikram confirms from the link.
      const n1 = await enter(P1, P1B, 'upi');
      await expect(player.getByTestId('ticket-status')).toContainText(/partner/i);
      checks.push(`Pair 1 paid by UPI, ticket #${n1}: "${await player.getByTestId('ticket-status').innerText()}"`);
      await shot(player, 's2a-ticket-pair1', 'player');
      await partnerConfirms(n1, P1B);
      checks.push('Pair 1: Vikram Rao confirmed from the partner link ("You are paired")');
      await shot(player, 's2b-partner-confirmed', 'player');
      await playerLogout(player);

      // Pair 2: Rahul Das with Sanjay Das, card; Sanjay confirms.
      const n2 = await enter(P2, P2B, 'card');
      checks.push(`Pair 2 paid by card, ticket #${n2}`);
      await partnerConfirms(n2, P2B);
      await playerLogout(player);

      // Kiran Bose and Manoj Kar each ask for a partner.
      const n3 = await enter(P3, 'find', 'upi');
      await expect(player.getByTestId('ticket-status')).toContainText(/partner/i);
      checks.push(`Kiran Bose, find me a partner, ticket #${n3}: "${await player.getByTestId('ticket-status').innerText()}"`);
      await playerLogout(player);
      const n4 = await enter(P4, 'find', 'netbanking');
      checks.push(`Manoj Kar, find me a partner, net banking, ticket #${n4}`);
      await playerLogout(player);

      // Four places held: the category is full and offers the waitlist.
      await open(player, entry);
      await expect(player.getByTestId(`category-places-${CAT}`)).toHaveText('4 of 4');
      await expect(player.getByTestId(`category-waitlist-${CAT}`)).toHaveText('Join the waitlist');
      checks.push('Entry step 1 reads "4 of 4" and "Join the waitlist" (category full)');
      await shot(player, 's2c-category-full', 'player');

      // The organiser pairs the two who asked, then adds a desk entry, paid at the desk.
      await open(org, `/organiser/t/${TID}?tab=players`);
      const requests = org.getByTestId('partner-requests');
      await expect(requests).toContainText(P3.name);
      await expect(requests).toContainText(P4.name);
      await requests.locator('[data-testid^="request-"]').filter({ hasText: P3.name }).first().click();
      await requests.locator('[data-testid^="request-"]').filter({ hasText: P4.name }).first().click();
      await org.getByTestId('pair-submit').click();
      await expect(org.getByTestId('run-notice')).toContainText('Paired: Bose / Kar');
      await expect(org.getByTestId('places-count')).toHaveText('3 of 4');
      checks.push('Organiser pairs Bose / Kar: "Paired: Bose / Kar", places 3 of 4');
      await org.getByTestId('entry-add').click();
      await expect(org.getByTestId('add-entry-sheet')).toBeVisible();
      await org.getByTestId('add-name-0').locator('input').fill(DESK[0].name);
      await org.getByTestId('add-mobile-0').locator('input').fill(DESK[0].mobile);
      await org.getByTestId('add-name-1').locator('input').fill(DESK[1].name);
      await org.getByTestId('add-mobile-1').locator('input').fill(DESK[1].mobile);
      const paid = org.getByTestId('add-paid');
      if ((await paid.getAttribute('aria-checked')) !== 'true') await paid.click();
      await org.getByTestId('add-entry-submit').click();
      await expect(org.getByTestId('run-notice')).toContainText('Malik / Malik added, paid at the desk');
      await expect(org.getByTestId('places-count')).toHaveText('4 of 4');
      checks.push('Desk entry Malik / Malik "added, paid at the desk"; places 4 of 4');
      await shot(org, 's2d-players-tab', 'organiser');

      // Pair 5 finds the category full and joins the waitlist (no payment yet).
      await open(player, entry);
      await expect(player.getByTestId(`category-places-${CAT}`)).toHaveText('4 of 4');
      await chooseCategory(player, CAT);
      await details(player, P5);
      await verifyStep(player);
      await partnerStep(player, P5B);
      await expect(player.getByTestId('enter-pay')).toHaveAccessibleName('Join the waitlist');
      await player.getByTestId('pay-accept').click();
      await player.getByTestId('enter-pay').click();
      await expect(player.getByTestId('ticket-status')).toHaveText('Waitlist, position 1');
      checks.push('Tarun Ghosh / Amit Ghosh: ticket reads "Waitlist, position 1"');
      await shot(player, 's2e-waitlist', 'player');
      await open(org, `/organiser/t/${TID}?tab=players`);
      await expect(org.getByTestId('waitlist')).toContainText('Ghosh');
      await expect(org.getByTestId('waitlist')).toContainText('Waitlist, position 1');
      await expect(org.getByTestId('places-count')).toHaveText('4 of 4');
      checks.push('Organiser Players tab: Ghosh on the waitlist, "Waitlist, position 1, waiting for its partner"; places 4 of 4');
      await shot(org, 's2f-waitlist-organiser', 'organiser');
    });

    // ======================================================================================
    await step(3, 'The organiser approves, closes entries, makes the draw with one swap, builds and publishes the schedule', async (checks) => {
      await open(org, '/organiser/entries');
      for (const name of [P1.name, P2.name, P3.name]) {
        const row = org.locator('[data-testid^="review-"]').filter({ hasText: name }).first();
        await expect(row).toContainText(CUP);
        const id = ((await row.getAttribute('data-testid')) ?? '').replace(/^review-/, '');
        await org.getByTestId(`approve-${id}`).click();
        await expect(org.getByTestId(`review-${id}`)).toHaveCount(0);
      }
      checks.push('Entries > To review: Rao, Das and Bose / Kar approved; each row leaves the list');
      await shot(org, 's3a-approved', 'organiser');

      await open(org, `/organiser/t/${TID}`);
      await expect(org.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, next step');
      await org.getByTestId('step-close_entries').getByTestId('step-action').click();
      await org.getByTestId('close-sheet-confirm').click();
      await expect(org.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, done');
      checks.push('Overview: Close entries done; Make the draw is next');
      await open(player, `/play/t/${TID}`);
      await expect(player.getByTestId('tournament-state')).toContainText('Entries closed');
      await expect(player.getByTestId('action-enter')).toHaveCount(0);
      checks.push('Public page: "Entries closed", no Enter');

      await open(org, `/organiser/t/${TID}?tab=draw`);
      await org.getByTestId('draw-generate').click();
      const cell = (g: number, i: number) => org.getByTestId(`draw-cell-${g}-${i}`);
      await expect(cell(0, 0)).toBeVisible();
      await expect(cell(1, 1)).toBeVisible();
      const [a0, b0] = [await cell(0, 0).innerText(), await cell(1, 0).innerText()];
      await org.getByTestId('draw-edit').click();
      await org.getByTestId('draw-pick-0-0').click();
      await org.getByTestId('draw-pick-1-0').click();
      await expect(org.getByTestId('run-notice')).toContainText(`Swapped ${a0} and ${b0}`);
      await expect(cell(0, 0)).toHaveText(b0);
      await expect(cell(1, 0)).toHaveText(a0);
      await org.getByTestId('draw-edit').click();
      checks.push(`Draw: 2 groups of 2; swap "Swapped ${a0} and ${b0}"`);
      await shot(org, 's3b-draw-swapped', 'organiser');
      await org.getByTestId('draw-confirm').click();
      await expect(org.getByTestId('draw-status')).toHaveText('Confirmed and in use');
      checks.push('Draw confirmed: "Confirmed and in use"');

      await open(org, `/organiser/t/${TID}?tab=schedule`);
      await org.getByTestId('first-08:00').click();
      await org.getByTestId('schedule-build').click();
      await expect(org.getByTestId('schedule-summary')).toHaveText(/^4 courts\. 3 matches fit into \d+ rounds\.$/);
      checks.push(`Schedule built: "${await org.getByTestId('schedule-summary').innerText()}"`);
      // Courts 1 to 3 hold the Kolkata Open's live matches: every slot moves to Court 4, one after another.
      const draft = await peek(org, async (mock) => {
        await mock.organiser();
        const d = await mock.api.schedule.getDraft({ tournamentId: TID });
        return d.ok && d.data ? d.data.slots.map((s) => ({ id: s.fixtureId.replace(/[^a-z0-9-]/gi, '-'), startsAt: s.startsAt, round: s.round.kind })) : [];
      });
      expect(draft).toHaveLength(3);
      const order = [...draft].sort((x, y) => (x.round === 'final' ? 1 : 0) - (y.round === 'final' ? 1 : 0) || x.startsAt.localeCompare(y.startsAt));
      const slots = ['08:00', '09:00', '10:00'];
      // Move the final first (latest), then the second group match, so no move lands on a slot in use.
      for (const i of [2, 1, 0]) {
        const s = order[i];
        if (!s) throw new Error('slot');
        await org.getByTestId(`move-${s.id}`).click();
        await expect(org.getByTestId('move-slot-sheet')).toBeVisible();
        await org.getByTestId(`move-time-${slots[i]}`).click();
        await org.getByTestId('move-court-4').click();
        await expect(org.getByTestId('move-clash')).toHaveCount(0);
        await org.getByTestId('move-submit').click();
        await expect(org.getByTestId('move-slot-sheet')).toHaveCount(0);
        await expect(org.getByTestId('run-notice')).toContainText('Court 4');
      }
      await expect(org.getByTestId('schedule-clashes')).toHaveText('No clashes');
      checks.push('Draft slots moved to Court 4 at 8:00, 9:00 and 10:00 AM; no clash');
      await shot(org, 's3c-schedule-draft', 'organiser');
      await org.getByTestId('schedule-publish').click();
      await org.getByTestId('publish-confirm').click();
      await expect(org.getByTestId('schedule-state')).toHaveText('Published');
      checks.push('Schedule published ("Published")');
      await open(viewer, `/play/t/${TID}?tab=schedule`);
      await expect(viewer.getByTestId('play-schedule').or(viewer.locator('body'))).toContainText('Court 4');
      await expect(viewer.locator('body')).toContainText('8:00 AM');
      checks.push('Public schedule (viewer) lists Court 4 at 8:00 AM');
      await shot(viewer, 's3d-public-schedule', 'viewer');

      const ms = await peek(org, async (mock) => {
        const r = await mock.api.matches.list({ tournamentId: TID, limit: 10 });
        return r.ok ? r.data.items.map((m) => ({ id: m.id, at: m.scheduledAt, round: m.round.kind, sides: m.sideNames })) : [];
      });
      const groups = ms.filter((m) => m.round !== 'final').sort((x, y) => x.at.localeCompare(y.at));
      ids.g1 = groups[0]?.id ?? '';
      ids.g2 = groups[1]?.id ?? '';
      ids.final = ms.find((m) => m.round === 'final')?.id ?? '';
      ids.g1Sides = [groups[0]?.sides[0] ?? '', groups[0]?.sides[1] ?? ''];
      ids.g2Sides = [groups[1]?.sides[0] ?? '', groups[1]?.sides[1] ?? ''];
      expect(ids.g1 && ids.g2 && ids.final).toBeTruthy();
      checks.push(`Matches: ${ids.g1} (${ids.g1Sides.join(' v ')}), ${ids.g2} (${ids.g2Sides.join(' v ')}), final ${ids.final}`);
    });

    // ======================================================================================
    await step(4, 'A team owner submits a lineup inside the 30-minute window; the other lineup stays hidden until the start', async (checks) => {
      await ownerLogin(owner);
      await expect(owner.getByTestId('tie-window-state')).toHaveText('Lineup window opens at 2:30 PM');
      await at(org, '14:29:00');
      await open(owner, '/owner/tie');
      await expect(owner.getByTestId('tie-window-state')).toHaveText('Lineup window opens at 2:30 PM');
      await expect(owner.getByTestId('tie-pick-lineup')).toBeDisabled();
      checks.push('2:29 PM: "Lineup window opens at 2:30 PM", Pick lineup disabled');
      await shot(owner, 's4a-window-not-open', 'owner');
      await at(org, '14:35:00');
      await open(owner, '/owner/tie');
      await expect(owner.getByTestId('tie-window-state')).toHaveText('Lineup window open');
      await expect(owner.getByTestId('tie-pick-lineup')).toBeEnabled();
      await pickLineup(owner);
      await expect(owner.getByTestId('tie-submitted')).toHaveText('Submitted 2:35 PM');
      await expect(owner.getByTestId('tie-lineup')).toContainText('Hidden from New Town Dinks until 3:00 PM');
      checks.push('2:35 PM: Salt Lake Smashers lineup "Submitted 2:35 PM", "Hidden from New Town Dinks until 3:00 PM"');
      await shot(owner, 's4b-lineup-submitted', 'owner');
      // New Town Dinks' owner submits too, and sees nothing of the other lineup.
      await ownerLogout(owner);
      await ownerLogin(owner, KABIR);
      await expect(owner.getByText('Ananya Bose and Ishita Roy')).toHaveCount(0);
      await pickLineup(owner, NTD_LINEUP);
      await expect(owner.getByTestId('tie-submitted')).toHaveText('Submitted 2:35 PM');
      await expect(owner.getByTestId('tie-opponent-rows')).toHaveCount(0);
      await expect(owner.getByText('Neel Banerjee and Kavya Pillai')).toHaveCount(0);
      checks.push("New Town Dinks' owner submits; no opponent rows, none of Salt Lake Smashers' pairs on screen");
      await ownerLogout(owner);
      await ownerLogin(owner);
      await expect(owner.getByTestId('tie-opponent-rows')).toHaveCount(0);
      await expect(owner.getByText('Arnab Ghosh')).toHaveCount(0);
      checks.push("Aarav (Salt Lake Smashers) sees no New Town Dinks lineup before the start");
      await open(org, '/organiser/entries');
      await org.getByTestId('entries-scope-trigger').click();
      await org.getByTestId('entries-scope-sheet').getByRole('radio', { name: 'Flexon Team League 2026', exact: true }).click();
      await expect(org.getByRole('listitem').filter({ hasText: 'Lineup v New Town Dinks' })).toContainText('Salt Lake Smashers');
      await expect(org.getByRole('listitem').filter({ hasText: 'Lineup v Salt Lake Smashers' })).toContainText('New Town Dinks');
      checks.push('Organiser Entries, To review (Flexon Team League 2026): both lineups listed ("Lineup v New Town Dinks", "Lineup v Salt Lake Smashers")');
      await shot(org, 's4c-lineups-review', 'organiser');
    });

    // ======================================================================================
    await step(5, 'The organiser moves the tie: the window moves with it; the owner and a follower see the alert', async (checks) => {
      // A follower: Aarav as a player follows the tie's first match.
      await player.evaluate(async () => globalThis.__FLEXON_MOCK__?.session.actAs(null));
      await open(player, '/play/login');
      await player.getByTestId('login-mobile').locator('input').fill('9830012345');
      await player.getByTestId('login-send').click();
      await player.getByTestId('demo-paste').click();
      await player.getByTestId('code-verify').click();
      const choice = player.getByTestId('role-choice-player');
      await Promise.race([player.waitForURL(/\/play\/me/), choice.waitFor()]);
      if (await choice.isVisible()) await choice.click();
      await player.waitForURL(/\/play\/me/);
      await open(player, '/play/match/l07');
      await player.getByTestId('match-follow').click();
      await expect(player.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
      checks.push('Aarav (player tab) follows l07, the tie\'s first match: "Following"');

      await open(org, '/organiser/match/l07');
      await org.getByTestId('action-move').click();
      await expect(org.getByTestId('move-current')).toContainText('3:00 PM');
      await org.getByTestId('move-time-trigger').click();
      await org.getByTestId('move-time-sheet').getByRole('radio', { name: '3:30 PM', exact: true }).click();
      await expect(org.getByTestId('move-window')).toBeVisible();
      checks.push(`Move sheet: "${await org.getByTestId('move-window').innerText()}"`);
      await shot(org, 's5a-move-sheet', 'organiser');
      await org.getByTestId('move-confirm').click();
      await expect(org.getByTestId('match-moved')).toHaveText('Moved from 3:00 PM, Court 4');
      checks.push('Match control: "Moved from 3:00 PM, Court 4"');

      // The owner tab follows with no reload.
      await expect(owner.getByTestId('tie-when')).toHaveText(/^Today, 3:30 PM, Court 4$/);
      await expect(owner.getByTestId('tie-moved')).toHaveText('The organiser moved this tie from 3:00 PM to 3:30 PM. Your lineup window moved with it.');
      await expect(owner.getByTestId('tie-window-state')).toHaveText('Lineup window opens at 3:00 PM');
      await expect(owner.getByTestId('tie-lineup')).toContainText('Your lineup');
      checks.push('Owner tab, no reload: "Today, 3:30 PM, Court 4", the moved notice, "Lineup window opens at 3:00 PM", lineup kept');
      await shot(owner, 's5b-owner-moved', 'owner');
      const ownerAlerts = await peek(org, async (mock) => {
        await mock.owner('+919830012345');
        const r = await mock.api.alerts.list({ audience: 'owner' });
        return r.ok ? r.data.items.map((a) => a.body.kind) : [];
      });
      expect(ownerAlerts).toContain('tie_moved');
      checks.push("Owner's alert list holds tie_moved (API read)");
      await open(player, '/play/alerts');
      const first = player.getByTestId('alerts-list').locator('[data-testid^="alert-a"]').first();
      await expect(first).toBeVisible();
      await shot(player, 's5c-follower-alerts', 'player');
      // DEFECT (state-machines §2, Move): followers of the moved match must be alerted; moveTie alerts the owners only.
      await expect.soft(first, 'follower of l07 has an alert about the tie move').toContainText('3:30 PM');
      checks.push(`Follower's /play/alerts, newest: "${(await first.innerText()).replace(/\s+/g, ' ').slice(0, 140)}"`);

      // 3:30 PM: the tie starts, both lineups lock and are shown to both teams.
      await at(org, '15:30:00');
      await open(owner, '/owner/tie');
      await expect(owner.getByTestId('tie-locked')).toBeVisible();
      await expect(owner.getByTestId('tie-opponent-rows-md')).toContainText('Arnab Ghosh and Sourav Dutta');
      checks.push('3:30 PM: lineup locked; New Town Dinks lineup now shown ("Arnab Ghosh and Sourav Dutta")');
      await shot(owner, 's5d-both-lineups', 'owner');
    });

    // ======================================================================================
    await step(6, 'Matchday: the organiser calls and starts a match; the referee scores, goes offline, keeps scoring, syncs in order', async (checks) => {
      await at(org, '07:55:00', 1);
      // A new morning: the organiser's session ended overnight (12 hours idle, SEC-11); log in again.
      if (await orgLoggedOut()) {
        await orgLogin();
        checks.push('Next morning the organiser logs in again (session ended overnight, SEC-11)');
      }
      await refLogin(ref, 4);
      // DEFECT: the referee's login in its own tab must not end the organiser's session in another tab.
      const lost = await orgLoggedOut();
      expect.soft(lost, "organiser still logged in after the referee's login in another tab").toBe(false);
      if (lost) {
        await orgLogin();
        checks.push("DEFECT reproduced: the referee's login in the referee tab logged the organiser tab out; the organiser logged in again");
      }
      await expect(ref.getByTestId('ref-locked-state')).toBeVisible();
      checks.push(`Referee logs in for Court 4 with PIN 2580; locked state: "${(await ref.getByTestId('ref-locked-state').innerText()).replace(/\s+/g, ' ').slice(0, 100)}"`);
      await shot(ref, 's6a-ref-locked', 'referee');
      await open(viewer, `/play/match/${ids.g1}`);
      await expect(viewer.getByTestId('match-starts')).toHaveText('Starts at 8:00 AM on Court 4');
      checks.push('Viewer: "Starts at 8:00 AM on Court 4"');

      await at(org, '08:00:00', 1);
      await open(org, `/organiser/match/${ids.g1}`);
      await org.getByTestId('action-call').click();
      await expect(org.getByTestId('match-status')).toHaveText('Called at 8:00 AM');
      await at(org, '08:10:01', 1);
      await open(org, `/organiser/match/${ids.g1}`);
      await expect(org.getByTestId('forfeit-available')).toHaveText('Game forfeit available');
      checks.push('Called at 8:00 AM; at 8:10 AM (mock clock) "Game forfeit available"');
      await shot(org, 's6b-called-forfeit-available', 'organiser');
      // Both pairs report; the organiser starts the match instead.
      await org.getByTestId('action-start').click();
      await org.getByTestId('start-confirm').click();
      await expect(org).toHaveURL(/\/ref\/court\/4/);
      checks.push('Start match and score: the organiser tab opens the Court 4 scorer');

      // The referee's court view and the viewer turn live with no reload.
      await expect(ref.getByTestId('ref-check')).toBeVisible();
      await preMatch(ref);
      await expect(ref.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Score call 0–0–2, game 1/);
      await expect(viewer.getByTestId('scoreboard')).toBeVisible();
      checks.push('Referee: pre-match check, then "0–0–2, game 1"; viewer shows the scoreboard with no reload');
      await open(org, `/organiser/match/${ids.g1}`);
      await expect(org.getByTestId('match-status')).toHaveText('Live, scoring open');

      const points = viewer.getByTestId('scoreboard-points-a');
      // Every call the scorer showed, in order, to compare with the public feed after the sync.
      const tap = async (side: 0 | 1, n: number) => {
        for (let i = 0; i < n; i += 1) {
          await rally(ref, side, 1);
          const label = (await ref.getByTestId('ref-call').getAttribute('aria-label')) ?? '';
          shown.push(label.replace(/^Score call /, '').replace(/, game \d+$/, ''));
        }
      };
      await tap(0, 3);
      await expect(points).toHaveAttribute('aria-label', '3');
      checks.push('3 rallies online: viewer side A points read 3');
      await shot(ref, 's6c-ref-scoring', 'referee');
      await shot(viewer, 's6d-viewer-live', 'viewer');

      await goOffline(ref);
      await expect(ref.getByTestId('ref-connection')).toHaveText('Offline');
      await tap(0, 4);
      await tap(1, 1);
      await tap(0, 1);
      await expect(ref.getByTestId('ref-offline')).toContainText('6 rallies saved');
      checks.push('Offline (context offline + network.setOffline): 6 taps, "6 rallies saved"');
      await shot(ref, 's6e-ref-offline', 'referee');
      await viewer.waitForTimeout(1500);
      await expect(points).toHaveAttribute('aria-label', '3');
      checks.push('Viewer still reads 3 while the referee is offline');
      const callOffline = await ref.getByTestId('ref-call').getAttribute('aria-label');

      await goOnline(ref);
      await expect(ref.getByTestId('ref-sent')).toHaveText('Sent 6 saved rallies');
      await expect(ref.getByTestId('ref-connection')).toHaveText(/Synced|Online/);
      checks.push(`Back online: "Sent 6 saved rallies", Synced; scorer call ${callOffline}`);
      await shot(ref, 's6f-ref-synced', 'referee');
    });

    // ======================================================================================
    await step(7, 'The public viewer sees live scores update without reload, including after the sync', async (checks) => {
      const feed = await peek(org, async (mock) => {
        const r = await mock.api.matches.getFeed({ matchId: ids.g1, limit: 100 });
        return r.ok ? r.data.items.filter((i) => i.event.type === 'rally').map((i) => i.state.call) : [];
      });
      // Exactly the 9 rallies, once each, in the order the referee tapped them (3 online, 6 synced).
      expect([...feed].reverse()).toEqual(shown);
      checks.push(`Feed (oldest first) equals the scorer's calls in tap order: ${shown.join(', ')}`);
      // The viewer's board, no reload: side A's and side B's points match the scorer's last call.
      const pa = viewer.getByTestId('scoreboard-points-a');
      const pb = viewer.getByTestId('scoreboard-points-b');
      const want = await peek(org, async (mock) => {
        const m = await mock.api.matches.get({ matchId: ids.g1 });
        return m.ok ? m.data.score.points : [-1, -1];
      });
      await expect(pa).toHaveAttribute('aria-label', String(want[0]));
      await expect(pb).toHaveAttribute('aria-label', String(want[1]));
      checks.push(`Viewer board after the sync, no reload: ${want[0]}–${want[1]}, the scorer's last call ${shown.at(-1)}`);
      // The viewer's rally feed, no reload: the newest row is the last synced rally.
      await expect(viewer.getByTestId('feed-rally').first()).toHaveAttribute('aria-label', new RegExp(`^${(shown.at(-1) ?? '?').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`));
      checks.push(`Viewer feed, newest row: "${await viewer.getByTestId('feed-rally').first().getAttribute('aria-label')}"`);
      await shot(viewer, 's7a-viewer-after-sync', 'viewer');
      // The rest of the match, online: the viewer keeps up.
      await playOut(ref, 0);
      await expect(viewer.getByTestId('scoreboard')).toContainText(/11/);
      checks.push('Referee plays the match out; viewer scoreboard shows the 11 with no reload');
      await shot(viewer, 's7b-viewer-match-over', 'viewer');
    });

    // ======================================================================================
    await step(8, 'The referee confirms; the result locks; standings and bracket update; results published; champions on Play home', async (checks) => {
      await expect(ref.getByTestId('ref-slide-knob')).toHaveAccessibleName('Slide to confirm result');
      await drag(ref, 1);
      await expect(ref.getByTestId('ref-locked')).toContainText('Result locked');
      await expect(ref.getByTestId('ref-zone-0')).toBeDisabled();
      checks.push('Referee slides to confirm: "Result locked", taps disabled');
      await shot(ref, 's8a-ref-locked', 'referee');
      await expect(viewer.getByTestId('match-header')).toContainText(/Final|Completed/i);
      checks.push('Viewer: match header reads final/completed with no reload');

      await open(viewer, `/play/t/${TID}?tab=standings`);
      const group = viewer.locator('[data-testid^="standings-group-"]').filter({ hasText: ids.g1Sides[0] });
      // The winner's row: played 1, won 1, lost 0.
      await expect(group).toContainText(new RegExp(`${ids.g1Sides[0]}\\s*1\\s*1\\s*0`));
      await expect(group).toContainText(new RegExp(`${ids.g1Sides[1]}\\s*1\\s*0\\s*1`));
      checks.push(`Public standings: ${ids.g1Sides[0]} P1 W1 L0, ${ids.g1Sides[1]} P1 W0 L1`);
      await shot(viewer, 's8b-standings', 'viewer');

      // Group match 2: one pair is late. Called at 9:00, at 9:15 the organiser awards a match forfeit.
      await at(org, '09:00:00', 1);
      await open(org, `/organiser/match/${ids.g2}`);
      await org.getByTestId('action-call').click();
      await expect(org.getByTestId('match-status')).toHaveText('Called at 9:00 AM');
      await at(org, '09:15:01', 1);
      await open(org, `/organiser/match/${ids.g2}`);
      await expect(org.getByTestId('forfeit-available')).toHaveText('Match forfeit available');
      await org.getByTestId('action-forfeit').click();
      const kind = org.getByTestId('forfeit-kind');
      if (await kind.isVisible()) await kind.getByRole('radio', { name: /match/i }).click();
      await org.getByTestId('forfeit-winner-0').click();
      await org.getByTestId('forfeit-reason').locator('input').fill(`${ids.g2Sides[1]} did not report`);
      await org.getByTestId('forfeit-confirm').click();
      await expect(org.getByTestId('match-status')).toHaveText(/Completed/);
      checks.push(`${ids.g2}: called 9:00 AM, at 9:15 AM "Match forfeit available", forfeit to ${ids.g2Sides[0]}; Completed`);
      await shot(org, 's8c-forfeit', 'organiser');

      // The final: both group winners named; the referee on Court 4 scores it and confirms.
      await open(viewer, `/play/t/${TID}?tab=bracket`);
      await expect(viewer.getByTestId('bracket')).toContainText(ids.g1Sides[0]);
      await expect(viewer.getByTestId('bracket')).toContainText(ids.g2Sides[0]);
      checks.push(`Public bracket: the final names ${ids.g1Sides[0]} and ${ids.g2Sides[0]}`);
      await shot(viewer, 's8d-bracket-final-set', 'viewer');
      await at(org, '10:00:00', 1);
      await open(org, `/organiser/match/${ids.final}`);
      await org.getByTestId('action-start').click();
      await org.getByTestId('start-confirm').click();
      await expect(org).toHaveURL(/\/ref\/court\/4/);
      await open(viewer, `/play/match/${ids.final}`);
      await expect(ref.getByTestId('ref-check')).toBeVisible();
      await preMatch(ref);
      await playOut(ref, 1);
      await drag(ref, 1);
      await expect(ref.getByTestId('ref-locked')).toContainText('Result locked');
      await expect(viewer.getByTestId('match-header')).toContainText(/Final|Completed/i);
      checks.push('Final scored on Court 4 and confirmed; viewer follows with no reload');

      const champion = await peek(org, async (mock) => {
        const r = await mock.api.matches.get({ matchId: ids.final });
        return r.ok ? (r.data.sideNames[1] ?? '') : '';
      });
      await open(viewer, `/play/t/${TID}?tab=bracket`);
      await expect(viewer.getByTestId('bracket')).toContainText(new RegExp(`${champion}\\s*11\\s*11`));
      checks.push(`Public bracket after the final: "${(await viewer.getByTestId('bracket').innerText()).replace(/\s+/g, ' ').slice(0, 160)}"`);
      await shot(viewer, 's8e-bracket-done', 'viewer');
      await open(org, `/organiser/t/${TID}`);
      await expect(org.getByTestId('step-results')).toHaveAccessibleName('Results published, next step');
      await org.getByTestId('step-results').getByTestId('step-action').click();
      await org.getByTestId('results-sheet-confirm').click();
      await expect(org.getByTestId('step-results')).toHaveAccessibleName('Results published, done');
      // The champions read in full names: "Rahul Das / Sanjay Das".
      const full = [P1, P1B, P2, P2B, P3, P4, ...DESK].filter((p) => champion.split(' / ').includes(p.name.split(' ').at(-1) ?? '')).map((p) => p.name);
      expect(full).toHaveLength(2);
      for (const name of full) await expect(org.getByTestId('champions')).toContainText(name);
      checks.push(`Results published: "Results published, done"; Champions, Men's doubles: ${full.join(' / ')}`);
      await shot(org, 's8f-results-published', 'organiser');
      await open(viewer, '/play');
      const card = viewer.getByTestId(`champions-${TID}`).filter({ visible: true }).first();
      await expect(card).toContainText(CUP);
      await expect(card).toContainText(champion.split(' / ')[0] ?? '?');
      checks.push(`Play home: Champions card champions-${TID}: "${(await card.innerText()).replace(/\s+/g, ' ')}"`);
      await card.scrollIntoViewIfNeeded();
      await shot(viewer, 's8g-play-home-champions', 'viewer');
    });
  } finally {
    save();
  }
  info.annotations.push({ type: 'problems', description: problems.join(' | ') });
  expect(problems.filter((p) => !/net::ERR_INTERNET_DISCONNECTED/.test(p))).toEqual([]);
});
