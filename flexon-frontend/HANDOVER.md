<!-- cover:start -->

# FLEXON web app: handover

**Prototype 1 · frontend complete on a mock backend**

28 Nov 2026 · living document (decision D-29)

**What this is.** The handover of the FLEXON web app from the frontend build to the backend engineer. Every view runs today against a mock backend that behaves the way the real backend must: the same roles, the same rules, the same errors. Nothing talks to a real server yet.

**How to use it.**

1. Read part 1 (what is built) and part 2 (for the backend engineer).
2. Run the web app on the mock backend and study it: every view, every role, the mock controls.
3. Answer the questions in part 2 and tick the approval checklist.
4. Expand part 3, the founder questionnaire, into the founder demo, so that FLEXON's founder approves the open choices and supplies the missing data.

This is prototype 1. It changes as the engineer answers and as the founder decides. Add a row to `docs/decisions.md` for every decision (never edit an old row), and update this file and its PDF.

**Regenerate the PDF** (from this folder): `node docs/handover/build-pdf.cjs`

<!-- cover:end -->

## Contents

- [Status key and sources](#status-key-and-sources)
- [Part 1. What is built](#part-1-what-is-built)
  - [FLEXON home and Builds, Events, Venues](#1-flexon-home-and-builds-events-venues)
  - [FLEXON PLAY](#2-flexon-play)
  - [Referee](#3-referee)
  - [Organiser](#4-organiser)
  - [Team owner](#5-team-owner)
  - [Cross-cutting](#6-cross-cutting)
- [Part 2. For the backend engineer](#part-2-for-the-backend-engineer)
- [Part 3. Founder questionnaire (draft for the engineer to expand)](#part-3-founder-questionnaire-draft-for-the-engineer-to-expand)
- [Appendix A. Feature index](#appendix-a-feature-index)
- [Appendix B. Decision ids](#appendix-b-decision-ids)

## Status key and sources

| Status | Meaning |
|---|---|
| **Verified** | An end-to-end spec (`e2e/features/<id>.spec.ts`) runs the feature's acceptance steps in Playwright, and screenshots exist at 390, 768 and 1440 px in light and dark (`docs/evidence/<id>/`). |
| **Built** | In the code and covered by the unit suite (engines, contract, mock backend). No screen of its own, so no screenshot folder. |
| **Partial** | Built, with a named gap. The reason is given. |
| **Open** | Not built, or not run yet. |

What the status rests on, and what it does not:

- The unit suite passed on 28 Nov 2026: 72 test files, 1,165 tests (`npx jest --ci`).
- A full end-to-end run (741 tests across the 390, 768 and 1440 projects) was in progress while this document was written. Its result: ______________________________
- The `status` field in `docs/feature_list.json` still reads `todo` for 245 of the 246 features: the conductor has not updated it. The statuses here come from the specs and evidence folders.
- The last design critique (`docs/evidence/_critique/`, 28 Nov, 04:43) failed several screens. Fix passes A, B and C and the security fixes came after it (commits `2784a2b`, `6136c10`, `df88f2e`, `2e11adb`). No critique re-run is recorded yet.
- Some evidence screenshots were being refreshed while this was written. The images below are the files in `docs/evidence/` on 28 Nov.
- Screenshots are phone 390 px, light theme, unless the caption says 1440 (desktop).

Seed data on the mock (D-04): today is always day 3 of the Kolkata Open (`kol26`), and the Diwali Doubles Bash (`diwali`) is always open for entry. The clock starts at 12:06 PM and a ticker plays rallies on live matches.

---

# Part 1. What is built

FLEXON is one web app on one domain (L-01): the FLEXON home `/`, FLEXON PLAY `/play`, the organiser view `/organiser`, the referee view `/ref`, the team owner view `/owner`, and one information view each at `/builds`, `/events` and `/venues`. Pickleball is live; padel, badminton, tennis, table tennis, squash and practice mode say "Coming soon" (L-09). The rules follow the official USA Pickleball 2026 rulebook, adopted by the IPA (D-20 to D-23).

In numbers: 246 features in `docs/feature_list.json`, 192 of them with an end-to-end spec and an evidence folder (191 with screenshots; NEW-027 is an engine with unit-test evidence); 153 API methods in 17 namespaces, 6 realtime channel families and 34 error codes (`docs/api-contract.md`); 75 HTML pages in the static export.

## 1. FLEXON home and Builds, Events, Venues

**Purpose.** The front door of the FLEXON ecosystem: four pillars (FLEXON PLAY, BUILDS, EVENTS, VENUES), what is on now, and an enquiry form on each information view.

### Home

- The big blue hero with the FLEXON headline, then the four pillars, each with its accent (Play blue, Builds green, Events amber, Venues violet), one line and a link.
- A band that shows what is on now: the live tournament, or entries open with the fee and places left.
- Links to every role's login and to live scores. No splash and no intro animation (D-12, D-19).

Features: ECO-001, ECO-002, ECO-003, NEW-005 · Status: **verified**

![FLEXON home](docs/evidence/ECO-001/home-390-light.png) ![What is on now: entries open](docs/evidence/NEW-005/entries-open-390-light.png) ![Four pillars, 1440](docs/evidence/ECO-002/pillars-1440-light.png)

### Builds, Events and Venues, and the enquiry form

- One information view per pillar: what the pillar does, how it works, and an enquiry form (name, mobile, email, message, pillar).
- The form checks every field, saves once through the API, shows a confirmation, and keeps what was typed when sending fails. A one-line privacy notice sits above it.
- Enquiries reach the organiser's Setup (ORG-056).

Features: ECO-004, ECO-005, ECO-006, ECO-007 · Status: **verified**. The photo tiles show the placeholder "Photo from Flexon's projects" until FLEXON supplies photos (part 3).

![Builds](docs/evidence/ECO-004/top-390-light.png) ![Enquiry form errors](docs/evidence/ECO-007/errors-390-light.png) ![Enquiry sent](docs/evidence/ECO-004/sent-390-light.png)

### Enquiry band on the home

- The third band of the home: the enquiry form, with WhatsApp and call links beside it.

Features: ECO-008 · Status: **partial**. The WhatsApp and call links stay hidden until FLEXON's number is set in `src/copy/eco.ts` (`contactMobile`, questions-log 24, open question A-13). Their test is marked `fixme` until then.

![Home enquiry band](docs/evidence/ECO-008/sent-390-light.png)

## 2. FLEXON PLAY

**Purpose.** The Sports Hub, public and for players: live scores, tournaments, the match centre with the court's YouTube stream, players, the rules guide, entering and paying, alerts, and Me.

### Navigation and the Play home

- Four destinations: Home, Matches (with the live count), Tournaments, Players. The bell (unread count) and Log in or Me sit in the top bar, which says FLEXON PLAY (D-12, D-15). From 1024 px a side rail replaces the tab bar.
- The Play home: the live-event banner, the "On court now" rail of live and next matches that update live, the Tournaments rail with dates and a places-left bar, and the Champions and Top players rails. Rails slide sideways with snap and a peek of the next card (D-16).

Features: PLAY-001, PLAY-002, PLAY-003, PLAY-004, PLAY-005, NEW-001 · Status: **verified**

![Play home hero](docs/evidence/PLAY-001/hero-390-light.png) ![Champions and Top players rails](docs/evidence/PLAY-004/champions-390-light.png) ![Play home, 1440](docs/evidence/PLAY-001/hero-1440-light.png)

### Finding a tournament

- Tournaments: format chips, Upcoming, Live and Past, tiles with court art or the cover photo, and an empty state.
- The sport switcher: pickleball live, five sports and practice mode "Coming soon".
- The old sport and format pages (`/play/pickleball`, `/play/formats`) redirect to `/play/tournaments` (D-24).

Features: PLAY-006, PLAY-007, PLAY-008, PLAY-009 · Status: **verified** (PLAY-007 and PLAY-008 as redirects, see their evidence READMEs)

![Tournaments, live](docs/evidence/PLAY-009/live-390-light.png) ![Coming soon](docs/evidence/PLAY-006/coming-soon-390-light.png)

### Inside a tournament

- Header and Overview: banner, the Enter button with fee and places, facts, categories or champions. An action bar with fee, places left, closing date and Enter stays in reach.
- Schedule by day with court and time (a message before it is published), Standings per group with qualifiers marked and the official tie-break note, the Bracket with live, result and time boxes, and the Rules tab of this tournament.
- One category picker shared by Schedule, Standings and Bracket, remembered for each person. The view opens on the tab that fits its state.
- Follow sheet (whole tournament or chosen categories), and Partners wanted (players who asked for a partner, by category).

Features: PLAY-010, PLAY-011, PLAY-012, PLAY-013, PLAY-014, PLAY-015, NEW-006, NEW-007, NEW-008, NEW-009 · Status: **verified**

![Overview](docs/evidence/PLAY-010/diwali-overview-390-light.png) ![Standings](docs/evidence/PLAY-012/mixed-3-5-390-light.png) ![Bracket](docs/evidence/PLAY-013/mens-doubles-390-light.png)

### Matches and the match centre

- Matches: Live, Upcoming and Results, grouped by tournament and court, with followed matches pinned first.
- The match centre in one scroll (two panes from 1024 px): scoreboard with game chips, the serving ball and the score call; the momentum strip and the rally feed with rule-based summary lines ("5-point run"); the scorecard with match stats; the court's YouTube stream beside the score.
- Rule events are shown: who serves and receives, ends changed, time-out kind and clock, penalties, retirements, forfeits.
- Follow a match; a court QR link for spectators that opens the match on that court; a share card made on the device.

Features: PLAY-016, PLAY-017, PLAY-018, PLAY-019, PLAY-020, PLAY-021, PLAY-042, NEW-004, NEW-010, NEW-026, NEW-027, NEW-028 · Status: **verified** (NEW-027, the summary engine, by its unit tests: `docs/evidence/NEW-027/README.md`)

![Matches, live](docs/evidence/PLAY-016/live-390-light.png) ![Match centre, live feed](docs/evidence/PLAY-018/m101-live-390-light.png) ![Match centre, 1440](docs/evidence/PLAY-017/m101-1440-light.png)

### Players and the rules guide

- Players sorted by win rate, with search by name or area. A profile shows stats, the Flexon rating, an "On court now" banner, the last five results and the tournaments played with the round reached.
- The pickleball rules guide: court and equipment, how a rally works, scoring with a worked score-call example, ends, time-outs, conduct.

Features: PLAY-022, PLAY-023, PLAY-024, PLAY-041 · Status: **verified**. D-28 (no rating shown until 5 matches) was decided after these were captured; "Not rated yet" is not in `src/` yet.

![Players](docs/evidence/PLAY-022/list-390-light.png) ![Profile](docs/evidence/PLAY-023/profile-390-light.png) ![Rules guide](docs/evidence/PLAY-041/scoring-390-light.png)

### Entering and paying

- Five steps: category (fee and places for each), your details (only the fields the organiser switched on, pre-filled for returning players, with photo, emergency contact and club when asked), verify mobile with a six-digit code, partner (invite by name and mobile with a 48-hour hold, or "Find me a partner instead"; a team for leagues), then pay.
- Singles skip the partner step (four steps).
- Pay through the Razorpay flow (UPI, card, net banking; on phones UPI hands off to a payment choice, on desktop a QR). Success gives a ticket with the entry number, receipt and GST invoice.
- A full category offers the waitlist with the position, and promotion. A partner confirms from their link.

Features: PLAY-026, PLAY-027, PLAY-028, PLAY-029, PLAY-030, PLAY-031, PLAY-032, PLAY-033, PLAY-034, PLAY-043, PLAY-044, NEW-025 · Status: **verified**. Payments are mocked (L-14); the GST invoice prints "To be added" for the GSTIN (A-11).

![Category](docs/evidence/PLAY-026/category-390-light.png) ![Checkout](docs/evidence/PLAY-031/checkout-390-light.png) ![Entry ticket](docs/evidence/PLAY-032/ticket-390-light.png)

### Log in, alerts and Me

- One log-in entry: a mobile or email first, routed by what it is registered as, with a role picker for Player, Team owner, Organiser or referee. Players get a code by WhatsApp or SMS, or by email. The code input autofills (one-time-code, WebOTP where the browser has it). On the mock a labelled demo helper fills the code (questions-log 9).
- Alerts newest first, with unread markers and links. Browser notifications are asked for right after the first Follow, with one line on why (questions-log 12).
- Me: name and verified mobile, my entries with status, receipt and invoice, following with unfollow, withdraw with the refund under the tournament's policy, edit my details and photo, change my mobile with a new code, and the partner hold countdown with "Resend link".

Features: PLAY-025, PLAY-035, PLAY-036, PLAY-037, PLAY-038, PLAY-039, PLAY-040, PLAY-045, PLAY-046, NEW-002, NEW-020, SYS-024 · Status: **verified** (NEW-020 also covers the organiser and owner logins)

![Log in](docs/evidence/PLAY-035/login-390-light.png) ![Alerts](docs/evidence/PLAY-025/list-390-light.png) ![My entries](docs/evidence/PLAY-038/entries-390-light.png)

## 3. Referee

**Purpose.** One phone per court. The referee logs in with the court number and its 4-digit PIN, sees only their own court, and scores the live match by tapping the side that won the rally (L-11, L-12). It keeps working with no signal.

### Log in and court states

- Pick the court and enter its PIN. Wrong PINs lock that court on that device for 1, 5, 15, then 60 minutes; other devices and live sessions are never blocked (D-C34).
- Locked and empty states: the next match not started yet, or nothing scheduled on the court.
- A printable court QR that opens that court's PIN screen.

Features: REF-001, REF-002, NEW-003 · Status: **verified**

![Referee log in](docs/evidence/REF-001/login-390-light.png) ![Waiting for the match](docs/evidence/REF-002/locked-390-light.png) ![Court QR](docs/evidence/NEW-003/print-390-light.png)

### Before the first rally

- A pre-match check: court, category, both sides, format, first server and connection.
- Toss, choice, starting ends and each team's starting server; the starting server again between games.

Features: NEW-023, REF-013 · Status: **verified**

![Pre-match check](docs/evidence/NEW-023/check-390-light.png) ![Match started](docs/evidence/REF-013/started-390-light.png)

### Scoring

- Two half-court tap areas with names and the serving marker, and the big score call. A tap updates serve, server number and call by the official rules.
- Undo names the event it removes, and "Undo to" goes back further, naming every event it removes.
- Time-outs by kind and allowance (standard 2, or 3 for games to 21; medical, referee, equipment) with a clock and a 15-second warning. Conduct penalties: verbal warning, technical warning, technical foul with the point change.
- Change of ends at the end-change point and between games, with a 1-minute clock; the tap areas swap.
- The screen stays on for the whole match (wake lock), with advice when the browser refuses.

Features: REF-003, REF-004, REF-005, REF-006, REF-014, REF-015, REF-016, REF-018, NEW-021, NEW-024 · Status: **verified**

![Scorer](docs/evidence/REF-003/scorer-390-light.png) ![Change of ends](docs/evidence/REF-014/change-ends-390-light.png) ![Penalty](docs/evidence/REF-016/form-390-light.png)

### No signal, and two devices

- With no signal the badge turns to Offline and each rally is saved on the phone and counted. Back online, saved rallies send in order and the screen says Synced. A conflict (the organiser changed the match meanwhile) sets the saved rallies aside.
- After a reload the scorer resumes. Only one device scores a match; "Score on this phone instead" takes over with the court's PIN (D-C35, D-C41).

Features: REF-007, REF-008, REF-012 · Status: **verified**

![Offline](docs/evidence/REF-007/offline-390-light.png) ![Synced](docs/evidence/REF-008/synced-390-light.png) ![Take over with the PIN](docs/evidence/REF-012/takeover-pin-390-light.png)

### Ending a match

- Slide to confirm the result (with a keyboard and screen-reader equivalent). It locks the match and updates standings and bracket. Only organisers can correct it afterwards.
- Retire a side, or a player whose partner plays on, with the reason.
- After confirming, the referee stays on their court and sees the next match. An organiser can open the scorer from Today or match control and returns there on close.

Features: REF-009, REF-010, REF-011, REF-017, NEW-022 · Status: **verified**

![Slide to confirm](docs/evidence/NEW-022/dialog-390-light.png) ![Result locked](docs/evidence/REF-009/final-390-light.png) ![Next match](docs/evidence/REF-010/next-390-light.png)

## 4. Organiser

**Purpose.** FLEXON runs every tournament from here (FLEXON is the only organiser in v1, L-07): the day's court board, match control, creating and running tournaments, entries and money, and setup. Organisers log in with a work email code and must be on the allow-list.

### Log in and navigation

- Work email and a six-digit code, with a switch to the referee login. Unlisted emails get the same answer as listed ones (SEC-06).
- Top bar with the organiser's name; tabs Today, Tournaments, Entries (with the review count), Setup; a side rail on wide screens.

Features: ORG-001, ORG-002 · Status: **verified**

![Organiser log in](docs/evidence/ORG-001/login-390-light.png) ![Navigation, 1440](docs/evidence/ORG-002/nav-1440-light.png)

### Today: the court board

- Day tiles (Played, On court, Next start, Schedule), then every court at once with its state (free, called, warming up, live, awaiting confirm), score or next match, referee and stream.
- "Up next" with one action to start a match on a free court, and "Needs you": walkover available, referee offline, court idle, entry to review, lineup missing at the start of a tie.
- Check-in at the desk; the board shows who has arrived. On wide screens an activity log drawer and a command palette. A read-only full-screen board for a venue screen.

Features: ORG-003, ORG-004, ORG-055, ORG-070, NEW-013, NEW-014, NEW-015, NEW-016, NEW-017, NEW-019 · Status: **verified**

![Court board, 1440](docs/evidence/ORG-004/board-1440-light.png) ![Court board](docs/evidence/NEW-013/board-390-light.png) ![Venue board, 1440](docs/evidence/NEW-019/board-1440-light.png)

### Match control

- Scoreboard, status steps (Scheduled, Live scoring open, Completed locked) and the actions of each status.
- Call to court, start and open scoring, move (new time and court, clash check, lineup window recalculated for league ties, alerts), award a walkover, late-arrival forfeits from the call (game at 10 minutes, match at 15, D-22), extend the call.
- Suspend and resume a live match (rain, light, safety) with score, server and time-outs kept. Correct a completed result with a reason. History of every change.

Features: ORG-005, ORG-006, ORG-007, ORG-008, ORG-009, ORG-010, ORG-066, ORG-075 · Status: **verified**

![Match control, live](docs/evidence/ORG-005/live-390-light.png) ![Move match](docs/evidence/ORG-007/sheet-390-light.png) ![Suspended](docs/evidence/ORG-075/suspended-390-light.png)

### Creating a tournament

- Tournaments list: Live, Upcoming, Past, tiles that show the next step; duplicate a past tournament as a new draft.
- The six-step wizard: type (Singles, Doubles, League), details, photos (cover with a 16:9 crop and up to 12 gallery photos), categories with limits, fees and eligibility (gender, rating ceiling, age group), format (stage, groups, qualifiers, scoring, games, win by 2 or golden point, time-outs, third place, rest between matches), the entry form, then review and Publish.
- The form builder: each field Required, Optional or Not asked; your own questions; entry controls (dates, approval, waitlist, Razorpay, refund policy); a preview of exactly what a player will see.

Features: ORG-011, ORG-012, ORG-013, ORG-014, ORG-015, ORG-016, ORG-017, ORG-018, ORG-019, ORG-020, ORG-021, ORG-060, ORG-068, ORG-072, ORG-077 · Status: **verified**

![Tournaments](docs/evidence/ORG-011/upcoming-390-light.png) ![Form builder](docs/evidence/ORG-017/fields-390-light.png) ![Photos](docs/evidence/ORG-060/photos-390-light.png)

### A tournament's overview and registration

- Header and tabs: Overview, Registration, Players or Teams, Draw, Schedule.
- Overview: six-step progress where only the next step has a button; close and reopen entries; the set-up summary, editable after publishing; publish results, mark completed and record champions; postpone or cancel (alerts to everyone entered, refunds in one step); announcements to entrants and followers; history with filters; CSV export; printable sheets (draw, schedule by court, match scoresheet).
- Registration: open or closed, entries against places, dates, the form (editable after publishing), and the registration-open page with the public link, Copy link and Share on WhatsApp. Photos editable after publishing, with match-day photos after the event.

Features: ORG-022, ORG-023, ORG-024, ORG-025, ORG-026, ORG-027, ORG-057, ORG-061, ORG-062, ORG-069, ORG-073, ORG-074, ORG-076, ORG-078 · Status: **verified**

![Six-step progress](docs/evidence/ORG-023/progress-390-light.png) ![Registration is open](docs/evidence/ORG-061/published-390-light.png) ![Printable scoresheet](docs/evidence/ORG-078/scoresheet-390-light.png)

### Players and teams

- Players tab: entries by category with seed and status; add a desk entry marked paid at the desk; edit an entry (partner, waitlist, withdraw with a refund); pair up players who asked for a partner; waitlist and promotion; withdraw an entry from a category in play; set the seed order (Flexon rating by default, then by hand).
- Teams tab for leagues: teams with owner, mobile and an access switch; add a team; assign an owner with a WhatsApp invite; edit any team and its squad.
- A players directory: find any player, edit their details, see their entries, payments and team.

Features: ORG-028, ORG-029, ORG-030, ORG-031, ORG-032, ORG-033, ORG-034, ORG-035, ORG-036, ORG-064, ORG-067, ORG-071 · Status: **verified**

![Players tab](docs/evidence/ORG-028/md35-390-light.png) ![Teams tab](docs/evidence/ORG-033/teams-390-light.png) ![Players directory](docs/evidence/ORG-064/list-390-light.png)

### Draw, schedule and league

- Draw: groups and qualifiers, generate and generate again, swap two entries, confirm; the knockout bracket from the groups (group winners meet runners-up from another group), editable by hand; a seeded bracket with byes for knockout-only categories.
- Schedule: build from the first match time, match length and courts; move any slot with clash warnings; publish, then Move, Live and Done.
- League: generate ties and their matches, record tie results, the league table, and playoffs from the top four.

Features: ORG-037, ORG-038, ORG-039, ORG-040, ORG-041, ORG-042, ORG-043, ORG-044, ORG-054, ORG-063 · Status: **verified**

![Draw, two groups](docs/evidence/ORG-037/two-groups-390-light.png) ![Knockout](docs/evidence/ORG-040/knockout-390-light.png) ![Published schedule](docs/evidence/ORG-043/published-390-light.png)

### Entries and money

- Money tiles (Collected, Razorpay fees, Refunded) and places taken per category, for a chosen tournament or all.
- To review and Confirmed: approve or reject entries and league team entries (an approved team entrant becomes the team owner); review owners' lineups; batch actions (approve, refund, message several rows).
- Refunds with one tap through Razorpay.

Features: ORG-045, ORG-046, ORG-047, ORG-048, ORG-065, NEW-018 · Status: **verified**

![Entries money](docs/evidence/ORG-045/diwali-390-light.png) ![To review](docs/evidence/ORG-046/review-390-light.png) ![Refunds](docs/evidence/ORG-048/list-390-light.png)

### Setup

- Courts and referees: a referee per court and New PIN (guessable PINs refused, D-C34). Live streams: a YouTube link per court. Login codes: email, WhatsApp and SMS with their cost per code. Payments: the Razorpay account, fee, invoices and refunds summary.
- Enquiries from Builds, Events and Venues, with a "new" flag.

Features: ORG-049, ORG-050, ORG-051, ORG-052, ORG-053, ORG-056 · Status: **verified**

![Courts and referees](docs/evidence/ORG-050/courts-390-light.png) ![Login codes](docs/evidence/ORG-052/logins-390-light.png) ![Enquiries](docs/evidence/ORG-056/list-390-light.png)

## 5. Team owner

**Purpose.** For league teams. The owner logs in with the mobile the organiser registered and a WhatsApp code, and manages only their own team: next tie, lineup, squad, fixtures and table, and the team fee (L-13).

### Log in and access

- Registered mobile and a WhatsApp code; links to the organiser view and the Sports Hub. Top bar "Team owner" with the owner's name; tabs Next tie, Squad, Fixtures, Payments.
- Own team only: access paused by the organiser, or a mobile that is not registered, get a clear state.

Features: OWN-001, OWN-002, OWN-017 · Status: **verified**

![Owner log in](docs/evidence/OWN-001/login-390-light.png) ![Access paused](docs/evidence/OWN-017/paused-390-light.png)

### Next tie and the lineup window

- Both crests, time and court, and a notice when the organiser moved the tie.
- A countdown ring and the window's states: before it opens (30 minutes before the tie), open with time left, closed, missed.
- Your lineup summary with the submitted time, hidden from the other team until the start; after the start both lineups show and the matches link to the match centre.

Features: OWN-003, OWN-004, OWN-005, OWN-006 · Status: **verified**

![Next tie](docs/evidence/OWN-003/next-tie-390-light.png) ![Window open](docs/evidence/OWN-004/open-390-light.png) ![After the start](docs/evidence/OWN-006/started-390-light.png)

### Lineup

- Pick two players for each tie match from the squad, with a counter. A player may play one doubles match plus the mixed doubles.
- Submit, change until the start, locked at the start.

Features: OWN-007, OWN-008, OWN-009 · Status: **verified**

![Pick lineup](docs/evidence/OWN-007/picking-390-light.png) ![Locked](docs/evidence/OWN-009/locked-390-light.png)

### Squad

- Player cards with photo and category, "In lineup" tags and the league's limits. Edit a player (photo, name, plays in Men's or Women's, Remove). Add a player, who is invited on WhatsApp.

Features: OWN-010, OWN-011, OWN-012 · Status: **verified**

![Squad](docs/evidence/OWN-010/squad-390-light.png) ![Add player](docs/evidence/OWN-012/add-390-light.png)

### Fixtures and table

- The season's ties as cards to swipe, and the league table (P, W, L, Pts) with the playoff places marked.

Features: OWN-013, OWN-014 · Status: **verified**

![Fixtures](docs/evidence/OWN-013/fixtures-390-light.png) ![League table](docs/evidence/OWN-014/table-390-light.png)

### Payments

- Team fee payment through the Razorpay flow, with receipts and the GST invoice.

Features: OWN-015, OWN-016 · Status: **verified**

![Fee due](docs/evidence/OWN-015/due-390-light.png) ![Receipt](docs/evidence/OWN-016/receipt-390-light.png)

## 6. Cross-cutting

### Foundation, shell and routes

- Expo (SDK 58), Expo Router, TypeScript strict, NativeWind, react-native-svg, Reanimated: one codebase for the web app now and iOS and Android later (L-02).
- The shell: top bar, bottom tab bar, side rail from 1024 px, multi-column and two-pane layouts (D-02). The theme follows the device, with a remembered switch in Me and Setup (D-03).
- Sessions, roles and route guards: each role view sends a missing or wrong session to its own login and returns after it.
- Static export served by nginx, with `routes.conf` for the dynamic routes and the `/admin` redirect to `/organiser` (C-03). Loading, empty, error and not-found states.

Features: SYS-001, SYS-003, SYS-004, SYS-021, SYS-026, SYS-030, SYS-038 · Status: **built** (route loads, the `/admin` redirect, the theme override and the not-found view are also checked by `e2e/smoke.spec.ts`)

![Scaffold: home](docs/evidence/SYS-scaffold/home-390-light.png) ![Scaffold: Play, 1440](docs/evidence/SYS-scaffold/play-1440-light.png)

### Design system and `/_catalogue`

- The approved look is Original+ (D-17; the law is `docs/design/APPROVED.md`): near-black, court blue `#1F4FD1`, ball yellow `#DDF33B`, live red; Big Shoulders Display for display and scores, Instrument Sans for text, tabular figures for numbers; pills for controls, square tiles; motion only when it carries information (D-19).
- Every visual value is a token in `src/theme/tokens.ts`, grouped by style so another style can be added without touching screens. Screens use semantic classes only.
- The kit (`src/ui/`): buttons, segments, tabs, chips, tags, rows, inputs, option cards, switch, step bar, sheet, toast, code and PIN boxes, court art, the scorer half court, the ball and the icons. Every component is shown in every state at `/_catalogue`, in light and dark.

Features: SYS-002, SYS-005, SYS-006, SYS-007, SYS-008 · Status: **built** (catalogue and comparison with the approved design in `docs/evidence/SYS-kit/`)

![Scoreboard against the approved design](docs/evidence/SYS-kit/compare-scoreboard-390-light.png) ![Tile against the approved design](docs/evidence/SYS-kit/compare-tile-390-light.png)

### Rules engine (official rulebook basis)

- Pure TypeScript engines in `src/lib/` (no I/O, time passed in): scoring by replaying the rally log, standings, draw and knockout, schedule, lineup window, entries, money, rating, format.
- They follow the 2026 USA Pickleball Official Rulebook, Global Pickleball Federation Edition, which the Indian Pickleball Association links as its official rulebook (`docs/rules/rules-analysis.md`). Doubles best of 3 to 11 with side-out scoring, singles one game to 15 with rally scoring, win by 2 (golden point optional), end changes, toss and starting servers, time-outs by target and kind, conduct penalties, retirements and forfeits (D-23). Round-robin tie-breaks in the official order only (D-21); late arrival as the official game and match forfeits (D-22).
- Built from the rules gap list: G-01 to G-08, G-13, G-14, G-16 (D-23); G-10's suspend and resume (D-C24); G-11 and G-12 (D-21); G-18 printable scoresheet and G-22 eligibility (D-26, D-C26).
- Not modelled (rules-analysis section 5 and open questions C-01 to C-11): challenges to the head referee (G-09), notes for formats outside the official options (G-15), best of 5 and the 7-point game in the wizard (G-19), fault and replay reasons (G-20), paddle and apparel check (G-21), line judges (G-23), double elimination (G-24), penalties carried to the next match and ejection (G-25), both sides absent at the call, the adaptive two-bounce allowance, warm-up minutes.
- Where the rulebook is silent the build chose a reading that FLEXON must confirm (open question A-07).

Features: SYS-015, SYS-016, SYS-017, SYS-018, SYS-019, SYS-020, SYS-029, SYS-032, SYS-033, SYS-034, SYS-062, SYS-063 · Status: **built** (unit tests in `src/lib/**`)

### Data contract and mock backend

- Zod schemas in `src/contract/` are the single source of truth; types are `z.infer` (L-05). `src/api/client.ts` holds `apiSpec`: 153 methods in 17 namespaces, each with its input, output, access list and added errors.
- The mock (`src/api/mock/`) runs every call through one edge: latency, network switches, input schema, the clock's own work, the access list, the handler, the output schema (D-C13). It enforces the roles exactly as RLS must (`src/api/mock/__tests__/roles.test.ts`) and the six state machines of `docs/state-machines.md`.
- It keeps the store through the storage interface and shares it between tabs with `BroadcastChannel`, so a referee tab, an organiser tab and a public tab work together in one browser (D-C14). It has the message outbox, alerts, the audit log, Razorpay orders, captures, receipts, GST invoices and refunds, and photo uploads with resize.
- `globalThis.__FLEXON_MOCK__` (`mockControls`) drives it from Playwright or the browser console: `reset`, `flush`, the clock (`freeze`, `set`, `setVenueTime`, `advance`), the ticker, the network (`setLatency`, `setOffline`, `setServerError`, `failNext`), payment outcomes, `session.actAs` and `session.call`, the link tokens, and snapshots. Details: `src/api/mock/README.md`.

Features: SYS-009, SYS-010, SYS-011, SYS-012, SYS-013, SYS-022, SYS-023, SYS-027, SYS-028, SYS-036, SYS-039, SYS-060, SYS-061 · Status: **built**

### Offline scoring

- Every referee tap is written to storage first (IndexedDB on the web, AsyncStorage on native), with a client id and sequence number, then sent in order in batches of up to 200 and acknowledged by `lastSeq`. Nothing is counted twice when the signal returns; a conflict with an organiser change sets saved taps aside (state machine 6).
- Taps are stamped with the backend's clock offset from `system.now`, kept for offline reloads (D-C41). Logout and the end of the referee's day clear what the phone keeps, unless something is unsent (D-C36).

Features: SYS-014, SYS-040 · Status: **built** (the screens are verified by REF-007, REF-008 and REF-012)

### Security posture

- The security review (`docs/security-review.md`) rated the whole **medium risk**: the frontend is in good shape, and the planned backend is not ready for go-live until the "Must do before go-live" list in part 2 is built.
- Fixed in the frontend: capped code requests with no account enumeration, the escalating PIN lockout and weak-PIN rule, a server-issued scorer token bound to the session, read-only private realtime channels, an explicit adapter for every build (the Supabase bundle carries no mock), security headers for nginx (CSP with script hashes, HSTS, nosniff, referrer and permissions policies, no framing), session lengths by role, CSV formula injection, a safe login redirect, upload and queue hardening, and privacy notices with a draft `/privacy` view.
- Role enforcement sweep: the API role matrix runs in the unit suite; the route-by-route sweep of HRD-001 is not run yet.

Features: HRD-001 · Status: **partial** (route sweep not run)

### Installable web app (PWA)

- `scripts/postexport-pwa.mjs` writes the manifest, icons and the service worker after export, with an offline shell; "A new version is ready" applies a waiting service worker (`useAppUpdate()`). Checked by `e2e/smoke.spec.ts` (manifest, service worker, cached shells offline).
- Not built: web push for follows (NEW-011: no push subscription code in `src/` yet) and the install prompt, icon badge and reopen-where-you-were (NEW-012).

Features: SYS-025 · Status: **built** · NEW-011, NEW-012 · Status: **open**

### Accessibility

- Kit rules (CLAUDE.md rule 10, APPROVED.md rule 8): touch targets at least 44 px, a role and label on every control, visible focus, announced errors, 4.5:1 text contrast and 3:1 control outlines in both themes, reduced motion respected. Slide to confirm has a keyboard and screen-reader equivalent (NEW-022).
- Not run yet: the axe scan of the key views in light and dark, and the keyboard-only walk of SYS-031.

Features: SYS-031 · Status: **partial** (axe scan and keyboard walk not run)

### Performance

Measured on the mock build `dist-final/` (28 Nov 2026, 10:37) with `ls -la` and gzip:

| What | Uncompressed | Gzip |
|---|---|---|
| All JavaScript (56 files in `_expo/static/js/web/`) | 4.3 MB | 1.04 MB |
| JavaScript the home page loads (5 files) | 3.73 MB | 888 KB |
| Largest file, `__common-*.js` | 2.29 MB | 518 KB |
| JavaScript the home page loads, Supabase build `dist-final-supabase-check/` | 3.49 MB | 816 KB |

The HRD-002 budget asks for at most about 0.62 MiB of JavaScript and 1.2 MiB in all on first load, within 3 seconds on a throttled mid-range phone. The bundle is above that budget today. First-load time, live-update cost and tap-to-call time are **to be measured**.

Features: HRD-002, HRD-003 · Status: **open** (budget not run; native readiness check not run)

### Not started

- The matchday simulation, six journeys across roles in one run: MD-001 to MD-006 (phase 9).
- Every view checked at four sizes (HRD-004): the evidence covers three (390, 768, 1440); the fourth (360) waits for FLEXON (A-14).
- Passkeys for organisers and owners (NEW-029): proposed, needs a decision (A-10).

Features: MD-001, MD-002, MD-003, MD-004, MD-005, MD-006, HRD-004, NEW-029 · Status: **open**

---

# Part 2. For the backend engineer

`README.md` is the detailed engineer's guide. This part is the map.

## How to run it

From this folder, with Node 22 (`.nvmrc`). Playwright 1.63.0 needs its own Chromium: on a new machine run `npx playwright install chromium` once.

```bash
npm ci                                       # exact versions
npm run web                                  # dev server on the mock adapter
npm run verify                               # typecheck, lint, unit tests, web export: VERIFY PASS or FAIL
EXPO_PUBLIC_API_ADAPTER=mock npm run build:web
npm run serve                                # dist/ on http://127.0.0.1:4321 with the nginx URL rules
npm run e2e                                  # Playwright at 390x844, 768x1024, 1440x900 (mock build only)
```

```powershell
npm ci; npm run web
npm run typecheck; if ($?) { npm run lint }; if ($?) { npm test }; if ($?) { $env:EXPO_PUBLIC_API_ADAPTER = "mock"; npm run build:web }
npm run serve
npm run e2e
```

Demo logins on the mock (`src/api/mock/README.md`): organiser `ops@flexonventures.in`; player and owner Aarav Sen `+91 98300 12345` (owner of Salt Lake Smashers) or Kabir Mehta `+91 98300 22211` (owner of New Town Dinks), or any new mobile; referee Court 1 to 4. A labelled demo helper fills the code or PIN. It never exists on the Supabase adapter.

To study the mock: open three tabs (organiser on Today, referee on a court, a visitor on the match centre) and drive it from the console with `globalThis.__FLEXON_MOCK__`, for example `network.setOffline(true)` on the referee tab, `clock.advance(600000)` to pass the 10-minute forfeit, or `payments.setNextOutcome('failed')` before paying.

D-27 (questions-log 25) adds a "Demo" dock with one-tap role logins and the review build as a private claude.ai artifact. The dock is not in `src/` yet.

## How the frontend talks to the backend

| Piece | Where | What the backend must match |
|---|---|---|
| ApiClient | `src/api/client.ts` (`apiSpec`) | Every method takes one input and resolves to `Result<T>`: `{ ok: true, data }` or `{ ok: false, error }`, never a throw for a failure it can name. `error.code` is one of 34 codes in `src/contract/errors.ts`, with `field` and `params`. |
| Adapters | `src/api/index.ts` | `EXPO_PUBLIC_API_ADAPTER` (`mock` or `supabase`), required for `build:web`; the Supabase bundle holds no mock (SEC-07, SEC-08). |
| Contract | `src/contract/**` (Zod) | Parse every input in the RPC or Edge Function, and every answer with the method's output schema in the adapter. |
| Hooks | `src/api/hooks/` | `useApiQuery`, `useApiInfiniteQuery`, `useApiMutation` over TanStack Query, keys `[namespace, method, input]`; a write refetches the namespaces it can change (D-C15). `useRallyQueue` for the scorer, `useSession`. |
| Realtime | `api.realtime.subscribe(channel, handler, onError)`, `onStatus` | 6 channel families (`match:`, `court:`, `tournament:`, `alerts:`, `team:`, `organiser:`). Every payload is checked against `channelEventSchemas`. Every channel private, clients listen only, events sent server-side (SEC-05). |
| Storage | `src/storage/` | IndexedDB on the web, AsyncStorage on native, memory in tests. Holds the session copy (no tokens), the rally queue and the court cache. |
| Media | `src/api/media/` | Photos resized on the device, then `media.upload`; the server re-checks and re-encodes. |

## What to build

The plan is written in the stub: every method of `src/api/supabase/**` throws `NotImplemented` today and carries a comment naming its tables, RPC or Edge Function, access rule and realtime channel. `docs/api-contract.md` prints them all (regenerate with `npm run docs:api`). `docs/supabase-schema.sql` is the draft: 42 tables, 51 RLS policy drafts, 11 helper functions (`is_organiser`, `owns_team`, `referee_court`, ...), append-only `match_events` and `audit_log`, storage buckets, and 24 `TODO(engineer):` notes.

Build order that unblocks views soonest (README step 6): `system.now` and `auth`; public reads with realtime; `scoring` and `organiser`; `entries` and `payments`; then the rest.

| Stub file | Methods | Edge Functions named in the stub | Main tables |
|---|---|---|---|
| `auth.ts` | 8 | `request-code`, `verify-code`, `referee-login` | `users`, `organisers`, `code_requests`, `court_pins`, `court_pin_attempts`, `referee_sessions` |
| `setup.ts` | 11 | `set-court-pin` | `courts`, `court_pins`, `settings`, `organisers` |
| `scoring.ts` | 7 | `claim-scorer`, `submit-score`, `confirm-result`, `describe-undo` | `match_events`, `scorer_locks`, `referee_presence` |
| `matches.ts` | 16 | `move-match`, `award-walkover`, `award-forfeit`, `correct-result`, `match-feed`, `match-stats` | `matches`, `match_corrections`, `audit_log` |
| `organiser.ts` | 2 | `day-board` | views over `matches`, `courts`, `referee_presence` |
| `tournaments.ts` | 14 | `announce` | `tournaments`, `categories`, `registration_forms`, `tournament_photos`, `champions` |
| `entries.ts` | 16 | `create-entry`, `resend-partner-link` | `entries`, `entry_players`, `partner_invites` |
| `payments.ts` | 14 | `create-order`, `razorpay-webhook`, `process-refund`, `refund-quote`, `gst-invoice`; `verify-payment` is named in the README (Razorpay section), not yet in the stub | `orders`, `payments`, `refunds`, `razorpay_events` |
| `teams.ts` | 23 | `generate-ties`, `generate-playoffs`, `league-table`, `submit-lineup` | `teams`, `squad_members`, `ties`, `lineups`, `league_settings` |
| `draw.ts` | 9 | `generate-draw`, `swap-draw`, `set-knockout-side` | `draws` |
| `schedule.ts` | 4 | `build-schedule`, `move-slot` | `schedule_drafts`, `matches` |
| `players.ts` | 11 | `request-mobile-change`, `confirm-mobile-change`, `change-mobile` | `players`, `player_contacts` |
| `alerts.ts` | 10 | `notify` (into `outbox`, then a sender) | `alerts`, `follows`, `push_subscriptions`, `outbox` |
| `media.ts` | 3 | `media-upload` | `media`; buckets `tournament-media`, `squad-photos`, `entry-photos` |
| `enquiries.ts` | 3 | `create-enquiry` | `enquiries` |
| `audit.ts`, `system.ts`, `realtime.ts` | 1 each | none | `audit_log`; `settings` (venue clock) |

The four Edge Function groups that carry the most trust:

- **Login codes.** `request-code` and `verify-code`: Supabase Auth OTP by SMS, WhatsApp or email, with `CODE_POLICY` (6 digits, 5 minutes, 5 attempts, 3 resends 30 seconds apart) and the SEC-01 caps per destination and per IP. Owners are checked against `teams.owner_mobile` and `is_access_on`, organisers against the allow-list, with the same answer for unlisted ones.
- **Court PIN.** `referee-login` compares the bcrypt hash in `court_pins`, counts failures per court and device in `court_pin_attempts` with the escalating lock, and gives a session limited to the court until venue midnight. `set-court-pin` refuses guessable PINs and ends the court's sessions at once (D-C16, D-C34).
- **Razorpay.** `create-order` takes the amount from the database; `verify-payment` checks the HMAC and only reports; `razorpay-webhook` verifies the signature over the raw body, is idempotent on the event id, and is the only place an entry becomes paid; `process-refund` uses the refund id as the idempotency key (state machine 5).
- **Notifications.** `notify` writes transactional messages (receipt, invoice, confirmations, partner link, invites, refund, court PIN) to `outbox`, and a sender delivers them by WhatsApp, SMS or email. Alerts (schedule, score, follows) are in-site and browser push only, never WhatsApp (C-22). `announce` writes alerts and sends push to `push_subscriptions`.

Also read: `docs/state-machines.md` (tournament, match, entry, lineup window, payment, offline rally queue), `docs/diagrams/architecture.md` and `docs/diagrams/data-model.md`.

## Must do before go-live

From `docs/security-review.md`. Each item points to the finding with the detail.

**Logins**
- [ ] 1. Caps on code requests and verifies per destination and per IP, a failure lock per destination, a bot challenge after repeated requests (SEC-01).
- [ ] 2. UUID v4 for code request, entry, payment and media ids; link tokens of 128 bits or more, single use, expiring, stored hashed; links never verify a mobile (SEC-18).
- [ ] 3. The organiser login answers listed and unlisted emails alike (SEC-06).
- [ ] 4. 1-hour access tokens with refresh rotation and reuse detection, an organiser idle timeout, a fresh code before `changeMobile`, `processRefund`, `addOrganiser` and `removeOrganiser`, "Log out everywhere"; notify the old number on a mobile change (SEC-11, SEC-17).

**Referee court PIN**
- [ ] 5. Escalating lockout per court and device or IP, organiser alerts, no effect on live sessions, an organiser "Unlock court" (SEC-02, SEC-03).
- [ ] 6. PINs hashed with bcrypt in pgcrypto; trivial PINs refused; `court_pins` readable by no role; never a PIN in `audit_log` or a kept message body.
- [ ] 7. A new PIN ends the court's referee sessions at once (D-C16).
- [ ] 8. The scorer lock bound to the session, not the client's device id; no raw device ids broadcast (SEC-04).

**Roles and data**
- [ ] 9. RLS on every table, matching `apiSpec` access and each method's row rule; the role-matrix suite run against staging (SEC-26).
- [ ] 10. Every input re-validated with the same Zod schemas in Edge Functions and RPCs; every answer parsed with its output schema in the adapter.
- [ ] 11. Mobiles and emails only to organisers (and owners for their own squad, if confirmed); never in public views, public channel payloads or push text.

**Realtime**
- [ ] 12. Private channels only; `realtime.messages` RLS gives select by topic and no client insert; events sent server-side (SEC-05).

**Payments**
- [ ] 13. `create-order` takes the amount from the database, never the request.
- [ ] 14. `verify-payment`: HMAC-SHA256 of `order_id|payment_id`, compared in constant time; it only reports.
- [ ] 15. `razorpay-webhook`: signature over the raw body; order, amount and currency checked; idempotent on the event id and unique on `gateway_payment_id`; the only place an entry is marked paid.
- [ ] 16. Refunds: policy amount and what is left checked on the server; refund id as the Razorpay idempotency key; the webhook sets `processed`.
- [ ] 17. Keys in Edge Function secrets only; only the publishable Supabase key and the Razorpay key id reach the browser (SEC-24 adds the three verify fields to `PayInput`).

**Uploads, messages and enquiries**
- [ ] 18. Server-side sniff, decode and re-encode (strips EXIF and GPS), 8 MB limit, generated names, `nosniff`, private entry photos behind signed URLs (SEC-13).
- [ ] 19. Rate limits on `notify` and `create-enquiry`, and a bot check on enquiries (SEC-14, SEC-15).

**Offline rally queue**
- [ ] 20. Rules replay per event, idempotency unique on `(match_id, client_id)`, the `clientId` prefix bound to the lock's session, no decision on the device's time (SEC-20).

**Privacy (verify with counsel)**
- [ ] 21. Notice and consent text, purpose per field, retention and a deletion job, export and deletion requests, a grievance contact, guardian consent under 18 (SEC-12, DPDP Act 2023).

**Deploy**
- [ ] 22. nginx serves the frontend's `security-headers.conf` with the real Supabase URL (SEC-09), and the live build uses `EXPO_PUBLIC_API_ADAPTER=supabase` (SEC-07).

## Third-party accounts

Every account in Flexon Ventures' name, on a shared Flexon email, with the engineer invited as a member (proposal §14, §20). Costs only as the proposal states them in §18. Detail and set-up steps: `docs/third-party-accounts.md`.

| # | Account | For | Cost (proposal §18) |
|---|---|---|---|
| 1 | Domain registrar | The one domain | Registrar price, yearly |
| 2 | Hostinger VPS | nginx serving the static export (L-03) | Not in §18 |
| 3 | GitHub | Code and CI in Flexon's account | Not in §18 |
| 4 | Supabase (plus a staging project) | Database, Auth, Realtime, Storage, Edge Functions | Plan based, monthly |
| 5 | Razorpay (KYC, GSTIN) | Entry and team fees, invoices, refunds | 2% + GST per payment |
| 6 | Email sending | Login codes, receipts, invoices | Email codes: free tier |
| 7 | WhatsApp Business API, Meta business verification | Player and owner codes, transactional messages | About ₹0.12 per code; Meta verification |
| 8 | SMS provider, DLT registration | Player SMS codes (off by default) | ₹0.15 to ₹0.25 per code; DLT registration |
| 9 | YouTube channel with live streaming | One stream per court | Free; venue kit at cost |
| 10 | Google Fonts | Fonts, bundled at build time | No account |
| 11 | Let's Encrypt | HTTPS | Not in §18 (no charge) |
| 12 | Web push keys (VAPID) | Browser notifications | No account |

## Questions for the engineer

Each question gives what the frontend assumes today. Write the answer on the line, then add a row to `docs/decisions.md` where it decides something.

**Architecture**

1. Is Supabase the backend (L-06): Postgres with RLS, Auth, Realtime, Storage and Edge Functions? \
   *Frontend assumes:* yes; the stub and the schema draft are written for it. \
   Engineer's answer: ______________________________________________

2. Which writes become RPCs and which Edge Functions? \
   *Frontend assumes:* reads through PostgREST and views under RLS; transactions as security-definer RPCs that check the role and write `audit_log`; anything with a secret, a provider call or rules maths as an Edge Function, as each stub comment says. \
   Engineer's answer: ______________________________________________

3. How do the `src/lib` engines run in Edge Functions on Deno (open question D-11)? \
   *Frontend assumes:* imported through an import map or bundled per function; the rules are never written a second time. \
   Engineer's answer: ______________________________________________

4. Referee sessions: a custom-signed JWT with a `court` claim, or an anonymous sign-in plus a `referee_sessions` row (D-01)? \
   *Frontend assumes:* either; a new PIN ends the court's sessions at once (D-C16); the session ends at venue midnight. \
   Engineer's answer: ______________________________________________

5. How does RLS know the role a person is acting in (D-10)? \
   *Frontend assumes:* `auth.switchRole` sets `users.active_role`, copied into the JWT by a Custom Access Token hook (D-C14). \
   Engineer's answer: ______________________________________________

6. An organiser is added by email before their first login, but `OrganiserAccount.userId` is required (D-07). Create the auth user with the admin API, or make `userId` nullable? \
   *Frontend assumes:* no preference; the contract has `userId` required today. \
   Engineer's answer: ______________________________________________

7. A public league team entry exists before its `teams` row (D-08), and owner alerts may go to a mobile with no account yet (D-09). How are they stored? \
   *Frontend assumes:* `entries.team_name` holds the entry until `decide_entries` creates the team; owner alerts follow the registered mobile (D-C30). \
   Engineer's answer: ______________________________________________

8. One `settings` table with a `venue` key, or `app_settings` for the clock (D-13)? \
   *Frontend assumes:* one `settings` table. \
   Engineer's answer: ______________________________________________

**Scale**

9. What load must one match day carry: viewers at once, courts, matches, rallies per minute? \
   *Frontend assumes:* the seed's one venue with 4 courts. No source gives a load figure. \
   Engineer's answer: ______________________________________________

10. Which Supabase plan fits that load (Realtime connections and messages, database size, Edge Function calls, storage for photos)? \
    *Frontend assumes:* not decided; proposal §18 says "plan based, monthly". \
    Engineer's answer: ______________________________________________

**Realtime**

11. Alerts: Postgres changes on `alerts`, or a broadcast on the private `alerts:{userId}` channel (D-05)? \
    *Frontend assumes:* either; both are drafted in the schema. \
    Engineer's answer: ______________________________________________

12. The referee heartbeat: an Edge Function that upserts `referee_presence` and sends `organiser:today` `referee`, since clients may not insert on `realtime.messages` (D-04)? \
    *Frontend assumes:* yes, `scoring.heartbeat` as a function call. \
    Engineer's answer: ______________________________________________

13. Every channel private, clients listen only, events sent by the database or Edge Functions (SEC-05). Confirm, and say how triggers broadcast score events. \
    *Frontend assumes:* score events patch the cache directly; everything else makes the hooks refetch. \
    Engineer's answer: ______________________________________________

14. After a reconnect, does the backend replay missed events, or does the client refetch? \
    *Frontend assumes:* the client refetches; `onStatus` maps the socket to `connected`, `reconnecting`, `offline`. \
    Engineer's answer: ______________________________________________

**Offline sync**

15. `submit-score`: replay every event through the engine, idempotent on `(match_id, client_id)`, `sequence_gap` on a gap, at most 200 events a batch. Confirm. \
    *Frontend assumes:* exactly this (state machine 6). \
    Engineer's answer: ______________________________________________

16. When is a scorer lock released (B-08)? \
    *Frontend assumes:* when the scorer is closed, after 60 seconds with no contact from the device, or on an organiser takeover (logged `scorer_takeover`); the lock is bound to the server session (SEC-04). \
    Engineer's answer: ______________________________________________

17. A correction that changes a knockout winner after the next round was played (B-10): flag the later match, or clear results downstream? \
    *Frontend assumes:* the state machine flags it for the organiser; the draw engine clears downstream (D-E06). One must be picked. \
    Engineer's answer: ______________________________________________

18. `system.now`: does the server give its own time, and is it accurate enough for tap stamps (D-C41)? \
    *Frontend assumes:* yes; the queue keeps the offset and never stamps a tap before the last event. \
    Engineer's answer: ______________________________________________

**Payments**

19. How does the browser get the Razorpay key id (D-02)? \
    *Frontend assumes:* `EXPO_PUBLIC_RAZORPAY_KEY_ID` at build time, or returned with the order (a contract change); `PayInput` gains the three Razorpay verify fields (SEC-24). \
    Engineer's answer: ______________________________________________

20. Which webhook events does `razorpay-webhook` handle, and how is a failed or late capture shown? \
    *Frontend assumes:* payment, order and refund events; the mock models `captured`, `failed` and `pending` outcomes. \
    Engineer's answer: ______________________________________________

21. Receipt and GST invoice numbering: format and series per financial year (D-12)? \
    *Frontend assumes:* database sequences; the format is agreed with FLEXON's accountant. \
    Engineer's answer: ______________________________________________

22. A refund that fails at Razorpay: retried by whom, and shown where? \
    *Frontend assumes:* the refund shows as failed to the organiser (the mock's `setNextRefundOutcome('failed')`). \
    Engineer's answer: ______________________________________________

**Notifications**

23. WhatsApp: Meta's Cloud API directly or a business solution provider? Supabase Auth's WhatsApp channel, or the Send SMS hook? \
    *Frontend assumes:* not chosen; templates are needed for the code and for each message kind. \
    Engineer's answer: ______________________________________________

24. SMS: which DLT-registered provider, and through which hook? \
    *Frontend assumes:* not chosen; SMS stays off until DLT is done (C-21). \
    Engineer's answer: ______________________________________________

25. Email: which provider for Supabase Auth SMTP and the outbox? \
    *Frontend assumes:* not chosen. \
    Engineer's answer: ______________________________________________

26. How does the outbox sender run (a queue, a scheduled function, a trigger), and how are failures retried? \
    *Frontend assumes:* `notify` inserts into `outbox` and "a worker sends"; nothing more is specified. \
    Engineer's answer: ______________________________________________

27. Web push: who sends it, and is the VAPID public key a build variable (D-03)? \
    *Frontend assumes:* `EXPO_PUBLIC_VAPID_PUBLIC_KEY` at build time. The frontend's push subscription (NEW-011) is not built yet. \
    Engineer's answer: ______________________________________________

**Storage**

28. `tournament-media`: public bucket, or private with signed URLs, given draft photos before publishing (D-06)? \
    *Frontend assumes:* public, with unguessable media ids in the paths. \
    Engineer's answer: ______________________________________________

29. Which image library re-encodes uploads in `media-upload` on Deno? \
    *Frontend assumes:* not chosen; the device already resizes (longest edge 1024 px for entry and squad photos, WebP at 0.85). \
    Engineer's answer: ______________________________________________

**Hosting**

30. Hostinger VPS with nginx serving the static export (L-03), deployed by GitHub Actions. Confirm, and name the region. \
    *Frontend assumes:* yes; the README has the nginx block and the deploy steps. \
    Engineer's answer: ______________________________________________

31. Staging, backups and restore: a second Supabase project for staging and daily backups with one tried restore (proposal §14). What does the chosen plan include? \
    *Frontend assumes:* both are needed before go-live. \
    Engineer's answer: ______________________________________________

32. The CSP: run `Content-Security-Policy-Report-Only` first, then enforce? \
    *Frontend assumes:* yes. \
    Engineer's answer: ______________________________________________

**Costs**

33. What will the stack cost per month at the load of question 9 (Supabase, VPS, WhatsApp, SMS, email)? \
    *Frontend assumes:* only the §18 figures: about ₹0.12 per WhatsApp code, ₹0.15 to ₹0.25 per SMS code, email free tier, 2% + GST per payment. \
    Engineer's answer: ______________________________________________

**Timelines**

34. How long for each part, in the README's order (auth and reads, scoring, entries and payments, the rest)? \
    *Frontend assumes:* no estimate yet. \
    Engineer's answer: ______________________________________________

35. When are staging, the matchday test on the live stack (proposal §14) and go-live? \
    *Frontend assumes:* not set. \
    Engineer's answer: ______________________________________________

36. Which items of the must-do list are in the first release, and which (if any) can wait with a decision row? \
    *Frontend assumes:* all 22 before go-live. \
    Engineer's answer: ______________________________________________

## Engineer approval checklist

- [ ] Ran `npm ci` and `npm run verify` (VERIFY PASS).
- [ ] Built with `EXPO_PUBLIC_API_ADAPTER=mock`, served it, and studied every view as every role.
- [ ] Studied the mock backend: `src/api/mock/README.md`, `core.ts` (the edge), the handlers, and `mockControls` in the browser console.
- [ ] Ran the end-to-end suite (`npm run e2e`) at the three sizes.
- [ ] Read `docs/api-contract.md` and the role matrix; ran `src/api/mock/__tests__/roles.test.ts`.
- [ ] Reviewed `docs/supabase-schema.sql` and resolved or answered each `TODO(engineer):`.
- [ ] Reviewed `docs/state-machines.md` and confirmed the backend keeps all six.
- [ ] Confirmed the login code Edge Functions (`request-code`, `verify-code`).
- [ ] Confirmed the court PIN Edge Functions (`referee-login`, `set-court-pin`).
- [ ] Confirmed the scoring Edge Functions (`claim-scorer`, `submit-score`, `confirm-result`).
- [ ] Confirmed the Razorpay Edge Functions (`create-order`, `verify-payment`, `razorpay-webhook`, `process-refund`).
- [ ] Confirmed the notification path (`notify`, the outbox sender, `announce`, web push).
- [ ] Confirmed `media-upload` and the three storage buckets.
- [ ] Accepted the "Must do before go-live" list, or recorded each exception as a decision row.
- [ ] Checked the third-party account list and who opens each.
- [ ] Answered every question above.
- [ ] Built a Supabase bundle (`EXPO_PUBLIC_API_ADAPTER=supabase npm run build:web`) and saw no demo helper.

Engineer: ______________________ Signature: ______________________ Date: ____________

---

# Part 3. Founder questionnaire (draft for the engineer to expand)

What FLEXON's founder must approve or supply before launch. Each item gives the default the build uses now. The engineer expands this into the founder demo below, shows each journey, and records the answers. Ids in brackets point to `docs/open-questions.md`.

## Rules and formats

1. **Default formats** (L-10, D-20). *Default:* doubles best of 3 games to 11 with side-out scoring; singles one game to 15 with rally scoring; win by 2; editable per category. \
   Answer: ______________________________________________
2. **Flexon rating formula** (A-01). *Default:* each side moves by K × (share of games won − share expected), K = 0.10, spread 1.00, both partners move the same, clamped to 2.00 to 6.00, walkovers change nothing. \
   Answer: ______________________________________________
3. **New players unrated until 5 matches** (D-28, supersedes A-02). *Default:* calculated from the first match, shown as "Not rated yet" until 5; unrated players are unseeded. Confirm. \
   Answer: ______________________________________________
4. **Gender of a new player** when none is given (A-03). *Default:* the mock sets M at first login until the player edits Me; desk entries take it from the category. \
   Answer: ______________________________________________
5. **League tie result and draw** (A-05). *Default:* won on more matches, then games, then points; level on all three is a draw worth 1 table point. \
   Answer: ______________________________________________
6. **Lineup limits** (A-06). *Default:* one doubles or singles match plus the mixed doubles; mixed is one man and one woman; a missing lineup at the start is flagged, never an automatic forfeit. \
   Answer: ______________________________________________
7. **Rules readings where the rulebook is silent** (A-07). *Default:* a second verbal warning counts as a technical warning; retirement at 10–10 gives 12–10; under side-out scoring a golden point is won only on serve; a time-out before the first rally is accepted. \
   Answer: ______________________________________________
8. **Knockout shapes and third place** (A-08). *Default:* 4 groups top 2 give quarter-finals A1 v B2, C1 v D2, B1 v A2, D1 v C2; 2 groups give semi-finals; 1 group's top 2 play a final; no third-place match unless the category asks. \
   Answer: ______________________________________________
9. **Match-day defaults** (B-03 to B-07, B-09). *Default:* entries read as closed at the closing time but the organiser still presses Close entries; lineups show to both teams only when both are locked; a rejected lineup not replaced stands; moving one match of a tie moves the tie; a live match can change court and take a forfeit; an invited partner cannot decline (the 48-hour hold runs out). \
   Answer: ______________________________________________
10. **Rules not modelled** (C-01 to C-11): challenges, best of 5, fault reasons, paddle checks, line judges, double elimination, carried penalties. *Default:* none built. Which, if any, are needed? \
    Answer: ______________________________________________

## Money and refunds

11. **Entry and team fees** for the first real tournaments. *Default:* the seed's demo fees only (for example ₹1,400 in the Diwali Doubles Bash). \
    Answer: ______________________________________________
12. **Refund policies offered** (`until_close`, `organiser_decides`, `none`) and the default for new tournaments. \
    *Default:* the organiser picks one per tournament in the form builder.
    Answer: ______________________________________________
13. **Gateway fee and refunds after closing** (A-04). *Default:* the fee estimate is 2% plus 18% GST on the fee, each rounded half a paisa up; under "until entries close" nothing is refunded by rule after the closing time. \
    Answer: ______________________________________________
14. **Waitlist payment and places** (B-01, B-02). *Default:* no payment on joining the waitlist, a promoted entry pays then; a place is held once the fee is captured. \
    Answer: ______________________________________________
15. **GSTIN and invoice numbering** (A-11, D-12). *Default:* the invoice prints "To be added"; numbering agreed with FLEXON's accountant. \
    GSTIN: ______________________ Numbering: ______________________
16. **Razorpay account** in Flexon Ventures' name with KYC, settlement bank account, test then live mode. \
    Answer: ______________________________________________

## Messaging channels and costs

17. **Login code channels.** *Default:* email and WhatsApp on, SMS off until DLT registration (C-21). Costs from proposal §18: about ₹0.12 per WhatsApp code, ₹0.15 to ₹0.25 per SMS code, email codes on a free tier. \
    Answer: ______________________________________________
18. **Transactional messages by WhatsApp** (receipt, invoice, entry confirmation, partner link, owner and player invites, refund, court PIN; C-22). *Default:* yes; alerts stay in-site and browser only. §18 gives no price for these messages. \
    Answer: ______________________________________________
19. **Meta business verification and DLT registration**: who at FLEXON does them, and by when? \
    Answer: ______________________________________________

## Branding and photos

20. **Photos for Builds, Events and Venues.** *Default:* placeholder tiles "Photo from Flexon's projects". \
    Answer: ______________________________________________
21. **Tournament cover and gallery photos** for the first tournaments. *Default:* court art when no cover is set. \
    Answer: ______________________________________________
22. **Photo sizes** (A-09). *Default:* entry and squad photos longest edge 1024 px, WebP at 0.85; covers 1600 px; gallery 2048 px. \
    Answer: ______________________________________________
23. **Icon and name.** *Default:* the web app is named FLEXON, with a ball-yellow pickleball icon drawn by `scripts/generate-pwa-icons.mjs`. \
    Answer: ______________________________________________

## Contact details

24. **FLEXON's WhatsApp and phone number** for the call and WhatsApp buttons beside the enquiry form (A-13, questions-log 24). *Default:* hidden (`contactMobile: null`). **Pending from Ishan.** \
    Number: ______________________________________________
25. **Who reads enquiries** (A-12). *Default:* listed for organisers in Setup with a "new" flag; no email is sent to FLEXON when one arrives. \
    Answer: ______________________________________________
26. **Organiser emails** on the allow-list (audit question 34). *Default:* the demo organiser `ops@flexonventures.in` only. \
    Emails: ______________________________________________

## Legal and privacy

27. **Privacy notice (DPDP Act 2023)** (SEC-12). *Default:* a one-line notice at log in, entry and enquiry, and a draft `/privacy` view marked for legal review, with retention "to be confirmed by Flexon" and a contact placeholder. **Needs counsel.** \
    Answer: ______________________________________________
28. **Consent, retention and deletion**: consent ticks, how long each kind of data is kept, how a person asks for export or deletion, the grievance contact, guardian consent for players under 18. \
    Answer: ______________________________________________
29. **Terms, rules acceptance and refund policy text** shown at entry step 5. \
    Answer: ______________________________________________
30. **Who sees mobiles.** *Default:* organisers, and team owners for their own squad (SEC-26 notes this differs from the brief, which says organisers only). \
    Answer: ______________________________________________

## Launch plan

31. **Domain** for the web app. \
    Answer: ______________________________________________
32. **First tournament**: name, dates, venue, courts, categories, format. \
    Answer: ______________________________________________
33. **Courts, referees and streams**: the number of courts, a referee per court, a YouTube live stream per court (the venue kit is FLEXON's). \
    Answer: ______________________________________________
34. **Matchday test on the live stack** before the first event (proposal §14): date and who takes part. \
    Answer: ______________________________________________
35. **Screen sizes** (A-14). *Default:* 390, 768 and 1440 px checked; the proposal says four sizes. \
    Answer: ______________________________________________
36. **Later items**: passkeys (A-10), Hindi or Bengali text (questions-log 10), iOS and Android builds (L-02). \
    Answer: ______________________________________________

## Builds, Events and Venues content

37. **Copy for each information view** (A-12). *Default:* the build's own copy in `src/copy/eco.ts`. \
    Answer: ______________________________________________
38. **Services listed per pillar**, and whether an enquiry should go to a different person per pillar. \
    Answer: ______________________________________________

## Founder demo (outline for the engineer to build)

Run it on the mock build, with three browser windows side by side (visitor, organiser, referee) and a phone for the referee if possible. After each journey, ask the questions listed and write the answers above.

1. **The front door.** FLEXON home, the four pillars, an enquiry from Venues. Ask 20, 24, 25, 37, 38.
2. **A visitor on match day.** Play home, On court now, a live match centre with the stream, the rules guide, a player profile. Ask 1, 3, 23.
3. **A player enters.** Diwali Doubles Bash: category, details, code, partner, pay by UPI, ticket, receipt and invoice; the partner confirms from the link; withdraw and see the refund. Ask 11 to 16, 27 to 29.
4. **The organiser creates a tournament.** The wizard with photos, categories, format and the form builder; publish; the registration link. Ask 8, 10, 12, 21, 32.
5. **The organiser runs the entries.** Review and approve, the waitlist, pairing partner requests, the draw, the schedule. Ask 9, 14.
6. **Match day.** Today's court board; call a match; the referee logs in with the PIN, runs the pre-match check and scores; offline and back online; a time-out and a penalty; slide to confirm; standings and bracket update; the organiser corrects a result. Ask 5 to 7, 33, 34.
7. **A league tie.** The owner logs in, the window opens, picks and submits the lineup, the tie starts and both lineups show, the table updates, the team fee is paid. Ask 5, 6.
8. **Money and setup.** Entries money tiles, a refund, Setup: courts and PINs, streams, login codes and their cost, payments. Ask 13, 15 to 19, 26.
9. **Close.** What is open (part 1), the launch plan, and the legal items. Ask 30, 31, 35, 36.

---

# Appendix A. Feature index

Every feature of `docs/feature_list.json` with its status as defined in the status key. "Evidence" is the folder under `docs/evidence/`.

<!-- appendix:features:start -->

Totals: Built 40, Verified 191, Partial 3, Open 12 (246 features).

| Id | Feature | Status | Evidence |
|---|---|---|---|
| SYS-001 | Project scaffold: Expo Router, TypeScript strict, NativeWind, Reanimated… | Built (unit tests) | none |
| SYS-002 | Design tokens and fonts: colours light and dark, type scale, spacing… | Built (unit tests) | none |
| SYS-003 | Theme: follow the device, with a remembered toggle in Me and Setup | Built (unit tests) | none |
| SYS-004 | Shell and responsive layout: top bar, bottom tab bar, side rail and… | Built (unit tests) | none |
| SYS-005 | Base components: buttons, segments, tabs, chips, tags, rows, facts, notes… | Built (unit tests) | none |
| SYS-006 | Bottom sheet and toast | Built (unit tests) | none |
| SYS-007 | Code input: six-digit code and four-digit PIN boxes | Built (unit tests) | none |
| SYS-008 | Court art, scorer half court, ball and the 26 icons as SVG components | Built (unit tests) | none |
| SYS-009 | Contract: Zod schemas for every entity in src/contract | Built (unit tests) | none |
| SYS-010 | Typed API client interface with an adapter switch | Built (unit tests) | none |
| SYS-011 | Mock adapter: in-memory store seeded with the Kolkata dataset on a rolling… | Built (unit tests) | none |
| SYS-012 | Realtime subscribe() with a live-score ticker in the mock | Built (unit tests) | none |
| SYS-013 | Supabase adapter stub with every method signed and documented | Built (unit tests) | none |
| SYS-014 | Storage interface: IndexedDB on web, AsyncStorage on native | Built (unit tests) | none |
| SYS-015 | Scoring engine: pure replay of a rally log, score call string, golden tests | Built (unit tests) | none |
| SYS-016 | Standings calculator: points per win, head to head, game difference, point… | Built (unit tests) | none |
| SYS-017 | Draw generator: snake seeding into 1, 2 or 4 groups | Built (unit tests) | none |
| SYS-018 | Knockout builder: group winners meet runners-up from another group; winners… | Built (unit tests) | none |
| SYS-019 | Schedule generator: first match, match length and courts, without clashes… | Built (unit tests) | none |
| SYS-020 | Lineup window maths: opens 30 minutes before the tie, closes at the start… | Built (unit tests) | none |
| SYS-021 | Sessions, roles and route guards | Built (unit tests) | none |
| SYS-022 | Message outbox notify(): receipts and invoices, entry confirmations… | Built (unit tests) | none |
| SYS-023 | Alerts engine: alerts for followers on moves, court changes, published… | Built (unit tests) | none |
| SYS-024 | Browser notifications for alerts, with a permission prompt | Verified | SYS-024 |
| SYS-025 | Installable web app: manifest, icons and a service worker added after… | Built (unit tests) | none |
| SYS-026 | Static export, nginx notes and the /admin redirect | Built (unit tests) | none |
| SYS-027 | Audit log: every score change, undo, timeout, move, walkover, correction… | Built (unit tests) | none |
| SYS-028 | Razorpay checkout flow (mock): UPI, card, net banking; success, failure and… | Built (unit tests) | none |
| SYS-029 | Flexon rating calculated from results | Built (unit tests) | none |
| SYS-030 | Loading, empty, error and not-found states; copy check for 'web app' and… | Built (unit tests) | none |
| SYS-031 | Accessibility and reduced motion | Partial (axe scan not run) | none |
| SYS-032 | Entries engine: places taken and left, entry state, waitlist order and… | Built (unit tests) | none |
| SYS-033 | Money engine: totals for a scope, gateway fee, GST invoice lines, refund… | Built (unit tests) | none |
| SYS-034 | Lineup eligibility engine: players per tie match, who may play which match… | Built (unit tests) | none |
| SYS-036 | Mock persistence and cross-tab sync: snapshots through the storage… | Built (unit tests) | none |
| SYS-038 | Route guards: each role view sends a missing or wrong session to its own… | Built (unit tests) | none |
| SYS-039 | Payments in the mock: orders, capture reported by the webhook, idempotency… | Built (unit tests) | none |
| SYS-040 | Offline score queue: every tap saved to storage first with clientId and… | Built (unit tests) | none |
| ECO-001 | Splash: FLEXON branding with a bouncing ball, 1.5 seconds, tap to skip | Verified | ECO-001 |
| ECO-002 | Four pillars: FLEXON PLAY, BUILDS, EVENTS, VENUES with accents, one line… | Verified | ECO-002 |
| ECO-003 | Home links to the role logins and to live scores | Verified | ECO-003 |
| ECO-004 | FLEXON BUILDS information view with enquiry form | Verified | ECO-004 |
| ECO-005 | FLEXON EVENTS information view with enquiry form | Verified | ECO-005 |
| ECO-006 | FLEXON VENUES information view with enquiry form | Verified | ECO-006 |
| ECO-007 | Enquiry form component: name, mobile, email, message, pillar; validation… | Verified | ECO-007 |
| PLAY-001 | Home: live-event banner with links to live matches and the tournament view | Verified | PLAY-001 |
| PLAY-002 | Home: 'On court now' rail of live and next match cards that update live | Verified | PLAY-002 |
| PLAY-003 | Home: Tournaments rail with dates and a places-left bar | Verified | PLAY-003 |
| PLAY-004 | Home: Champions and Top players rails | Verified | PLAY-004 |
| PLAY-005 | Play navigation: tabs Home, Matches (live count), Events, Players, Log in… | Verified | PLAY-005 |
| PLAY-006 | Sports: Pickleball live, five sports 'Coming soon' | Verified | PLAY-006 |
| PLAY-007 | Pickleball: Tournaments, or Practice mode 'Coming soon' | Verified (redirect (D-24)) | PLAY-007 |
| PLAY-008 | Format picker: Singles, Doubles, League with tournament counts; 'See all… | Verified (redirect (D-24)) | PLAY-008 |
| PLAY-009 | Tournament listing: format chips, Upcoming, Live, Past; tiles; empty state | Verified | PLAY-009 |
| PLAY-010 | Tournament header and Overview: banner, Enter button with fee and places… | Verified | PLAY-010 |
| PLAY-011 | Tournament Schedule tab: matches by day with court and time; message before… | Verified | PLAY-011 |
| PLAY-012 | Tournament Standings tab: group table per category with qualifiers in green… | Verified | PLAY-012 |
| PLAY-013 | Tournament Bracket tab: rounds with live, result and time boxes; swipe for… | Verified | PLAY-013 |
| PLAY-014 | Tournament Rules tab: scoring, standings, walkover and paddle rules of this… | Verified | PLAY-014 |
| PLAY-015 | Follow tournament sheet: whole tournament or chosen categories, Save, Unfollow | Verified | PLAY-015 |
| PLAY-016 | Matches: Live (count), Upcoming, Results | Verified | PLAY-016 |
| PLAY-017 | Match centre scoreboard: names, game chips, serve ball, points, serving… | Verified | PLAY-017 |
| PLAY-018 | Match centre Live tab: momentum strip of the last 24 rallies and the rally… | Verified | PLAY-018 |
| PLAY-019 | Match centre Scorecard tab: game table, match stats, format, referee | Verified | PLAY-019 |
| PLAY-020 | Match centre Watch tab: the court's YouTube live stream with the score… | Verified | PLAY-020 |
| PLAY-021 | Follow a match; upcoming-match state | Verified | PLAY-021 |
| PLAY-022 | Players: list sorted by win rate with search by name or area | Verified | PLAY-022 |
| PLAY-023 | Player profile: stats, Flexon rating, 'On court now' banner | Verified | PLAY-023 |
| PLAY-024 | Player profile: last five results and tournaments played with the round… | Verified | PLAY-024 |
| PLAY-025 | Alerts: list newest first, unread marker, mark read on open, links to the… | Verified | PLAY-025 |
| PLAY-026 | Enter step 1, Category: fee and places taken for each | Verified | PLAY-026 |
| PLAY-027 | Enter step 2, Your details: the fields and own questions the organiser… | Verified | PLAY-027 |
| PLAY-028 | Enter step 3, Verify mobile: six-digit code that creates the player's profile | Verified | PLAY-028 |
| PLAY-029 | Enter step 4, Partner: invite by name and mobile with a 48-hour hold, or… | Verified | PLAY-029 |
| PLAY-030 | Enter step 4 for leagues, Team: team name and squad size; the entrant… | Verified | PLAY-030 |
| PLAY-031 | Enter step 5, Pay: summary, accept rules and refund policy, pay with Razorpay | Verified | PLAY-031 |
| PLAY-032 | Entry confirmed: ticket with entry number, category, dates, player and… | Verified | PLAY-032 |
| PLAY-033 | Full category: join the waitlist, see position, get promoted | Verified | PLAY-033 |
| PLAY-034 | Partner confirmation from a link: verify mobile and confirm the pairing | Verified | PLAY-034 |
| PLAY-035 | Log in role picker: Player, Team owner, Organiser or referee | Verified | PLAY-035 |
| PLAY-036 | Player log in: mobile with a code by WhatsApp or SMS, or email; six-digit code | Verified | PLAY-036 |
| PLAY-037 | Me: name, verified mobile, link to my player profile, Log out | Verified | PLAY-037 |
| PLAY-038 | Me: my entries with status, entry number, receipt and invoice | Verified | PLAY-038 |
| PLAY-039 | Me: following (matches, tournaments, categories) with unfollow | Verified | PLAY-039 |
| PLAY-040 | Me: withdraw an entry and see the refund under the tournament's refund policy | Verified | PLAY-040 |
| ORG-001 | Organiser login: Organiser or Referee switch, work email and six-digit… | Verified | ORG-001 |
| ORG-002 | Organiser navigation: top bar with the organiser's name; tabs Today… | Verified | ORG-002 |
| ORG-003 | Today: day summary tiles (Played, On court, Next start, Schedule) | Verified | ORG-003 |
| ORG-004 | Today: court cards (live score or next match, referee, stream, Score or… | Verified | ORG-004 |
| ORG-005 | Match control: scoreboard, status steps (Scheduled, Live scoring open… | Verified | ORG-005 |
| ORG-006 | Start match and score: marks it live for viewers and opens scoring for that… | Verified | ORG-006 |
| ORG-007 | Move match sheet: new time and court, clash check, lineup window… | Verified | ORG-007 |
| ORG-008 | Award walkover sheet: pick the side that gets the match | Verified | ORG-008 |
| ORG-009 | Correct the result of a completed match, with a reason, logged | Verified | ORG-009 |
| ORG-010 | Match history: score changes, moves, walkovers and corrections for this match | Verified | ORG-010 |
| ORG-011 | Tournaments: Live, Upcoming, Past; tiles that show the next step; New | Verified | ORG-011 |
| ORG-012 | New tournament wizard shell: six steps, step bar, Back and Continue… | Verified | ORG-012 |
| ORG-013 | Wizard steps 1 and 2: Type (Singles, Doubles, League) and Details (name… | Verified | ORG-013 |
| ORG-014 | Wizard step 3: categories with entry limit and fee; Add a category sheet | Verified | ORG-014 |
| ORG-015 | Wizard step 3 for leagues: number of teams, fee per team, squad minimum and… | Verified | ORG-015 |
| ORG-016 | Wizard step 4: stage, groups, qualifiers, side-out or rally, games to 11… | Verified | ORG-016 |
| ORG-017 | Form builder: each field Required, Optional or Not asked; name, mobile… | Verified | ORG-017 |
| ORG-018 | Form builder: your own questions as a short answer or a pick from a list | Verified | ORG-018 |
| ORG-019 | Form builder: entry controls (open and close dates, automatic or manual… | Verified | ORG-019 |
| ORG-020 | Entry form preview sheet: exactly what a player will see | Verified | ORG-020 |
| ORG-021 | Wizard step 6: review with Edit links, then Publish | Verified | ORG-021 |
| ORG-022 | Tournament view header and tabs: Overview, Registration, Players or Teams… | Verified | ORG-022 |
| ORG-023 | Overview: six-step progress where only the next step has a button; Close… | Verified | ORG-023 |
| ORG-024 | Overview: set-up summary, editable after publishing | Verified | ORG-024 |
| ORG-025 | Overview: publish results, mark the tournament completed and record champions | Verified | ORG-025 |
| ORG-026 | Registration tab: open or closed tag, entries against places, dates… | Verified | ORG-026 |
| ORG-027 | Registration tab: change the form after publishing and save | Verified | ORG-027 |
| ORG-028 | Players tab: entries by category with seed and status | Verified | ORG-028 |
| ORG-029 | Players tab: Add an entry for a desk sign-up, marked paid at the desk | Verified | ORG-029 |
| ORG-030 | Players tab: Edit entry (change partner, move to waitlist, withdraw with a… | Verified | ORG-030 |
| ORG-031 | Players tab: pair up players who asked for a partner, before the draw | Verified | ORG-031 |
| ORG-032 | Players tab: waitlist and promotion when a place frees | Verified | ORG-032 |
| ORG-033 | Teams tab: league teams with owner, mobile and an access switch | Verified | ORG-033 |
| ORG-034 | Teams tab: Add a team | Verified | ORG-034 |
| ORG-035 | Teams tab: Assign owner by name and mobile, with a WhatsApp invite | Verified | ORG-035 |
| ORG-036 | Teams tab: edit any team, its squad and its players | Verified | ORG-036 |
| ORG-037 | Draw tab: choose groups and qualifiers, Generate draw, Generate again | Verified | ORG-037 |
| ORG-038 | Draw tab: Edit matchups by tapping two entries to swap them | Verified | ORG-038 |
| ORG-039 | Draw tab: Confirm draw and the confirmed view | Verified | ORG-039 |
| ORG-040 | Draw tab: knockout bracket generated from the groups, editable by hand | Verified | ORG-040 |
| ORG-041 | Schedule tab: build from first match time, match length and courts | Verified | ORG-041 |
| ORG-042 | Schedule tab: move any slot before publishing, with clash warnings | Verified | ORG-042 |
| ORG-043 | Schedule tab: Publish schedule, then the published list with Move, Live and… | Verified | ORG-043 |
| ORG-044 | League: generate ties and their matches, record tie results, league table… | Verified | ORG-044 |
| ORG-045 | Entries: money tiles (Collected, Razorpay fees, Refunded) and places taken… | Verified | ORG-045 |
| ORG-046 | Entries: To review and Confirmed lists; approve or reject entries and teams | Verified | ORG-046 |
| ORG-047 | Entries: review owners' lineups | Verified | ORG-047 |
| ORG-048 | Entries: Refunds list with one-tap refund through Razorpay | Verified | ORG-048 |
| ORG-049 | Setup menu: Courts and referees, Live streams, Login codes, Payments; Log out | Verified | ORG-049 |
| ORG-050 | Courts and referees: a referee per court and New PIN | Verified | ORG-050 |
| ORG-051 | Live streams: a YouTube live link for each court | Verified | ORG-051 |
| ORG-052 | Login codes: Email, WhatsApp and SMS options with their cost | Verified | ORG-052 |
| ORG-053 | Payments: Razorpay account, fee, invoices and refunds summary | Verified | ORG-053 |
| ORG-054 | League playoffs: semi-final and final ties made from the top four of the… | Verified | ORG-054 |
| ORG-055 | Lineup missing at the start of a tie: flagged to the organiser, who… | Verified | ORG-055 |
| ORG-056 | Setup: enquiries from FLEXON BUILDS, EVENTS and VENUES listed for the… | Verified | ORG-056 |
| ORG-057 | Overview: reopen entries before a draw is confirmed | Verified | ORG-057 |
| REF-001 | Referee login: pick the court, enter its 4-digit PIN | Verified | REF-001 |
| REF-002 | Locked and empty states: upcoming match not started, nothing scheduled on… | Verified | REF-002 |
| REF-003 | Scorer layout: court and category bar, big score call, two half-court tap… | Verified | REF-003 |
| REF-004 | Tap the side that won the rally: serve, server number and score call update… | Verified | REF-004 |
| REF-005 | Undo the last rally | Verified | REF-005 |
| REF-006 | Timeout: logged, with a 60-second countdown | Verified | REF-006 |
| REF-007 | No signal: the badge turns to Offline and each rally is saved on the phone… | Verified | REF-007 |
| REF-008 | Back online: saved rallies send in order and the screen shows Synced | Verified | REF-008 |
| REF-009 | Confirm result: locks the match and updates standings and bracket | Verified | REF-009 |
| REF-010 | After confirming: the referee stays on their court and sees the next match | Verified | REF-010 |
| REF-011 | Organiser opens the scorer from Today or match control and returns there on… | Verified | REF-011 |
| REF-012 | Resume after a reload and stop two devices scoring one match | Verified | REF-012 |
| OWN-001 | Owner login: registered mobile and a WhatsApp code; links to the organiser… | Verified | OWN-001 |
| OWN-002 | Owner navigation: top bar 'Team owner' with the owner's name; tabs Next… | Verified | OWN-002 |
| OWN-003 | Next tie card: both crests, time and court, and the notice when the… | Verified | OWN-003 |
| OWN-004 | Countdown ring and window states: before it opens, open with time left… | Verified | OWN-004 |
| OWN-005 | Your lineup summary with the submitted time, hidden from the other team… | Verified | OWN-005 |
| OWN-006 | After the start: both lineups shown and the tie's matches link to the match… | Verified | OWN-006 |
| OWN-007 | Pick lineup: two players for each tie match from the squad, with a counter | Verified | OWN-007 |
| OWN-008 | Eligibility: a player can play one doubles match plus the mixed doubles | Verified | OWN-008 |
| OWN-009 | Submit lineup, change it until the start, locked at the start | Verified | OWN-009 |
| OWN-010 | Squad: player cards with photo and category, 'In lineup' tags and the… | Verified | OWN-010 |
| OWN-011 | Edit player sheet: photo, name, plays in Men's or Women's, Remove, Save | Verified | OWN-011 |
| OWN-012 | Add player: photo, full name, mobile, plays in; the player is invited on… | Verified | OWN-012 |
| OWN-013 | Fixtures: the season's ties as cards to swipe | Verified | OWN-013 |
| OWN-014 | League table: P, W, L, Pts with the playoff places marked | Verified | OWN-014 |
| OWN-015 | Team fee payment with the Razorpay flow | Verified | OWN-015 |
| OWN-016 | Receipts and GST invoice for the team fee | Verified | OWN-016 |
| OWN-017 | Own team only: access paused by the organiser, mobile not registered | Verified | OWN-017 |
| MD-001 | Matchday: the organiser starts a match, the referee scores it, the public… | Open (phase 9) | none |
| MD-002 | Matchday: the organiser moves a match and a league tie, and players… | Open (phase 9) | none |
| MD-003 | Matchday: a tournament is published, a player enters and pays, the… | Open (phase 9) | none |
| MD-004 | Matchday: a league tie from the lineup window to the league table, with… | Open (phase 9) | none |
| MD-005 | Matchday: a referee loses signal mid-match, keeps scoring, reconnects, and… | Open (phase 9) | none |
| MD-006 | Matchday: a tournament runs through all six steps, from published to… | Open (phase 9) | none |
| HRD-001 | Role enforcement sweep: every guarded route and every API method refuses… | Partial (route sweep not run) | none |
| HRD-002 | Performance budget: first load, live updates and long lists stay fast on a… | Open | none |
| HRD-003 | Native readiness: every browser-only capability sits behind a platform… | Open | none |
| NEW-001 | Play navigation with four destinations (Home, Matches, Tournaments… | Verified | NEW-001 |
| NEW-002 | One log-in entry that asks for a mobile number or email first and routes by… | Verified | NEW-002 |
| NEW-003 | Court QR for referees: a printable code for each court that opens that… | Verified | NEW-003 |
| NEW-004 | Court QR for spectators: a link for each court that opens the match being… | Verified | NEW-004 |
| NEW-005 | FLEXON home shows what is on now: the live tournament, or entries open with… | Verified | NEW-005 |
| NEW-006 | Tournament action bar that stays in reach: fee, places left, closing date… | Verified | NEW-006 |
| NEW-007 | One category picker shared by Schedule, Standings and Bracket, remembered… | Verified | NEW-007 |
| NEW-008 | Tournament view opens on the tab that fits its state: Overview when… | Verified | NEW-008 |
| NEW-009 | Partners wanted: players who asked for a partner are listed by category… | Verified | NEW-009 |
| NEW-010 | Matches grouped by tournament and court, with the matches you follow pinned… | Verified | NEW-010 |
| NEW-011 | Web push for follows: match called, game and result, schedule move, lineup… | Open | none |
| NEW-012 | Install prompt, unread count on the icon, and an installed web app that… | Open | none |
| NEW-013 | Court board: every court at once with its state (free, called, warming up… | Verified | NEW-013 |
| NEW-014 | "Up next" queue beside the court board with one action to start a match on… | Verified | NEW-014 |
| NEW-015 | "Needs you" list: walkover available, referee offline, court idle, entry to… | Verified | NEW-015 |
| NEW-016 | Activity log drawer on wide screens: every start, move, walkover and… | Verified | NEW-016 |
| NEW-017 | Command palette on wide screens: jump to a match, court, tournament or… | Verified | NEW-017 |
| NEW-018 | Batch actions on Entries: select several rows to approve, refund or message | Verified | NEW-018 |
| NEW-019 | Court board for a venue screen: a read-only, full-screen board of courts… | Verified | NEW-019 |
| NEW-020 | Login code as one input with autofill: one-time-code autocomplete, WebOTP… | Verified | NEW-020 |
| NEW-021 | Screen wake lock on the scorer: the screen stays on for the whole match… | Verified | NEW-021 |
| NEW-022 | Slide to confirm the result, with a keyboard and screen-reader equivalent | Verified | NEW-022 |
| NEW-023 | Pre-match check before the first rally: court, category, both sides… | Verified | NEW-023 |
| NEW-024 | Undo names the rally it will remove | Verified | NEW-024 |
| NEW-025 | UPI in the checkout: hand-off to an installed UPI payment choice on phones… | Verified | NEW-025 |
| NEW-026 | Share card: a result or an "I'm in" card made on the device and sent… | Verified | NEW-026 |
| NEW-027 | Match summary engine: runs of points, game lines and turning points written… | Verified (unit tests) | NEW-027 |
| NEW-028 | Match centre: rule-based summary lines in the feed and a momentum strip for… | Verified | NEW-028 |
| NEW-029 | Passkeys as an optional faster way back in for organisers and team owners… | Open (proposed (A-10)) | none |
| PLAY-041 | Pickleball rules guide: court and equipment, how a rally works, scoring… | Verified | PLAY-041 |
| ORG-060 | Wizard step 2 Photos: cover photo with 16:9 crop and up to 12 gallery… | Verified | ORG-060 |
| ORG-061 | Registration is open page after Publish: public registration link and… | Verified | ORG-061 |
| ORG-062 | Tournament photos after publishing: edit the cover and gallery, add… | Verified | ORG-062 |
| SYS-060 | Media API: image upload with client-side resize, type and size checks… | Built (unit tests) | none |
| SYS-061 | Alerts for entries opening and closing on followed tournaments (the bell… | Built (unit tests) | none |
| SYS-062 | Scoring engine for the D-23 rules: end changes, toss and starting servers… | Built (unit tests) | none |
| SYS-063 | Draw and schedule engines: third place (none, a match or a consolation… | Built (unit tests) | none |
| PLAY-042 | Match centre shows rule events: who serves and receives, ends changed… | Verified | PLAY-042 |
| PLAY-043 | Enter step 2: photo upload, emergency contact and club or academy when the… | Verified | PLAY-043 |
| PLAY-044 | Entering a singles category: four steps, no partner step | Verified | PLAY-044 |
| PLAY-045 | Me: edit my details (name, area, photo) and change my mobile number with a… | Verified | PLAY-045 |
| ORG-063 | Draw tab for a knockout-only category: seeded bracket with byes, swap two… | Verified | ORG-063 |
| ORG-064 | Players directory for the organiser: find any player, edit their details… | Verified | ORG-064 |
| ORG-065 | Entries: approve or reject a league team entry; on approval the entrant… | Verified | ORG-065 |
| ORG-066 | Call a match to court, and late-arrival forfeits counted from the call… | Verified | ORG-066 |
| ORG-067 | Withdraw an entry from a category in play: its remaining matches are… | Verified | ORG-067 |
| ORG-068 | Wizard step 4 additions (D-23): win by 2 or golden point, time-outs per… | Verified | ORG-068 |
| ORG-069 | Tournament history and Setup history: the organiser's audit trail with filters | Verified | ORG-069 |
| REF-013 | Pre-match toss, choice, starting ends and starting server of each team… | Verified | REF-013 |
| REF-014 | Change ends: a step at the end-change point and between games, a 1-minute… | Verified | REF-014 |
| REF-015 | Time-outs by kind and allowance: standard (2, or 3 for games to 21)… | Verified | REF-015 |
| REF-016 | Conduct penalties: verbal warning, technical warning, technical foul with… | Verified | REF-016 |
| REF-017 | Retire a side, or a player whose partner plays on; the outcome is recorded… | Verified | REF-017 |
| REF-018 | Undo to an earlier rally: pick how far back, with every rally it removes named | Verified | REF-018 |
| ECO-008 | FLEXON home third band: enquiry with WhatsApp and call links (D-12… | Partial (number pending (A-13)) | ECO-008 |
| HRD-004 | Every view checked at four sizes before launch (proposal: every screen at 4… | Open | none |
| ORG-070 | Match-day check-in: mark players present at the desk; the court board and… | Verified | ORG-070 |
| ORG-071 | Seeding: set the seed order of a category (Flexon rating by default… | Verified | ORG-071 |
| ORG-072 | Duplicate a past tournament as a new draft: categories, format, form and… | Verified | ORG-072 |
| ORG-073 | Export a tournament's entries, form answers and payments as a CSV file | Verified | ORG-073 |
| ORG-074 | Announcement to a tournament's entrants and followers, sent as an in-site… | Verified | ORG-074 |
| ORG-075 | Suspend and resume a live match (rain, light, safety) with the score… | Verified | ORG-075 |
| ORG-076 | Postpone or cancel a tournament: new dates or a cancellation, alerts to… | Verified | ORG-076 |
| ORG-077 | Category eligibility: gender, Flexon rating ceiling and age group, checked… | Verified | ORG-077 |
| ORG-078 | Printable sheets for the venue: draw, schedule by court, and a match… | Verified | ORG-078 |
| PLAY-046 | Partner hold countdown on My entries, and resend the partner link (player… | Verified | PLAY-046 |

<!-- appendix:features:end -->

# Appendix B. Decision ids

All in `docs/decisions.md` (L: locked by Ishan; C: contradictions between sources, resolved; D: decided during the build, with D-E for engine and D-C for contract decisions). Questions asked to Ishan and their answers are in `docs/questions-log.md` (28 rows).

<!-- appendix:decisions:start -->

- **Locked by Ishan (L)**, 16: L-01, L-02, L-03, L-04, L-05, L-06, L-07, L-08, L-09, L-10, L-11, L-12, L-13, L-14, L-15, L-16
- **Contradictions resolved (C)**, 39: C-01, C-02, C-03, C-04, C-05, C-06, C-07, C-08, C-09, C-10, C-11, C-12, C-13, C-14, C-15, C-16, C-17, C-18, C-19, C-20, C-21, C-22, C-23, C-24, C-25, C-26, C-27, C-28, C-29, C-30, C-31, C-32, C-33, C-34, C-35, C-36, C-37, C-38, C-39
- **Build decisions (D)**, 29: D-01, D-02, D-03, D-04, D-05, D-06, D-07, D-08, D-09, D-10, D-11, D-12, D-13, D-14, D-15, D-16, D-17, D-18, D-19, D-20, D-21, D-22, D-23, D-24, D-25, D-26, D-27, D-28, D-29
- **Engine decisions (D-E)**, 26: D-E01, D-E02, D-E03, D-E04, D-E05, D-E06, D-E07, D-E08, D-E09, D-E10, D-E11, D-E12, D-E13, D-E14, D-E15, D-E16, D-E17, D-E18, D-E19, D-E20, D-E21, D-E22, D-E23, D-E24, D-E25, D-E26
- **Contract and mock decisions (D-C)**, 42: D-C1, D-C2, D-C3, D-C4, D-C5, D-C6, D-C7, D-C8, D-C9, D-C10, D-C11, D-C12, D-C13, D-C14, D-C15, D-C16, D-C17, D-C18, D-C19, D-C20, D-C21, D-C22, D-C23, D-C24, D-C25, D-C26, D-C27, D-C28, D-C29, D-C30, D-C31, D-C32, D-C33, D-C34, D-C35, D-C36, D-C37, D-C38, D-C39, D-C40, D-C41, D-C42

Key build decisions for the engineer: D-04 (rolling matchday clock), D-09 (TanStack Query over the client), D-13 (demo code helper), D-17 (approved design), D-18 (waitlist), D-20 to D-23 (official rules), D-25 (photos and registration link), D-26 (ten extras), D-27 (review build), D-28 (unrated until 5 matches), D-29 (this document); D-C13 to D-C15 (the mock's edge, tabs and hooks), D-C33 to D-C42 (security fixes and the last API gaps).

<!-- appendix:decisions:end -->
