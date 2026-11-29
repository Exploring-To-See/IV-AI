# FLEXON frontend: feature graph

Which feature needs which, and the order to build them in. The source is `docs/feature_list.json` (209 features). Everything between the two marker comments at the end of this file is generated from it; the text above them is written by hand.

## How to use it

- **Check the list:** `node scripts/check-feature-list.mjs`. It validates the JSON (fields, unique ids, dependencies exist, no cycles, no dependency on a later phase, 3 to 8 numbered acceptance steps, copy rule L-15, no position or tab-order tests under L-16, every inventory feature still present and unchanged), prints counts by view, status, phase and owner, and prints the build order. It exits with code 1 on any violation.
- **Regenerate this file:** `node scripts/check-feature-list.mjs --graph` rewrites the block between `<!-- feature-graph:start -->` and `<!-- feature-graph:end -->`. Run it after any change to ids, titles, phases, owners, dependencies or the proposed flag. A status change does not touch the block. Without `--graph` the script fails when the block is out of date.
- **The build order is topological:** every feature comes after everything it depends on. It is grouped by phase, and inside a phase it follows the file order of `feature_list.json` wherever the dependencies allow. It is one valid order, not the only one: features with no path between them can be built side by side.
- **Statuses** (set by the conductor only): `todo → building → built → verified → done`. Done means `npm run verify` is green, the acceptance steps were run in Playwright, screenshots exist at 390, 768 and 1440 px in light and dark under `docs/evidence/<feature-id>/`, and the design critic passed it. `evidence` holds that folder's path from `verified` on.

## Phases and owners

| Phase | What | Features |
|---|---|---|
| 3 | Foundation and system: kit, contract, mock backend, engines | 37 |
| 4 | Play: public and player | 52 |
| 5 | Referee | 15 |
| 6 | Organiser | 63 |
| 7 | Team owner | 20 |
| 8 | Ecosystem: FLEXON home, Builds, Events, Venues | 9 |
| 9 | Matchday: journeys across several roles at once | 6 |
| 10 | Hardening | 7 |

A feature sits in the earliest phase in which everything it depends on exists, so a few carry another view's prefix: `REF-011` (the organiser opens the scorer) is in phase 6, `ORG-047` and `ORG-055` (lineup review, lineup missing) are in phase 7, `ORG-056` (enquiries) is in phase 8, `SYS-024` (browser notifications, asked for after the first Follow) is in phase 4 and `SYS-031` (the accessibility sweep) is in phase 10.

`owner` is the agent that writes the code: `flexon-engine-tester` for `src/lib`, `flexon-contract-keeper` for the contract, the mock backend and storage, `flexon-ui-builder` for the kit and every screen. The Playwright spec for each feature (`e2e/features/<feature-id>.spec.ts`) and the matchday specs are written by `flexon-qa-verifier` from the acceptance steps.

**Design gate (L-16, D-08).** Features owned by `flexon-ui-builder` wait for `docs/design/APPROVED.md`. Engine and contract features do not, so in phase 3 they are built first whatever the list order says.

## What changed against the inventory

`docs/feature-inventory.json` has 160 features. All 160 are carried over with the same id, view, route, title, source and prototype status (the check script compares them).

**Split out of a feature that was too big (5).** The original keeps its id and title; the new id takes the named part.

| New id | Split from | What moved |
|---|---|---|
| `SYS-036` | `SYS-011` mock adapter | Snapshots through the storage interface and sync between browser tabs (D-09) |
| `SYS-038` | `SYS-021` sessions and roles | Route guards in the screens; `SYS-021` keeps the session and the role checks of the mock |
| `SYS-039` | `SYS-028` Razorpay checkout | Orders, webhook, idempotency, receipts, invoices and refunds in the mock; `SYS-028` keeps the checkout sheet |
| `SYS-040` | `REF-007`, `REF-008` offline scoring | The stored, ordered, deduplicated score queue; the two referee features keep what the referee sees |
| `ORG-054` | `ORG-044` league | Playoff ties from the top four; `ORG-044` keeps ties, tie results and the league table |

**Added because nothing in the inventory covered it (15).**

| Id | What | Why |
|---|---|---|
| `SYS-032` | Entries engine | `CLAUDE.md` lists it as an engine; audit 6.6, C-13, C-36 |
| `SYS-033` | Money engine | `CLAUDE.md` lists it as an engine; audit 6.7, C-28 |
| `SYS-034` | Lineup eligibility engine | Audit 8.3 and question 4; the mock must refuse an invalid lineup |
| `ORG-055` | Lineup missing at the start | Audit question 3: the organiser reschedules or awards walkovers |
| `ORG-056` | Enquiries listed for the organiser | Audit question 28 |
| `ORG-057` | Reopen entries | Audit 2.2 and section 10 item 41 |
| `MD-001` to `MD-006` | Matchday journeys across roles | Phase 9 had no feature to carry its acceptance steps |
| `HRD-001` to `HRD-003` | Role sweep, performance budget, native readiness | Phase 10 had only `SYS-031` |

**Proposed (29, ids `NEW-001` to `NEW-029`).** New capabilities from `docs/design/research.md` sections 4 and 6. Each has `"proposed": true` and cites its research section. The owner has not approved them: none is built until he does, and no approved feature depends on one (the script checks this). Five of them also change a decision and need a new row in `docs/decisions.md` before they start: `NEW-001` (renames the Events tab, C-32), `NEW-002` (role entry, C-05 and C-08), `NEW-004` and `NEW-019` (a new route each), `NEW-029` (passkeys, L-11).

## Conventions the acceptance steps use

- **Run against the mock backend** on the static export (`npm run build:web`, `npm run serve`), at any of the three Playwright widths unless a step names one.
- **L-16:** steps test behaviour and content. They name routes, roles, labels and data, never a position, an exact layout or a tab order. Where the redesign renames a label, the spec follows `src/copy` and the step's meaning stays.
- **"Reset"** means: the mock store returns to the seed and its clock is frozen at 12:10 PM on the rolling matchday (D-04), unless the step names another time. At that time `m101`, `m102` and `m103` are live, `m104` is due at 12:30 PM on Court 4, and the league tie Salt Lake Smashers v New Town Dinks is due at 3:00 PM (window from 2:30 PM).
- **"Test hook"** means the mock's documented test interface (`SYS-011`, described in `src/api/README.md`). The steps need it to: reset to the seed; freeze, set and advance the clock; step or stop the live-score ticker; call any API method as a chosen role; go offline or fail the next read or write; set the outcome of the next payment or refund; read the message outbox; read the audit log. It exists only in the mock adapter.
- **Logins:** organiser `ops@flexonventures.in` (shown as S. Mukherjee); player and team owner Aarav Sen (`as`) on 98300 12345; New Town Dinks' owner Kabir Mehta on 98300 22211; Howrah Heat's owner on 98311 77788 with access off; referees by court and PIN 2580 (the example PIN of walkthrough p.21 and audit section 4), the same on all four courts in the seed. Codes come from the labelled demo paste helper (questions-log 9); 000000 and PIN 0000 are the wrong values.
- **Engine and contract features** are checked by unit tests (`npm test -- <path>`) plus a browser step where there is something to see.
- **Cross-view checks** ("in a second context ...") use a second Playwright browser context on the same origin, which the mock keeps in step through `SYS-036`.

## Seed facts the steps rely on

For the contract keeper: the acceptance steps assume these when the mock is reset. If the seed must differ, change the steps in the same commit.

| Fact | Source |
|---|---|
| Kolkata Open 2026 `kol26` live, day 3 of 4; Diwali Doubles Bash 2026 `diwali` open for entry; Flexon Team League 2026 `league1` in season with five teams and one tie played | D-04, C-29, audit question 1 |
| Diwali: four categories of 20 at ₹1,400 with 18, 14, 11 and 7 taken (50 of 80); approval by the organiser; waitlist when full; full refund until entries close; own question "Preferred playing time"; SMS codes off | C-13, audit section 4 |
| Aarav Sen has a confirmed Diwali entry in Men's doubles 3.5 with Kabir Mehta; two Diwali entries wait for review (Gupta and Pillai; Banerjee and Roy); one refund request (Dev Malhotra, ₹1,400) | Audit section 4 |
| `m101` Court 1 live at 11–5, 6–6, call "6–6–2"; `m102` Court 2 live at 7–3; `m103` Court 3 live at 12–7 (singles, rally scoring); `m104` 12:30 PM Court 4, Mixed doubles 3.5 Group A, Jain / Pillai on side A; `m105` moved to 3:00 PM Court 2; `m107` 2:00 PM Court 3; `m090` completed 11–7, 11–9 | Audit section 4, C-14 |
| Salt Lake Smashers: owner Aarav Sen, squad of the eight players in audit section 4, fee of ₹9,600 paid, beat Howrah Heat 2–1, next tie v New Town Dinks today at 3:00 PM, moved from 4:00 PM | Audit section 4, C-30 |
| Courts 1 to 4 with referees S. Ghosh, P. Dutta, A. Paul, R. Sarkar; stream links on Courts 1 to 3 | Audit section 4 |

**One clash to settle in the seed.** C-14 moves `m105` to 3:00 PM on Court 2, and the walkthrough puts the league tie Salt Lake Smashers v New Town Dinks on Court 2 at 3:00 PM. Both cannot hold. The steps name the tie by its time only, so either one can move court.

## Graph and build order (generated)

<!-- feature-graph:start -->
Generated by `node scripts/check-feature-list.mjs --graph` from `docs/feature_list.json`. Do not edit between the markers.

248 features, 484 dependencies. An arrow points from a feature to the feature that needs it. A dashed border marks a proposed feature (not approved yet); a dashed, rounded box is a feature of another view.

### Overview: feature groups

The number on an arrow is how many dependencies cross between the two groups.

```mermaid
flowchart LR
  sys_kit["System: kit, shell and platform<br/>24 features, 1 proposed"]
  sys_data["System: contract, mock and data<br/>16 features"]
  sys_engines["System: engines<br/>13 features"]
  play["Play<br/>56 features"]
  referee["Referee<br/>23 features"]
  organiser["Organiser<br/>85 features"]
  owner["Team owner<br/>17 features"]
  eco["Home and ecosystem<br/>8 features"]
  matchday["Matchday<br/>6 features"]
  eco -->|2| organiser
  eco -->|1| sys_kit
  matchday -->|1| sys_kit
  organiser -->|1| eco
  organiser -->|11| matchday
  organiser -->|2| owner
  organiser -->|1| play
  organiser -->|2| referee
  organiser -->|1| sys_data
  organiser -->|2| sys_kit
  owner -->|1| eco
  owner -->|3| matchday
  owner -->|2| organiser
  owner -->|1| play
  owner -->|1| sys_data
  owner -->|2| sys_kit
  play -->|3| eco
  play -->|9| matchday
  play -->|20| organiser
  play -->|1| owner
  play -->|3| referee
  play -->|1| sys_data
  play -->|3| sys_kit
  referee -->|4| matchday
  referee -->|3| organiser
  referee -->|1| sys_data
  referee -->|1| sys_kit
  sys_data -->|1| matchday
  sys_data -->|24| organiser
  sys_data -->|2| owner
  sys_data -->|11| play
  sys_data -->|5| referee
  sys_data -->|9| sys_engines
  sys_data -->|6| sys_kit
  sys_engines -->|12| organiser
  sys_engines -->|3| owner
  sys_engines -->|7| play
  sys_engines -->|5| referee
  sys_engines -->|5| sys_data
  sys_kit -->|8| eco
  sys_kit -->|14| organiser
  sys_kit -->|5| owner
  sys_kit -->|9| play
  sys_kit -->|3| referee
  sys_kit -->|3| sys_data
```

### System (53 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph system_p3["Phase 3: foundation and system"]
    SYS_001["SYS-001<br/>Project scaffold: Expo Router, TypeScript s…"]
    SYS_002["SYS-002<br/>Design tokens and fonts: colours light and…"]
    SYS_005["SYS-005<br/>Base components: buttons, segments, tabs, c…"]
    SYS_004["SYS-004<br/>Shell and responsive layout: top bar, botto…"]
    SYS_006["SYS-006<br/>Bottom sheet and toast"]
    SYS_007["SYS-007<br/>Code input: six-digit code and four-digit P…"]
    SYS_008["SYS-008<br/>Court art, scorer half court, ball and the…"]
    SYS_009["SYS-009<br/>Contract: Zod schemas for every entity in s…"]
    SYS_010["SYS-010<br/>Typed API client interface with an adapter…"]
    SYS_013["SYS-013<br/>Supabase adapter stub with every method sig…"]
    SYS_014["SYS-014<br/>Storage interface: IndexedDB on web, AsyncS…"]
    SYS_003["SYS-003<br/>Theme: follow the device, with a remembered…"]
    SYS_015["SYS-015<br/>Scoring engine: pure replay of a rally log,…"]
    SYS_016["SYS-016<br/>Standings calculator: points per win, head…"]
    SYS_017["SYS-017<br/>Draw generator: snake seeding into 1, 2 or…"]
    SYS_018["SYS-018<br/>Knockout builder: group winners meet runner…"]
    SYS_019["SYS-019<br/>Schedule generator: first match, match leng…"]
    SYS_020["SYS-020<br/>Lineup window maths: opens 30 minutes befor…"]
    SYS_026["SYS-026<br/>Static export, nginx notes and the /admin r…"]
    SYS_025["SYS-025<br/>Installable web app: manifest, icons and a…"]
    SYS_029["SYS-029<br/>Flexon rating calculated from results"]
    SYS_030["SYS-030<br/>Loading, empty, error and not-found states…"]
    SYS_032["SYS-032<br/>Entries engine: places taken and left, entr…"]
    SYS_011["SYS-011<br/>Mock adapter: in-memory store seeded with t…"]
    SYS_012["SYS-012<br/>Realtime subscribe with a live-score ticker…"]
    SYS_021["SYS-021<br/>Sessions, roles and route guards"]
    SYS_022["SYS-022<br/>Message outbox notify : receipts and invoic…"]
    SYS_023["SYS-023<br/>Alerts engine: alerts for followers on move…"]
    SYS_027["SYS-027<br/>Audit log: every score change, undo, timeou…"]
    SYS_033["SYS-033<br/>Money engine: totals for a scope, gateway f…"]
    SYS_034["SYS-034<br/>Lineup eligibility engine: players per tie…"]
    SYS_036["SYS-036<br/>Mock persistence and cross-tab sync: snapsh…"]
    SYS_038["SYS-038<br/>Route guards: each role view sends a missin…"]
    SYS_039["SYS-039<br/>Payments in the mock: orders, capture repor…"]
    SYS_028["SYS-028<br/>Razorpay checkout flow mock : UPI, card, ne…"]
    SYS_040["SYS-040<br/>Offline score queue: every tap saved to sto…"]
    NEW_020["NEW-020<br/>Login code as one input with autofill: one-…"]
    SYS_060["SYS-060<br/>Media API: image upload with client-side re…"]
    SYS_061["SYS-061<br/>Alerts for entries opening and closing on f…"]
    SYS_062["SYS-062<br/>Scoring engine for the D-23 rules: end chan…"]
    SYS_063["SYS-063<br/>Draw and schedule engines: third place none…"]
  end
  subgraph system_p4["Phase 4: play"]
    SYS_024["SYS-024<br/>Browser notifications for alerts, with a pe…"]
    NEW_025["NEW-025<br/>UPI in the checkout: hand-off to an install…"]
    NEW_027["NEW-027<br/>Match summary engine: runs of points, game…"]
  end
  subgraph system_p8["Phase 8: ecosystem"]
    ECO_007["ECO-007<br/>Enquiry form component: name, mobile, email…"]
  end
  subgraph system_p10["Phase 10: hardening"]
    SYS_031["SYS-031<br/>Accessibility and reduced motion"]
    HRD_001["HRD-001<br/>Role enforcement sweep: every guarded route…"]
    HRD_002["HRD-002<br/>Performance budget: first load, live update…"]
    HRD_003["HRD-003<br/>Native readiness: every browser-only capabi…"]
    NEW_011["NEW-011<br/>Web push for follows: match called, game an…"]
    NEW_012["NEW-012<br/>Install prompt, unread count on the icon, a…"]
    NEW_029["NEW-029<br/>Passkeys as an optional faster way back in…"]
    HRD_004["HRD-004<br/>Every view checked at four sizes before lau…"]
  end
  ECO_002(["ECO-002"])
  MD_001(["MD-001"])
  ORG_001(["ORG-001"])
  ORG_002(["ORG-002"])
  OWN_001(["OWN-001"])
  OWN_002(["OWN-002"])
  OWN_017(["OWN-017"])
  PLAY_005(["PLAY-005"])
  PLAY_021(["PLAY-021"])
  PLAY_025(["PLAY-025"])
  PLAY_038(["PLAY-038"])
  REF_003(["REF-003"])
  REF_010(["REF-010"])
  SYS_001 --> SYS_002
  SYS_002 --> SYS_005
  SYS_005 --> SYS_004
  SYS_005 --> SYS_006
  SYS_005 --> SYS_007
  SYS_002 --> SYS_008
  SYS_001 --> SYS_009
  SYS_009 --> SYS_010
  SYS_010 --> SYS_013
  SYS_001 --> SYS_014
  SYS_002 --> SYS_003
  SYS_014 --> SYS_003
  SYS_009 --> SYS_015
  SYS_009 --> SYS_016
  SYS_009 --> SYS_017
  SYS_016 --> SYS_018
  SYS_009 --> SYS_019
  SYS_009 --> SYS_020
  SYS_001 --> SYS_026
  SYS_026 --> SYS_025
  SYS_009 --> SYS_029
  SYS_005 --> SYS_030
  SYS_009 --> SYS_032
  SYS_010 --> SYS_011
  SYS_015 --> SYS_011
  SYS_016 --> SYS_011
  SYS_032 --> SYS_011
  SYS_011 --> SYS_012
  SYS_011 --> SYS_021
  SYS_014 --> SYS_021
  SYS_011 --> SYS_022
  SYS_012 --> SYS_023
  SYS_021 --> SYS_023
  SYS_021 --> SYS_027
  SYS_009 --> SYS_033
  SYS_009 --> SYS_034
  SYS_012 --> SYS_036
  SYS_014 --> SYS_036
  SYS_021 --> SYS_038
  SYS_011 --> SYS_039
  SYS_022 --> SYS_039
  SYS_027 --> SYS_039
  SYS_033 --> SYS_039
  SYS_006 --> SYS_028
  SYS_039 --> SYS_028
  SYS_012 --> SYS_040
  SYS_014 --> SYS_040
  SYS_015 --> SYS_040
  SYS_007 --> NEW_020
  SYS_001 --> SYS_060
  SYS_023 --> SYS_061
  SYS_015 --> SYS_062
  SYS_018 --> SYS_063
  SYS_019 --> SYS_063
  SYS_023 --> SYS_024
  PLAY_021 --> SYS_024
  SYS_028 --> NEW_025
  SYS_015 --> NEW_027
  SYS_005 --> ECO_007
  SYS_011 --> ECO_007
  PLAY_005 --> SYS_031
  ORG_002 --> SYS_031
  OWN_002 --> SYS_031
  REF_003 --> SYS_031
  ECO_002 --> SYS_031
  ORG_002 --> HRD_001
  OWN_017 --> HRD_001
  REF_010 --> HRD_001
  PLAY_038 --> HRD_001
  MD_001 --> HRD_002
  SYS_024 --> HRD_003
  SYS_025 --> HRD_003
  SYS_040 --> HRD_003
  SYS_024 --> NEW_011
  SYS_025 --> NEW_011
  SYS_025 --> NEW_012
  PLAY_025 --> NEW_012
  ORG_001 --> NEW_029
  OWN_001 --> NEW_029
  SYS_031 --> HRD_004
  class NEW_029 proposed;
  class ECO_002,MD_001,ORG_001,ORG_002,OWN_001,OWN_002,OWN_017,PLAY_005,PLAY_021,PLAY_025,PLAY_038,REF_003,REF_010 outside;
```

### Home and ecosystem (8 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph eco_p8["Phase 8: ecosystem"]
    ECO_001["ECO-001<br/>Splash: FLEXON branding with a bouncing bal…"]
    ECO_002["ECO-002<br/>Four pillars: FLEXON PLAY, BUILDS, EVENTS,…"]
    ECO_003["ECO-003<br/>Home links to the role logins and to live s…"]
    ECO_004["ECO-004<br/>FLEXON BUILDS information view with enquiry…"]
    ECO_005["ECO-005<br/>FLEXON EVENTS information view with enquiry…"]
    ECO_006["ECO-006<br/>FLEXON VENUES information view with enquiry…"]
    NEW_005["NEW-005<br/>Home ticker of real facts: live courts, mat…"]
    ECO_008["ECO-008<br/>Enquiry on the business views no band on th…"]
  end
  ECO_007(["ECO-007"])
  ORG_001(["ORG-001"])
  OWN_001(["OWN-001"])
  PLAY_003(["PLAY-003"])
  PLAY_016(["PLAY-016"])
  PLAY_035(["PLAY-035"])
  SYS_004(["SYS-004"])
  SYS_008(["SYS-008"])
  SYS_030(["SYS-030"])
  SYS_004 --> ECO_001
  SYS_008 --> ECO_001
  SYS_004 --> ECO_002
  SYS_030 --> ECO_002
  ECO_002 --> ECO_003
  PLAY_035 --> ECO_003
  PLAY_016 --> ECO_003
  ORG_001 --> ECO_003
  OWN_001 --> ECO_003
  ECO_002 --> ECO_004
  ECO_007 --> ECO_004
  ECO_002 --> ECO_005
  ECO_007 --> ECO_005
  ECO_002 --> ECO_006
  ECO_007 --> ECO_006
  ECO_002 --> NEW_005
  PLAY_003 --> NEW_005
  ECO_002 --> ECO_008
  ECO_007 --> ECO_008
  NEW_005 --> ECO_008
  class ECO_007,ORG_001,OWN_001,PLAY_003,PLAY_016,PLAY_035,SYS_004,SYS_008,SYS_030 outside;
```

### Play (56 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph play_p4["Phase 4: play"]
    PLAY_005["PLAY-005<br/>Play navigation: tabs Home, Matches live co…"]
    PLAY_001["PLAY-001<br/>Home: live-event banner with links to live…"]
    PLAY_002["PLAY-002<br/>Home: 'On court now' rail of live and next…"]
    PLAY_003["PLAY-003<br/>Home: Tournaments rail with dates and a pla…"]
    PLAY_004["PLAY-004<br/>Home: Champions and Top players rails"]
    PLAY_006["PLAY-006<br/>Sports: Pickleball live, five sports 'Comin…"]
    PLAY_007["PLAY-007<br/>Pickleball: Tournaments, or Practice mode '…"]
    PLAY_009["PLAY-009<br/>Tournament listing: format chips, Upcoming,…"]
    PLAY_008["PLAY-008<br/>Format picker: Singles, Doubles, League wit…"]
    PLAY_010["PLAY-010<br/>Tournament header and Overview: banner, Ent…"]
    PLAY_011["PLAY-011<br/>Tournament Schedule tab: matches by day wit…"]
    PLAY_012["PLAY-012<br/>Tournament Standings tab: group table per c…"]
    PLAY_013["PLAY-013<br/>Tournament Bracket tab: rounds with live, r…"]
    PLAY_014["PLAY-014<br/>Tournament Rules tab: scoring, standings, w…"]
    PLAY_015["PLAY-015<br/>Follow tournament sheet: whole tournament o…"]
    PLAY_016["PLAY-016<br/>Matches: Live count , Upcoming, Results"]
    PLAY_017["PLAY-017<br/>Match centre scoreboard: names, game chips,…"]
    PLAY_018["PLAY-018<br/>Match centre Live tab: momentum strip of th…"]
    PLAY_019["PLAY-019<br/>Match centre Scorecard tab: game table, mat…"]
    PLAY_020["PLAY-020<br/>Match centre Watch tab: the court's YouTube…"]
    PLAY_021["PLAY-021<br/>Follow a match upcoming-match state"]
    PLAY_022["PLAY-022<br/>Players: list sorted by win rate with searc…"]
    PLAY_023["PLAY-023<br/>Player profile: stats, Flexon rating, 'On c…"]
    PLAY_024["PLAY-024<br/>Player profile: last five results and tourn…"]
    PLAY_025["PLAY-025<br/>Alerts: list newest first, unread marker, m…"]
    PLAY_026["PLAY-026<br/>Enter step 1, Category: fee and places take…"]
    PLAY_027["PLAY-027<br/>Enter step 2, Your details: the fields and…"]
    PLAY_028["PLAY-028<br/>Enter step 3, Verify mobile: six-digit code…"]
    PLAY_029["PLAY-029<br/>Enter step 4, Partner: invite by name and m…"]
    PLAY_030["PLAY-030<br/>Enter step 4 for leagues, Team: team name a…"]
    PLAY_031["PLAY-031<br/>Enter step 5, Pay: summary, accept rules an…"]
    PLAY_032["PLAY-032<br/>Entry confirmed: ticket with entry number,…"]
    PLAY_033["PLAY-033<br/>Full category: join the waitlist, see posit…"]
    PLAY_034["PLAY-034<br/>Partner confirmation from a link: verify mo…"]
    PLAY_035["PLAY-035<br/>Log in role picker: Player, Team owner, Org…"]
    PLAY_036["PLAY-036<br/>Player log in: mobile with a code by WhatsA…"]
    PLAY_037["PLAY-037<br/>Me: name, verified mobile, link to my playe…"]
    PLAY_038["PLAY-038<br/>Me: my entries with status, entry number, r…"]
    PLAY_039["PLAY-039<br/>Me: following matches, tournaments, categor…"]
    PLAY_040["PLAY-040<br/>Me: withdraw an entry and see the refund un…"]
    NEW_001["NEW-001<br/>Play navigation with four destinations Home…"]
    NEW_004["NEW-004<br/>Court QR for spectators: a link for each co…"]
    NEW_006["NEW-006<br/>Tournament action bar that stays in reach:…"]
    NEW_007["NEW-007<br/>One category picker shared by Schedule, Sta…"]
    NEW_008["NEW-008<br/>Tournament view opens on the tab that fits…"]
    NEW_009["NEW-009<br/>Partners wanted: players who asked for a pa…"]
    NEW_010["NEW-010<br/>Matches grouped by tournament and court, wi…"]
    NEW_026["NEW-026<br/>Share card: a result or an I'm in card made…"]
    NEW_028["NEW-028<br/>Match centre: rule-based summary lines in t…"]
    PLAY_041["PLAY-041<br/>Pickleball rules guide: court and equipment…"]
    PLAY_042["PLAY-042<br/>Match centre shows rule events: who serves…"]
    PLAY_043["PLAY-043<br/>Enter step 2: photo upload, emergency conta…"]
    PLAY_044["PLAY-044<br/>Entering a singles category: four steps, no…"]
    PLAY_045["PLAY-045<br/>Me: edit my details name, area, photo and c…"]
    PLAY_046["PLAY-046<br/>Partner hold countdown on My entries, and r…"]
  end
  subgraph play_p7["Phase 7: team owner"]
    NEW_002["NEW-002<br/>One log-in entry that asks for a mobile num…"]
  end
  NEW_027(["NEW-027"])
  ORG_001(["ORG-001"])
  OWN_001(["OWN-001"])
  SYS_001(["SYS-001"])
  SYS_003(["SYS-003"])
  SYS_004(["SYS-004"])
  SYS_006(["SYS-006"])
  SYS_007(["SYS-007"])
  SYS_008(["SYS-008"])
  SYS_012(["SYS-012"])
  SYS_015(["SYS-015"])
  SYS_016(["SYS-016"])
  SYS_018(["SYS-018"])
  SYS_021(["SYS-021"])
  SYS_022(["SYS-022"])
  SYS_023(["SYS-023"])
  SYS_028(["SYS-028"])
  SYS_029(["SYS-029"])
  SYS_030(["SYS-030"])
  SYS_032(["SYS-032"])
  SYS_039(["SYS-039"])
  SYS_060(["SYS-060"])
  SYS_062(["SYS-062"])
  SYS_004 --> PLAY_005
  SYS_012 --> PLAY_005
  SYS_030 --> PLAY_005
  SYS_023 --> PLAY_005
  PLAY_005 --> PLAY_001
  SYS_008 --> PLAY_001
  PLAY_005 --> PLAY_002
  PLAY_005 --> PLAY_003
  PLAY_005 --> PLAY_004
  PLAY_005 --> PLAY_006
  PLAY_006 --> PLAY_007
  PLAY_005 --> PLAY_009
  PLAY_007 --> PLAY_008
  PLAY_009 --> PLAY_008
  PLAY_009 --> PLAY_010
  PLAY_010 --> PLAY_011
  PLAY_010 --> PLAY_012
  SYS_016 --> PLAY_012
  PLAY_010 --> PLAY_013
  SYS_018 --> PLAY_013
  PLAY_010 --> PLAY_014
  PLAY_010 --> PLAY_015
  SYS_006 --> PLAY_015
  SYS_023 --> PLAY_015
  PLAY_005 --> PLAY_016
  PLAY_016 --> PLAY_017
  SYS_015 --> PLAY_017
  PLAY_017 --> PLAY_018
  PLAY_017 --> PLAY_019
  PLAY_017 --> PLAY_020
  PLAY_017 --> PLAY_021
  SYS_023 --> PLAY_021
  PLAY_005 --> PLAY_022
  PLAY_022 --> PLAY_023
  SYS_029 --> PLAY_023
  PLAY_023 --> PLAY_024
  PLAY_005 --> PLAY_025
  SYS_023 --> PLAY_025
  PLAY_010 --> PLAY_026
  SYS_032 --> PLAY_026
  PLAY_026 --> PLAY_027
  PLAY_027 --> PLAY_028
  SYS_007 --> PLAY_028
  SYS_021 --> PLAY_028
  PLAY_028 --> PLAY_029
  PLAY_028 --> PLAY_030
  PLAY_029 --> PLAY_031
  SYS_028 --> PLAY_031
  PLAY_031 --> PLAY_032
  PLAY_028 --> PLAY_033
  PLAY_029 --> PLAY_034
  SYS_022 --> PLAY_034
  PLAY_005 --> PLAY_035
  PLAY_035 --> PLAY_036
  SYS_007 --> PLAY_036
  SYS_021 --> PLAY_036
  PLAY_036 --> PLAY_037
  PLAY_023 --> PLAY_037
  SYS_003 --> PLAY_037
  PLAY_037 --> PLAY_038
  SYS_039 --> PLAY_038
  PLAY_037 --> PLAY_039
  PLAY_015 --> PLAY_039
  PLAY_021 --> PLAY_039
  PLAY_038 --> PLAY_040
  SYS_039 --> PLAY_040
  PLAY_005 --> NEW_001
  PLAY_009 --> NEW_001
  PLAY_017 --> NEW_004
  PLAY_010 --> NEW_006
  PLAY_032 --> NEW_006
  PLAY_011 --> NEW_007
  PLAY_012 --> NEW_007
  PLAY_013 --> NEW_007
  PLAY_010 --> NEW_008
  PLAY_011 --> NEW_008
  PLAY_010 --> NEW_009
  PLAY_029 --> NEW_009
  PLAY_016 --> NEW_010
  PLAY_021 --> NEW_010
  PLAY_019 --> NEW_026
  PLAY_032 --> NEW_026
  NEW_027 --> NEW_028
  PLAY_018 --> NEW_028
  SYS_001 --> PLAY_041
  NEW_001 --> PLAY_041
  PLAY_017 --> PLAY_042
  PLAY_018 --> PLAY_042
  SYS_062 --> PLAY_042
  PLAY_027 --> PLAY_043
  SYS_060 --> PLAY_043
  PLAY_028 --> PLAY_044
  PLAY_031 --> PLAY_044
  PLAY_037 --> PLAY_045
  PLAY_034 --> PLAY_046
  PLAY_038 --> PLAY_046
  PLAY_036 --> NEW_002
  ORG_001 --> NEW_002
  OWN_001 --> NEW_002
  class NEW_027,ORG_001,OWN_001,SYS_001,SYS_003,SYS_004,SYS_006,SYS_007,SYS_008,SYS_012,SYS_015,SYS_016,SYS_018,SYS_021,SYS_022,SYS_023,SYS_028,SYS_029,SYS_030,SYS_032,SYS_039,SYS_060,SYS_062 outside;
```

### Referee (23 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph referee_p5["Phase 5: referee"]
    REF_001["REF-001<br/>Referee login: pick the court, enter its 4-…"]
    REF_002["REF-002<br/>Locked and empty states: upcoming match not…"]
    REF_003["REF-003<br/>Scorer layout: court and category bar, big…"]
    REF_004["REF-004<br/>Tap the side that won the rally: serve, ser…"]
    REF_005["REF-005<br/>Undo the last rally"]
    REF_006["REF-006<br/>Timeout: logged, with a 60-second countdown"]
    REF_007["REF-007<br/>No signal: the badge turns to Offline and e…"]
    REF_008["REF-008<br/>Back online: saved rallies send in order an…"]
    REF_009["REF-009<br/>Confirm result: locks the match and updates…"]
    REF_010["REF-010<br/>After confirming: the referee stays on thei…"]
    REF_012["REF-012<br/>Resume after a reload and stop two devices…"]
    NEW_021["NEW-021<br/>Screen wake lock on the scorer: the screen…"]
    NEW_022["NEW-022<br/>Slide to confirm the result, with a keyboar…"]
    NEW_023["NEW-023<br/>Pre-match check before the first rally: cou…"]
    NEW_024["NEW-024<br/>Undo names the rally it will remove"]
    REF_013["REF-013<br/>Pre-match toss, choice, starting ends and s…"]
    REF_014["REF-014<br/>Change ends: a step at the end-change point…"]
    REF_015["REF-015<br/>Time-outs by kind and allowance: standard 2…"]
    REF_016["REF-016<br/>Conduct penalties: verbal warning, technica…"]
    REF_017["REF-017<br/>Retire a side, or a player whose partner pl…"]
    REF_018["REF-018<br/>Undo to an earlier rally: pick how far back…"]
  end
  subgraph referee_p6["Phase 6: organiser"]
    REF_011["REF-011<br/>Organiser opens the scorer from Today or ma…"]
    NEW_003["NEW-003<br/>Court QR for referees: a printable code for…"]
  end
  ORG_006(["ORG-006"])
  ORG_050(["ORG-050"])
  PLAY_012(["PLAY-012"])
  PLAY_013(["PLAY-013"])
  PLAY_017(["PLAY-017"])
  SYS_007(["SYS-007"])
  SYS_008(["SYS-008"])
  SYS_027(["SYS-027"])
  SYS_036(["SYS-036"])
  SYS_038(["SYS-038"])
  SYS_040(["SYS-040"])
  SYS_062(["SYS-062"])
  SYS_007 --> REF_001
  SYS_038 --> REF_001
  REF_001 --> REF_002
  REF_001 --> REF_003
  SYS_008 --> REF_003
  REF_003 --> REF_004
  SYS_040 --> REF_004
  PLAY_017 --> REF_004
  REF_004 --> REF_005
  REF_004 --> REF_006
  SYS_027 --> REF_006
  REF_004 --> REF_007
  REF_007 --> REF_008
  REF_004 --> REF_009
  SYS_027 --> REF_009
  PLAY_012 --> REF_009
  PLAY_013 --> REF_009
  REF_009 --> REF_010
  REF_002 --> REF_010
  REF_004 --> REF_012
  SYS_036 --> REF_012
  REF_003 --> NEW_021
  REF_009 --> NEW_022
  REF_003 --> NEW_023
  REF_005 --> NEW_024
  NEW_023 --> REF_013
  SYS_062 --> REF_013
  REF_004 --> REF_014
  SYS_062 --> REF_014
  REF_006 --> REF_015
  SYS_062 --> REF_015
  REF_004 --> REF_016
  SYS_062 --> REF_016
  SYS_027 --> REF_016
  REF_009 --> REF_017
  SYS_062 --> REF_017
  NEW_024 --> REF_018
  REF_005 --> REF_018
  ORG_006 --> REF_011
  REF_001 --> NEW_003
  ORG_050 --> NEW_003
  class ORG_006,ORG_050,PLAY_012,PLAY_013,PLAY_017,SYS_007,SYS_008,SYS_027,SYS_036,SYS_038,SYS_040,SYS_062 outside;
```

### Organiser (85 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph organiser_p6["Phase 6: organiser"]
    ORG_001["ORG-001<br/>Organiser login: Organiser or Referee switc…"]
    ORG_002["ORG-002<br/>Organiser navigation: top bar with the orga…"]
    ORG_003["ORG-003<br/>Today: day summary tiles Played, On court,…"]
    ORG_004["ORG-004<br/>Today: court cards live score or next match…"]
    ORG_005["ORG-005<br/>Match control: scoreboard, status steps Sch…"]
    ORG_006["ORG-006<br/>Start match and score: marks it live for vi…"]
    ORG_007["ORG-007<br/>Move match sheet: new time and court, clash…"]
    ORG_008["ORG-008<br/>Award walkover sheet: pick the side that ge…"]
    ORG_009["ORG-009<br/>Correct the result of a completed match, wi…"]
    ORG_010["ORG-010<br/>Match history: score changes, moves, walkov…"]
    ORG_011["ORG-011<br/>Tournaments: Live, Upcoming, Past tiles tha…"]
    ORG_012["ORG-012<br/>New tournament wizard shell: six steps, ste…"]
    ORG_013["ORG-013<br/>Wizard steps 1 and 2: Type Singles, Doubles…"]
    ORG_014["ORG-014<br/>Wizard step 3: categories with entry limit…"]
    ORG_015["ORG-015<br/>Wizard step 3 for leagues: number of teams,…"]
    ORG_016["ORG-016<br/>Wizard step 4: stage, groups, qualifiers, s…"]
    ORG_017["ORG-017<br/>Form builder: each field Required, Optional…"]
    ORG_018["ORG-018<br/>Form builder: your own questions as a short…"]
    ORG_019["ORG-019<br/>Form builder: entry controls open and close…"]
    ORG_020["ORG-020<br/>Entry form preview sheet: exactly what a pl…"]
    ORG_021["ORG-021<br/>Wizard step 6: review with Edit links, then…"]
    ORG_022["ORG-022<br/>Tournament view header and tabs: Overview,…"]
    ORG_023["ORG-023<br/>Overview: six-step progress where only the…"]
    ORG_024["ORG-024<br/>Overview: set-up summary, editable after pu…"]
    ORG_026["ORG-026<br/>Registration tab: open or closed tag, entri…"]
    ORG_027["ORG-027<br/>Registration tab: change the form after pub…"]
    ORG_028["ORG-028<br/>Players tab: entries by category with seed…"]
    ORG_029["ORG-029<br/>Players tab: Add an entry for a desk sign-u…"]
    ORG_030["ORG-030<br/>Players tab: Edit entry change partner, mov…"]
    ORG_031["ORG-031<br/>Players tab: pair up players who asked for…"]
    ORG_032["ORG-032<br/>Players tab: waitlist and promotion when a…"]
    ORG_033["ORG-033<br/>Teams tab: league teams with owner, mobile…"]
    ORG_034["ORG-034<br/>Teams tab: Add a team"]
    ORG_035["ORG-035<br/>Teams tab: Assign owner by name and mobile,…"]
    ORG_036["ORG-036<br/>Teams tab: edit any team, its squad and its…"]
    ORG_037["ORG-037<br/>Draw tab: choose groups and qualifiers, Gen…"]
    ORG_038["ORG-038<br/>Draw tab: Edit matchups by tapping two entr…"]
    ORG_039["ORG-039<br/>Draw tab: Confirm draw and the confirmed vi…"]
    ORG_040["ORG-040<br/>Draw tab: knockout bracket generated from t…"]
    ORG_041["ORG-041<br/>Schedule tab: build from first match time,…"]
    ORG_042["ORG-042<br/>Schedule tab: move any slot before publishi…"]
    ORG_043["ORG-043<br/>Schedule tab: Publish schedule, then the pu…"]
    ORG_025["ORG-025<br/>Overview: publish results, mark the tournam…"]
    ORG_044["ORG-044<br/>League: generate ties and their matches, re…"]
    ORG_045["ORG-045<br/>Entries: money tiles Collected, Razorpay fe…"]
    ORG_046["ORG-046<br/>Entries: To review and Confirmed lists appr…"]
    ORG_048["ORG-048<br/>Entries: Refunds list with one-tap refund t…"]
    ORG_049["ORG-049<br/>Setup menu: Courts and referees, Live strea…"]
    ORG_050["ORG-050<br/>Courts and referees: a referee per court an…"]
    ORG_051["ORG-051<br/>Live streams: a YouTube live link for each…"]
    ORG_052["ORG-052<br/>Login codes: Email, WhatsApp and SMS option…"]
    ORG_053["ORG-053<br/>Payments: Razorpay account, fee, invoices a…"]
    ORG_054["ORG-054<br/>League playoffs: semi-final and final ties…"]
    ORG_057["ORG-057<br/>Overview: reopen entries before a draw is c…"]
    NEW_013["NEW-013<br/>Court board: every court at once with its s…"]
    NEW_014["NEW-014<br/>Up next queue beside the court board with o…"]
    NEW_015["NEW-015<br/>Needs you list: walkover available, referee…"]
    NEW_016["NEW-016<br/>Activity log drawer on wide screens: every…"]
    NEW_017["NEW-017<br/>Command palette on wide screens: jump to a…"]
    NEW_018["NEW-018<br/>Batch actions on Entries: select several ro…"]
    NEW_019["NEW-019<br/>Court board for a venue screen: a read-only…"]
    ORG_060["ORG-060<br/>Wizard step 2 Photos: cover photo with 16:9…"]
    ORG_061["ORG-061<br/>Registration is open page after Publish: pu…"]
    ORG_062["ORG-062<br/>Tournament photos after publishing: edit th…"]
    ORG_063["ORG-063<br/>Draw tab for a knockout-only category: seed…"]
    ORG_064["ORG-064<br/>Players directory for the organiser: find a…"]
    ORG_065["ORG-065<br/>Entries: approve or reject a league team en…"]
    ORG_066["ORG-066<br/>Call a match to court, and late-arrival for…"]
    ORG_067["ORG-067<br/>Withdraw an entry from a category in play:…"]
    ORG_068["ORG-068<br/>Wizard step 4 additions D-23 : win by 2 or…"]
    ORG_069["ORG-069<br/>Tournament history and Setup history: the o…"]
    ORG_070["ORG-070<br/>Match-day check-in: mark players present at…"]
    ORG_071["ORG-071<br/>Seeding: set the seed order of a category F…"]
    ORG_072["ORG-072<br/>Duplicate a past tournament as a new draft:…"]
    ORG_073["ORG-073<br/>Export a tournament's entries, form answers…"]
    ORG_074["ORG-074<br/>Announcement to a tournament's entrants and…"]
    ORG_075["ORG-075<br/>Suspend and resume a live match rain, light…"]
    ORG_076["ORG-076<br/>Postpone or cancel a tournament: new dates…"]
    ORG_077["ORG-077<br/>Category eligibility: gender, Flexon rating…"]
    ORG_078["ORG-078<br/>Printable sheets for the venue: draw, sched…"]
  end
  subgraph organiser_p7["Phase 7: team owner"]
    ORG_047["ORG-047<br/>Entries: review owners' lineups"]
    ORG_055["ORG-055<br/>Lineup missing at the start of a tie: flagg…"]
  end
  subgraph organiser_p8["Phase 8: ecosystem"]
    ORG_056["ORG-056<br/>Setup: enquiries from FLEXON BUILDS, EVENTS…"]
    ORG_HOME["ORG-HOME<br/>Setup: the organiser edits the FLEXON home'…"]
    ORG_TICKER["ORG-TICKER<br/>Setup: the organiser manages the home's sli…"]
  end
  ECO_002(["ECO-002"])
  ECO_007(["ECO-007"])
  NEW_005(["NEW-005"])
  OWN_009(["OWN-009"])
  PLAY_004(["PLAY-004"])
  PLAY_009(["PLAY-009"])
  PLAY_010(["PLAY-010"])
  PLAY_011(["PLAY-011"])
  PLAY_012(["PLAY-012"])
  PLAY_013(["PLAY-013"])
  PLAY_020(["PLAY-020"])
  PLAY_026(["PLAY-026"])
  PLAY_027(["PLAY-027"])
  PLAY_029(["PLAY-029"])
  PLAY_030(["PLAY-030"])
  PLAY_033(["PLAY-033"])
  PLAY_036(["PLAY-036"])
  PLAY_038(["PLAY-038"])
  REF_001(["REF-001"])
  REF_004(["REF-004"])
  SYS_003(["SYS-003"])
  SYS_004(["SYS-004"])
  SYS_006(["SYS-006"])
  SYS_007(["SYS-007"])
  SYS_012(["SYS-012"])
  SYS_016(["SYS-016"])
  SYS_017(["SYS-017"])
  SYS_018(["SYS-018"])
  SYS_019(["SYS-019"])
  SYS_020(["SYS-020"])
  SYS_022(["SYS-022"])
  SYS_023(["SYS-023"])
  SYS_027(["SYS-027"])
  SYS_033(["SYS-033"])
  SYS_038(["SYS-038"])
  SYS_039(["SYS-039"])
  SYS_060(["SYS-060"])
  SYS_062(["SYS-062"])
  SYS_063(["SYS-063"])
  SYS_007 --> ORG_001
  SYS_038 --> ORG_001
  ORG_001 --> ORG_002
  SYS_004 --> ORG_002
  SYS_012 --> ORG_002
  ORG_002 --> ORG_003
  ORG_002 --> ORG_004
  ORG_004 --> ORG_005
  ORG_005 --> ORG_006
  REF_004 --> ORG_006
  ORG_005 --> ORG_007
  SYS_006 --> ORG_007
  SYS_019 --> ORG_007
  SYS_020 --> ORG_007
  SYS_023 --> ORG_007
  SYS_027 --> ORG_007
  ORG_005 --> ORG_008
  SYS_006 --> ORG_008
  SYS_027 --> ORG_008
  ORG_005 --> ORG_009
  SYS_006 --> ORG_009
  SYS_027 --> ORG_009
  PLAY_012 --> ORG_009
  PLAY_013 --> ORG_009
  ORG_005 --> ORG_010
  SYS_027 --> ORG_010
  ORG_002 --> ORG_011
  ORG_011 --> ORG_012
  ORG_012 --> ORG_013
  ORG_013 --> ORG_014
  SYS_006 --> ORG_014
  ORG_013 --> ORG_015
  ORG_014 --> ORG_016
  ORG_016 --> ORG_017
  ORG_017 --> ORG_018
  SYS_006 --> ORG_018
  ORG_017 --> ORG_019
  ORG_017 --> ORG_020
  SYS_006 --> ORG_020
  ORG_015 --> ORG_021
  ORG_019 --> ORG_021
  PLAY_009 --> ORG_021
  ORG_011 --> ORG_022
  ORG_022 --> ORG_023
  PLAY_010 --> ORG_023
  SYS_027 --> ORG_023
  ORG_022 --> ORG_024
  ORG_022 --> ORG_026
  PLAY_026 --> ORG_026
  SYS_060 --> ORG_026
  ORG_026 --> ORG_027
  ORG_017 --> ORG_027
  PLAY_027 --> ORG_027
  ORG_022 --> ORG_028
  ORG_028 --> ORG_029
  SYS_006 --> ORG_029
  SYS_022 --> ORG_029
  ORG_028 --> ORG_030
  SYS_006 --> ORG_030
  SYS_039 --> ORG_030
  ORG_028 --> ORG_031
  PLAY_029 --> ORG_031
  ORG_030 --> ORG_032
  PLAY_033 --> ORG_032
  ORG_022 --> ORG_033
  ORG_033 --> ORG_034
  SYS_006 --> ORG_034
  ORG_034 --> ORG_035
  SYS_022 --> ORG_035
  ORG_033 --> ORG_036
  ORG_023 --> ORG_037
  SYS_017 --> ORG_037
  ORG_037 --> ORG_038
  ORG_037 --> ORG_039
  PLAY_012 --> ORG_039
  ORG_039 --> ORG_040
  SYS_018 --> ORG_040
  PLAY_013 --> ORG_040
  ORG_039 --> ORG_041
  SYS_019 --> ORG_041
  ORG_041 --> ORG_042
  ORG_041 --> ORG_043
  ORG_007 --> ORG_043
  PLAY_011 --> ORG_043
  SYS_023 --> ORG_043
  ORG_023 --> ORG_025
  ORG_043 --> ORG_025
  PLAY_004 --> ORG_025
  ORG_023 --> ORG_044
  ORG_033 --> ORG_044
  SYS_019 --> ORG_044
  PLAY_012 --> ORG_044
  ORG_002 --> ORG_045
  SYS_033 --> ORG_045
  SYS_039 --> ORG_045
  ORG_045 --> ORG_046
  SYS_022 --> ORG_046
  SYS_039 --> ORG_046
  PLAY_038 --> ORG_046
  ORG_045 --> ORG_048
  SYS_039 --> ORG_048
  SYS_027 --> ORG_048
  ORG_002 --> ORG_049
  SYS_003 --> ORG_049
  ORG_049 --> ORG_050
  SYS_022 --> ORG_050
  REF_001 --> ORG_050
  ORG_049 --> ORG_051
  PLAY_020 --> ORG_051
  ORG_049 --> ORG_052
  PLAY_036 --> ORG_052
  ORG_049 --> ORG_053
  ORG_044 --> ORG_054
  PLAY_013 --> ORG_054
  ORG_023 --> ORG_057
  ORG_004 --> NEW_013
  NEW_013 --> NEW_014
  ORG_006 --> NEW_014
  ORG_004 --> NEW_015
  ORG_008 --> NEW_015
  ORG_046 --> NEW_015
  ORG_010 --> NEW_016
  ORG_002 --> NEW_017
  ORG_011 --> NEW_017
  ORG_046 --> NEW_018
  ORG_048 --> NEW_018
  ORG_004 --> NEW_019
  ORG_013 --> ORG_060
  SYS_060 --> ORG_060
  ORG_021 --> ORG_061
  ORG_026 --> ORG_061
  ORG_060 --> ORG_062
  ORG_024 --> ORG_062
  ORG_037 --> ORG_063
  ORG_039 --> ORG_063
  SYS_018 --> ORG_063
  ORG_002 --> ORG_064
  SYS_027 --> ORG_064
  ORG_046 --> ORG_065
  PLAY_030 --> ORG_065
  ORG_033 --> ORG_065
  ORG_005 --> ORG_066
  ORG_008 --> ORG_066
  NEW_013 --> ORG_066
  SYS_027 --> ORG_066
  SYS_062 --> ORG_066
  ORG_030 --> ORG_067
  SYS_016 --> ORG_067
  PLAY_012 --> ORG_067
  ORG_016 --> ORG_068
  SYS_062 --> ORG_068
  SYS_063 --> ORG_068
  ORG_022 --> ORG_069
  SYS_027 --> ORG_069
  ORG_028 --> ORG_070
  NEW_013 --> ORG_070
  NEW_014 --> ORG_070
  ORG_028 --> ORG_071
  ORG_037 --> ORG_071
  ORG_011 --> ORG_072
  ORG_021 --> ORG_072
  ORG_028 --> ORG_073
  ORG_045 --> ORG_073
  ORG_022 --> ORG_074
  SYS_023 --> ORG_074
  ORG_005 --> ORG_075
  REF_004 --> ORG_075
  ORG_024 --> ORG_076
  ORG_048 --> ORG_076
  ORG_014 --> ORG_077
  PLAY_026 --> ORG_077
  ORG_039 --> ORG_078
  ORG_043 --> ORG_078
  ORG_010 --> ORG_078
  ORG_046 --> ORG_047
  OWN_009 --> ORG_047
  ORG_007 --> ORG_055
  ORG_008 --> ORG_055
  OWN_009 --> ORG_055
  ORG_049 --> ORG_056
  ECO_007 --> ORG_056
  ORG_049 --> ORG_HOME
  ECO_002 --> ORG_HOME
  SYS_060 --> ORG_HOME
  ORG_049 --> ORG_TICKER
  ORG_HOME --> ORG_TICKER
  NEW_005 --> ORG_TICKER
  class ECO_002,ECO_007,NEW_005,OWN_009,PLAY_004,PLAY_009,PLAY_010,PLAY_011,PLAY_012,PLAY_013,PLAY_020,PLAY_026,PLAY_027,PLAY_029,PLAY_030,PLAY_033,PLAY_036,PLAY_038,REF_001,REF_004,SYS_003,SYS_004,SYS_006,SYS_007,SYS_012,SYS_016,SYS_017,SYS_018,SYS_019,SYS_020,SYS_022,SYS_023,SYS_027,SYS_033,SYS_038,SYS_039,SYS_060,SYS_062,SYS_063 outside;
```

### Team owner (17 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph owner_p7["Phase 7: team owner"]
    OWN_001["OWN-001<br/>Owner login: registered mobile and a WhatsA…"]
    OWN_002["OWN-002<br/>Owner navigation: top bar 'Team owner' with…"]
    OWN_003["OWN-003<br/>Next tie card: both crests, time and court,…"]
    OWN_004["OWN-004<br/>Countdown ring and window states: before it…"]
    OWN_007["OWN-007<br/>Pick lineup: two players for each tie match…"]
    OWN_008["OWN-008<br/>Eligibility: a player can play one doubles…"]
    OWN_009["OWN-009<br/>Submit lineup, change it until the start, l…"]
    OWN_005["OWN-005<br/>Your lineup summary with the submitted time…"]
    OWN_006["OWN-006<br/>After the start: both lineups shown and the…"]
    OWN_010["OWN-010<br/>Squad: player cards with photo and category…"]
    OWN_011["OWN-011<br/>Edit player sheet: photo, name, plays in Me…"]
    OWN_012["OWN-012<br/>Add player: photo, full name, mobile, plays…"]
    OWN_013["OWN-013<br/>Fixtures: the season's ties as cards to swi…"]
    OWN_014["OWN-014<br/>League table: P, W, L, Pts with the playoff…"]
    OWN_015["OWN-015<br/>Team fee payment with the Razorpay flow"]
    OWN_016["OWN-016<br/>Receipts and GST invoice for the team fee"]
    OWN_017["OWN-017<br/>Own team only: access paused by the organis…"]
  end
  ORG_007(["ORG-007"])
  ORG_033(["ORG-033"])
  PLAY_017(["PLAY-017"])
  SYS_004(["SYS-004"])
  SYS_006(["SYS-006"])
  SYS_007(["SYS-007"])
  SYS_012(["SYS-012"])
  SYS_016(["SYS-016"])
  SYS_020(["SYS-020"])
  SYS_022(["SYS-022"])
  SYS_028(["SYS-028"])
  SYS_034(["SYS-034"])
  SYS_038(["SYS-038"])
  SYS_007 --> OWN_001
  SYS_038 --> OWN_001
  OWN_001 --> OWN_002
  SYS_004 --> OWN_002
  SYS_012 --> OWN_002
  OWN_002 --> OWN_003
  ORG_007 --> OWN_003
  OWN_003 --> OWN_004
  SYS_020 --> OWN_004
  OWN_004 --> OWN_007
  OWN_007 --> OWN_008
  SYS_034 --> OWN_008
  OWN_008 --> OWN_009
  OWN_009 --> OWN_005
  OWN_005 --> OWN_006
  PLAY_017 --> OWN_006
  OWN_002 --> OWN_010
  OWN_010 --> OWN_011
  SYS_006 --> OWN_011
  OWN_010 --> OWN_012
  SYS_022 --> OWN_012
  OWN_002 --> OWN_013
  OWN_013 --> OWN_014
  SYS_016 --> OWN_014
  OWN_002 --> OWN_015
  SYS_028 --> OWN_015
  OWN_015 --> OWN_016
  OWN_001 --> OWN_017
  ORG_033 --> OWN_017
  class ORG_007,ORG_033,PLAY_017,SYS_004,SYS_006,SYS_007,SYS_012,SYS_016,SYS_020,SYS_022,SYS_028,SYS_034,SYS_038 outside;
```

### Matchday (6 features)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 4;
  classDef outside stroke-dasharray: 2 3;
  subgraph matchday_p9["Phase 9: matchday"]
    MD_001["MD-001<br/>Matchday: the organiser starts a match, the…"]
    MD_002["MD-002<br/>Matchday: the organiser moves a match and a…"]
    MD_003["MD-003<br/>Matchday: a tournament is published, a play…"]
    MD_004["MD-004<br/>Matchday: a league tie from the lineup wind…"]
    MD_005["MD-005<br/>Matchday: a referee loses signal mid-match,…"]
    MD_006["MD-006<br/>Matchday: a tournament runs through all six…"]
  end
  ORG_006(["ORG-006"])
  ORG_007(["ORG-007"])
  ORG_009(["ORG-009"])
  ORG_021(["ORG-021"])
  ORG_025(["ORG-025"])
  ORG_039(["ORG-039"])
  ORG_040(["ORG-040"])
  ORG_043(["ORG-043"])
  ORG_044(["ORG-044"])
  ORG_046(["ORG-046"])
  ORG_048(["ORG-048"])
  OWN_003(["OWN-003"])
  OWN_006(["OWN-006"])
  OWN_014(["OWN-014"])
  PLAY_011(["PLAY-011"])
  PLAY_012(["PLAY-012"])
  PLAY_013(["PLAY-013"])
  PLAY_017(["PLAY-017"])
  PLAY_018(["PLAY-018"])
  PLAY_025(["PLAY-025"])
  PLAY_032(["PLAY-032"])
  PLAY_038(["PLAY-038"])
  PLAY_040(["PLAY-040"])
  REF_008(["REF-008"])
  REF_009(["REF-009"])
  REF_012(["REF-012"])
  SYS_036(["SYS-036"])
  ORG_006 --> MD_001
  REF_009 --> MD_001
  PLAY_018 --> MD_001
  PLAY_012 --> MD_001
  PLAY_013 --> MD_001
  SYS_036 --> MD_001
  ORG_007 --> MD_002
  PLAY_025 --> MD_002
  PLAY_011 --> MD_002
  OWN_003 --> MD_002
  ORG_021 --> MD_003
  PLAY_032 --> MD_003
  ORG_046 --> MD_003
  PLAY_038 --> MD_003
  ORG_048 --> MD_003
  PLAY_040 --> MD_003
  OWN_006 --> MD_004
  OWN_014 --> MD_004
  ORG_044 --> MD_004
  REF_009 --> MD_004
  REF_008 --> MD_005
  REF_012 --> MD_005
  PLAY_017 --> MD_005
  ORG_009 --> MD_005
  ORG_025 --> MD_006
  ORG_039 --> MD_006
  ORG_040 --> MD_006
  ORG_043 --> MD_006
  class ORG_006,ORG_007,ORG_009,ORG_021,ORG_025,ORG_039,ORG_040,ORG_043,ORG_044,ORG_046,ORG_048,OWN_003,OWN_006,OWN_014,PLAY_011,PLAY_012,PLAY_013,PLAY_017,PLAY_018,PLAY_025,PLAY_032,PLAY_038,PLAY_040,REF_008,REF_009,REF_012,SYS_036 outside;
```

### Build order

Topological: every feature comes after everything it depends on. Inside a phase the order is the file order of `docs/feature_list.json` wherever the dependencies allow it. Features marked (proposed) are built only once the owner approves them.

#### Phase 3: foundation and system (41)

1. `SYS-001` Project scaffold: Expo Router, TypeScript strict, NativeWind, Reanimated, react-native-svg. Owner: ui-builder.
2. `SYS-002` Design tokens and fonts: colours light and dark, type scale, spacing, radii, layers, motion; Big Shoulders and Instrument Sans. Owner: ui-builder. After: SYS-001.
3. `SYS-005` Base components: buttons, segments, tabs, chips, tags, rows, facts, notes, inputs, option cards, switch, step bar, tables. Owner: ui-builder. After: SYS-002.
4. `SYS-004` Shell and responsive layout: top bar, bottom tab bar, side rail and multi-column or two-pane layouts on wide screens. Owner: ui-builder. After: SYS-005.
5. `SYS-006` Bottom sheet and toast. Owner: ui-builder. After: SYS-005.
6. `SYS-007` Code input: six-digit code and four-digit PIN boxes. Owner: ui-builder. After: SYS-005.
7. `SYS-008` Court art, scorer half court, ball and the 26 icons as SVG components. Owner: ui-builder. After: SYS-002.
8. `SYS-009` Contract: Zod schemas for every entity in src/contract. Owner: contract-keeper. After: SYS-001.
9. `SYS-010` Typed API client interface with an adapter switch. Owner: contract-keeper. After: SYS-009.
10. `SYS-013` Supabase adapter stub with every method signed and documented. Owner: contract-keeper. After: SYS-010.
11. `SYS-014` Storage interface: IndexedDB on web, AsyncStorage on native. Owner: contract-keeper. After: SYS-001.
12. `SYS-003` Theme: follow the device, with a remembered toggle in Me and Setup. Owner: ui-builder. After: SYS-002, SYS-014.
13. `SYS-015` Scoring engine: pure replay of a rally log, score call string, golden tests. Owner: engine-tester. After: SYS-009.
14. `SYS-016` Standings calculator: points per win, head to head, game difference, point difference. Owner: engine-tester. After: SYS-009.
15. `SYS-017` Draw generator: snake seeding into 1, 2 or 4 groups. Owner: engine-tester. After: SYS-009.
16. `SYS-018` Knockout builder: group winners meet runners-up from another group; winners advance on confirm. Owner: engine-tester. After: SYS-016.
17. `SYS-019` Schedule generator: first match, match length and courts, without clashes, across days. Owner: engine-tester. After: SYS-009.
18. `SYS-020` Lineup window maths: opens 30 minutes before the tie, closes at the start, moves with the tie. Owner: engine-tester. After: SYS-009.
19. `SYS-026` Static export, nginx notes and the /admin redirect. Owner: ui-builder. After: SYS-001.
20. `SYS-025` Installable web app: manifest, icons and a service worker added after export, with an offline shell. Owner: ui-builder. After: SYS-026.
21. `SYS-029` Flexon rating calculated from results. Owner: engine-tester. After: SYS-009.
22. `SYS-030` Loading, empty, error and not-found states; copy check for 'web app' and 'view'. Owner: ui-builder. After: SYS-005.
23. `SYS-032` Entries engine: places taken and left, entry state, waitlist order and promotion, partner hold, duplicate and eligibility checks. Owner: engine-tester. After: SYS-009.
24. `SYS-011` Mock adapter: in-memory store seeded with the Kolkata dataset on a rolling matchday clock. Owner: contract-keeper. After: SYS-010, SYS-015, SYS-016, SYS-032.
25. `SYS-012` Realtime subscribe() with a live-score ticker in the mock. Owner: contract-keeper. After: SYS-011.
26. `SYS-021` Sessions, roles and route guards. Owner: contract-keeper. After: SYS-011, SYS-014.
27. `SYS-022` Message outbox notify(): receipts and invoices, entry confirmations, partner links, owner and player invites, court PINs. Owner: contract-keeper. After: SYS-011.
28. `SYS-023` Alerts engine: alerts for followers on moves, court changes, published schedules, game and match results, entry decisions and lineup windows. Owner: contract-keeper. After: SYS-012, SYS-021.
29. `SYS-027` Audit log: every score change, undo, timeout, move, walkover, correction, approval and refund recorded with who and when. Owner: contract-keeper. After: SYS-021.
30. `SYS-033` Money engine: totals for a scope, gateway fee, GST invoice lines, refund amount by policy, rupee formatting. Owner: engine-tester. After: SYS-009.
31. `SYS-034` Lineup eligibility engine: players per tie match, who may play which match, one doubles or singles match plus the mixed doubles. Owner: engine-tester. After: SYS-009.
32. `SYS-036` Mock persistence and cross-tab sync: snapshots through the storage interface, BroadcastChannel between tabs. Owner: contract-keeper. After: SYS-012, SYS-014.
33. `SYS-038` Route guards: each role view sends a missing or wrong session to its own login and returns after login. Owner: ui-builder. After: SYS-021.
34. `SYS-039` Payments in the mock: orders, capture reported by the webhook, idempotency, receipts, GST invoices and refunds. Owner: contract-keeper. After: SYS-011, SYS-022, SYS-027, SYS-033.
35. `SYS-028` Razorpay checkout flow (mock): UPI, card, net banking; success, failure and cancel. Owner: ui-builder. After: SYS-006, SYS-039.
36. `SYS-040` Offline score queue: every tap saved to storage first with clientId and sequence number, flushed in order, deduplicated by the server. Owner: contract-keeper. After: SYS-012, SYS-014, SYS-015.
37. `NEW-020` Login code as one input with autofill: one-time-code autocomplete, WebOTP where the browser has it, and a paste control. Owner: ui-builder. After: SYS-007.
38. `SYS-060` Media API: image upload with client-side resize, type and size checks, stored through the storage interface in the mock and Supabase Storage later; tournament cover and gallery fields; entry-form photo field uploads; owner squad photos use it (D-25). Owner: contract-keeper. After: SYS-001.
39. `SYS-061` Alerts for entries opening and closing on followed tournaments (the bell lists closing entries). Owner: contract-keeper. After: SYS-023.
40. `SYS-062` Scoring engine for the D-23 rules: end changes, toss and starting servers, time-outs by target and kind, conduct penalties, retirement and forfeit outcomes, golden point. Owner: engine-tester. After: SYS-015.
41. `SYS-063` Draw and schedule engines: third place (none, a match or a consolation bracket) and a minimum rest between a side's matches (D-23 G-14, G-16). Owner: engine-tester. After: SYS-018, SYS-019.

#### Phase 4: play (58)

42. `PLAY-005` Play navigation: tabs Home, Matches (live count), Events, Players, Log in or Me; alert bell with unread count; role login link in the footer. Owner: ui-builder. After: SYS-004, SYS-012, SYS-030, SYS-023.
43. `PLAY-001` Home: live-event banner with links to live matches and the tournament view. Owner: ui-builder. After: PLAY-005, SYS-008.
44. `PLAY-002` Home: 'On court now' rail of live and next match cards that update live. Owner: ui-builder. After: PLAY-005.
45. `PLAY-003` Home: Tournaments rail with dates and a places-left bar. Owner: ui-builder. After: PLAY-005.
46. `PLAY-004` Home: Champions and Top players rails. Owner: ui-builder. After: PLAY-005.
47. `PLAY-006` Sports: Pickleball live, five sports 'Coming soon'. Owner: ui-builder. After: PLAY-005.
48. `PLAY-007` Pickleball: Tournaments, or Practice mode 'Coming soon'. Owner: ui-builder. After: PLAY-006.
49. `PLAY-009` Tournament listing: format chips, Upcoming, Live, Past; tiles; empty state. Owner: ui-builder. After: PLAY-005.
50. `PLAY-008` Format picker: Singles, Doubles, League with tournament counts; 'See all tournaments'. Owner: ui-builder. After: PLAY-007, PLAY-009.
51. `PLAY-010` Tournament header and Overview: banner, Enter button with fee and places, facts, categories or champions. Owner: ui-builder. After: PLAY-009.
52. `PLAY-011` Tournament Schedule tab: matches by day with court and time; message before the schedule is published. Owner: ui-builder. After: PLAY-010.
53. `PLAY-012` Tournament Standings tab: group table per category with qualifiers in green and the tie-break note. Owner: ui-builder. After: PLAY-010, SYS-016.
54. `PLAY-013` Tournament Bracket tab: rounds with live, result and time boxes; swipe for later rounds. Owner: ui-builder. After: PLAY-010, SYS-018.
55. `PLAY-014` Tournament Rules tab: scoring, standings, walkover and paddle rules of this tournament. Owner: ui-builder. After: PLAY-010.
56. `PLAY-015` Follow tournament sheet: whole tournament or chosen categories, Save, Unfollow. Owner: ui-builder. After: PLAY-010, SYS-006, SYS-023.
57. `PLAY-016` Matches: Live (count), Upcoming, Results. Owner: ui-builder. After: PLAY-005.
58. `PLAY-017` Match centre scoreboard: names, game chips, serve ball, points, serving line and score call. Owner: ui-builder. After: PLAY-016, SYS-015.
59. `PLAY-018` Match centre Live tab: momentum strip of the last 24 rallies and the rally feed. Owner: ui-builder. After: PLAY-017.
60. `PLAY-019` Match centre Scorecard tab: game table, match stats, format, referee. Owner: ui-builder. After: PLAY-017.
61. `PLAY-020` Match centre Watch tab: the court's YouTube live stream with the score beside it. Owner: ui-builder. After: PLAY-017.
62. `PLAY-021` Follow a match; upcoming-match state. Owner: ui-builder. After: PLAY-017, SYS-023.
63. `SYS-024` Browser notifications for alerts, with a permission prompt. Owner: ui-builder. After: SYS-023, PLAY-021.
64. `PLAY-022` Players: list sorted by win rate with search by name or area. Owner: ui-builder. After: PLAY-005.
65. `PLAY-023` Player profile: stats, Flexon rating, 'On court now' banner. Owner: ui-builder. After: PLAY-022, SYS-029.
66. `PLAY-024` Player profile: last five results and tournaments played with the round reached. Owner: ui-builder. After: PLAY-023.
67. `PLAY-025` Alerts: list newest first, unread marker, mark read on open, links to the match or tournament. Owner: ui-builder. After: PLAY-005, SYS-023.
68. `PLAY-026` Enter step 1, Category: fee and places taken for each. Owner: ui-builder. After: PLAY-010, SYS-032.
69. `PLAY-027` Enter step 2, Your details: the fields and own questions the organiser switched on, pre-filled for returning players. Owner: ui-builder. After: PLAY-026.
70. `PLAY-028` Enter step 3, Verify mobile: six-digit code that creates the player's profile. Owner: ui-builder. After: PLAY-027, SYS-007, SYS-021.
71. `PLAY-029` Enter step 4, Partner: invite by name and mobile with a 48-hour hold, or 'Find me a partner instead'. Owner: ui-builder. After: PLAY-028.
72. `PLAY-030` Enter step 4 for leagues, Team: team name and squad size; the entrant becomes the team owner. Owner: ui-builder. After: PLAY-028.
73. `PLAY-031` Enter step 5, Pay: summary, accept rules and refund policy, pay with Razorpay. Owner: ui-builder. After: PLAY-029, SYS-028.
74. `PLAY-032` Entry confirmed: ticket with entry number, category, dates, player and amount; receipt and GST invoice. Owner: ui-builder. After: PLAY-031.
75. `PLAY-033` Full category: join the waitlist, see position, get promoted. Owner: ui-builder. After: PLAY-028.
76. `PLAY-034` Partner confirmation from a link: verify mobile and confirm the pairing. Owner: ui-builder. After: PLAY-029, SYS-022.
77. `PLAY-035` Log in role picker: Player, Team owner, Organiser or referee. Owner: ui-builder. After: PLAY-005.
78. `PLAY-036` Player log in: mobile with a code by WhatsApp or SMS, or email; six-digit code. Owner: ui-builder. After: PLAY-035, SYS-007, SYS-021.
79. `PLAY-037` Me: name, verified mobile, link to my player profile, Log out. Owner: ui-builder. After: PLAY-036, PLAY-023, SYS-003.
80. `PLAY-038` Me: my entries with status, entry number, receipt and invoice. Owner: ui-builder. After: PLAY-037, SYS-039.
81. `PLAY-039` Me: following (matches, tournaments, categories) with unfollow. Owner: ui-builder. After: PLAY-037, PLAY-015, PLAY-021.
82. `PLAY-040` Me: withdraw an entry and see the refund under the tournament's refund policy. Owner: ui-builder. After: PLAY-038, SYS-039.
83. `NEW-001` Play navigation with four destinations (Home, Matches, Tournaments, Players), account and alerts beside them, and the sports funnel folded into the Tournaments list. Owner: ui-builder. After: PLAY-005, PLAY-009.
84. `NEW-004` Court QR for spectators: a link for each court that opens the match being played on it. Owner: ui-builder. After: PLAY-017.
85. `NEW-006` Tournament action bar that stays in reach: fee, places left, closing date and Enter; after entering, the player's next match. Owner: ui-builder. After: PLAY-010, PLAY-032.
86. `NEW-007` One category picker shared by Schedule, Standings and Bracket, remembered for each person. Owner: ui-builder. After: PLAY-011, PLAY-012, PLAY-013.
87. `NEW-008` Tournament view opens on the tab that fits its state: Overview when upcoming, today's schedule when live, results when completed. Owner: ui-builder. After: PLAY-010, PLAY-011.
88. `NEW-009` Partners wanted: players who asked for a partner are listed by category when the organiser allows partner requests. Owner: ui-builder. After: PLAY-010, PLAY-029.
89. `NEW-010` Matches grouped by tournament and court, with the matches you follow pinned first. Owner: ui-builder. After: PLAY-016, PLAY-021.
90. `NEW-025` UPI in the checkout: hand-off to an installed UPI payment choice on phones, a QR to scan on desktop, and a pending state while the payment is confirmed. Owner: ui-builder. After: SYS-028.
91. `NEW-026` Share card: a result or an "I'm in" card made on the device and sent through the system share sheet, with a copy-link fallback. Owner: ui-builder. After: PLAY-019, PLAY-032.
92. `NEW-027` Match summary engine: runs of points, game lines and turning points written by rule from the rally log. Owner: engine-tester. After: SYS-015.
93. `NEW-028` Match centre: rule-based summary lines in the feed and a momentum strip for the whole game. Owner: ui-builder. After: NEW-027, PLAY-018.
94. `PLAY-041` Pickleball rules guide: court and equipment, how a rally works, scoring with a worked score-call example, ends and time-outs, line calls and etiquette, common mistakes, glossary, and the rules FLEXON tournaments use, with diagrams and a link to the official rulebook. Owner: ui-builder. After: SYS-001, NEW-001.
95. `PLAY-042` Match centre shows rule events: who serves and receives, ends changed, time-out kind and clock, penalties, called to court, and results that were not played out. Owner: ui-builder. After: PLAY-017, PLAY-018, SYS-062.
96. `PLAY-043` Enter step 2: photo upload, emergency contact and club or academy when the organiser switches them on. Owner: ui-builder. After: PLAY-027, SYS-060.
97. `PLAY-044` Entering a singles category: four steps, no partner step. Owner: ui-builder. After: PLAY-028, PLAY-031.
98. `PLAY-045` Me: edit my details (name, area, photo) and change my mobile number with a new code. Owner: ui-builder. After: PLAY-037.
99. `PLAY-046` Partner hold countdown on My entries, and resend the partner link (player and organiser). Owner: ui-builder. After: PLAY-034, PLAY-038.

#### Phase 5: referee (21)

100. `REF-001` Referee login: pick the court, enter its 4-digit PIN. Owner: ui-builder. After: SYS-007, SYS-038.
101. `REF-002` Locked and empty states: upcoming match not started, nothing scheduled on the court. Owner: ui-builder. After: REF-001.
102. `REF-003` Scorer layout: court and category bar, big score call, two half-court tap areas with names, serving marker and game dots. Owner: ui-builder. After: REF-001, SYS-008.
103. `REF-004` Tap the side that won the rally: serve, server number and score call update automatically. Owner: ui-builder. After: REF-003, SYS-040, PLAY-017.
104. `REF-005` Undo the last rally. Owner: ui-builder. After: REF-004.
105. `REF-006` Timeout: logged, with a 60-second countdown. Owner: ui-builder. After: REF-004, SYS-027.
106. `REF-007` No signal: the badge turns to Offline and each rally is saved on the phone and counted. Owner: ui-builder. After: REF-004.
107. `REF-008` Back online: saved rallies send in order and the screen shows Synced. Owner: ui-builder. After: REF-007.
108. `REF-009` Confirm result: locks the match and updates standings and bracket. Owner: ui-builder. After: REF-004, SYS-027, PLAY-012, PLAY-013.
109. `REF-010` After confirming: the referee stays on their court and sees the next match. Owner: ui-builder. After: REF-009, REF-002.
110. `REF-012` Resume after a reload and stop two devices scoring one match. Owner: ui-builder. After: REF-004, SYS-036.
111. `NEW-021` Screen wake lock on the scorer: the screen stays on for the whole match, with advice when the browser refuses. Owner: ui-builder. After: REF-003.
112. `NEW-022` Slide to confirm the result, with a keyboard and screen-reader equivalent. Owner: ui-builder. After: REF-009.
113. `NEW-023` Pre-match check before the first rally: court, category, both sides, format, first server and connection. Owner: ui-builder. After: REF-003.
114. `NEW-024` Undo names the rally it will remove. Owner: ui-builder. After: REF-005.
115. `REF-013` Pre-match toss, choice, starting ends and starting server of each team; starting server again between games. Owner: ui-builder. After: NEW-023, SYS-062.
116. `REF-014` Change ends: a step at the end-change point and between games, a 1-minute clock, and the tap areas swap. Owner: ui-builder. After: REF-004, SYS-062.
117. `REF-015` Time-outs by kind and allowance: standard (2, or 3 for games to 21), medical, referee and equipment; 15-second warning and "Time in". Owner: ui-builder. After: REF-006, SYS-062.
118. `REF-016` Conduct penalties: verbal warning, technical warning, technical foul with the point change, and escalations. Owner: ui-builder. After: REF-004, SYS-062, SYS-027.
119. `REF-017` Retire a side, or a player whose partner plays on; the outcome is recorded with the reason. Owner: ui-builder. After: REF-009, SYS-062.
120. `REF-018` Undo to an earlier rally: pick how far back, with every rally it removes named. Owner: ui-builder. After: NEW-024, REF-005.

#### Phase 6: organiser (82)

121. `ORG-001` Organiser login: Organiser or Referee switch, work email and six-digit code, links to the owner view and the Sports Hub. Owner: ui-builder. After: SYS-007, SYS-038.
122. `ORG-002` Organiser navigation: top bar with the organiser's name; tabs Today, Tournaments, Entries (review count), Setup. Owner: ui-builder. After: ORG-001, SYS-004, SYS-012.
123. `ORG-003` Today: day summary tiles (Played, On court, Next start, Schedule). Owner: ui-builder. After: ORG-002.
124. `ORG-004` Today: court cards (live score or next match, referee, stream, Score or Start, Manage) and the Later today list. Owner: ui-builder. After: ORG-002.
125. `ORG-005` Match control: scoreboard, status steps (Scheduled, Live scoring open, Completed locked) and actions by status. Owner: ui-builder. After: ORG-004.
126. `ORG-006` Start match and score: marks it live for viewers and opens scoring for that court's referee. Owner: ui-builder. After: ORG-005, REF-004.
127. `ORG-007` Move match sheet: new time and court, clash check, lineup window recalculated for league ties, alerts to players, owners and followers. Owner: ui-builder. After: ORG-005, SYS-006, SYS-019, SYS-020, SYS-023, SYS-027.
128. `ORG-008` Award walkover sheet: pick the side that gets the match. Owner: ui-builder. After: ORG-005, SYS-006, SYS-027.
129. `ORG-009` Correct the result of a completed match, with a reason, logged. Owner: ui-builder. After: ORG-005, SYS-006, SYS-027, PLAY-012, PLAY-013.
130. `ORG-010` Match history: score changes, moves, walkovers and corrections for this match. Owner: ui-builder. After: ORG-005, SYS-027.
131. `ORG-011` Tournaments: Live, Upcoming, Past; tiles that show the next step; New. Owner: ui-builder. After: ORG-002.
132. `ORG-012` New tournament wizard shell: six steps, step bar, Back and Continue, validation. Owner: ui-builder. After: ORG-011.
133. `ORG-013` Wizard steps 1 and 2: Type (Singles, Doubles, League) and Details (name, dates, venue, courts). Owner: ui-builder. After: ORG-012.
134. `ORG-014` Wizard step 3: categories with entry limit and fee; Add a category sheet. Owner: ui-builder. After: ORG-013, SYS-006.
135. `ORG-015` Wizard step 3 for leagues: number of teams, fee per team, squad minimum and maximum, matches in each tie. Owner: ui-builder. After: ORG-013.
136. `ORG-016` Wizard step 4: stage, groups, qualifiers, side-out or rally, games to 11, 15 or 21, best of 1 or 3, match length, points per win. Owner: ui-builder. After: ORG-014.
137. `ORG-017` Form builder: each field Required, Optional or Not asked; name, mobile, partner or team, and rules always required. Owner: ui-builder. After: ORG-016.
138. `ORG-018` Form builder: your own questions as a short answer or a pick from a list. Owner: ui-builder. After: ORG-017, SYS-006.
139. `ORG-019` Form builder: entry controls (open and close dates, automatic or manual approval, waitlist or close, Razorpay on or off, partner pairing, refund policy). Owner: ui-builder. After: ORG-017.
140. `ORG-020` Entry form preview sheet: exactly what a player will see. Owner: ui-builder. After: ORG-017, SYS-006.
141. `ORG-021` Wizard step 6: review with Edit links, then Publish. Owner: ui-builder. After: ORG-015, ORG-019, PLAY-009.
142. `ORG-022` Tournament view header and tabs: Overview, Registration, Players or Teams, Draw, Schedule. Owner: ui-builder. After: ORG-011.
143. `ORG-023` Overview: six-step progress where only the next step has a button; Close entries. Owner: ui-builder. After: ORG-022, PLAY-010, SYS-027.
144. `ORG-024` Overview: set-up summary, editable after publishing. Owner: ui-builder. After: ORG-022.
145. `ORG-026` Registration tab: open or closed tag, entries against places, dates, Preview form, Copy entry link. Owner: ui-builder. After: ORG-022, PLAY-026, SYS-060.
146. `ORG-027` Registration tab: change the form after publishing and save. Owner: ui-builder. After: ORG-026, ORG-017, PLAY-027.
147. `ORG-028` Players tab: entries by category with seed and status. Owner: ui-builder. After: ORG-022.
148. `ORG-029` Players tab: Add an entry for a desk sign-up, marked paid at the desk. Owner: ui-builder. After: ORG-028, SYS-006, SYS-022.
149. `ORG-030` Players tab: Edit entry (change partner, move to waitlist, withdraw with a refund). Owner: ui-builder. After: ORG-028, SYS-006, SYS-039.
150. `ORG-031` Players tab: pair up players who asked for a partner, before the draw. Owner: ui-builder. After: ORG-028, PLAY-029.
151. `ORG-032` Players tab: waitlist and promotion when a place frees. Owner: ui-builder. After: ORG-030, PLAY-033.
152. `ORG-033` Teams tab: league teams with owner, mobile and an access switch. Owner: ui-builder. After: ORG-022.
153. `ORG-034` Teams tab: Add a team. Owner: ui-builder. After: ORG-033, SYS-006.
154. `ORG-035` Teams tab: Assign owner by name and mobile, with a WhatsApp invite. Owner: ui-builder. After: ORG-034, SYS-022.
155. `ORG-036` Teams tab: edit any team, its squad and its players. Owner: ui-builder. After: ORG-033.
156. `ORG-037` Draw tab: choose groups and qualifiers, Generate draw, Generate again. Owner: ui-builder. After: ORG-023, SYS-017.
157. `ORG-038` Draw tab: Edit matchups by tapping two entries to swap them. Owner: ui-builder. After: ORG-037.
158. `ORG-039` Draw tab: Confirm draw and the confirmed view. Owner: ui-builder. After: ORG-037, PLAY-012.
159. `ORG-040` Draw tab: knockout bracket generated from the groups, editable by hand. Owner: ui-builder. After: ORG-039, SYS-018, PLAY-013.
160. `ORG-041` Schedule tab: build from first match time, match length and courts. Owner: ui-builder. After: ORG-039, SYS-019.
161. `ORG-042` Schedule tab: move any slot before publishing, with clash warnings. Owner: ui-builder. After: ORG-041.
162. `ORG-043` Schedule tab: Publish schedule, then the published list with Move, Live and Done. Owner: ui-builder. After: ORG-041, ORG-007, PLAY-011, SYS-023.
163. `ORG-025` Overview: publish results, mark the tournament completed and record champions. Owner: ui-builder. After: ORG-023, ORG-043, PLAY-004.
164. `ORG-044` League: generate ties and their matches, record tie results, league table and playoffs. Owner: ui-builder. After: ORG-023, ORG-033, SYS-019, PLAY-012.
165. `ORG-045` Entries: money tiles (Collected, Razorpay fees, Refunded) and places taken per category, for a chosen tournament or all. Owner: ui-builder. After: ORG-002, SYS-033, SYS-039.
166. `ORG-046` Entries: To review and Confirmed lists; approve or reject entries and teams. Owner: ui-builder. After: ORG-045, SYS-022, SYS-039, PLAY-038.
167. `ORG-048` Entries: Refunds list with one-tap refund through Razorpay. Owner: ui-builder. After: ORG-045, SYS-039, SYS-027.
168. `ORG-049` Setup menu: Courts and referees, Live streams, Login codes, Payments; Log out. Owner: ui-builder. After: ORG-002, SYS-003.
169. `ORG-050` Courts and referees: a referee per court and New PIN. Owner: ui-builder. After: ORG-049, SYS-022, REF-001.
170. `ORG-051` Live streams: a YouTube live link for each court. Owner: ui-builder. After: ORG-049, PLAY-020.
171. `ORG-052` Login codes: Email, WhatsApp and SMS options with their cost. Owner: ui-builder. After: ORG-049, PLAY-036.
172. `ORG-053` Payments: Razorpay account, fee, invoices and refunds summary. Owner: ui-builder. After: ORG-049.
173. `ORG-054` League playoffs: semi-final and final ties made from the top four of the league table. Owner: ui-builder. After: ORG-044, PLAY-013.
174. `ORG-057` Overview: reopen entries before a draw is confirmed. Owner: ui-builder. After: ORG-023.
175. `REF-011` Organiser opens the scorer from Today or match control and returns there on close. Owner: ui-builder. After: ORG-006.
176. `NEW-003` Court QR for referees: a printable code for each court that opens that court's PIN screen. Owner: ui-builder. After: REF-001, ORG-050.
177. `NEW-013` Court board: every court at once with its state (free, called, warming up, live, awaiting confirm), time against the planned length, the referee's connection and the next match. Owner: ui-builder. After: ORG-004.
178. `NEW-014` "Up next" queue beside the court board with one action to start a match on a free court. Owner: ui-builder. After: NEW-013, ORG-006.
179. `NEW-015` "Needs you" list: walkover available, referee offline, court idle, entry to review. Owner: ui-builder. After: ORG-004, ORG-008, ORG-046.
180. `NEW-016` Activity log drawer on wide screens: every start, move, walkover and correction with who and when. Owner: ui-builder. After: ORG-010.
181. `NEW-017` Command palette on wide screens: jump to a match, court, tournament or entry, and run common actions. Owner: ui-builder. After: ORG-002, ORG-011.
182. `NEW-018` Batch actions on Entries: select several rows to approve, refund or message. Owner: ui-builder. After: ORG-046, ORG-048.
183. `NEW-019` Court board for a venue screen: a read-only, full-screen board of courts, scores and next matches. Owner: ui-builder. After: ORG-004.
184. `ORG-060` Wizard step 2 Photos: cover photo with 16:9 crop and up to 12 gallery photos, reorder and remove; court art when no cover is set (D-25). Owner: ui-builder. After: ORG-013, SYS-060.
185. `ORG-061` Registration is open page after Publish: public registration link and direct entry link, Copy link, Share on WhatsApp, QR code, Preview as a player; same block in the Registration tab (D-25). Owner: ui-builder. After: ORG-021, ORG-026.
186. `ORG-062` Tournament photos after publishing: edit the cover and gallery, add match-day photos after the event (records). Owner: ui-builder. After: ORG-060, ORG-024.
187. `ORG-063` Draw tab for a knockout-only category: seeded bracket with byes, swap two sides, confirm. Owner: ui-builder. After: ORG-037, ORG-039, SYS-018.
188. `ORG-064` Players directory for the organiser: find any player, edit their details, see their entries, payments and teams. Owner: ui-builder. After: ORG-002, SYS-027.
189. `ORG-065` Entries: approve or reject a league team entry; on approval the entrant becomes the team owner. Owner: ui-builder. After: ORG-046, PLAY-030, ORG-033.
190. `ORG-066` Call a match to court, and late-arrival forfeits counted from the call: game forfeit at 10 minutes, match forfeit at 15, extend (D-22). Owner: ui-builder. After: ORG-005, ORG-008, NEW-013, SYS-027, SYS-062.
191. `ORG-067` Withdraw an entry from a category in play: its remaining matches are withdrawn and it leaves the standings and qualification (D-21). Owner: ui-builder. After: ORG-030, SYS-016, PLAY-012.
192. `ORG-068` Wizard step 4 additions (D-23): win by 2 or golden point, time-outs per game, third place, minimum rest between matches. Owner: ui-builder. After: ORG-016, SYS-062, SYS-063.
193. `ORG-069` Tournament history and Setup history: the organiser's audit trail with filters. Owner: ui-builder. After: ORG-022, SYS-027.
194. `ORG-070` Match-day check-in: mark players present at the desk; the court board and Up next show who has arrived. Owner: ui-builder. After: ORG-028, NEW-013, NEW-014.
195. `ORG-071` Seeding: set the seed order of a category (Flexon rating by default, reorder by hand) before generating the draw. Owner: ui-builder. After: ORG-028, ORG-037.
196. `ORG-072` Duplicate a past tournament as a new draft: categories, format, form and entry rules copied, dates and photos cleared. Owner: ui-builder. After: ORG-011, ORG-021.
197. `ORG-073` Export a tournament's entries, form answers and payments as a CSV file. Owner: ui-builder. After: ORG-028, ORG-045.
198. `ORG-074` Announcement to a tournament's entrants and followers, sent as an in-site and browser alert. Owner: ui-builder. After: ORG-022, SYS-023.
199. `ORG-075` Suspend and resume a live match (rain, light, safety) with the score, server and time-outs kept. Owner: ui-builder. After: ORG-005, REF-004.
200. `ORG-076` Postpone or cancel a tournament: new dates or a cancellation, alerts to everyone entered, and refunds in one step. Owner: ui-builder. After: ORG-024, ORG-048.
201. `ORG-077` Category eligibility: gender, Flexon rating ceiling and age group, checked when a player enters. Owner: ui-builder. After: ORG-014, PLAY-026.
202. `ORG-078` Printable sheets for the venue: draw, schedule by court, and a match scoresheet. Owner: ui-builder. After: ORG-039, ORG-043, ORG-010.

#### Phase 7: team owner (20)

203. `OWN-001` Owner login: registered mobile and a WhatsApp code; links to the organiser view and the Sports Hub. Owner: ui-builder. After: SYS-007, SYS-038.
204. `OWN-002` Owner navigation: top bar 'Team owner' with the owner's name; tabs Next tie, Squad, Fixtures, Payments; Log out. Owner: ui-builder. After: OWN-001, SYS-004, SYS-012.
205. `OWN-003` Next tie card: both crests, time and court, and the notice when the organiser moved the tie. Owner: ui-builder. After: OWN-002, ORG-007.
206. `OWN-004` Countdown ring and window states: before it opens, open with time left, closed, missed. Owner: ui-builder. After: OWN-003, SYS-020.
207. `OWN-007` Pick lineup: two players for each tie match from the squad, with a counter. Owner: ui-builder. After: OWN-004.
208. `OWN-008` Eligibility: a player can play one doubles match plus the mixed doubles. Owner: ui-builder. After: OWN-007, SYS-034.
209. `OWN-009` Submit lineup, change it until the start, locked at the start. Owner: ui-builder. After: OWN-008.
210. `ORG-047` Entries: review owners' lineups. Owner: ui-builder. After: ORG-046, OWN-009.
211. `ORG-055` Lineup missing at the start of a tie: flagged to the organiser, who reschedules the tie (new window) or awards walkovers by hand. Owner: ui-builder. After: ORG-007, ORG-008, OWN-009.
212. `OWN-005` Your lineup summary with the submitted time, hidden from the other team until the start. Owner: ui-builder. After: OWN-009.
213. `OWN-006` After the start: both lineups shown and the tie's matches link to the match centre. Owner: ui-builder. After: OWN-005, PLAY-017.
214. `OWN-010` Squad: player cards with photo and category, 'In lineup' tags and the league's limits. Owner: ui-builder. After: OWN-002.
215. `OWN-011` Edit player sheet: photo, name, plays in Men's or Women's, Remove, Save. Owner: ui-builder. After: OWN-010, SYS-006.
216. `OWN-012` Add player: photo, full name, mobile, plays in; the player is invited on WhatsApp. Owner: ui-builder. After: OWN-010, SYS-022.
217. `OWN-013` Fixtures: the season's ties as cards to swipe. Owner: ui-builder. After: OWN-002.
218. `OWN-014` League table: P, W, L, Pts with the playoff places marked. Owner: ui-builder. After: OWN-013, SYS-016.
219. `OWN-015` Team fee payment with the Razorpay flow. Owner: ui-builder. After: OWN-002, SYS-028.
220. `OWN-016` Receipts and GST invoice for the team fee. Owner: ui-builder. After: OWN-015.
221. `OWN-017` Own team only: access paused by the organiser, mobile not registered. Owner: ui-builder. After: OWN-001, ORG-033.
222. `NEW-002` One log-in entry that asks for a mobile number or email first and routes by what it is registered as, with a role switcher for people who hold two roles. Owner: ui-builder. After: PLAY-036, ORG-001, OWN-001.

#### Phase 8: ecosystem (12)

223. `ECO-001` Splash: FLEXON branding with a bouncing ball, 1.5 seconds, tap to skip. Owner: ui-builder. After: SYS-004, SYS-008.
224. `ECO-002` Four pillars: FLEXON PLAY, BUILDS, EVENTS, VENUES with accents, one line each and links. Owner: ui-builder. After: SYS-004, SYS-030.
225. `ECO-003` Home links to the role logins and to live scores. Owner: ui-builder. After: ECO-002, PLAY-035, PLAY-016, ORG-001, OWN-001.
226. `ECO-007` Enquiry form component: name, mobile, email, message, pillar; validation, submit through the API, confirmation. Owner: ui-builder. After: SYS-005, SYS-011.
227. `ECO-004` FLEXON BUILDS information view with enquiry form. Owner: ui-builder. After: ECO-002, ECO-007.
228. `ECO-005` FLEXON EVENTS information view with enquiry form. Owner: ui-builder. After: ECO-002, ECO-007.
229. `ECO-006` FLEXON VENUES information view with enquiry form. Owner: ui-builder. After: ECO-002, ECO-007.
230. `ORG-056` Setup: enquiries from FLEXON BUILDS, EVENTS and VENUES listed for the organiser. Owner: ui-builder. After: ORG-049, ECO-007.
231. `ORG-HOME` Setup: the organiser edits the FLEXON home's four businesses (name, one line, status, picture, order), logged and live on the home. Owner: ui-builder. After: ORG-049, ECO-002, SYS-060.
232. `NEW-005` Home ticker of real facts: live courts, matches played, entries open with fee and places left; Pause stops all motion (D-33). Owner: ui-builder. After: ECO-002, PLAY-003.
233. `ORG-TICKER` Setup: the organiser manages the home's sliding text (own messages with link and schedule, switches for the live facts, order), logged and live on the home. Owner: ui-builder. After: ORG-049, ORG-HOME, NEW-005.
234. `ECO-008` Enquiry on the business views (no band on the home), with WhatsApp and call links (D-35). Owner: ui-builder. After: ECO-002, ECO-007, NEW-005.

#### Phase 9: matchday (6)

235. `MD-001` Matchday: the organiser starts a match, the referee scores it, the public sees every rally, and the confirmed result updates standings and bracket. Owner: contract-keeper. After: ORG-006, REF-009, PLAY-018, PLAY-012, PLAY-013, SYS-036.
236. `MD-002` Matchday: the organiser moves a match and a league tie, and players, followers and owners see the change and the new lineup window. Owner: contract-keeper. After: ORG-007, PLAY-025, PLAY-011, OWN-003.
237. `MD-003` Matchday: a tournament is published, a player enters and pays, the organiser approves, and a withdrawal is refunded. Owner: contract-keeper. After: ORG-021, PLAY-032, ORG-046, PLAY-038, ORG-048, PLAY-040.
238. `MD-004` Matchday: a league tie from the lineup window to the league table, with lineups hidden until the start. Owner: contract-keeper. After: OWN-006, OWN-014, ORG-044, REF-009.
239. `MD-005` Matchday: a referee loses signal mid-match, keeps scoring, reconnects, and the public catches up with nothing lost or doubled. Owner: contract-keeper. After: REF-008, REF-012, PLAY-017, ORG-009.
240. `MD-006` Matchday: a tournament runs through all six steps, from published to results, with each step unlocking what the public sees. Owner: contract-keeper. After: ORG-025, ORG-039, ORG-040, ORG-043.

#### Phase 10: hardening (8)

241. `SYS-031` Accessibility and reduced motion. Owner: ui-builder. After: PLAY-005, ORG-002, OWN-002, REF-003, ECO-002.
242. `HRD-001` Role enforcement sweep: every guarded route and every API method refuses the wrong role, as row-level security will. Owner: contract-keeper. After: ORG-002, OWN-017, REF-010, PLAY-038.
243. `HRD-002` Performance budget: first load, live updates and long lists stay fast on a mid-range phone. Owner: ui-builder. After: MD-001.
244. `HRD-003` Native readiness: every browser-only capability sits behind a platform check with a fallback. Owner: ui-builder. After: SYS-024, SYS-025, SYS-040.
245. `NEW-011` Web push for follows: match called, game and result, schedule move, lineup window open and closing, with the Home Screen step explained on iOS. Owner: ui-builder. After: SYS-024, SYS-025.
246. `NEW-012` Install prompt, unread count on the icon, and an installed web app that reopens where the person last was. Owner: ui-builder. After: SYS-025, PLAY-025.
247. `NEW-029` Passkeys as an optional faster way back in for organisers and team owners (needs a decision row: it adds to the login list of L-11) (proposed). Owner: ui-builder. After: ORG-001, OWN-001.
248. `HRD-004` Every view checked at four sizes before launch (proposal: every screen at 4 sizes). Owner: ui-builder. After: SYS-031.
<!-- feature-graph:end -->
