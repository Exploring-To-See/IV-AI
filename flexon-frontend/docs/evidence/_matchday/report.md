# Matchday simulation: report (phase 9)

Run on 28 Nov 2026 at commit `2a593a7` by the QA verifier; saved here by the conductor. Spec: `e2e/matchday/matchday.spec.ts` (helpers `e2e/matchday/_md.ts`). Raw results: `results-390.json`, `results-1440.json`. Feature notes: `docs/evidence/MD-001/` to `MD-006/`.

Command: `PORT=4970 DIST_DIR=dist-matchday npx playwright test e2e/matchday --project=phone-390 --project=desktop-1440 --workers=1 --trace off` on a mock build. Verify: `DIST_DIR=dist-matchday npm run verify` green (1,171 unit tests).

Setup: one browser context, five tabs sharing one mock store: organiser, players (one after another), team owner, Court 4 referee, public viewer. The test hook only moves the clock, switches the referee's network, reads the partner link "from WhatsApp", and does id lookups plus two read-only API checks.

## Verdict at this run: FAIL (7 of 8 steps pass at 390 and 1440)

| # | Step | 390 / 1440 | Main assertions |
|---|---|---|---|
| 1 | Wizard: doubles event with cover photo, plus a league; publish | PASS | Cover shows after the crop. Publish lands on `/organiser/t/matchday-doubles-cup?published=1` with "Registration is open" and the entry link. The league gets its own link. Both listed under Upcoming in the viewer tab. |
| 2 | Players enter and pay; find-me-a-partner; desk entry; category fills; waitlist | PASS | Pairs paid by UPI, card and net banking; partners confirm from the link; two find-me-a-partner players. "4 of 4" and "Join the waitlist". Organiser pairs "Bose / Kar", adds a desk pair "paid at the desk". Fifth pair: "Waitlist, position 1". |
| 3 | Approve, close entries, draw with one swap, build and publish schedule | PASS | Entries closed, public page has no Enter. Swap toast, "Confirmed and in use". Schedule built on Court 4, "No clashes", "Published"; public schedule shows Court 4 at 8:00 AM. |
| 4 | Lineup inside the 30-minute window, hidden from the other team | PASS | At 2:29 PM Pick lineup disabled. At 2:35 PM "Submitted 2:35 PM", "Hidden from New Town Dinks until 3:00 PM". Other owner sees no opponent rows. Organiser sees both lineups. |
| 5 | Organiser moves the tie; window moves; owner and followers alerted | **FAIL** | Owner tab follows with no reload, has a `tie_moved` alert, lineup kept. **Failed:** a follower's `/play/alerts` has no alert about the move. |
| 6 | Call, start, referee PIN, offline scoring, back online | PASS | "Called at 8:00 AM"; at 8:10 AM "Game forfeit available". Offline: "6 rallies saved", viewer still at 3. Online: "Sent 6 saved rallies", Synced. |
| 7 | Viewer sees live scores without reload, including after the sync | PASS | Public feed equals the scorer's calls in tap order: 9 rallies, each once. Viewer 7–0 with no reload. |
| 8 | Confirm, lock, standings and bracket, results, champions on Play home | PASS | "Result locked". Standings P1 W1 L0. Group B match forfeit awarded. Bracket final "Das / Das 11 11". Results published; champions card on `/play`. |

## Defects

- **D1 (fails step 5):** a tie move alerts only the two owners. `moveTie()` in `src/api/mock/domain/play.ts` alerts only `tieOwners(...)`; followers and players get nothing, which `docs/state-machines.md` §2 (Move) requires.
- **D2 (intermittent, 2 of about 10 runs, at 1440):** the referee's login in another tab logged the organiser out; the organiser's new session was replaced by an expired one. Suspected: the per-cell tab sync in `src/api/mock/core.ts` lets a long-lived tab write back a stale sessions cell.
- **D3:** reloading an organiser deep link lands on Today when another tab saved a different role last. `src/api/hooks/session.ts` first shows the session saved on the device; `OrganiserShell.tsx` redirects on it before the tab's own session is confirmed. Related: `clearRefereeDevice()` can wipe a referee tab's drafts when another role's tab loads.
- **D4:** public Schedule tab says "Today, 29 Nov" on 28 Nov (`src/features/play/tournament/Schedule.tsx`).
- **D5:** React error #418 (hydration mismatch) on a fresh load of `/owner/tie` (390), `/play/me` and `/play/t/<id>` (1440). Not seen before commits `0bbc5f4`..`2a593a7`.
- **D6:** at 390 the floating Demo dock covers list content. (The review artifact's role links no longer show the dock, D-30.)

## Observations
- The next morning, the Court 4 referee's locked view and the organiser's court card name the previous day's never-started 12:30 PM seed match as next.
- After pairing, the Players tab lists the absorbed entry as "Withdrawn: Kar" with a refund request; "Withdrawn" reads as if Kar left.
- The seed's live matches on Courts 1 to 3 never end, so new matches can only start on Court 4.

## Scope
Steps 4 and 5 use the seed league tie `tie-03`. Not covered here: keyboard checks, touch-target measurement, 768 width. Screenshots: 148 PNGs (37 states × 2 widths × light and dark) as `<step>-<role>__<390|1440>-<light|dark>.png` in this folder.

## Final run (after the fixes)
After D1 to D5 were fixed (one session per tab, tie-move alerts to players and followers once per view, schedule day labels, hydration error), `PORT=4991 DIST_DIR=dist-fix npx playwright test e2e/matchday --project=phone-390 --project=desktop-1440 --workers=1 --trace off` passed 2 of 2: **8 of 8 steps at 390 and 1440**, no console errors, no landings on the wrong page. Raw results: `results-390.json`, `results-1440.json`. D6 (Demo dock covering content) is closed by D-30 (no dock on the role links) and the phone header dock (gear only).
