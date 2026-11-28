VERDICT: FAIL

# Design critique: FLEXON PLAY views and FLEXON home, Builds, Events, Venues

Method: single-context review (no sub-agent tool in the critic's session). Assessment A (design review) was done first: evidence screenshots at 390, 768 and 1440 in light and dark, compared with `docs/design/directions/v2/shots/original/` and `docs/design/APPROVED.md`, plus a code read of `src/ui/` and `src/features/{play,home,eco}`. Assessment B: `impeccable detect --json` on `src/features/play src/features/home src/features/eco src/ui` returned 1 finding (verified, listed under Builds, Events, Venues). No browser overlay was run; the screenshots are the visual record.

Date: 28 Nov 2026. Scope: PLAY-001 to PLAY-046, NEW-001, NEW-004 to NEW-010, NEW-025 to NEW-028, SYS-024, ECO-001 to ECO-008.

## Verdict per screen

| Screen | Features | Verdict | Blocking reason |
|---|---|---|---|
| Play home | PLAY-001 to 005, NEW-001 | FAIL | PLAY-003 evidence does not show the rail (P0) |
| Matches | PLAY-016, NEW-010 | FAIL | No empty state evidenced; court label truncated |
| Match centre (with court QR, share card) | PLAY-017 to 021, PLAY-042, NEW-004, NEW-026, NEW-027, NEW-028 | FAIL | PLAY-042 and NEW-027 evidence missing (P0) |
| Tournaments list | PLAY-006 to 009 | FAIL | PLAY-007 and PLAY-008 evidence is the PLAY-006 file, byte for byte (P0 unless a decision folds them) |
| Tournament page and tabs | PLAY-010 to 015, NEW-006 to 009 | FAIL | Tab labels truncated at 390 ("Overvi…", "Sched…", "Standi…") |
| Players and profile | PLAY-022 to 024 | FAIL | Ratings truncated mid-number in the list at 390 ("4.0…") |
| Alerts | PLAY-025, SYS-024 | PASS | P1s are shared shell fixes |
| Rules guide | PLAY-041 | PASS | P2 only |
| Entry flow and checkout | PLAY-026 to 034, PLAY-043, PLAY-044, NEW-025 | FAIL | PLAY-043, PLAY-044 evidence missing; NEW-025 has no 768 captures (P0) |
| Log in | PLAY-035, PLAY-036 | PASS | P1s are shared shell fixes |
| Me | PLAY-037 to 040, PLAY-045, PLAY-046 | FAIL | PLAY-045, PLAY-046 evidence missing (P0) |
| FLEXON home | ECO-001 to 003, ECO-008, NEW-005 | PASS | P1: the hero's second ball (below) |
| Builds, Events, Venues | ECO-004 to 007 | FAIL | Placeholder photo tiles and "Flexon's own photos go here." shipped to visitors |

## Shared shell findings (apply to every Play screen)

- **P1 Tab bar marks Home on views that are not tabs.** `src/ui/TabBar.tsx:34` clamps a missing key to 0 (`Math.max(0, items.findIndex(...))`), so on `/play/alerts`, `/play/login`, `/play/me` and `/play/rules` the 3 px bar sits over Home while Home's label is not bold (see PLAY-025, PLAY-035, PLAY-041 at 390 and 768). It reports the wrong location. Fix: compute `const found = items.findIndex(...)` and render `<SlidingIndicator>` only when `found >= 0`.
- **P1 The Log in pill is stuck to the top edge of the bar.** In every logged-out 390 and 768 capture the pill touches y=0 while the bell is centred. Cause: `Button` adds `self-start` when not full width (`src/ui/Button.tsx:108`), which overrides `items-center` on the bar row (`src/ui/AppBar.tsx:148`). Fix: wrap it, `<View className="self-center"><Button … /></View>`, or let `Button` take an `align` prop that sets `self-center`.
- **P2 Small type in the kit.** `src/ui/Tag.tsx:112` sets pills at 10.5 px ("Entries open", "Live now", "Join the waitlist") and the tab bar uses 11.5 px (`TabBar.tsx:54`). Raise Tag to 12 px and the tab labels to 12 px; they read as noise at arm's length.
- **P2 Eyebrows.** `variant="overline"` appears 32 times in 27 files ("22 TO 23 DEC" over the entry title, "THE PRODUCT" and "SERVICE" over the pillars, "YOUR NEXT MATCH", "NEXT ON THIS COURT", "ENTRY NUMBER"). Keep them where they label a group of rows (court headers in Matches). Drop the ones that sit over a heading and move the fact into the heading's subline: "Diwali Doubles Bash 2026" then "22 to 23 Dec. Entries close 16 Dec".
- **P2 Dark segment thumb is nearly invisible.** `src/ui/Seg.tsx:34` puts a `bg-bg` (#0C0E0F) thumb on a `bg-surface` (#17191A) track, which is about 1.1:1, so in dark only the label weight shows the choice (Matches Live/Upcoming/Results, Momentum Last 24/Game 1, Theme, Log in Mobile/Email, Razorpay UPI/Card). Fix: in dark use `bg-sunken` (#212425) plus a 1.5 px `border-control` outline on the thumb, so it reaches 3:1 against the track.
- **P2 Hex in UI code** (rule 8): `src/ui/Field.tsx:57` `'#80837B'`, `src/ui/Button.tsx:114` `'#111111'`, `src/ui/art/CourtPerspective.tsx:100-103` four muted court colours, `src/ui/Tag.tsx:48` `rgba(0,0,0,0.28)` shadow. Move them into `tokens.ts` (`control-on-slab`, `on-ball`, `court-muted-*`, `shadow.tag`) and read them through `useTheme().colors`.

## Motion audit (APPROVED rule 6)

No decorative motion found. Every animation in `src/ui/` and `src/features/` matches the allowed list: `RollingNumber` (280 ms), `Scoreboard` serve ball (300 ms), game-point flag and chip pop (170 ms), `Pulse` live dot (the only loop; still under reduced motion), `CountdownRing` (1 s linear tick), `SlidingIndicator` and `Seg` (260 ms), `Sheet`, `Toast` and `OfflineStrip` (260 ms), `RallyFeedRow` drop, `MomentumStrip` growing only its newest bar, `PressScale` (130 ms to 0.97), `SlideToConfirm`. `ProgressBar` is static, there is no splash or brand intro, the court lines do not draw in and the hero does not animate. Every component checks `useReducedMotion()`. Tokens cap UI durations at 300 ms (`tokens.ts:323-337`).
- **P2** `src/ui/Rail.tsx:100` animates `width` on the position dots, which is a layout property. Animate `transform: scaleX` from a fixed-width dot instead.

## Fidelity to the approved reference

Checked: the hero, rails, tiles with date stamps, pills, scoreboard and type.
- Hero: very close to `play__1440-light.png` and `home__1440-dark.png`: holed ball after OPEN, Live pill and day line, white and outlined pills, perspective court with net, dark "On court now" band. **Mismatch (P1):** APPROVED "Known weak spots" says only the brand ball remains, with a static "Court 1, live" link. The build still draws a second ball on the court (`src/ui/Hero.tsx:71`, `ball={{ x: 9, d: 11 }}`) and has no "Court 1, live" link. Fix: pass `ball={null}` and add a `TextLink` "Court 1, live" (copy in `src/copy/en.ts` under `hero`) at the court's right edge, linking to the live match on Court 1. Apply to both Play home and FLEXON home.
- Rails: snap, peek and position dots are present in PLAY-002 and PLAY-004. The tournaments rail (PLAY-003) has no usable 390 evidence.
- Tiles with date stamps: present (PLAY-009 "DAY 2", NEW-009 "22 DEC", the tournament banner "DAY 3"), with Entries open, League and Live now pills on the art. Matches the reference.
- Pills: every control is a pill; tiles, inputs, score boxes and sheets are square. Matches the reference.
- Scoreboard: matches `match__390-light-full.png`: team bars, game chips, huge yellow points, serve ball lane, score call, Follow and tournament pills, score bug under the Watch frame. Added on purpose: Copy link or Share pill, and a Game point tag. Fine.
- Type: Big Shoulders Display for display and scores, Instrument Sans for text, tabular figures. Correct.

---

## 1. Play home (PLAY-001 to 005, NEW-001): FAIL

| Line | Score |
|---|---|
| Fidelity | 4 |
| Hierarchy and scanning | 4 |
| Layout 390 / 768 / 1440 | 3 |
| Light and dark parity, contrast | 3 |
| States | 2 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

In two seconds it says "Kolkata Open is live, here are the courts", which is the right message.
- **P0 PLAY-003 evidence does not show the tournaments rail.** `PLAY-003/rail-390-light.png` is byte-identical to `PLAY-001/hero-390-light.png`. Fix (QA): scroll the rail into view and capture all six sizes again.
- **P1 Second ball in the hero, and no "Court 1, live" link.** See Fidelity above.
- **P1 Log in pill alignment and tab indicator.** See the shell findings.
- **P2 States not evidenced:** home with no live event (no hero tournament) and a rail with one card. Capture the "nothing live, entries open" variant so the page structure is proven without the hero.

## 2. Matches (PLAY-016, NEW-010): FAIL

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 2 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

- **P1 The Following row truncates the court, the most useful word.** In `NEW-010/following-390-*` the meta line reads "Next Cour… Kolkata Open 2026. Mixed doubles 3.5, Group…", and at 768 and 1440 it reads "Cour…". Fix (the Following row in `src/features/play/PlayMatchesScreen.tsx` or its row part): give the status and court text `flex-shrink-0`, and put the tournament and category on their own `numberOfLines={1}` line under the names, so only the tournament name truncates.
- **P1 No empty state evidenced:** Live with 0 matches, and Upcoming or Results with none. Fix: write empty copy ("No match is live now. The next starts at 1:00 PM on Court 1.") with a link to Upcoming, and capture it.
- **P2** The segment says "Live 3" while the reference says "Live (3)". Either is fine; keep one form across the side rail badge and the segment.
- **P2** The tournament count "40" or "39" sits on the right of the section rule with no unit. Write "40 matches".

## 3. Match centre (PLAY-017 to 021, PLAY-042, NEW-004, NEW-026, NEW-027, NEW-028): FAIL

| Line | Score |
|---|---|
| Fidelity | 4 |
| Hierarchy and scanning | 4 |
| Layout | 2 |
| Parity, contrast | 3 |
| States | 2 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

The strongest screen in the build: the scoreboard, sticky score strip, momentum, stats, scorecard and rally feed all follow the reference, and the two panes at lg match `match__1440-light.png`.
- **P0 PLAY-042 has no evidence folder** (rule events: who serves and receives, ends changed, time-out kind). **NEW-027 has no evidence folder.** It is an engine; attach the unit-test run output, plus one capture of a summary line in the feed (NEW-028 `run` shows "5-point run for Rao / Nair, 10-6", which can be referenced).
- **P1 Upcoming match at 1440 leaves the right pane empty** (`PLAY-021/upcoming-1440-*`: blank white or black half-page). That is an orphan column. Fix (`src/features/play/match/MatchScreen.tsx`): when the match has not started, render one column at lg (no second pane), or fill the pane with the head-to-head and each side's last results, which come from the player data hooks.
- **P1 Offline state says "Loading the match" forever** (`PLAY-020/offline-1440-*`: Stats and Rally feed show "Loading the match" under an offline banner). Fix: when offline with no cached data, show "Shows when you are back online" in place of the loading line. Keep the cached score.
- **P2 Court QR view (NEW-004) at 1440 is a phone row stretched across 1,200 px.** "12:30 PM" sits at the far right, away from the names. Cap the content at `max-w-[720px]` and show the court's day list under it ("Later on Court 4").
- **P2** The 390 action pills wrap to three rows (Follow, Kolkata Open 2026, then Copy link alone). Shorten the tournament pill to "Tournament" at under 400 px, or put Copy link at the end of the score call line as an icon pill with `accessibilityLabel="Copy link to this match"`.

## 4. Tournaments list (PLAY-006 to 009): FAIL

| Line | Score |
|---|---|
| Fidelity | 4 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 4 |

The tiles with court art, the stamp ("DAY 2", "22 DEC") and the pills match the reference. The empty state exists. "Coming soon" is honest, as rule 5 requires.
- **P0 (conditional)** `PLAY-007/coming-soon-*` and `PLAY-008/coming-soon-*` are byte-identical to `PLAY-006/coming-soon-*`, and the same holds for the `tournaments-*` captures. If a decision folded `/play/pickleball` and `/play/formats` into `/play/tournaments`, add a `README.md` in both folders citing it (decision id). If not, capture each route's own view.
- **P2** At 390 the sport chips take three rows before the list. Use one horizontally scrolling chip row (`ScrollView horizontal` with `snapToAlignment="start"`), as the reference's filter chips do.

## 5. Tournament page and tabs (PLAY-010 to 015, NEW-006 to 009): FAIL

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 2 |
| Motion | 4 |
| Copy | 3 |

- **P1 Tab labels truncate at 390:** "Overvi…", "Sched…", "Standi…" (PLAY-011, 012, 013, 014 at 390). Fix (`src/ui/Tabs.tsx:41-47`): below `md`, render the tabs in a `ScrollView horizontal` with intrinsic width (`px-4`, no `flex-1`), keep the 48 px height, and scroll the selected tab into view. Do not shorten the words.
- **P1 The category picker (NEW-007) wraps to three rows at 390,** and with "Show 2 earlier days" pushes the first match below the first screen (`NEW-006/your-match-390-*`). Fix: one horizontally scrolling chip row, as above.
- **P2 Standings truncate names** ("Qureshi / Gup…", PLAY-012 390). Allow two lines in the team cell of `src/ui/StandingsTable.tsx` and keep the numbers top-aligned.
- **P2 Bracket live box outline** is `border-ball` on `bg-surface` (`src/ui/Bracket.tsx:70`): yellow on light grey is about 1.3:1. In light use `border-live` (the box already says Live), and keep `border-ball` for dark.
- **P2** The Overview facts grid "Format: Groups, then knockout" wraps to two lines at 390 in display type. Use 22 px there, or let the Format cell span both columns.

## 6. Players and profile (PLAY-022 to 024): FAIL

| Line | Score |
|---|---|
| Fidelity | 4 |
| Hierarchy and scanning | 3 |
| Layout | 4 |
| Parity, contrast | 3 |
| States | 2 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

At 1440 the list uses two columns with rating, titles and win rate in tabular columns. The profile's rating in yellow and its form squares are good.
- **P1 The rating truncates mid-number at 390** ("Alipore, Flexon rating 4.0…", "Salt Lake, Flexon rating 4…"). A cut number is misleading. Fix (`src/features/play/PlayPlayersScreen.tsx` row): at under `md`, put the area on line 2 and the rating as its own tabular figure in the right column above "Win rate" (or drop the rating from the phone row; the profile has it). Never truncate a number.
- **P2** In the profile's "Last five results" at 390, the tournament line truncates ("Kolkata Open 2026, Men's doubles open, …"). Drop the category on phones; the score is the point.

## 7. Alerts (PLAY-025, SYS-024): PASS

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 4 |

- **P1 Tab indicator on Home** (shell).
- **P2 Unread is marked twice in live red:** a red dot plus a red "New" pill. Red means Live in FLEXON. Keep the tinted row and one marker: a `bg-court` dot, with "New" read to screen readers only.
- **P2 SYS-024** explains before the browser asks, which is right. The toast at 390 is edge to edge with a pill radius, so its corners clip. Inset it 16 px (`mx-4`) at under `md`.

## 8. Rules guide (PLAY-041): PASS

| Line | Score |
|---|---|
| Fidelity | 4 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 4 |

- **P2** At 1440 the four scoring diagrams sit at about 170 px wide in 50% columns with large gaps, and their labels are about 10 px. Set the diagram grid to `max-w-[720px]` and the diagrams to `w-full`, so labels render at 13 px or more.
- **P2** At 390 the step sequence is cut at the right edge ("Aft…"). If it is a horizontal scroller, show the next frame peeking (as rails do) and add position dots. If not, wrap to four per row.

## 9. Entry flow and checkout (PLAY-026 to 034, PLAY-043, PLAY-044, NEW-025): FAIL

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 2 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

Good: square category cards with fee and places bar, the yellow "Join the waitlist" pill, the blue ticket "#FX-2641", inline errors with red outlines, the "+91" block, the withdraw confirmation and the payment failed state.
- **P0 Evidence missing:** PLAY-043 (photo, emergency contact, club), PLAY-044 (singles, four steps). NEW-025 has no 768 captures (only `phone-upi-390`, `pending-390`, `desktop-qr-1440`). Capture 768 light and dark: which UPI hand-off a tablet gets is a real design question.
- **P1 The current step bar is ball yellow on white,** about 1.2:1 (`src/ui/Steps.tsx:36`), so the current step does not read in light (PLAY-026, 028, 029, 031 light). Fix: in light, `state === 'current' ? (onSlab ? 'border-ball' : 'border-court')`. Done stays green.
- **P2 Continue is below the first screen at 390** on Category (four stacked cards) and Your details. Put Continue and Cancel in a sticky bottom bar under `md`, the same pattern as the tournament ActionBar.
- **P2** The 390 header spends about 180 px on "22 TO 23 DEC" plus a two-line title before the steps. Use the 31 px section size for the tournament name inside the flow; the steps are the subject here.
- **P2** "Demo checkout: no money moves." and the "Demo helper" box are right for the mock; make sure both are behind the mock adapter flag so they cannot ship.

## 10. Log in (PLAY-035, PLAY-036): PASS

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

- **P1 Shell:** Log in pill alignment, and the tab indicator over Home while on Log in.
- **P2 At 768 the column is centred** (x of about 90 to 480) while at 390 and 1440 it is left-aligned. Pick one: left-align at all sizes, matching every other Play view.
- **P2 Vague lockout copy:** "start again in a few minutes" (`src/copy/play-match.ts:354`). Name the time: "Too many wrong codes. Try again after 12:40 PM."
- **P2 APPROVED item 57** (login gate: dark panel, yellow pill, court at the foot) is not used. The plain form is fine for players. Consider the slab treatment for the role picker block, "Or choose how you log in", so it has the craft APPROVED asks for.

## 11. Me (PLAY-037 to 040, PLAY-045, PLAY-046): FAIL

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 4 |

- **P0 Evidence missing:** PLAY-045 (edit details, change mobile) and PLAY-046 (partner hold countdown, resend link).
- **P2 PLAY-037 and PLAY-038 share identical files** at every size. At 390 the entries are below the fold, so PLAY-038's status, receipt and invoice row is not visible in its own capture. Capture `entries-390-*` scrolled to My entries.
- **P2** Entry cards are plain list rows; APPROVED asks for "the same craft (tiles, stamps, pills)". Add the small date stamp tile ("22 DEC") to each entry card, reusing `TournamentTile`'s stamp.

## 12. FLEXON home (ECO-001 to 003, ECO-008, NEW-005): PASS

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 4 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 3 |

- **P1 Hero second ball and missing "Court 1, live" link** (as for Play home).
- **P2 Eyebrows "THE PRODUCT" and "SERVICE"** over the pillar names. Remove them; the pillar colour and the "FLEXON BUILDS" name carry it.
- **P2 Service pillar art** is court art in three colours, which the README lists as a known weakness. Give each pillar one motif from its service: Builds a top-down court with a dimension line, Events a scoreboard slab, Venues the court with floodlight positions. Still static SVG.
- **Housekeeping:** the `docs/feature_list.json` title for ECO-001 still says "Splash: … bouncing ball, 1.5 seconds". D-19 removed it. The conductor should rewrite the acceptance so nobody builds it.

## 13. Builds, Events, Venues (ECO-004 to 007): FAIL

| Line | Score |
|---|---|
| Fidelity | 3 |
| Hierarchy and scanning | 3 |
| Layout | 3 |
| Parity, contrast | 3 |
| States | 3 |
| Touch and focus | 3 |
| Motion | 4 |
| Copy | 2 |

- **P1 Placeholder photos are shipped to visitors:** an "Our work" section of labelled empty tiles, with "Flexon's own photos go here." as the trailing text (`src/features/eco/PillarScreen.tsx:185-200`, `src/copy/eco.ts:84`). Rule 5 says nothing pretends. Fix: render `<Photos>` only when the pillar has real photos (`photos.length > 0`), and delete `photosNote` and `photoPlaceholder`.
- **P2 The detector's finding is real:** the enquiry failure notice uses `border-l-4 border-live-slab` (`src/features/eco/EnquiryForm.tsx:289`). The approved inventory (item 51) replaced bare accent stripes with an icon tile. Fix: drop `border-l-4 border-live-slab` and put the existing `warn` icon in a 36 px square `bg-live-fill` tile.
- **P2** At 1440 the pillar hero's court art is cut by the right edge with the net bar on top of it. Anchor the art `right-8` and size it to the hero height, so the whole court shows.

---

## The 10 changes that would most raise the quality, in order

1. **Close the evidence gaps** (QA): PLAY-042, 043, 044, 045, 046 and NEW-027 (test output); NEW-025 at 768; PLAY-003 scrolled to the rail; PLAY-038 at 390 scrolled to My entries; PLAY-007 and PLAY-008 either captured or tied to their decision. Five screens fail on this alone.
2. **Fix the tab bar indicator** on views that are not tabs (`src/ui/TabBar.tsx:34`): it shows a wrong location on Alerts, Log in, Me and Rules.
3. **Centre the Log in pill in the top bar** (`AppBar.tsx:148` and `Button.tsx:108` `self-start`). It is the first thing every visitor sees.
4. **Make the tournament tabs scroll at under 768 px** in place of truncating them (`src/ui/Tabs.tsx`), and make the category chips one scrolling row (NEW-007, PLAY-006).
5. **Do what APPROVED says for the hero:** no court ball, plus a static "Court 1, live" link, on Play home and FLEXON home (`src/ui/Hero.tsx:71`).
6. **Stop truncating the facts people came for:** the rating in the Players list, the court in Matches Following, names in Standings. Truncate the tournament or category text, never a number or a court.
7. **Fix the match centre's lg layout before the match starts** (no empty right pane), and replace "Loading the match" while offline with "Shows when you are back online".
8. **Give the current step a visible bar in light** (`Steps.tsx:36`, court blue in place of ball yellow), and a visible segment thumb in dark (`Seg.tsx:34`).
9. **Remove the placeholder photo section** from Builds, Events and Venues, and swap the stripe on the enquiry failure notice for the icon tile.
10. **Bring the plain views up to the hero's craft without its loudness:** a sticky Continue bar in the entry flow, date stamps on My entries cards, an empty state for Matches, and one unread marker in court blue on Alerts (keep red for Live).
