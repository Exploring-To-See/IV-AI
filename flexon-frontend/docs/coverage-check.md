# FLEXON frontend: coverage check (second pass)

An independent pass over the source documents against the build plan (`docs/feature_list.json`), on 27 Nov 2026. Read in full: `reference/docs/kendu-proposal.pdf` (4 pages), `reference/docs/walkthrough.pdf` (25 pages, every phone screen), `reference/docs/ecosystem.jpg`, `docs/decisions.md` (L, C and D rows; later rows win), `docs/rules/rules-analysis.md` sections 4 to 6, `docs/design/APPROVED.md`, `docs/questions-log.md`, and all 214 features that existed before this pass.

## How to read the tables

| Status | Meaning |
|---|---|
| COVERED | One or more features build and test it (ids given). |
| PARTIAL | A feature touches it but no acceptance step proves it; the note says what is missing. |
| MISSING → id | Nothing covered it; a new feature was appended with that id (`proposed: false`). |
| CHANGED BY x | A later decision changed it on purpose; the feature that builds the new form is named. |
| HANDOVER | Belongs to the backend or the handover, not to a frontend feature. Listed again in section 7. |
| N/A | Commercial, schedule or contract text with nothing to build. |

The walkthrough's "Covers: Proposal section N" tags are ignored (C-31); proposal sections are cited from the PDF.

## Summary

- Requirements traced: **554** rows (proposal 253, walkthrough 277, ecosystem image 6, later decisions 18), counted from the tables in sections 2 to 5.
- Missing and in the documents: **20** distinct gaps (23 rows marked MISSING; 3 of them repeat a gap already counted). They are closed by **22** new features (`proposed: false`; some gaps need an engine feature and a screen feature): SYS-061 to SYS-063, PLAY-042 to PLAY-045, ORG-063 to ORG-069, REF-013 to REF-018, ECO-008, HRD-004.
- Implied by running a real tournament, not in the documents: **10**, appended as suggestions (`proposed: true`): ORG-070 to ORG-078, PLAY-046.
- Partial: 5 rows (named in the tables; P4.20 is closed by SYS-061). Handover only: 12 items (section 7).
- Contradictions between acceptance steps and later decisions: **19** (section 8). Not edited here.

`node scripts/check-feature-list.mjs --graph` was run and `node scripts/check-feature-list.mjs` passes with 246 features.

---

## 2. Proposal (`kendu-proposal.pdf`), by section

### Cover and "Why Kendu"

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P0.1 | One web app, 3 views, 45 days, ₹1,00,000 | SYS-001, SYS-021 | COVERED (views now four role views plus the ecosystem, C-02, L-01) |
| P0.2 | Live scoring, tournament operations, fan experiences, mobile first | SYS-004, PLAY-017, ORG-004 | COVERED |
| P0.3 | Clickable prototype before signing | reference/prototype | N/A |
| P0.4 | Registration, payments, streams and records on top of the brief | see §2 rows | COVERED |
| P0.5 | Launch on accounts Flexon owns | handover | HANDOVER |

### §1 Project overview

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P1.1 | One mobile-first web app, three views, one database | SYS-004, SYS-010, SYS-011 | COVERED |
| P1.2 | Updating in real time | SYS-012, SYS-036, MD-001 | COVERED |
| P1.3 | Public view: fans, players, sponsors; no login to browse | SYS-038 step 6 | COVERED |
| P1.4 | Players log in by mobile or email code | PLAY-036 | COVERED |
| P1.5 | Organisers log in by email code | ORG-001 | COVERED |
| P1.6 | Referees log in by court PIN | REF-001 | COVERED |
| P1.7 | Team owners: registered mobile, code on WhatsApp | OWN-001 | COVERED |
| P1.8 | Live within 45 days; prototype ready for week-1 sign-off | project plan | N/A |

### §2 At a glance

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P2.1 | Roles Admin, Owner, Scorer, Viewer as views of one web app | SYS-021, HRD-001 | COVERED |
| P2.2 | Registration: forms | ORG-017 to ORG-020, PLAY-027 | COVERED |
| P2.3 | Registration: verified profiles | PLAY-028 | COVERED |
| P2.4 | Registration: one-step re-entry | PLAY-027 step 5, PLAY-028 step 5 | COVERED |
| P2.5 | Registration: waitlists | PLAY-033, ORG-032 | COVERED (order: see contradictions 15, 16) |
| P2.6 | Entry form built per tournament by the organiser | ORG-017, ORG-027 | COVERED |
| P2.7 | Razorpay: UPI, cards, net banking | SYS-028, NEW-025 | COVERED |
| P2.8 | Razorpay: invoices | SYS-039, PLAY-032, PLAY-038 | COVERED |
| P2.9 | Razorpay: refunds | ORG-048, PLAY-040 | COVERED |
| P2.10 | Scoring works offline | REF-007, REF-008, SYS-040 | COVERED |
| P2.11 | Scoring with undo | REF-005, NEW-024, REF-018 | COVERED |
| P2.12 | Scoring with a full audit trail | SYS-027, ORG-010, ORG-069 | COVERED (ORG-069 added for the browsable trail) |
| P2.13 | Alerts on site and in the browser, free | SYS-023, PLAY-025, SYS-024, NEW-011 | COVERED |
| P2.14 | YouTube stream per court, beside the live score | PLAY-020, ORG-051 | COVERED |
| P2.15 | Records: past tournaments kept | PLAY-009 (Past), ORG-025 | COVERED |
| P2.16 | Records: champions kept | PLAY-004, ORG-025 | COVERED |
| P2.17 | Records: player profiles kept | PLAY-023, PLAY-024 | COVERED |
| P2.18 | Auto draw with tap-to-swap | ORG-037, ORG-038 | COVERED |
| P2.19 | Auto schedule | ORG-041 | COVERED |
| P2.20 | Every screen checked at 4 sizes | SYS-004 (3 sizes plus 360 edge) | MISSING → HRD-004 (the harness checks three sizes; nothing checked four) |
| P2.21 | Matchday test | MD-001 to MD-006 | COVERED |

### §3 Scope boundary

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P3.1 | Pickleball Phase 1: Singles | ORG-013, PLAY-044 | MISSING → PLAY-044 (no feature entered a singles category; partner step must go) |
| P3.2 | Doubles | ORG-013, PLAY-026 to PLAY-032 | COVERED |
| P3.3 | League | ORG-015, ORG-044, ORG-054, OWN-* | COVERED |
| P3.4 | Public, organiser and team owner views | PLAY-*, ORG-*, OWN-* | COVERED |
| P3.5 | Tournaments, registration, teams, players, matches, courts, schedules | ORG-011, ORG-026, ORG-033, ORG-028, ORG-005, ORG-050, ORG-041 | COVERED |
| P3.6 | Round robin | ORG-016, ORG-037 (1 group) | COVERED |
| P3.7 | Groups | ORG-037, SYS-017 | COVERED |
| P3.8 | Knockout (as a stage of its own) | ORG-016 step 6 offers it; no draw for it | MISSING → ORG-063 |
| P3.9 | Points tables | SYS-016, PLAY-012, OWN-014 | COVERED (order CHANGED BY D-21) |
| P3.10 | Real-time scoring that works offline | REF-004, REF-007, SYS-040 | COVERED |
| P3.11 | Following and alerts | PLAY-015, PLAY-021, SYS-023 | COVERED |
| P3.12 | Dynamic submission window | SYS-020, OWN-004 | COVERED |
| P3.13 | Form builder | ORG-017 to ORG-020 | COVERED |
| P3.14 | Razorpay payments and refunds | SYS-028, SYS-039, ORG-048 | COVERED |
| P3.15 | YouTube streams | PLAY-020, ORG-051 | COVERED |
| P3.16 | Player profiles | PLAY-023, PLAY-024 | COVERED |
| P3.17 | Permanent records | ORG-025, ORG-062 | COVERED |
| P3.18 | Deployment on Flexon's accounts, walkthrough, bug fixes | handover | HANDOVER |
| P3.19 | Excluded: Practice mode shows Coming soon | PLAY-007 step 3, NEW-001 | COVERED |
| P3.20 | Excluded: player auction and screen-share modes | nothing to build; no feature offers them | COVERED (by absence) |
| P3.21 | Excluded: DUPR integration | SYS-029 step 5, L-08 | COVERED |
| P3.22 | Excluded: WhatsApp alerts beyond login codes | SYS-022 step 4 (C-22) | COVERED |
| P3.23 | Excluded: score overlay on streams | PLAY-020 step 1 (C-38) | COVERED |
| P3.24 | Excluded: native apps and other sports | L-02, NEW-001 (Coming soon) | COVERED |
| P3.25 | Third-party fees excluded | — | N/A |

### §4 Public view

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P4.1 | Tabs Home, Matches, Events, Players, Log in | NEW-001, PLAY-005 | CHANGED BY D-12 (four destinations; bell and Log in in the top bar) |
| P4.2 | Opening flow: splash with Flexon branding | ECO-001 | CHANGED BY D-12, D-19 (no splash; see contradiction 11) |
| P4.3 | Opening flow: six sports, Pickleball live, five Coming soon | NEW-001 step 2, PLAY-006 step 2 | CHANGED BY D-24 (sport switcher on Tournaments) |
| P4.4 | Opening flow: Tournaments or Practice mode (Coming soon) | PLAY-007 | CHANGED BY D-24 |
| P4.5 | Opening flow: Singles, Doubles or League | PLAY-008 step 4 (format chips) | CHANGED BY D-24 |
| P4.6 | Home: live-event banner | PLAY-001 | COVERED |
| P4.7 | Home: swipeable live match cards | PLAY-002 (D-16 rails) | COVERED |
| P4.8 | Home: tournament cards with places left | PLAY-003 | COVERED |
| P4.9 | Home: champions and top players | PLAY-004 | COVERED |
| P4.10 | Tournaments: listings by format and status | PLAY-009 | COVERED |
| P4.11 | Tournaments: Enter button with fee and places | PLAY-010, NEW-006 | COVERED |
| P4.12 | Tournament tabs Overview, Schedule, Standings, Bracket, Rules | PLAY-010 to PLAY-014 | COVERED (C-23 hides two before the draw) |
| P4.13 | Follow a tournament or its categories | PLAY-015 | COVERED |
| P4.14 | Match centre: scoreboard with serve and score call | PLAY-017 | COVERED |
| P4.15 | Match centre: rally feed | PLAY-018 | COVERED |
| P4.16 | Match centre: momentum | PLAY-018, NEW-028 | COVERED |
| P4.17 | Match centre: stats | PLAY-019 | COVERED |
| P4.18 | Follow a match | PLAY-021 | COVERED |
| P4.19 | YouTube stream with live score | PLAY-020 | COVERED |
| P4.20 | Alerts: bell for schedule, court and entry updates on what you follow | PLAY-025, SYS-023 | PARTIAL → SYS-061 (entry updates: no alert for entries opening or closing) |
| P4.21 | Alerts also as free browser notifications | SYS-024, NEW-011 | COVERED |
| P4.22 | Entering step 1: category with fee and places | PLAY-026 | COVERED |
| P4.23 | Entering step 2: organiser's form | PLAY-027 (C-34) | COVERED |
| P4.24 | Entering step 3: mobile code | PLAY-028 | COVERED |
| P4.25 | Entering step 4: partner, or ask to be paired | PLAY-029 | COVERED |
| P4.26 | Entering step 5: accept rules, pay with Razorpay | PLAY-031 | COVERED |
| P4.27 | Profile created at first registration | PLAY-028 step 3 | COVERED |
| P4.28 | Later entries pre-filled | PLAY-027 step 5 | COVERED |
| P4.29 | Entry number, receipt and GST invoice by email and WhatsApp | PLAY-032 step 5, SYS-022 | PARTIAL (outbox rows are checked; no step checks that both channels, email and WhatsApp, are used) |
| P4.30 | Players: profiles with matches, wins, titles | PLAY-023 | COVERED |
| P4.31 | Players: form and history | PLAY-024 | COVERED |
| P4.32 | One Log in screen routes every role | PLAY-035, NEW-002 | COVERED (CHANGED BY D-12: identity first, cards as fallback) |

### §5 Organiser view (admin)

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P5.1 | Full control of every tournament | ORG-021 to ORG-025 | COVERED |
| P5.2 | Full control of every team | ORG-033 to ORG-036 | COVERED |
| P5.3 | Full control of every player | ORG-036 (league squads only) | MISSING → ORG-064 (no organiser view of a player outside a league squad) |
| P5.4 | Full control of every match | ORG-005 to ORG-010 | COVERED |
| P5.5 | Full control of every payment | ORG-045, ORG-048, ORG-053 | COVERED |
| P5.6 | Tabs Today, Tournaments, Entries, Setup | ORG-002 | COVERED |
| P5.7 | Login: organisers by email code | ORG-001 | COVERED |
| P5.8 | Referees by court PIN, seeing only their court | REF-001, SYS-038 step 3, REF-010 | COVERED |
| P5.9 | Today: day summary | ORG-003 | COVERED |
| P5.10 | Today: a card per court with score, referee, stream | ORG-004, NEW-013 | COVERED |
| P5.11 | Start a match | ORG-006, NEW-014 | COVERED |
| P5.12 | Move a match | ORG-007 | COVERED |
| P5.13 | Walkover | ORG-008 | CHANGED BY D-22 → ORG-066 (call, game forfeit at 10, match forfeit at 15) |
| P5.14 | Correct a result (logged) | ORG-009, ORG-010 | COVERED |
| P5.15 | A move recalculates the window | ORG-007 step 6, OWN-003 | COVERED |
| P5.16 | A move alerts everyone affected | ORG-007 step 3, MD-002 | COVERED |
| P5.17 | Tournaments: six-step progress, Published to Results | ORG-023, ORG-025 | COVERED |
| P5.18 | Tournament tabs Overview, Registration, Players or Teams, Draw, Schedule | ORG-022 | COVERED |
| P5.19 | Entries: money, fees, refunds, places | ORG-045 | COVERED |
| P5.20 | Entries: approve or reject entries | ORG-046 | COVERED |
| P5.21 | Entries: approve or reject team entries | ORG-046 title only | MISSING → ORG-065 (no step approves a league team) |
| P5.22 | Entries: approve or reject lineups | ORG-047 | COVERED (C-25: review without blocking) |
| P5.23 | Setup: courts | ORG-050 | COVERED |
| P5.24 | Setup: referees | ORG-050 | COVERED |
| P5.25 | Setup: PINs | ORG-050 | COVERED |
| P5.26 | Setup: stream links | ORG-051 | COVERED |
| P5.27 | Setup: login codes | ORG-052 | COVERED (C-21) |
| P5.28 | Setup: Razorpay | ORG-053 | COVERED |

### §6 Tournament set-up and registration form

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P6.1 | Step 1 Type: Singles, Doubles or League | ORG-013 | COVERED |
| P6.2 | Leagues by organisers only | ORG-013 step 1, OWN-002 step 4 | COVERED |
| P6.3 | Step 2 Details: name | ORG-013 | COVERED |
| P6.4 | Details: dates | ORG-013 | COVERED |
| P6.5 | Details: venue | ORG-013 | COVERED |
| P6.6 | Details: courts | ORG-013 | COVERED |
| P6.7 | Step 3 Categories: entry limit and fee | ORG-014 | COVERED |
| P6.8 | Leagues set teams, squad size and tie matches | ORG-015 | COVERED |
| P6.9 | Step 4 Format: round robin, knockout or groups | ORG-016, ORG-063 | COVERED (knockout draw added as ORG-063) |
| P6.10 | Format: qualifiers | ORG-016 (top N) | COVERED |
| P6.11 | Format: side-out or rally | ORG-016 | COVERED |
| P6.12 | Format: games to 11, 15 or 21 | ORG-016 | COVERED |
| P6.13 | Format: best of 1 or 3 | ORG-016 | COVERED |
| P6.14 | Format: match length | ORG-016, ORG-041 | COVERED |
| P6.15 | Format: points per win | ORG-016, PLAY-014 step 3 | COVERED |
| P6.16 | Step 5 Registration form | ORG-017 to ORG-020 | COVERED |
| P6.17 | Step 6 Review and publish | ORG-021, ORG-061 | COVERED |
| P6.18 | Field email: required, optional or off | ORG-017, PLAY-027 | COVERED |
| P6.19 | Field date of birth | ORG-017, PLAY-027 | COVERED |
| P6.20 | Field gender | ORG-017, PLAY-027 | COVERED |
| P6.21 | Field T-shirt | ORG-017, PLAY-027 step 4 | COVERED |
| P6.22 | Field club | ORG-017, ORG-027 | COVERED |
| P6.23 | Field emergency contact | ORG-017 (builder only) | MISSING → PLAY-043 (the player never sees it in any step) |
| P6.24 | Field photo | ORG-017 (builder), SYS-060 step 3 (API) | MISSING → PLAY-043 (no player upload in the entry flow; D-25) |
| P6.25 | Always required: name, verified mobile, partner or team, rules acceptance | ORG-017 steps 2, 4, 5 | COVERED |
| P6.26 | Own questions: short answer or list | ORG-018, PLAY-027 | COVERED |
| P6.27 | Entry rules: open and close dates | ORG-019, SYS-032 step 2 | COVERED |
| P6.28 | Entry rules: auto or manual approval | ORG-019, PLAY-032 step 7 | COVERED |
| P6.29 | Entry rules: waitlist or close | ORG-019, PLAY-033 | COVERED |
| P6.30 | Entry rules: partner pairing | ORG-019, ORG-031 | COVERED |
| P6.31 | Money: Razorpay on or off | ORG-019, PLAY-031 step 6 | COVERED |
| P6.32 | Money: refund policy | ORG-019, PLAY-031 step 5, PLAY-040 | COVERED |
| P6.33 | After publishing: edit the form | ORG-027 | COVERED |
| P6.34 | After publishing: add desk entries | ORG-029 | COVERED |
| P6.35 | After publishing: change partners | ORG-030 | COVERED |
| P6.36 | After publishing: manage waitlist | ORG-032 | COVERED |
| P6.37 | After publishing: manage withdrawals | ORG-030, PLAY-040, ORG-067 | COVERED (after the draw: ORG-067, D-21) |
| P6.38 | Assign league owners | ORG-035 | COVERED |
| P6.39 | Owner access switch | ORG-033 | COVERED |
| P6.40 | Auto draw with tap-to-swap | ORG-037, ORG-038 | COVERED |
| P6.41 | Schedule from start time, match length and courts | ORG-041 | COVERED |

### §7 Team owner view

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P7.1 | Log in with registered mobile (WhatsApp code) | OWN-001 | COVERED |
| P7.2 | See only their team | OWN-017, HRD-001 | COVERED |
| P7.3 | Next tie: crests, time, court | OWN-003 | COVERED |
| P7.4 | Next tie: countdown ring | OWN-004 | COVERED |
| P7.5 | Lineup: two eligible players per match | OWN-007, OWN-008 | COVERED |
| P7.6 | Lineup editable until the start | OWN-009 | COVERED |
| P7.7 | Squad: add or edit name | OWN-011, OWN-012 | COVERED |
| P7.8 | Squad: photo | OWN-011 step 3, OWN-012 | COVERED |
| P7.9 | Squad: category, within league limits | OWN-011, OWN-012 step 5 | COVERED |
| P7.10 | Fixtures: season cards | OWN-013 | COVERED |
| P7.11 | Fixtures: league table | OWN-014 | COVERED |
| P7.12 | Owners cannot create leagues, change times or courts | OWN-002 step 4, OWN-017 step 5 | COVERED |
| P7.13 | Owners cannot see other lineups early | OWN-005 step 4, OWN-006 step 4 | COVERED |

### §8 Team submission window

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P8.1 | Opens 30 minutes before the approved start | SYS-020, OWN-004 | COVERED |
| P8.2 | Closes at the start | SYS-020, OWN-009 step 4 | COVERED |
| P8.3 | Moves with the tie | ORG-007 step 6, OWN-004 step 5, MD-002 | COVERED |
| P8.4 | A missed window is fixed by rescheduling | ORG-055, OWN-004 step 4 | COVERED |
| P8.5 | Table row Normal: tie 4:00 PM, window 3:30 to 4:00 PM | SYS-020 step 1 | COVERED |
| P8.6 | Table row Moved: tie 3:00 PM, window 2:30 to 3:00 PM | SYS-020 step 1 | COVERED |

### §9 Referee scoring

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P9.1 | Court PIN; no referee accounts | REF-001 | COVERED |
| P9.2 | Only live matches can be scored | REF-002 | COVERED |
| P9.3 | Tap the side that won | REF-004 | COVERED |
| P9.4 | Serve and score call automatic | REF-004, SYS-015 | COVERED |
| P9.5 | Undo | REF-005 | COVERED |
| P9.6 | Timeouts logged | REF-006, REF-015 | COVERED (kinds and allowance by target: REF-015, D-23) |
| P9.7 | No signal: rallies sync later | REF-007, REF-008 | COVERED |
| P9.8 | Confirming locks the match | REF-009, NEW-022 | COVERED |

### §10 Match lifecycle

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P10.1 | Scheduled, then Live, then Completed and locked | ORG-005 | COVERED (D-22 adds Called: contradiction 12, ORG-066) |
| P10.2 | Each rally stored on its own | REF-004 step 5, SYS-015 | COVERED |
| P10.3 | So undo, corrections, audit history and stats stay reliable | REF-005, ORG-009, SYS-027, PLAY-019 | COVERED |
| P10.4 | Rules set per tournament | ORG-016 (per category, C-17) | COVERED |
| P10.5 | Scoring point by point, in near real time | SYS-012, REF-004 step 3 | COVERED |

### §11 Points table, knockout, following, schedule

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P11.1 | Points table automatic from results | SYS-016, PLAY-012 | COVERED |
| P11.2 | Ties by head to head, then game and point difference | SYS-016 | CHANGED BY D-21 (official order; SYS-016 still has the old one, contradiction 1) |
| P11.3 | Knockout generated from groups | SYS-018, ORG-040 | COVERED |
| P11.4 | Knockout editable by hand | ORG-040 step 3 | COVERED |
| P11.5 | Winners advance automatically | SYS-018 step 3, ORG-040 step 4 | COVERED |
| P11.6 | Following: tournament, category or match, with alerts | PLAY-015, PLAY-021, SYS-023 | COVERED |
| P11.7 | Schedule: any move updates the window | ORG-007 | COVERED |
| P11.8 | Schedule: any move updates the public schedule | ORG-007 step 3, PLAY-011 step 3 | COVERED |
| P11.9 | Scoring opens only for the live match | REF-002 | COVERED |

### §12 Roles and permissions

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P12.1 | Organiser: everything | SYS-021, HRD-001 | COVERED |
| P12.2 | Referee: score the live match on their court; not other matches or settings | SYS-021 step 4, REF-003 step 5, HRD-001 step 3 | COVERED |
| P12.3 | Owner: manage squad, submit lineup in the window; not create leagues or change times | OWN-017, OWN-009 | COVERED |
| P12.4 | Player, viewer: enter and pay, browse, follow, watch; not change results or schedules | SYS-021 step 4, HRD-001 | COVERED |

### §13 Technical stack

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P13.1 | Frontend Next.js, React, TypeScript, Tailwind | SYS-001 | CHANGED BY C-01, L-02 (Expo, NativeWind) |
| P13.2 | Installable web app (PWA) | SYS-025, NEW-012 | COVERED |
| P13.3 | PWA: offline scoring | SYS-040, REF-007 | COVERED |
| P13.4 | PWA: browser alerts | SYS-024, NEW-011 | COVERED |
| P13.5 | Backend Next.js API routes | SYS-013 stub | CHANGED BY L-03, L-06 (Supabase); backend itself is HANDOVER |
| P13.6 | Supabase PostgreSQL with row-level security | SYS-013, HRD-001 | COVERED (stub and role sweep); RLS itself HANDOVER |
| P13.7 | Supabase Realtime | SYS-012 (mock), SYS-013 | COVERED (mock); HANDOVER for the real channel |
| P13.8 | Services Razorpay | SYS-028, SYS-039 (mock) | COVERED (mock); keys HANDOVER |
| P13.9 | Services email, WhatsApp or SMS | SYS-022 (outbox) | COVERED (mock); sender HANDOVER |
| P13.10 | Services YouTube | PLAY-020, ORG-051 | COVERED |
| P13.11 | Hosting Vercel | SYS-026 | CHANGED BY L-03 (static export on Hostinger nginx) |
| P13.12 | GitHub in Flexon's account | — | HANDOVER |

### §14 Deployment and quality

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P14.1 | All accounts in Flexon's name | — | HANDOVER |
| P14.2 | /admin and /owner on one domain | SYS-026 step 2 (C-03) | COVERED |
| P14.3 | Role-based access | SYS-021, SYS-038, HRD-001 | COVERED |
| P14.4 | Rate-limited codes | SYS-021 step 2, PLAY-036 step 6 | COVERED |
| P14.5 | Verified payments | SYS-039 step 3 (webhook is the truth) | COVERED |
| P14.6 | Every score change logged | SYS-027 | COVERED |
| P14.7 | Every move logged | SYS-027, ORG-007 step 4 | COVERED |
| P14.8 | Every refund logged | SYS-027, ORG-048 step 2 | COVERED |
| P14.9 | Daily backups | — | HANDOVER (database job; no frontend feature) |
| P14.10 | Every screen checked at 4 sizes | — | MISSING → HRD-004 (same as P2.20; counted once) |
| P14.11 | Matchday test before launch | MD-001 to MD-006 | COVERED |
| P14.12 | Walkthrough | — | HANDOVER |
| P14.13 | Organiser guide | — | HANDOVER |
| P14.14 | Referee card | NEW-003 step 3 (printable court QR, no PIN) | PARTIAL (the card's how-to-score text is a handover document) |
| P14.15 | Bug fixes after launch | — | HANDOVER |

### §15 to §22

| # | Requirement | Covered by | Status |
|---|---|---|---|
| P15.1 | Native apps excluded | L-02 | COVERED |
| P15.2 | Installable web app covers home-screen install | SYS-025, NEW-012 | COVERED |
| P15.3 | Installable web app covers alerts | SYS-024, NEW-011 | COVERED |
| P15.4 | The API can serve native apps later | L-02, L-05, HRD-003 | COVERED |
| P16.1 | Timeline: 45 days, 5 Oct to 18 Nov, eight bars | — | N/A |
| P17.1 | Development cost: core ₹80,000, additions ₹20,000 | — | N/A |
| P18.1 | Razorpay 2% + GST per payment | SYS-033 step 1, ORG-053 | COVERED |
| P18.2 | Email codes free tier | ORG-052 | COVERED |
| P18.3 | WhatsApp codes about ₹0.12; Meta verification | ORG-052 | COVERED |
| P18.4 | SMS codes ₹0.15 to ₹0.25; DLT registration | ORG-052 | COVERED |
| P18.5 | YouTube live free; Supabase, Vercel, domain costs | — | N/A |
| P19.1 | Payment milestones | — | N/A |
| P20.1 | Pickleball only; Flexon approves the rules | L-09, PLAY-041 | COVERED |
| P20.2 | Design follows the approved prototype | D-17 | CHANGED BY L-16, D-17 (Original+) |
| P20.3 | Flexon opens third-party accounts and KYC | — | HANDOVER |
| P20.4 | Timely approvals; bug fixes included; code and data Flexon's; confidentiality | — | N/A |
| P21.1 | Scoring: doubles best of 3 to 11; singles 1 game to 15 | ORG-016 steps 1 and 2 (C-18) | COVERED |
| P21.2 | Points table: 2 a win; head to head, then difference | SYS-016 | CHANGED BY D-21 |
| P21.3 | Knockout: group winners meet other runners-up | SYS-018 step 1, ORG-040 step 1 | COVERED |
| P21.4 | Six sports: pickleball plus five from Flexon | NEW-001, PLAY-006 step 2 | COVERED |
| P22.1 | Acceptance and signatures | — | N/A |

---

## 3. Walkthrough (`walkthrough.pdf`), by page and screen

### p.1 Cover and p.2 How it fits

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W1.1 | Organiser Today phone, public home phone, scorer phone (preview of later pages) | see pp. 5, 12, 22 | COVERED |
| W1.2 | Bell with unread badge "2"; Matches tab badge "3"; Entries tab badge "4" | PLAY-005 steps 2, 4; ORG-002 step 3 | COVERED |
| W2.1 | Public column: Home, Matches, Events, Players, Log in | PLAY-001 to PLAY-004, PLAY-016, PLAY-009, PLAY-022, PLAY-035 | COVERED (Events CHANGED BY D-12 to Tournaments) |
| W2.2 | Admin column: Today, Tournaments, Entries, Setup | ORG-002 | COVERED |
| W2.3 | Admin: "Full access: every tournament and player" | ORG-064 | MISSING → ORG-064 (counted under P5.3) |
| W2.4 | Referee column: court login, locked, tap scoring, offline, confirm | REF-001, REF-002, REF-004, REF-007, REF-009 | COVERED |
| W2.5 | Team owners column: next tie, lineup, squad, fixtures, limits | OWN-003 to OWN-017 | COVERED |
| W2.6 | "Every change appears everywhere in real time" | SYS-012, SYS-036 | COVERED |

### p.3 A tournament, end to end

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W3.1 | 1 Create: organiser builds the tournament and its entry form, then publishes | ORG-012 to ORG-021, ORG-061 | COVERED |
| W3.2 | 2 Enter: verify mobile, fill the form, pay with Razorpay | PLAY-026 to PLAY-032 | COVERED |
| W3.3 | 3 Prepare: approve entries, close them, make the draw, publish the schedule | ORG-046, ORG-023, ORG-037 to ORG-043 | COVERED |
| W3.4 | 4 Lineups in the 30-minute window | OWN-004 to OWN-009 | COVERED |
| W3.5 | 5 Score every rally, even with no signal | REF-004, REF-007 | COVERED |
| W3.6 | 6 Follow live scores and streams, alerts for changes | PLAY-017 to PLAY-021, SYS-023 | COVERED |
| W3.7 | 7 Results lock, standings and brackets update, records kept for good | REF-009, PLAY-012, PLAY-013, ORG-025 | COVERED |

### p.4 Splash to sport

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W4.1 | Splash: logo and bouncing ball, 1.5 s, tap skips | ECO-001 | CHANGED BY D-12, D-19 (no splash; contradiction 11) |
| W4.2 | Sports: six tiles, Pickleball "Live now", five "Coming soon" | NEW-001 step 2, PLAY-006 step 2 | CHANGED BY D-24 (sport switcher) |
| W4.3 | Pickleball: Tournaments "3 coming up or live, 2 past"; Practice mode "Coming soon" | PLAY-007 step 3 | CHANGED BY D-24 |
| W4.4 | Format: Singles, Doubles, League with counts; "See all tournaments" | PLAY-008 step 4 (chips, no counts) | CHANGED BY D-24 |

### p.5 Home

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W5.1 | Banner: Live pill, "Day 3 of 4, quarter-finals on 4 courts", name, venue line | PLAY-001 step 1 | COVERED |
| W5.2 | Banner buttons Live matches and Tournament page | PLAY-001 step 2 | COVERED |
| W5.3 | "On court now" rail with All matches; cards with court, category, scores, serving line | PLAY-002 | COVERED |
| W5.4 | Tournaments rail: Entries open tag, date stamp, dates and venue, places bar "22 of 80 places left, closes 18 Oct", See all | PLAY-003 (C-13 counts) | COVERED |
| W5.5 | Champions: month tag, event, "84 entries", category to champion rows, Past events | PLAY-004 | PARTIAL (no step checks the entries count on a champions card) |
| W5.6 | Top players rail with All players | PLAY-004 step 2 | COVERED |
| W5.7 | Bell, top right: alerts for what you follow | PLAY-005 step 4 | COVERED |

### p.6 Find a tournament

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W6.1 | Listing: format chips All, Singles, Doubles, League | PLAY-009, NEW-001 | COVERED |
| W6.2 | Listing: Upcoming, Live, Past | PLAY-009 step 1 | COVERED |
| W6.3 | Listing tile: tag, date stamp, name, dates, venue, places bar | PLAY-009 step 5 | COVERED |
| W6.4 | Tournament: Enter "₹1,400 per pair", places left, close date | PLAY-010 step 1, NEW-006 | COVERED |
| W6.5 | Tournament: Follow tournament | PLAY-015 | COVERED |
| W6.6 | Tournament: tabs Overview, Schedule, Rules (upcoming) | PLAY-010 step 3 (C-23) | COVERED |
| W6.7 | Overview facts Dates, Entries "58 of 80", Courts, Format; Categories | PLAY-010 step 2 | COVERED (count is 50 of 80, C-13) |
| W6.8 | Follow sheet: Whole tournament, each category, Save | PLAY-015 | COVERED |

### p.7 Inside a tournament

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W7.1 | Header: "Live now", date stamp, dates and venue, Follow tournament, five tabs | PLAY-010 | COVERED |
| W7.2 | Schedule: "Today, 30 Sep", rows with Result, court, category, round, game scores | PLAY-011 | COVERED |
| W7.3 | Schedule: moves show straight away | PLAY-011 step 3 | COVERED |
| W7.4 | Standings: P, W, L, Games, Points, Pts; green marks who goes through | PLAY-012 | COVERED |
| W7.5 | Standings footnote: "Top 2 go through. Ties split by head to head, then game difference, then point difference." | PLAY-012 step 2 | CHANGED BY D-21 (contradiction 2) |
| W7.6 | Bracket: rounds, Live box, Result box, time box, "Winner QF1" source | PLAY-013 | COVERED |
| W7.7 | Bracket: winners move on; swipe for later rounds | PLAY-013 step 3 | COVERED |
| W7.8 | Rules: scoring, walkovers and paddle rules for the event | PLAY-014, PLAY-041 | COVERED (walkover line CHANGED BY D-22, contradiction 3) |

### p.8 Match centre

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W8.1 | Matches: "Live, Kolkata Open 2026, Day 3 of 4"; Live (3), Upcoming, Results | PLAY-016 | COVERED |
| W8.2 | Matches rows: live dot, court, category, stage, names, serve dot, game chips, points | PLAY-016 step 1 | COVERED |
| W8.3 | Scoreboard: names, earlier game chip, serving ball, points | PLAY-017 | COVERED |
| W8.4 | Serving line "Game 2. Sen / Mehta serving, second server" and call "6–6–2" | PLAY-017 step 1 | COVERED |
| W8.5 | Follow and tournament link "Kolkata Open" | PLAY-021, PLAY-017 step 4 | COVERED |
| W8.6 | Tabs Live, Scorecard, Watch | PLAY-018 to PLAY-020 | CHANGED BY D-12 (one scroll; contradiction 13) |
| W8.7 | Momentum strip of the last 24 rallies with legend | PLAY-018, NEW-028 | COVERED |
| W8.8 | Rally feed rows: call, "Rally to …", Point / Side out / Second server, time | PLAY-018 | COVERED |
| W8.9 | Watch: "Court 1 on YouTube", score beside the stream, source note | PLAY-020 | COVERED (overlay CHANGED BY C-38) |

### p.9 Enter a tournament

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W9.1 | Step bar "Step N of 5, entering …" | PLAY-026 step 2 | COVERED |
| W9.2 | Category rows: radio, name, "18 of 20 places taken", ₹1,400; Continue | PLAY-026 | COVERED |
| W9.3 | Full categories offer the waitlist | PLAY-033 | COVERED |
| W9.4 | Your details: Full name, Mobile +91, "Email for your receipt", Date of birth, T-shirt (optional), Gender, Send code | PLAY-027 | COVERED |
| W9.5 | Verify mobile: six boxes, Verify, "Paste code from message" | PLAY-028, SYS-007, NEW-020 | COVERED |
| W9.6 | Partner: "They get a link to confirm. Your place is held for 48 hours." | PLAY-029 step 1, PLAY-034 | COVERED |
| W9.7 | Partner's name and mobile | PLAY-029 step 2 | COVERED |
| W9.8 | "Find me a partner instead: we pair players of a similar level" | PLAY-029 step 3, ORG-031 | COVERED |
| W9.9 | League entries give a team name | PLAY-030 | COVERED |
| W9.10 | Next time: details already filled in | PLAY-027 step 5 | COVERED |
| W9.11 | Partner step tab bar shows "Me" (logged in by verifying) | PLAY-005 step 3 | COVERED |

### p.10 Pay and confirm

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W10.1 | Pay: line items, Total | PLAY-031 step 1 | COVERED |
| W10.2 | "I accept the rules and refund policy; Full refund until entries close on 18 Oct" | PLAY-031 steps 2, 5 | COVERED |
| W10.3 | Note: paid through Razorpay; GST invoice by email and WhatsApp | PLAY-031, PLAY-032 | COVERED |
| W10.4 | Razorpay sheet: "Flexon Ventures, Razorpay secure checkout", amount | SYS-028 step 1 | COVERED |
| W10.5 | UPI (Google Pay, PhonePe, Paytm), Card (Visa, Mastercard, RuPay), Net banking | SYS-028, NEW-025 | COVERED |
| W10.6 | Entry confirmed, "You're in", receipt, invoice and rules on their way | PLAY-032 | COVERED |
| W10.7 | Ticket: #FX number, category, dates, player, "₹1,400 by UPI"; Go to my entries | PLAY-032 steps 2, 4 | COVERED |
| W10.8 | Me: name, "Logged in with +91 …", My player profile | PLAY-037 | COVERED |
| W10.9 | Me: My entries with Confirmed tag | PLAY-038 | COVERED |
| W10.10 | Me: Following, empty text "Tap Follow on any match to get alerts." | PLAY-039 step 5 | COVERED |
| W10.11 | Me: Log out | PLAY-037 step 4 | COVERED |

### p.11 Alerts and log in

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W11.1 | Alerts: "Schedule changes and updates for what you follow."; newest first | PLAY-025 | COVERED |
| W11.2 | Alert kinds: moved match (schedule change), court change | SYS-023, PLAY-025 | COVERED |
| W11.3 | Alert kind: "Diwali Doubles Bash closes on 18 Oct; Entries closing, 22 places left" | — | MISSING → SYS-061 |
| W11.4 | Profile: back to Players, avatar, area | PLAY-023 | COVERED |
| W11.5 | Profile: "On court now, Court 1. Tap to follow the score." | PLAY-023 step 2 | COVERED |
| W11.6 | Profile: Matches, Won, Win rate, Titles | PLAY-023 step 1 | COVERED |
| W11.7 | Profile: Last 5 matches W/L chips | PLAY-024 step 1 | COVERED |
| W11.8 | Profile: Tournaments played with Playing, Quarter-final, Champion tags | PLAY-024 step 2 | COVERED |
| W11.9 | Profiles update after every match | PLAY-023 step 3 | COVERED |
| W11.10 | Log in: "Choose who you are"; Player, Team owner, Organiser or referee cards | PLAY-035 | COVERED (CHANGED BY D-12: fallback to NEW-002; contradiction 14) |
| W11.11 | Player log in: "We send a 6-digit code. No password needed."; Mobile or Email | PLAY-036 | COVERED |
| W11.12 | Player log in: "Send code by WhatsApp or SMS" | PLAY-036 step 1 (C-21) | COVERED |

### p.12 Running the day (organiser login, Today, courts)

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W12.1 | Login: "Organiser and referee", "Log in to run courts, scores and entries." | ORG-001 | COVERED |
| W12.2 | Login: Organiser / Referee segment | ORG-001 steps 1, 5 | COVERED |
| W12.3 | Login: Work email, "Send login code", then 6-digit code | ORG-001 step 2 | COVERED |
| W12.4 | Login links: "Team owner? Open the team owner view"; "Looking for scores? Flexon Sports Hub" | ORG-001 step 5 (C-08) | COVERED |
| W12.5 | Top bar: FLEXON Organiser, "S. Mukherjee" | ORG-002 step 2 | COVERED |
| W12.6 | Today: "Kolkata Open 2026, Day 3 of 4" | ORG-003 step 1 | COVERED |
| W12.7 | Tile Played "19 of 42" | ORG-003 step 2 | COVERED |
| W12.8 | Tile On court "3 of 4" | ORG-003 step 2 | COVERED |
| W12.9 | Tile Next start "12:30 PM" | ORG-003 step 2 | COVERED |
| W12.10 | Tile Schedule "On time" (delay otherwise) | ORG-003 step 4 | COVERED |
| W12.11 | Courts rail with "Swipe": card per court | ORG-004 | CHANGED BY D-12, D-16 (every court at once: NEW-013) |
| W12.12 | Court card: live tag, names, serve dot, games and points, category, round | ORG-004 step 1 | COVERED |
| W12.13 | Court card: "Referee S. Ghosh, stream on" | ORG-004 step 2 | COVERED |
| W12.14 | Court card buttons Score and Manage | ORG-004 step 3, REF-011 | COVERED |
| W12.15 | Later today: court, category, round, sides, time, in order | ORG-004 step 4, NEW-014 | COVERED |
| W12.16 | Tab bar Today, Tournaments, Entries (badge 4), Setup | ORG-002 | COVERED |

### p.13 Match control

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W13.1 | Back to Today; status line: Live, court, category, round, "Referee S. Ghosh" | ORG-005 | COVERED |
| W13.2 | Live scoreboard with names, serve dot, game chips, serving line, call | ORG-005 step 2 | COVERED |
| W13.3 | Status steps Scheduled, Live (scoring open), Completed (locked) | ORG-005 step 1 | COVERED (Called added by D-22, contradiction 12) |
| W13.4 | Live actions: "Score this match: opens the referee's tap scoring" | ORG-005 step 2, REF-011 | COVERED |
| W13.5 | Action "Move match: new time or court; players and followers are told" | ORG-007 | COVERED |
| W13.6 | Action "Award walkover: when a team doesn't turn up" | ORG-008 | CHANGED BY D-22 → ORG-066 |
| W13.7 | Upcoming: time, court, category, group, referee; dashes for score | ORG-005 step 1 | COVERED |
| W13.8 | Upcoming action "Start match and score: marks it live for viewers" | ORG-006 | COVERED |
| W13.9 | Move sheet: "Jain / Pillai v Qureshi / Gupta. Now 12:30 PM, Court 4." | ORG-007 step 1 | COVERED |
| W13.10 | Move sheet: New time and Court pickers | ORG-007 step 2 | COVERED |
| W13.11 | Move note: "Team lineup window moves to 1:00 to 1:30 PM. Players, team owners and followers get an alert." | ORG-007 step 6 (C-26: league ties only) | COVERED |
| W13.12 | Button "Move and tell everyone" | ORG-007 steps 2, 3 | COVERED |
| W13.13 | Correct: reopen a completed result; every change logged | ORG-009, ORG-010 | COVERED (as a correction sheet; reopening to Live is not offered, which matches L-12) |

### p.14 Create a tournament (wizard steps 1 to 4)

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W14.1 | Step bar "Step N of 6, new tournament"; back to Tournaments | ORG-012 | COVERED |
| W14.2 | Type: Singles "One player per entry" | ORG-013 | COVERED |
| W14.3 | Type: Doubles "Pairs. Players invite their partner" | ORG-013 | COVERED |
| W14.4 | Type: League "Teams with owners and lineup windows. Only organisers can create leagues" | ORG-013 step 1 | COVERED |
| W14.5 | Details: Tournament name | ORG-013 step 2 | COVERED |
| W14.6 | Details: Starts and Ends dates | ORG-013 steps 2, 4 | COVERED |
| W14.7 | Details: Venue | ORG-013 step 2 | COVERED |
| W14.8 | Details: Courts picker ("4 courts") | ORG-013 step 2 | COVERED |
| W14.9 | Details: Photos section (cover and gallery) | ORG-060 (D-25) | COVERED |
| W14.10 | Categories: tick per category with Max pairs and Fee (₹) | ORG-014 step 1 | COVERED |
| W14.11 | Categories: "+ Add a category" | ORG-014 step 2 | COVERED |
| W14.12 | Leagues: teams, squad size, matches in a tie | ORG-015 | COVERED |
| W14.13 | Format: Stage Round robin, Knockout, Groups then KO | ORG-016, ORG-063 | COVERED (knockout draw: ORG-063) |
| W14.14 | Format: Groups 1, 2, 4 | ORG-016 step 1 | COVERED |
| W14.15 | Format: Top N go through 1, 2 | ORG-016 step 1 | COVERED |
| W14.16 | Format: Scoring Side-out or Rally | ORG-016 | COVERED |
| W14.17 | Format: Games to 11, 15, 21 | ORG-016 | COVERED |
| W14.18 | Format: Best of 1, 3 | ORG-016 | COVERED |
| W14.19 | Format: Match length (30 minutes) | ORG-016 | COVERED |
| W14.20 | Format: Points for a win (2 points) | ORG-016 | COVERED |
| W14.21 | Format note: "Ties … split by head to head, then game difference, then point difference. Every game is won by 2." | ORG-016 step 5 | CHANGED BY D-21 (contradiction 4); D-23 adds golden point → ORG-068 |
| W14.22 | Back and Continue on every step | ORG-012 step 2 | COVERED |

### p.15 The entry form (step 5)

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W15.1 | "Choose what players fill in and how entries are handled." | ORG-017 | COVERED |
| W15.2 | Full name: Always required | ORG-017 step 2 | COVERED |
| W15.3 | Mobile number, verified by OTP: Always required | ORG-017 step 2 | COVERED |
| W15.4 | Email: Required / Optional / Not asked | ORG-017 step 1 | COVERED |
| W15.5 | Date of birth | ORG-017 step 1 | COVERED |
| W15.6 | Gender | ORG-017 step 1 | COVERED |
| W15.7 | T-shirt size | ORG-017 step 3 | COVERED |
| W15.8 | Club or academy | ORG-017, ORG-027 | COVERED |
| W15.9 | Emergency contact | ORG-017 (builder); PLAY-043 (player side) | COVERED (player side added, P6.23) |
| W15.10 | Photo | ORG-017 (builder); PLAY-043, SYS-060 (upload) | COVERED (player side added, P6.24) |
| W15.11 | Partner name and mobile: Always required | ORG-017 step 2 | COVERED |
| W15.12 | Accepts rules and refund policy: Always required | ORG-017 step 2 | COVERED |
| W15.13 | "+ Add your own question" | ORG-018 | COVERED |
| W15.14 | Entry controls: Entries open and Entries close dates | ORG-019 | COVERED |
| W15.15 | "Who confirms an entry": Automatic on payment / I approve each | ORG-019 | COVERED |
| W15.16 | "When a category is full": Start a waitlist / Close it | ORG-019 | COVERED |
| W15.17 | "Collect the fee with Razorpay: players pay by UPI, card or net banking" | ORG-019, PLAY-031 step 6 | COVERED |
| W15.18 | "Let players ask for a partner: you pair them before the draw" | ORG-019, ORG-031 | COVERED |
| W15.19 | Refunds picker ("Full refund until entries close") | ORG-019 | COVERED |
| W15.20 | "Preview the form" | ORG-020 | COVERED |
| W15.21 | Your own question sheet: Question, Answer type Short answer / Pick from a list, Add question | ORG-018 | COVERED |
| W15.22 | Entry form preview: "What a player sees when entering …" | ORG-020 | COVERED |

### p.16 Publish and track

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W16.1 | Review: Name, Type, Dates, Categories, Format, Entry form, each with Edit | ORG-021 steps 1, 2 | COVERED |
| W16.2 | Review summary "8 fields, you approve each, entries 20 Oct to 6 Dec" | ORG-021, ORG-019 step 2 | COVERED |
| W16.3 | Note "Publishing lists it on Flexon Sports Hub and opens entries on 20 Oct." | ORG-021 step 3 | COVERED |
| W16.4 | Back and Publish | ORG-021 | COVERED |
| W16.5 | After Publish: registration page and link | ORG-061 (D-25) | COVERED |
| W16.6 | Tournaments: "+ New"; Live, Upcoming, Past | ORG-011 | COVERED |
| W16.7 | Tournament tile shows its next step ("Step 3 of 6: Close entries") | ORG-011 step 2 | COVERED |
| W16.8 | Tournament header: date stamp, name, dates and venue, tabs | ORG-022 | COVERED |
| W16.9 | Progress: Published, Entries open "58 of 80 places taken" | ORG-023 step 1 | COVERED |
| W16.10 | Progress: Close entries with its button | ORG-023 step 2 | COVERED |
| W16.11 | Progress: Make the draw with "Open draw" once entries close | ORG-023 step 2 | COVERED |
| W16.12 | Progress: Publish the schedule | ORG-043 step 1 | COVERED |
| W16.13 | Progress: Results | ORG-025 | COVERED |
| W16.14 | Only the next step has a button | ORG-023 steps 1, 6 | COVERED |

### p.17 Entries and players

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W17.1 | Registration: tag (Entries open or closed) | ORG-026 steps 1, 4 (C-36) | COVERED |
| W17.2 | Registration: "50 of 80 places" with bar | ORG-026 step 1 | COVERED |
| W17.3 | Registration: "Opens 1 Oct, closes 18 Oct" | ORG-026 step 1 | COVERED |
| W17.4 | Preview form | ORG-026 step 3 | COVERED |
| W17.5 | Copy entry link | ORG-026 step 2, ORG-061 | COVERED |
| W17.6 | Fields players fill in (same builder, below) | ORG-027 | COVERED |
| W17.7 | Edit form: own question row "Preferred playing time, Your question, Remove" | ORG-018 step 4, ORG-027 | COVERED |
| W17.8 | Edit form: Entry controls with dates and approval | ORG-027 step 5 | COVERED |
| W17.9 | Players: category chips | ORG-028 step 1 | COVERED |
| W17.10 | Players: "18 entries"; "+ Add entry" | ORG-028, ORG-029 | COVERED |
| W17.11 | Player rows: seed number, pair, "Confirmed, paid", "Waiting for partner to confirm", Edit | ORG-028 steps 1, 3 | COVERED |
| W17.12 | Add an entry sheet: "For players who entered at the desk. They get a WhatsApp confirmation." | ORG-029 steps 1, 3 | COVERED |
| W17.13 | Add entry fields: Category, Player 1 name and mobile, Player 2 name and mobile | ORG-029 step 2 | COVERED |
| W17.14 | "Paid at the desk: skip online payment for this entry" | ORG-029 steps 2, 4 | COVERED |
| W17.15 | Edit: change a partner | ORG-030 step 2 | COVERED |
| W17.16 | Edit: move an entry to the waitlist | ORG-030 step 4 | COVERED |
| W17.17 | Edit: withdraw it with a refund | ORG-030 step 3 | COVERED |

### p.18 League teams

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W18.1 | Teams tab in place of Players; "Teams 5 of 8" | ORG-022 step 2, ORG-033 step 1 | COVERED |
| W18.2 | "+ Add team" | ORG-034 | COVERED |
| W18.3 | Team row: name, "Owner <name>, +91 …" | ORG-033 step 1 | COVERED |
| W18.4 | Access switch per team | ORG-033 steps 2, 3 | COVERED |
| W18.5 | "Assign owner" when no owner; "No owner assigned yet" | ORG-033 step 5, ORG-035 | COVERED |
| W18.6 | Note "Owners log in with this mobile number and can only manage their own team." | ORG-033 step 4 | COVERED |
| W18.7 | Assign owner sheet: team name, Owner's name, Owner's mobile, note, "Assign and send invite" | ORG-035 | COVERED |
| W18.8 | Full control: edit any team or player | ORG-036, ORG-064 | COVERED (players outside squads added as ORG-064) |

### p.19 Draw and schedule

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W19.1 | Draw: Groups 1, 2, 4 | ORG-037 | COVERED |
| W19.2 | "Go through to the knockout" Top 1, Top 2 | ORG-037 step 4 | COVERED |
| W19.3 | Generate again; Edit matchups | ORG-037 step 3, ORG-038 | COVERED |
| W19.4 | Group lists with green edge for who goes through | ORG-037 step 4 | COVERED |
| W19.5 | Seeds spread across groups | SYS-017 step 1, ORG-037 step 2 | COVERED (how seeds are set: suggestion ORG-071) |
| W19.6 | Edit: "Tap one entry, then another, to swap them."; Done editing | ORG-038 | COVERED |
| W19.7 | Confirm the draw | ORG-039 | COVERED |
| W19.8 | Schedule summary "4 courts. 72 matches fit into 18 rounds." | ORG-041 step 1, SYS-019 step 3 | COVERED |
| W19.9 | Schedule rows: time, sides, court, category, group, Move | ORG-041, ORG-042 | COVERED |
| W19.10 | Built from first match time, match length and courts | ORG-041 | COVERED |
| W19.11 | Any slot can be moved | ORG-042 | COVERED |
| W19.12 | Publish: players and followers get the schedule straight away | ORG-043 steps 2, 3 | COVERED |

### p.20 Money and setup

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W20.1 | Entries: "Every payment comes in through Razorpay." | ORG-045 | COVERED |
| W20.2 | Tiles Collected, Razorpay fees, Refunded | ORG-045 (C-28 scope) | COVERED |
| W20.3 | Places taken per category, including "Team League 5/8" | ORG-045 step 1 | COVERED |
| W20.4 | Segments To review (4), Confirmed, Refunds (1) | ORG-046, ORG-048 | COVERED |
| W20.5 | Review row: pair, tournament, category, "Paid ₹1,400", Reject and Approve | ORG-046 | COVERED |
| W20.6 | Review row: team entry "Howrah Heat, Flexon Team League, 8 players, Paid ₹9,600" | ORG-046 title only | MISSING → ORG-065 (counted under P5.21) |
| W20.7 | Review row: "Salt Lake Smashers lineup" | ORG-047 | COVERED |
| W20.8 | Refunds sent back through Razorpay with one tap | ORG-048 | COVERED |
| W20.9 | Setup: "Set once, change any time."; four areas and Log out | ORG-049 | COVERED |
| W20.10 | Courts and referees "4 courts, referee PINs" | ORG-050 | COVERED |
| W20.11 | Live streams "YouTube link for each court" | ORG-051 | COVERED |
| W20.12 | Login codes "Email, WhatsApp or SMS" | ORG-052 | COVERED |
| W20.13 | Payments "Razorpay account" | ORG-053 | COVERED |
| W20.14 | Login codes: "Choose how players and team owners get their 6-digit login code." | ORG-052 | CHANGED BY C-21 (players only) |
| W20.15 | Email code: Free, no per-code cost | ORG-052 step 1 | COVERED |
| W20.16 | WhatsApp code: needs Meta business verification, about ₹0.12 a code | ORG-052 step 1 | COVERED |
| W20.17 | SMS code: needs one-time DLT registration, ₹0.15 to ₹0.25 a code | ORG-052 step 1 | COVERED |
| W20.18 | Login codes Save | ORG-052 steps 2 to 4 | COVERED |

### p.21 Referee login

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W21.1 | Referee segment on the shared login | ORG-001 step 5, REF-001 | COVERED |
| W21.2 | "Your court" chips Court 1 to 4 | REF-001 step 1 | COVERED |
| W21.3 | "Court PIN from the organiser", four boxes, Start scoring | REF-001 step 2, SYS-007 | COVERED |
| W21.4 | "Referees only see the scoring screen for their court." | REF-001 step 1 | COVERED |
| W21.5 | PINs can be reset at any time | ORG-050 step 2 | COVERED |
| W21.6 | A referee cannot change any setting | REF-003 step 5, SYS-021 | COVERED |
| W21.7 | Locked: "Court 4 opens for scoring when the organiser starts the 12:30 PM match" | REF-002 step 1 | COVERED |
| W21.8 | Login links to the team owner view and the Sports Hub | REF-001 step 5 | COVERED |
| W21.9 | Scorer header: close, "Court 1: Men's doubles open", "Quarter-final 1, earlier games 11–5", Online | REF-003 | COVERED |

### p.22 Tap to score

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W22.1 | Tap the half of the court whose team won the rally ("Tap if they won the rally") | REF-004, REF-003 step 2 | COVERED |
| W22.2 | Serving side in yellow; "Serving, second server"; server dots | REF-003 step 3 | COVERED |
| W22.3 | Score call big at the top with "Score call" label | REF-003 step 1 | COVERED |
| W22.4 | Side outs, first and second server worked out for side-out or rally | REF-004, SYS-015 | COVERED |
| W22.5 | Undo takes back the last rally | REF-005 | COVERED |
| W22.6 | Timeout button | REF-006, REF-015 | COVERED |
| W22.7 | Every tap reaches the public view within seconds | REF-004 step 3 | COVERED |
| W22.8 | Match over: "Final, Sen / Mehta won 2–0"; Confirm result highlighted | REF-009 step 2 | COVERED |

### p.23 No signal, no problem

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W23.1 | Badge turns to Offline | REF-007 step 1 | COVERED |
| W23.2 | "2 rallies saved on this phone. They send when the signal is back." | REF-007 step 2 | COVERED |
| W23.3 | "Sent 2 saved rallies"; "Synced. Viewers see the latest score." | REF-008 step 2 | COVERED |
| W23.4 | Confirm result locks; standings and bracket update | REF-009 steps 3 to 5 | COVERED |
| W23.5 | Only organisers can reopen a completed match; the change is logged | ORG-009 step 6, ORG-010 | COVERED |

### p.24 Team owners: next tie

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W24.1 | Login: "Log in with the mobile number the organiser registered for your team." | OWN-001 step 1 | COVERED |
| W24.2 | Mobile +91, "Send code on WhatsApp" | OWN-001 steps 1, 6 | COVERED |
| W24.3 | Login links to the organiser view and the Sports Hub | OWN-001 step 5 | COVERED |
| W24.4 | Top bar "Team owner", owner's name | OWN-002 step 2 | COVERED |
| W24.5 | Notice "The organiser moved this tie from 4:00 PM to 3:00 PM. Your lineup window moved with it." | OWN-003 step 2 | COVERED |
| W24.6 | "Today, 3:00 PM, Court 2", crests and names | OWN-003 step 1 (Court 4 in the seed, D-C4) | COVERED |
| W24.7 | Ring "18:42 left to submit"; "Lineup window open. Opened 2:30 PM, 30 minutes before the tie. It closes when the tie starts." | OWN-004 step 2 | COVERED |
| W24.8 | Pick lineup; "Pick 2 players for each of the 3 matches." | OWN-007 | COVERED |
| W24.9 | "Tie times and courts are set by the organiser. If you miss the window, the organiser can reschedule the tie and a new window opens." | OWN-003 step 4, OWN-004 step 4 | COVERED |
| W24.10 | Pick lineup: "A player can play one doubles match plus the mixed doubles." | OWN-008 step 1 | COVERED |
| W24.11 | Blocks per match with "2 of 2" counter and player chips | OWN-007 steps 2 to 4 | COVERED |
| W24.12 | Submit lineup | OWN-009 | COVERED |
| W24.13 | "Your lineup" with "Submitted 2:44 PM" and rows per match | OWN-005 | COVERED |
| W24.14 | The other team can't see it | OWN-005 step 4 | COVERED |
| W24.15 | Tab bar Next tie, Squad, Fixtures | OWN-002 | COVERED (Payments added, C-24) |

### p.25 Squad and fixtures

| # | Screen element | Covered by | Status |
|---|---|---|---|
| W25.1 | Squad: "8 players. The league allows 6 to 10." | OWN-010 step 1 | COVERED |
| W25.2 | Player cards with photo or initials, name, category, "Tap to edit" | OWN-010 | COVERED |
| W25.3 | "In lineup" tag | OWN-010 step 2 | COVERED |
| W25.4 | Edit player sheet: Change photo, Full name | OWN-011 | COVERED |
| W25.5 | Mobile read-only, "Only the player can change their number." | OWN-011 step 1 | COVERED (owner side) |
| W25.6 | The player can change their own number | — | MISSING → PLAY-045 |
| W25.7 | Plays in Men's / Women's; Remove; Save | OWN-011 | COVERED |
| W25.8 | Add player: "They get a WhatsApp message to confirm they're on your team." | OWN-012 | COVERED |
| W25.9 | Add player fields: Photo "Tap to add a photo", Full name "As on their ID", Mobile, Plays in, Add to squad | OWN-012 | COVERED |
| W25.10 | Fixtures: "Swipe through your season."; tie cards with date, opponent, result tag "Won", "Next up" | OWN-013 | COVERED |
| W25.11 | League table Team, P, W, L, Pts | OWN-014 | COVERED |
| W25.12 | "Top 4 go to the playoffs. 2 points for a tie won." | OWN-014 step 2, ORG-054 | COVERED |
| W25.13 | Log out under Fixtures | OWN-002 step 3 | CHANGED BY D-12 (account in the top bar, research 4.7) |

---

## 4. Ecosystem image (`ecosystem.jpg`)

| # | Element | Covered by | Status |
|---|---|---|---|
| E1 | Title "FLEXON, THE SPORTS ECOSYSTEM" | ECO-002 | COVERED |
| E2 | FLEXON PLAY: "App, tournaments, player profiles, registrations, scores and rankings." | ECO-002 step 1 | COVERED (copy CHANGED BY C-06: "Web app, …") |
| E3 | FLEXON BUILDS: construction, design, flooring, lighting and infrastructure | ECO-004 | COVERED |
| E4 | FLEXON EVENTS: tournament planning, leagues, competitions and sports events | ECO-005 | COVERED |
| E5 | FLEXON VENUES: venue listings, court discovery, bookings and venue partnerships | ECO-006 (information and enquiry only, L-01) | COVERED |
| E6 | Pastel cards with rounded corners | ECO-002 | CHANGED BY C-35, D-17 |

---

## 5. Later decisions that add requirements

| # | Decision and requirement | Covered by | Status |
|---|---|---|---|
| D1 | D-12: three-band home (what is on, pillars, enquiry with WhatsApp and call) | NEW-005, ECO-002 | MISSING → ECO-008 (band 3) |
| D2 | D-12: one-scroll match centre, two panes from lg | PLAY-018 to PLAY-020 still use tabs | PARTIAL (contradiction 13) |
| D3 | D-12: referee Undo names what it removes; slide to confirm; offline strip | NEW-024, NEW-022, REF-007 | COVERED |
| D4 | D-12: organiser court board with Up next and Needs you | NEW-013 to NEW-015 | COVERED |
| D5 | D-18: waitlist place goes to the first complete entry; incomplete keeps position; player and organiser alerted when the hold ends | SYS-032, ORG-032, PLAY-034 | CHANGED BY D-18 (contradictions 15 to 17) |
| D6 | D-20: Pickleball rules guide view | PLAY-041 | COVERED |
| D7 | D-21: official tie-breaks, withdrawn teams leave the standings | SYS-016 (old order), ORG-067 | MISSING → ORG-067 (withdrawal in play); engine fix in contradiction 1 |
| D8 | D-22: Called status with time; game forfeit at 10, match forfeit at 15, organiser may extend | NEW-013 (court state only) | MISSING → ORG-066 |
| D9 | D-23 G-01: end changes and swapping tap areas | — | MISSING → SYS-062, REF-014 |
| D10 | D-23 G-02: toss, choice, starting servers per game | NEW-023 (first server only) | MISSING → REF-013 |
| D11 | D-23 G-03, G-04: time-outs per game by target; kinds | REF-006 (2 a game, one kind) | MISSING → REF-015 |
| D12 | D-23 G-05: conduct penalties | — | MISSING → REF-016 |
| D13 | D-23 G-06: retirement and outcomes | — | MISSING → REF-017 |
| D14 | D-23 G-08: Undo to …, naming every rally removed | NEW-024 (one rally) | MISSING → REF-018 |
| D15 | D-23 G-13, G-14, G-16: golden point, 10-minute rest, third place | — | MISSING → ORG-068, SYS-063 |
| D16 | D-23 / rules-analysis 6 Public: who serves and receives, ends, time-out kind, penalties, outcomes on the match centre | PLAY-017 (server only) | MISSING → PLAY-042 |
| D17 | D-24: NEW-001 to NEW-028 in scope; funnel routes redirect | NEW-*, PLAY-006 to PLAY-008 | COVERED |
| D18 | D-25: photos in the wizard and after publishing; registration page and link; entry-form photo upload | ORG-060, ORG-062, ORG-061, SYS-060, PLAY-043 | COVERED (player upload added as PLAY-043) |

---

## 6. Tournament back office: deep check (proposal §5, §6; walkthrough pp. 12 to 20)

What a tournament director needs, area by area, with the feature that serves it. Every item marked "in the documents" is now covered.

| Area | In the documents: served by | Gap found in this pass |
|---|---|---|
| Wizard steps and every field | ORG-012 to ORG-016, ORG-060, ORG-068 | Knockout-only draw (ORG-063); D-23 settings (ORG-068) |
| Form builder | ORG-017 to ORG-020, ORG-027 | Player side of emergency contact and photo (PLAY-043) |
| Publishing, registration page and link | ORG-021, ORG-061 | none |
| Photos (D-25) | ORG-060, ORG-062, SYS-060 | none |
| Registration tab | ORG-026, ORG-027, ORG-057, ORG-061 | none |
| Players and entries | ORG-028 to ORG-032, ORG-064 | Players directory beyond one tournament (ORG-064); withdrawal after the draw (ORG-067) |
| Teams and owners | ORG-033 to ORG-036, ORG-065 | Approving a team entry (ORG-065) |
| Draw | ORG-037 to ORG-040, ORG-063 | Knockout-only bracket (ORG-063) |
| Schedule | ORG-041 to ORG-043, SYS-063 | Minimum rest (SYS-063, ORG-068) |
| Entries money view | ORG-045, ORG-046, ORG-048, NEW-018 | none |
| Setup: courts, referees, PINs, streams, login codes, payments | ORG-049 to ORG-053, NEW-003 | none |
| Records and champions | ORG-025, ORG-062, PLAY-004 | none |
| Match day control | ORG-003 to ORG-010, NEW-013 to NEW-017, ORG-055, ORG-066 | Call to court and late-arrival forfeits (ORG-066) |
| Organiser's audit trail | SYS-027, ORG-010, NEW-016, ORG-069 | A browsable tournament and Setup history (ORG-069); several features already test "the tournament history shows …" with no feature that builds it |

### Implied by running a real tournament (suggestions, `proposed: true`)

Not in any source document. Each is appended with `proposed: true` and waits for Ishan. The checker requires a proposed feature to cite a `research §` section, so each cites the research section closest to it plus "coverage-check implied" as its real origin.

| Id | Suggestion | Why a director needs it |
|---|---|---|
| ORG-070 | Match-day check-in at the desk, shown on the court board | Know who has arrived before calling a match; feeds the D-22 reporting clock |
| ORG-071 | Seeding: seed by Flexon rating or reorder by hand before the draw | The walkthrough spreads seeds across groups but nothing sets them |
| ORG-072 | Duplicate a past tournament as a draft | Monthly events repeat the same categories and form |
| ORG-073 | CSV export of entries, form answers and payments | T-shirt orders, accounts, GST filing |
| ORG-074 | Announcement to entrants and followers (in-site and browser only, C-22) | Rain delays and venue notices |
| ORG-075 | Suspend and resume a live match | Rain, light or safety stoppages (rules 21.H) |
| ORG-076 | Postpone or cancel a tournament with refunds and alerts in one step | Venue or weather cancellations |
| ORG-077 | Category eligibility: gender, rating ceiling, age group | "3.5" and "Mixed" categories need checks at entry |
| ORG-078 | Printable draw, court schedules and match scoresheet | Venue walls and signed scoresheets (rules G-18) |
| PLAY-046 | Partner hold countdown and resend link | Fewer entries stuck waiting for a partner |

Also noted, not appended: courts are set per tournament in the wizard (Details: courts) and globally in Setup (Courts and referees); when two tournaments run on one day (Kolkata Open and the league, D-C4) the plan does not say which list a court board uses. Worth a decision row.

---

## 7. Handover items (no frontend feature)

Nothing in the feature list tracks these; they belong to Phase 11 (handover) in `docs/progress.md` or to the backend engineer.

1. Daily database backups (proposal §14).
2. All accounts in Flexon's name; GitHub in Flexon's account (§13, §14).
3. Flexon opens third-party accounts and completes KYC: Razorpay, Meta WhatsApp verification, SMS DLT registration (§18, §20).
4. Real Razorpay keys, webhook endpoint and refunds (L-14).
5. Real email, WhatsApp and SMS senders behind `notify()` and the login codes (§13, C-22).
6. Row-level security policies matching the role matrix (L-06, HRD-001).
7. Supabase Realtime channels behind `subscribe()` (§13).
8. Web push sender (NEW-011 needs a backend sender).
9. Walkthrough for Flexon (§14).
10. Organiser guide (§14).
11. Referee card: the how-to-score text; the printable court QR exists (NEW-003) (§14).
12. Bug fixes after launch (§3, §14, §20).

---

## 8. Contradictions between acceptance steps and later decisions

Not edited here; each needs the conductor to change the feature.

1. **SYS-016** (title, steps 1 and 2): uses L-10's order (head to head only for two, then game difference). **D-21** replaces it. Fix: order by matches won; remove withdrawn, retired or forfeited teams; head to head among all tied teams; point difference over all games (not across pools of unequal size); head-to-head point difference; point difference against the next-highest team; points scored; the method that breaks the tie ranks all tied teams; no game difference. Step 2's circle of three is then split by point difference, not game difference. Step 3 ("a walkover counts as a win") needs a ruling on whether a single late-arrival forfeit removes a team (D-21 removes forfeited teams).
2. **PLAY-012** step 2: tie-break note "head to head, game difference, point difference". Fix: print the D-21 order.
3. **PLAY-014** step 2: "ties split by head to head, game difference and point difference" and "walkover 10 minutes after the call". Fix: D-21 order, and D-22's "game forfeit 10 minutes after the call, match forfeit at 15 (10 in a one-game match)".
4. **ORG-016** step 5: wizard note with game difference. Fix: D-21 wording (the walkthrough p.14 note is superseded).
5. **SYS-020** step 4: walkover eligibility from the scheduled start. Fix (**D-22**): count from `calledAt`; game forfeit at 10 minutes, match forfeit at 15 in multi-game matches, match forfeit at 10 in a one-game match; the organiser may extend.
6. **ORG-008** steps 1, 2, 4: "Walkover available" at 12:41 from the 12:30 start, a match walkover 11–0, 11–0 at 10 minutes. Fix (**D-22**): call m104 first; at 10 minutes after the call offer a game forfeit, at 15 a match forfeit; m107 (one game) offers a match forfeit at 10. ORG-066 builds the call.
7. **NEW-015** step 2: "Walkover available" at 12:41 without a call. Fix (**D-22**): items "Game forfeit available" and "Match forfeit available", counted from the call.
8. **ORG-055** step 4: walkovers awarded at 3:10 PM from the tie's start. Fix (**D-22**): call the tie's matches; forfeits at 10 and 15 minutes after the call.
9. **SYS-018** step 5: "no third-place match is ever created". Fix (**D-23**, G-16): none by default, a third-place match when the category asks for one (SYS-063).
10. **REF-009** steps 2 and 3: "Choose Confirm result". Fix (**D-12**): confirm through the slide (NEW-022) or its keyboard path; the button wording no longer applies.
11. **ECO-001** (whole feature) and **SYS-031** step 3: a 1.5-second splash with a bouncing ball. Fix (**D-12**, **D-19**, APPROVED rule 2: "no splash and no intro animation"; the first-open brand moment is dropped): retire ECO-001 or turn it into "/ opens straight on the three bands"; drop the splash clause from SYS-031 step 3.
12. **ORG-005** step 1: three status steps. Fix (**D-22**): add Called between Scheduled and Live, with the call time; state machine 2 changes too.
13. **PLAY-018, PLAY-019, PLAY-020** (and the `?tab=live`, `?tab=card`, `?tab=watch` URLs in REF-004 step 5, ORG-051 step 3, NEW-028 step 1): Live, Scorecard and Watch tabs. Fix (**D-12**): one scroll on phones (compact scoreboard, stream, momentum, feed, scorecard) and two panes from lg; test sections, not tabs.
14. **PLAY-035** step 1: three role cards shown first at /play/login. Fix (**D-12**, NEW-002): /play/login asks for a mobile or email first; the three cards sit behind "I'm not sure".
15. **SYS-032** step 4: promotion goes to "the earliest waitlisted entry". Fix (**D-E10**, **D-18**): order by payment time, then creation; the place goes to the first complete entry; an incomplete entry keeps its position and gets the next place once its partner confirms.
16. **ORG-032** step 2: waitlist "in the order they joined". Fix (**D-E10**, **D-18**): paid first, by payment time; an incomplete entry is skipped, not moved.
17. **PLAY-034** step 6: when the hold ends only the player gets an alert. Fix (**D-18**): the organiser is alerted too.
18. **PLAY-005** title: "tabs Home, Matches (live count), Events, Players, Log in or Me … role login link in the footer". Fix (**D-12**): four destinations Home, Matches, Tournaments, Players with the bell and Log in in the top bar (the steps already say this).
19. **REF-006** title and step 1: one kind of time-out, always 2 a game. Not wrong for games to 11, but **D-23** (G-03, G-04) adds kinds and 3 for games to 21; REF-015 extends it. Fix: point REF-006 at REF-015 so the two do not disagree on the sheet.

Applied 27 Nov by the conductor's agent: items 1 to 19.

---

## 9. New features appended in this pass

In the documents (`proposed: false`):

| Id | Title (short) | Source |
|---|---|---|
| SYS-061 | Alerts for entries opening and closing | walkthrough p.11, proposal §4 |
| SYS-062 | Scoring engine for the D-23 rules | D-23 |
| SYS-063 | Third-place match and minimum rest in the engines | D-23 |
| PLAY-042 | Match centre shows rule events | D-22, D-23 |
| PLAY-043 | Entry step 2 photo, emergency contact, club | proposal §6, D-25 |
| PLAY-044 | Entering a singles category | proposal §3, §4 |
| PLAY-045 | Me: edit my details and change my mobile | walkthrough p.25 |
| ORG-063 | Knockout-only draw | proposal §6 |
| ORG-064 | Organiser players directory | proposal §5, walkthrough pp. 2, 18 |
| ORG-065 | Approve or reject a league team entry | walkthrough p.20 |
| ORG-066 | Call to court and late-arrival forfeits | D-22 |
| ORG-067 | Withdraw an entry from a category in play | D-21 |
| ORG-068 | Wizard step 4 additions | D-23 |
| ORG-069 | Tournament and Setup history | proposal §14 |
| REF-013 | Toss, choice and starting servers | D-23 |
| REF-014 | Change ends | D-23 |
| REF-015 | Time-outs by kind and allowance | D-23 |
| REF-016 | Conduct penalties | D-23 |
| REF-017 | Retirement | D-23 |
| REF-018 | Undo to an earlier rally | D-23 |
| ECO-008 | Home third band: enquiry | D-12 |
| HRD-004 | Every view at four sizes | proposal §2, §14 |

Suggestions (`proposed: true`): ORG-070 to ORG-078, PLAY-046 (section 6).

While this pass ran, the engine tester added D-E15 to D-E25 to `docs/decisions.md` (engine work for D-21 to D-23: positions, ends, time-outs, penalties, outcomes, golden point, standings, late arrival, rest, third place). That work had no feature entry; SYS-062 and SYS-063 now give it one, and both, with ORG-068, follow those rows (end change at half the target rounded up, golden point at target − 1, third place none, match or consolation).

Follow-ups for other owners: ORG-064 adds the route `/organiser/players`, which `docs/route-graph.md` does not list yet; ORG-069 adds History to `/organiser/t/[id]` and `/organiser/setup`. These docs were not edited in this pass.
