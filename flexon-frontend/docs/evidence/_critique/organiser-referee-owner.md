VERDICT: FAIL

Method: single-context critique (this agent has no sub-agent tool, so the design review and the detector pass ran in one context; the detector ran only after the visual review was finished, so it did not steer it). Evidence: every screenshot folder listed below, read as contact sheets plus full-size frames for the scorer, compared with `docs/design/directions/v2/shots/original/{ref,org,owner}__*`. Code read for what screenshots cannot show. Deterministic scan: `impeccable detect --json src/features/{ref,owner,organiser} src/ui` (4 findings, listed under Detector). No live browser.

Scope: ORG-001 to ORG-078, REF-001 to REF-018, NEW-002, NEW-003, NEW-013 to NEW-024, OWN-001 to OWN-017.

## Evidence gaps (each fails its feature on its own)

| Feature | Problem | Fix |
|---|---|---|
| ORG-070 | No evidence folder | Capture check-in on Today at 390, 768, 1440, light and dark |
| ORG-074 | No evidence folder | Capture the announcement sheet and the sent state |
| ORG-075 | No evidence folder | Capture suspend and resume on match control |
| NEW-020 | No evidence folder | Capture the one-input code field on organiser, owner and player login |
| REF-011 | All six frames are the loading state ("Opening the scorer"); the light frames are pure white | In `e2e/features/REF-011.spec.ts` wait for `getByTestId('ref-scorer')` before each shot |
| ORG-056 | Captured 27 Nov 22:36, before the organiser shell existed: no top bar, no side rail in the frames | Re-capture; `app/organiser/_layout.tsx` now wraps it |
| ORG-028 | `league-1440-*.png` is a stale file from 27 Nov 22:29 (lowercase pill nav, no tournament header) that no spec produces any more; no 390 or 768 frames for it | Delete the two files or capture the state at all sizes |
| ORG-047 | Frames show the owner's Next tie, not the organiser reviewing a lineup in Entries | Capture the organiser's lineup review |
| ORG-065 | The league team entry is not visible above the fold | Scroll to the team row before the shot |
| NEW-013 to NEW-019, NEW-003 | Captured 27 Nov 22:52 to 22:57, before the final organiser commit (28 Nov 04:19) | Re-capture to confirm nothing moved |

Test data in evidence ("Test League org044-four", "Test League org054-league", "Test Team", "Second Person", "Test Person") makes the frames look unfinished to a reviewer. Give the fixtures realistic names. P2.

## Score table (0 to 4; pass needs every line at 3 or more and no P0)

Columns: Fid = fidelity to FLEXON, Hier = hierarchy, Lay = layout at 390/768/1440, Par = light and dark parity and contrast, Sta = states, T&F = touch and focus, Mot = motion, Copy.

| Screen | Features | Fid | Hier | Lay | Par | Sta | T&F | Mot | Copy | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| Organiser login | ORG-001, NEW-002, NEW-020 | 4 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | FAIL (NEW-020 no evidence) |
| Today and court board | ORG-002, 003, 004, 055, 070, NEW-013 to 017 | 4 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Venue board | NEW-019 | 3 | 1 | 2 | 3 | 3 | 3 | 3 | 3 | FAIL |
| Match control | ORG-005 to 010, 066, 075 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Tournaments list | ORG-011, 072 | 4 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| New tournament wizard, photos, form builder | ORG-012 to 021, 060, 068, 077 | 3 | 3 | 2 | 2 | 2 | 3 | 3 | 1 | FAIL |
| Registration-open page | ORG-061 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| Tournament overview and Registration tab | ORG-022 to 027, 057, 062, 069, 073, 074, 076 | 3 | 3 | 2 | 3 | 2 | 3 | 3 | 2 | FAIL |
| Players and Teams tabs | ORG-028 to 036, 067, 071 | 3 | 3 | 3 | 2 | 2 | 3 | 3 | 2 | FAIL |
| Draw | ORG-037 to 040, 063 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| Schedule | ORG-041 to 043 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| League | ORG-044, 054 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 2 | FAIL |
| Entries money view | ORG-045 to 048, 065, NEW-018 | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 3 | FAIL |
| Setup pages | ORG-049 to 053, 056 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | FAIL (ORG-056 stale evidence only; ORG-049 to 053 pass) |
| Players directory | ORG-064 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 1 | FAIL |
| Printable sheets | ORG-078, NEW-003 | 3 | 3 | 2 | 2 | 3 | 3 | 4 | 3 | FAIL |
| Referee login | REF-001, REF-002 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| Scorer: pre-match and between games | NEW-023, REF-013 | 3 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | FAIL |
| Scorer: live | REF-003, 004, 005, 018, NEW-021, NEW-024 | 4 | 4 | 2 | 3 | 3 | 1 | 3 | 3 | FAIL |
| Scorer: end change | REF-014 | 3 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Scorer: time-out | REF-006, REF-015 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS (the shared toast P0 under "live" applies here too) |
| Scorer: penalty and retire | REF-016, REF-017 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 2 | FAIL |
| Scorer: offline and sync | REF-007, REF-008 | 4 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Scorer: won and confirm | REF-009, NEW-022 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 2 | FAIL |
| Scorer: locked, read-only, not yours | REF-010, REF-011, REF-012 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Owner login | OWN-001, OWN-017 | 4 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| Next tie | OWN-002 to 006 | 4 | 2 | 3 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Lineup | OWN-007 to 009 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | FAIL |
| Squad | OWN-010 to 012 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| Fixtures | OWN-013, OWN-014 | 4 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |
| Payments | OWN-015, OWN-016 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | PASS |

Overall: 10 screens pass, 21 fail. The look is faithful to Original+ almost everywhere: the court board at 1440 is close to `org__1440-light.png`, the scorer matches `ref__390-light.png`, and Next tie matches `owner__390-light.png`. The failures are in craft and states, not the direction.

## Contrast figures used below (WCAG relative luminance)

| Pair | Ratio | Needed |
|---|---|---|
| Receiving zone `zone-b` #2A2D2E on `slab` #0F1011 (light scheme) | 1.37:1 | 3:1 (UI edge) |
| Same on `slab` #000000 (dark scheme) | 1.51:1 | 3:1 |
| Zone border `slab-line` #34373A on `slab` | 1.59:1 | 3:1 |
| Scorer buttons `slab-2` #1C1E20 on `slab` | 1.14:1 | 3:1 |
| Ball #DDF33B on white (step bar "current" segment, light) | 1.24:1 | 3:1 |
| White on court #1F4FD1 | 6.78:1 | pass |
| `on-court-muted` #DDE6FF on court | 5.44:1 | pass |

---

## Referee scorer (sunlight, no mis-taps)

What works: the score call ("6-6-2") is the biggest thing on the screen; the serving side is unmistakable (court blue fill, ball-yellow 3 px frame, ball beside the server's name, "Serving, second server"); Undo names exactly what it removes ("Undo: rally to Rao / Nair at 6-6-1"); every destructive step (penalty, retire, remove rallies) goes through a review sheet with a red action; slide to confirm has a keyboard dialog. All tap zones are at least 88 px and every control is at least 44 px.

### P0

1. **Toasts sit on top of the lower tap zone and swallow rally taps.** `src/features/ref/Scorer.tsx`, the toast wrapper `absolute bottom-32` (TOAST_MS = 3500). In REF-005 `undone-390-*`, REF-006 `countdown-390-*`, REF-009 `locked-390-*` the toast covers the bottom 45 px of the lower zone across its full width for 3.5 s, exactly after an Undo or a time-out, when the next rally is about to be tapped. A tap there hits the toast, not the zone; the referee is looking at the court, so a missed rally goes unnoticed. Fix: never overlay the zones. Render the toast in the slot of the hint line (`ref-hint`, between zones and controls) at the same height, replacing the hint text while it shows; or anchor it under the header (`top-[header height]`) with `pointerEvents="none"` on the toast body when it has no action. Same change fixes the toast hiding "The result is locked" and squashing the "Result locked" bar (REF-009, NEW-022, REF-008).
2. **REF-011 has no usable evidence** (see Evidence gaps).

### P1

3. **Tap-zone and button edges vanish in sunlight.** `src/features/ref/parts.tsx` `Zone`: the receiving zone (`bg-zone-b`, `border-slab-line`) is 1.37 to 1.59:1 against the slab, so outdoors the lower zone's boundary, the one nearest Undo, is invisible; `SlabButton` (Time-out, Undo to..., More, Penalty, Retire) is 1.14:1. Fix in `src/theme/tokens.ts` (both schemes, `original` style): add `zone-edge: '#8A8E91'` (about 5.8:1 on #0F1011) and use it for the non-lit zone border (`border-[3px] border-zone-edge`); add `slab-control-edge: '#6C7074'` (about 3.8:1) and give the `slab` button variant in `src/ui/Button.tsx` a 1.5 px border in it.
4. **Landscape puts Undo 8 px under the zones.** REF-003 `scorer-844x390.png`, `scorer-640x360.png`: zones are about 130 px tall, the hint is hidden (`compact`), controls get `pt-2`, so the full-width Undo pill sits directly under the serving zone; "Time-out" and the Undo label truncate ("Time...", "Undo: rally to Rao / ..."); the "Ends change due" strip takes a sixth of the height. Fix in `Scorer.tsx`: in `compact`, use `pt-5`, put Undo last in the row (far right, away from the left-hand serving zone) with the icon-only label `copy.undo` and the full text in `accessibilityLabel`, and fold the ends strip into the header row as a yellow "Change ends" pill.
5. **The score digit is sliced by the court line at 768 and 1440, and crowds the names.** REF-003 `scorer-768-*`, `scorer-1440-*`, REF-009 `locked-1440-*`: in row layout the half-court line is at `top-1/2`, straight through the 200 px digit, and the games dots touch the top of the digit. At 360x640 the stack layout's kitchen line runs through "Vikram Rao". Fix in `parts.tsx` `Zone`: in row layout draw the service line at the kitchen position (`top-[27%]`, mirroring the stack layout) so it sits above the names, add `gap-4` between the status block and the digit; in stack layout skip the kitchen line when `height < 220`.
6. **Between-games server choice: the unselected option has no outline.** REF-013 `between-games-390-*`: "Kavya Pillai" and "Rohit Gupta" read as plain text beside the white selected pill. Fix: the unselected state of the `slab` button variant needs the `slab-control-edge` border from item 3 (control outline 3:1, APPROVED rule 8).
7. **Penalty and retire actions truncate.** REF-016 `confirm-390-*`, `escalates-390-*`, REF-017 `confirm-twice-390-*`: "Give technical foul to ...", "Give technical warnin...", "Retire and end the mat...". A destructive button must say in full what it does. Fix in `src/features/ref/sheets.tsx`: below 480 px stack the footer (red action full width on top, Back below), and shorten copy in `src/copy/ref.ts` to the verb only ("Give technical foul", "Retire and end the match"), since the sheet body already names the side.
8. **Sync conflict shows "Offline" while showing the organiser's result.** REF-008 `conflict-390-*`: if the organiser's result arrived, the device is online. Fix the header pill in the conflict state to "Online" (or "Synced") in `Scorer.tsx`.
9. **Read-only device looks fully live.** REF-012 `read-only-390-*`: both zones keep full colour and the serving frame; only the hint changes. Fix in `Zone`: when `disabled`, `opacity-60` and centre a label "Scoring is on another device" over each zone.
10. **Final screen tells the referee the match is not over.** REF-009 `final-390-*`: the strip reads "Only confirm once the match is over." under a "Final" heading. Fix `copy.hintOver` in `src/copy/ref.ts`: "Check the score with both sides, then slide to confirm."

### P2

11. End-change panel at 1440 is a 900 px empty black box with a small block of content top-left (REF-014 `change-ends-1440-*`). Constrain the step panel to `max-w-[640px]`, centre it, and hide "Tap the side that won the rally" while any step panel replaces the zones (`Scorer.tsx`, `hint`).
12. A deferred end change ("Later") stays as a thin grey strip for many rallies (REF-004 shows it at 13-7). After 2 more rallies, turn the strip yellow (`variant="yellow"`) so it is not missed.
13. "NEXT ON THIS COURT" and "m107, Banerjee v Jain": uppercase overline and an internal match code. Use sentence case "Next on this court" and drop the `m107` prefix (`Scorer.tsx`, locked block, `ref-next`).
14. Games dots under "Serving, second server" read as a server-number indicator (the reference used them that way). Add a visible "Games" label before the dots, or move them beside the digit (`parts.tsx`, `${testID}-games`).
15. Undo-to list times run out of order (9:54 AM listed above 12:05 PM, REF-018 `list-*`): new taps take the device clock while the seed uses the mock clock. Ask the contract keeper to stamp taps with the mock's "now".
16. Penalty form: two headings named "Reason" (chips and the text field) and the field helper is clipped under the sticky footer (REF-016 `form-390-*`). Rename the field "Reason in your words" and pad the sheet scroll by the footer height (`sheets.tsx`).
17. The scorer is dark in both themes. That matches the reference and is defensible (high-contrast white on near-black), so it is not a parity fault; but note that outdoors glare hurts dark screens most, which is why items 3 and 5 matter.

## Referee login (REF-001, REF-002): PASS
P2: at 1440 the form hugs the left of a blank page (REF-001 `login-1440-*`); the organiser and owner logins have court art. Centre the column and add the static `CourtPerspective` art at the foot, as on the owner login.

---

## Organiser login (ORG-001, NEW-002, NEW-020): FAIL
- P0: NEW-020 has no evidence.
- P2: "Organisers log in with a work email on the allow-list." Say "Use the work email FLEXON registered for you." (`src/copy/organiser-ops.ts`).
- P2: NEW-002 `role-choice`: "Log in" and "Log in as" stacked as two display headings. Keep one: "Log in as".

## Today and court board (ORG-002 to 004, 055, 070, NEW-013 to 017): FAIL
What works: court cards, Needs you and Up next match the reference closely; Score and Manage have court-specific labels; the command palette and the activity log drawer make it feel like an operations tool on desktop.
- P0: ORG-070 has no evidence.
- P1: **Not every court is visible at 1440x900** (ORG-004 `board-1440-*`, NEW-013): the tournament switch and summary tiles push Courts 3 and 4 below the fold, breaking APPROVED rule 2 ("court board with every court visible"). Fix in `src/features/organiser/OrganiserTodayScreen.tsx`: at `lg` put the tournament switch on the title row (right side, where "Venue board" now floats) and move "Venue board" into the Courts section header beside "3 live, 1 free"; reduce the title to the `display-md` step at `lg`. Target: four full court cards above 900 px.
- P1: **Switching to the league shows the wrong courts.** ORG-003 `league-390-*`: tiles say "On court 0 of 4" while the board shows two live Kolkata Open matches. Either filter the board to the selected tournament or keep the board venue-wide and label each card with its tournament, and make "On court" count the same set.
- P2: "Stream on, 73 of 30 min" (ORG-003 league): over-run reads as nonsense. In `src/ui/CourtCard.tsx` show "Over by 43 min" in `warn-slab` once elapsed passes planned.
- P2: Tournament switch truncates at 390 ("Flexon Team League ..."). Let it scroll as a rail or use short names.
- P2: Live step-bar segment in ball yellow on white is 1.24:1 (also match control). Use `ink` for the current segment in light, ball in dark.

## Venue board (NEW-019): FAIL
- P1: **The board fails at a distance.** At 1440 the court names are about 60 px but the scores are 20 px boxes and the player names 14 px (NEW-019 `board-1440-*`); half of each tile is empty. A venue screen is read from 5 to 10 m. Fix in `src/features/organiser/ops/BoardScreen.tsx`: scores in Big Shoulders 900 at 96 to 120 px in ball-yellow boxes, names at 28 to 32 px, court title at 40 px, the "Next" line at 24 px; free courts show the next time at score size ("2:00 PM"). Fill the tile height; no empty lower half.
- P2: The board looks identical in light and dark. Fine for a venue screen, but then drop the theme from its evidence and say so in the feature notes.

## Match control (ORG-005 to 010, 066, 075): FAIL
- P0: ORG-075 has no evidence.
- P1: **Errors stay after they are fixed** (systemic, also wizard, overview, teams, players): ORG-008 `sheet-*` shows "Choose the side that gets it." with Jain / Pillai selected and "Give a reason of at least 3 characters." under "Opponents did not arrive". The code sets errors only on submit and never clears them: `src/features/organiser/ops/MatchSheets.tsx` (lines 184, 231, 249, 300), `src/features/organiser/create/OverviewSheets.tsx` (line 415, 441). Fix: clear the field's error in its change handler (`onChangeText={(v) => { setReason(v); setErrors((e) => ({ ...e, reason: undefined })); }}`, and the same in the winner pill's `onPress`). Better: do it once in `src/ui/Field.tsx` by hiding `error` after the value changes from the value it had when the error was set.
- P2: Uppercase overlines "KOLKATA OPEN 2026 · M104" and "ACTIONS" (systemic, see Global).
- P2: At 1440 the scoreboard is small (20 px score boxes) on the one screen about this match. Use the `Scoreboard` at its large size in the left pane.

## Tournaments list (ORG-011, 072): PASS
- P2: At 1440 two tiles sit in the left third. Fine for two; check the grid fills at four or more.

## New tournament wizard, photos, form builder (ORG-012 to 021, 060, 068, 077): FAIL
What works: the 1440 layout (step list, form, live tile preview) is a real desktop tool; the form builder's Required, Optional, Not asked rows scan well.
- P0: **ORG-077 does not do what it says.** The step shows only gender, with "Rating ceilings and age groups need a change to the data first." (`src/copy/organiser-create.ts:151`). Acceptance asks for a rating ceiling and an age group. Build them, or move the feature back to todo; the sentence is developer copy and must not ship.
- P1: **US dates.** Every date field shows `mm/dd/yyyy` and "12/14/2026" (ORG-013, 024, 027, 069, 072). CLAUDE.md rule 12 wants Indian formats. Fix `src/ui/DateField.tsx`: show the value as "14 Dec 2026" in a FLEXON field and open a calendar sheet, instead of the browser's locale date input.
- P1: **Step labels break mid-word at 390**: "Categori / es", "Registrat / ion form" (ORG-012, 013, 072). Fix `src/ui/Steps.tsx`: below `md` show the bars plus only the current step's name and "Step 2 of 6".
- P1: **Segmented values truncate**: match length "20 ...", "30 ...", "40 ...", "Mixed ...", "Groups, the...", "Consolation..." (ORG-014, 016, 024, 068). Fix `src/ui/Seg.tsx`: when a label does not fit, wrap the control to pills (as the court and time pickers do) instead of ellipsis; for match length use "20", "30", "40" with the unit in the heading "Match length (minutes)".
- P1: **Dark selected segment is invisible**: near-black thumb on a near-black track (ORG-068 `format-390-dark`, ORG-036 `squad-390-dark`), about 1.1:1; only the weight changes. Fix in `Seg.tsx`: in dark use the inverse thumb (white fill, near-black text), as chips already do (OWN-008 dark).
- P1: Decision code in copy: "A category can play its own scoring (C-17)." (`organiser-create.ts:207`). Remove "(C-17)".
- P2: At 1440 the vertical step list and the horizontal step bar both show. Keep the vertical list from `lg`.
- P2: Fee fields show "1400"; show "₹1,400" on blur.

## Registration-open page (ORG-061): PASS
- P2: The direct entry URL breaks mid-word ("winter-open-l / inks"). Use `break-all` only at `/` boundaries or truncate the middle with a Copy button beside it.
- P2: The "Published" toast covers "Share on WhatsApp" at 390; see the toast item under Global.

## Tournament overview and Registration tab (ORG-022 to 027, 057, 062, 069, 073, 074, 076): FAIL
- P0: ORG-074 has no evidence.
- P0: **ORG-076 does not alert anyone.** Acceptance says postponing alerts everyone entered; the copy admits "Players are not alerted yet: the API has no way to send this alert." (`organiser-create.ts:497`). Ask the contract keeper for the alert method, or move the feature back to todo. Remove the sentence either way.
- P1: **Tabs clip at 390** with no affordance: "Overview, Registration, Players, D" (ORG-022 to 044 at 390). Fix `src/ui/Tabs.tsx`: make the row a horizontal rail with a right-edge fade and scroll the active tab into view.
- P1: Stale errors: "Give the tournament a name." over a filled name (ORG-024 `edit`), "Give a reason of at least 3 letters." over "Venue flooded after the rain" (ORG-076 `cancel`). Same fix as match control.
- P2: The toast covers the next-step button "Open the draw" (ORG-023 `closed-390-*`, ORG-057). See Global.
- P2: "Cancel the tournament" is a full red filled pill in the More list, louder than every safe action. Use the outline danger style there; keep the red fill only on the confirm sheet.

## Players and Teams tabs (ORG-028 to 036, 067, 071): FAIL
- P1: Stale errors: "Enter the name" under "Riya Kapoor" (ORG-035 `sheet`), "Choose the reason" under the selected "Injury" (ORG-067 `sheet`). Same fix.
- P1: Decision code in copy: "(D-21)" (`src/copy/organiser-run.ts:88`). Remove it.
- P1: Dark selected segment (ORG-036 Men's / Women's): see wizard.
- P2: Crests are inconsistent: Salt Lake Smashers gets a yellow circle, the others bare letters (ORG-033). Give every team the same circle crest.
- P2: Edit entry sheet has two display headings ("Edit entry: Sen / Mehta", "Change partner"). Make the second a `title-sm` section head.
- P2: Add-an-entry sheet: "Player 2 name" sits directly under the mobile field with no gap (ORG-029). Use the form's standard `gap-4` between fields.

## Draw (ORG-037 to 040, 063): PASS
- P2: Detector `side-tab` hits: the warning note (`src/features/organiser/run/shared.tsx:137`, `border-l-4 border-warn`) breaks the craft floor ban on coloured side borders; use the warn icon plus `bg-sunken`. The qualifier stripe in groups (`DrawTab.tsx:44`) encodes "goes through" by colour only; add a small "Through" tag or a tick so it survives colour blindness and print.
- P2: Knockout-only third-place control stretches to 900 px for three options (ORG-063 `bracket-1440`). Cap `Seg` at `max-w-[480px]`.

## Schedule (ORG-041 to 043): PASS
- P2: "Published: 143" toast. Say "Schedule published: 143 matches."
- P2: The Move sheet lists 27 time pills before the court choice and only reports a clash after picking (ORG-042, 043). Put the court first and mark taken slots (struck, with the match name on long press).
- P2: Court column headers are uppercase "COURT 1". Sentence case.
- P2: The clash marker in the grid is `border-l-4 border-live` (`ScheduleTab.tsx:114`, detector). Use a "Clash" tag in the cell.

## League (ORG-044, 054): FAIL
- P1: **Team names truncate at 390**: "Salt Lake Sma...", "New Town Din...", "Park Street Pi..." (ORG-044 `table-390`, ORG-054 `wait-390`). The name is the point of the row. Fix in `src/features/organiser/run/League.tsx`: below `md` hide P and D, let the name wrap to two lines; keep W, L, +/-, Pts.
- P1: "MD" is unexplained, and the owner's table calls the same thing "GD". Use one label in both views ("+/-" with the legend line "Point difference") (`League.tsx`, owner fixtures).
- P2: The playoff stripe (`League.tsx:43`, detector) is colour only; add "Playoffs" in the legend with the stripe swatch.

## Entries money view (ORG-045 to 048, 065, NEW-018): FAIL
What works: the 1440 view (money tiles, places taken in three columns, review list with batch bar) is a proper desk tool.
- P1: **At 390 the work is two screens down.** The Entries badge says 2 to review, but nine "Places taken" bars come first (ORG-045 `all-390`, ORG-046). Fix in `src/features/organiser/ops/EntriesScreen.tsx`: below `lg` order money tiles, then To review / Confirmed / Refunds, then "Places taken" collapsed to its first three rows with "All 9 categories".
- P1: ORG-047 evidence does not show the organiser's lineup review (see Evidence gaps).

## Setup pages (ORG-049 to 053, 056): FAIL (evidence only)
- P1: ORG-056 needs fresh evidence.
- P2: "COURT QR" overline (ORG-050). Sentence case.
- P2: Setup holds Theme and Log out on phones while the top bar has Log out at `md` and up: fine, keep both.

## Players directory (ORG-064): FAIL
- P0: Acceptance says "edit their details"; the sheet says "Editing a player and changing a mobile number need an organiser method the API does not have yet." and the list hides mobiles ("Mobile shown once the API sends it to organisers") (`organiser-run.ts:303-304`). Get the method from the contract keeper or move the feature back to todo; remove both sentences.
- P2: The view lights "Tournaments" in the rail. Either add Players to the rail or show it as a sub-item under Tournaments so the organiser can find it.

## Printable sheets (ORG-078, NEW-003): FAIL
- P1: **Dark theme breaks the print toolbar**: the page is forced white but the toolbar keeps dark tokens, so "Close" is white on white and "Print" grey on white (ORG-078 `scoresheet-390-dark`). Fix in `src/features/organiser/run/print.tsx`: render the print view inside the light scheme of the theme provider.
- P2: Printed draw: Group D wraps alone onto a second row (ORG-078 `draw-1440`). Lay groups out in four columns, or two by two.
- P2: The "match scoresheet" prints only the finished totals. A venue scoresheet is the paper backup when a phone dies: add a blank version with rally boxes per game, server columns and time-out boxes.

---

## Owner login (OWN-001, OWN-017): PASS
- P2: The owner login renders the dark slab in the light theme (OWN-001 `login-390-light`), while the organiser login is white in light. Pick one rule for all three logins and write it in `docs/decisions.md`.

## Next tie (OWN-002 to 006): FAIL
What works: the tie card, the countdown ring and the three-step window are the reference, nearly pixel for pixel.
- P1: **The one action is below the fold.** With the window open (OWN-004 `open-390`), the first screen is all status: "18:42 left to submit", and "Pick lineup" sits under the fold. Fix in `src/features/owner/OwnerTieScreen.tsx`: below `lg`, while the window is open, put a yellow `lg` "Pick lineup" (or "Change lineup") button inside the dark card under the ring.
- P1: **The window steps keep saying "Open now: You can submit or change" after the window closed** (OWN-004 `missed`, OWN-006 `started`, OWN-009 `locked`). Make the middle step state-aware in `src/copy/owner.ts` (`openNow`, `openNowNote`): open "Open now / You can submit or change"; before "Open / 2:30 to 3:00 PM"; after "Was open / 2:30 to 3:00 PM".
- P2: The "organiser moved this tie" notice stays after the tie started. Hide it once the tie is live or over.

## Lineup (OWN-007 to 009): FAIL
- P1: **Submit is live with picks missing**: "4 picks to go" beside an enabled black "Submit lineup" (OWN-007 `picking`, OWN-008). Fix `src/features/owner/OwnerLineupScreen.tsx:333`: `disabled={!open || left > 0}`, keep the "4 picks to go" note as the reason.

## Squad (OWN-010 to 012): PASS
- P2: "In lineup" tags overlap the avatar circle (OWN-010). Move the tag below the category line.
- P2: "Tap to edit" is a 12 px underlined link on a card that is already the target. Remove it and give the card `accessibilityHint="Edit player"`.

## Fixtures (OWN-013, OWN-014): PASS
- P2: "Swipe through your season." on desktop, where the rail is a row (`src/copy/owner.ts:210`). Say "Your season, tie by tie."

## Payments (OWN-015, OWN-016): PASS
- P2: The top bar shows "+91 •••••• 0001" and a blank green avatar (OWN-015) instead of the owner's name and initials. Fall back to the team name and its initials when the owner has no name.

---

## Global

- P1, systemic, stale errors: listed under match control. Affects ORG-008, 009, 024, 035, 067, 076.
- P1, systemic, decision codes and developer copy in user strings: `organiser-create.ts:151, 207, 497`, `organiser-run.ts:88, 303, 304`. Add a unit test in `src/copy` that fails on `/\((C|D|L)-\d+\)/` and on "API".
- P2, systemic, uppercase overlines: `overline` in `src/ui/Text.tsx:37` (`uppercase tracking-wider`) gives "KOLKATA OPEN 2026 · M104", "ACTIONS", "COURT QR", "NEXT ON THIS COURT", "TEAM FEE", "LIVE PREVIEW", "DEMO HELPER". CLAUDE.md wants sentence case and the craft floor bans eyebrows over headings. Drop `uppercase` from the variant; where it sits above a heading (match control, wizard preview), replace it with the breadcrumb that is already there.
- P2, toasts over content at 390: organiser toasts cover the next-step button (ORG-023), Share on WhatsApp (ORG-061) and group lists (ORG-037). Reserve space: pad the scroll content by the toast height while one is visible, and place it above the tab bar.

### Motion (rule 6)
No decorative motion found in these views. Checked in code: the Live dot pulse (`src/ui/motion/Pulse.tsx`, infinite, allowed by rule 6), the court-card highlight on a score change (`CourtCard.tsx:186`), the serving ball moving (`ref/parts.tsx` `ballIn`), the zones sliding on a change of ends (`swapFrom`), rolling digits, sheets, toasts, the offline strip and sliding indicators; all are gated by `useReducedMotion`. Court art on the logins, tournament covers and the hero is static. Places-taken bars and the countdown ring do not animate on load.
- P2: `motion.duration.serve` is 300 ms (`src/theme/tokens.ts`), used by the serve move, the court-card flash and `ScoreLines`. Rule 6 says under 300 ms. Set it to 280.

### Detector (impeccable detect, 4 warnings, all `side-tab`)
`run/shared.tsx:137` (warn note, real issue), `run/DrawTab.tsx:44` (qualifier stripe, colour-only data), `run/League.tsx:43` (playoff stripe, colour-only data), `run/ScheduleTab.tsx:114` (clash marker). Hard-coded hex outside tokens: `ui/Field.tsx:57` (`#80837B` placeholder on slab), `ui/Button.tsx:114` (`#111111` spinner), `ui/art/CourtPerspective.tsx:100-103` (muted court colours). Move them to tokens (`placeholder-slab`, `on-ball`, a `court-muted` group).

## The 10 changes that would most raise the quality, in order

1. Move every scorer toast off the tap zones (hint slot or under the header), so no rally tap can be swallowed. `src/features/ref/Scorer.tsx`.
2. Give the receiving zone and every scorer button a visible edge (`zone-edge` #8A8E91, `slab-control-edge` #6C7074 in `tokens.ts`), and restyle unselected slab pills with it, so the referee can see targets in sunlight.
3. Capture or fix the missing and invalid evidence (ORG-070, 074, 075, NEW-020, REF-011, ORG-056, ORG-047), and finish or re-open ORG-064, ORG-076, ORG-077 instead of shipping developer sentences.
4. Clear form errors when the field becomes valid, once, in `src/ui/Field.tsx` and the sheets that keep their own error state.
5. Fit all four courts above the fold on Today at 1440x900 and make the court board agree with the selected tournament.
6. Landscape and wide scorer: 20 px between zones and controls, Undo at the far end, the court line moved off the digit, no line through names at 360 px.
7. Rebuild the venue board around huge scores and names readable at 10 m.
8. Replace the browser date input with an Indian-format date field, and stop segmented controls and step labels from truncating or breaking mid-word at 390.
9. Put the one action first on phones: "Pick lineup" inside the tie card while the window is open, To review above Places taken in Entries, and disable Submit lineup until every pick is made.
10. Purge decision codes and uppercase overlines from user copy (`src/copy/*`, `Text.tsx` `overline`), with a copy test that keeps them out.

Questions skipped: this report goes to the conductor, who decides what to send back to the builders.
