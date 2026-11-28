VERDICT: FAIL

Method: DEGRADED, single context (the critic has no sub-agent tool, so the design review and the detector pass ran in one context; the detector ran after the visual review). Evidence read: every view's 390, 768 and 1440 captures in light and dark under `docs/evidence/` (contact sheets plus full-size frames for the home), the matchday set `docs/evidence/_matchday/`, the new home `ECO-001`, `ECO-002`, `ORG-HOME`. Code was read for what screenshots cannot show. Loop frames were pulled from `assets/video/home/*.mp4` with ffmpeg. Detector: `impeccable detect --json src/features src/ui` found 4 warnings, all `side-tab` (listed under Global). No live browser.

Law applied: `docs/design/APPROVED.md` (rules 1 to 8), D-17, D-19 (motion), D-31 and D-33 (home and its motion exceptions), `CLAUDE.md` hard rules 8 to 12. Date: 28 Nov 2026.

**Why FAIL, narrowly:** there is no P0, and the build has moved a long way since the two earlier critiques in `docs/evidence/_critique/`. Most of their P0s and P1s are fixed (list at the end). But four views still score 2 on one line, so they fail the rubric: the FLEXON home (a visible double exposure in the PLAY picture loop), Builds, Events and Venues (they ignore the organiser's home edits), the wizard (step labels break mid-word and segments truncate at 390), and Me / Teams (form errors stay on screen after the field is fixed). Each fix is small. Close the 9 P1s and every view passes.

Severity: **P1 = fix before handover**, **P2 = nice to have**, **Pass** = checked and right. Evidence paths are relative to `docs/evidence/`.

## Scores per view (0 to 4; a pass needs every line at 3 or more and no P0)

Fid = fidelity to FLEXON, Hier = hierarchy, Lay = layout at 390/768/1440, Par = light and dark parity and contrast, Sta = states, T&F = touch and focus, Mot = motion, Copy.

| View | Features | Fid | Hier | Lay | Par | Sta | T&F | Mot | Copy | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| FLEXON home | ECO-001 to 003, ECO-008, NEW-005 | 3 | 4 | 3 | 3 | 3 | 3 | 2 | 3 | FAIL (loop ghost) |
| FLEXON home editor | ORG-HOME | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 2 | FAIL (status words, helper copy) |
| Builds, Events, Venues | ECO-004 to 007 | 2 | 3 | 3 | 3 | 2 | 3 | 4 | 3 | FAIL (ignores organiser edits) |
| Play shell and home | PLAY-001 to 005, NEW-001 | 4 | 4 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Matches, match centre, court QR | PLAY-016 to 021, 042, NEW-004, 010, 026 to 028 | 4 | 4 | 2 | 3 | 3 | 3 | 4 | 3 | FAIL (court QR stretched at 1440) |
| Tournaments and tournament page | PLAY-006 to 015, NEW-006 to 009 | 4 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Players, profile, alerts, rules | PLAY-022 to 025, 041, SYS-024 | 4 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Entry and checkout | PLAY-026 to 034, 043, 044, NEW-025 | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Log in and Me | PLAY-035 to 040, 045, 046, NEW-002, NEW-020 | 3 | 3 | 3 | 3 | 2 | 3 | 4 | 3 | FAIL (stale error) |
| Organiser login, Today, court board, venue board | ORG-001 to 004, 055, 070, NEW-013 to 019 | 4 | 4 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Match control | ORG-005 to 010, 066, 075 | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Tournament tabs (organiser) | ORG-022 to 044, 054, 057, 061 to 063, 067, 069, 071 to 076, 078 | 3 | 3 | 3 | 3 | 2 | 3 | 4 | 3 | FAIL (stale errors in Teams) |
| New tournament wizard | ORG-012 to 021, 060, 068, 077 | 3 | 3 | 2 | 3 | 3 | 3 | 4 | 3 | FAIL (mid-word labels, truncation) |
| Entries, Setup, players directory | ORG-045 to 053, 056, 064, 065, NEW-018 | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Referee scorer and login | REF-001 to 018, NEW-003, 021 to 024 | 4 | 4 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |
| Team owner | OWN-001 to 017 | 4 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | PASS |

Not built, so not scored: NEW-011, NEW-012, NEW-029 (no evidence folders; `feature_list.json` has them as `todo`). NEW-027 is an engine with test output in its folder, which is acceptable.

---

## 1. FLEXON home (ECO-001 to 003, ECO-008, NEW-005): FAIL

In two seconds it says "FLEXON, the sports ecosystem: PLAY is open now, three businesses take enquiries". PLAY dominates at every width. The 1440 frame fills 900 px with no dead space, and nothing looks like a stretched phone.

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `ECO-001/home-1440-light.png`, `ECO-001/home-768-light.png`, `ECO-002/coming-soon-390-light.png`, `ORG-HOME/home-768-dark.png`; source `assets/video/home/play.mp4` 3.8 to 4.5 s | The "seamless" PLAY loop closes with a long dissolve. For about 0.7 s every 4.5 s the hero shows two women, two men, two paddles and two balls (frames checked with ffmpeg). Four of the twelve home captures happened to catch it. It is the biggest picture on the first screen, and a ghosted athlete reads as a broken video, not as broadcast craft (APPROVED rule 1, D-33 "5-second picture loops"). `events.mp4` shows a milder version of the same thing. | Re-cut `play.mp4` and `events.mp4` from the files already in the repo (ffmpeg, no new paid run). Either end on the frame that best matches frame 0 and hard-cut the loop, or shorten the dissolve to 160 ms or less. The assets came from the approved demo, so Ishan should see the before and after (see Decisions). |
| P2 | `ECO-001/home-768-light.png`, `-768-dark.png` | At 768 the three business panels have different heights: BUILDS' line wraps to three lines, so its yellow edge and title sit higher than EVENTS and VENUES. The row looks ragged. | In `src/features/home/broadcastCss.ts`, in the `md` block, give `.fx-tile--svc .fx-body` a `min-height` that fits three lines of `.fx-line` (about `9.2em`) so the three edges line up. |
| P2 | `ECO-002/enquire-venues-390-light.png`, `-768-light.png` | In light, an off-white strip of about 40 px sits between the sticky ticker and the near-black enquiry band. It reads as a gap, not a section break. | Start the band flush under the first screen: drop the top margin, or give the band's wrapper `bg-slab`. |
| P2 | `broadcastCss.ts`, the `hover:hover` block | Hover scales the picture to 1.035. Hover zoom is not on the D-19 list and answers no touch. The press scale is .985, but APPROVED says .97. | Keep the pill turning yellow on hover and drop the image scale. Use `scale(.97)` on `:active`. |
| P2 | `broadcastCss.ts` `.fx-tk--live` | The ticker's "Live" pill is 11 px. | 12 px, the floor used everywhere else. |
| P2 | every `ECO-001`, `ECO-002`, `ORG-HOME` frame | The Demo dock covers "and rankings" on PLAY and the VENUES line. This is in the evidence only: D-27 and D-30 keep the dock out of real builds and role links. | Re-shoot home evidence through the role link with no dock. |
| Pass | `ECO-001/intro-frame-*`, code `Broadcast.web.tsx` | D-33 is followed. The intro runs once per visit, can be skipped (a 44 px "Skip intro" pill), and is off under reduced motion. Loops play only on screen and never under reduced motion or Save-Data. The flicker stops when paused and under reduced motion, where the ticker becomes scrollable. There is no live pulse on PLAY. Status words are "Open now", "Taking enquiries" and "Coming soon". The Pause button has a label (`pauseLabel`), and the tile focus ring is 3 px in the focus token. White text on the tile panels measures 5.5:1 (events) to 8.1:1. | Keep. |

## 2. FLEXON home editor (ORG-HOME): FAIL on copy

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `ORG-HOME/sheet-390-light.png`, `editor-1440-light.png` vs `ECO-001/home-1440-dark.png` | The organiser picks "Active / Enquire / Coming soon" and sees an "Active" green tag, but visitors see "Open now / Taking enquiries / Coming soon" (D-33). The organiser cannot tell what the home will say. | In `src/copy/organiser-ops.ts`, label the status segment and the row tag with the public words: "Open now", "Taking enquiries", "Coming soon". |
| **P1** | `src/copy/organiser-ops.ts:524-525` | The helper text is wrong. "The tile opens its view with the enquiry form." In fact the tile scrolls the home to its own enquiry form with that business chosen (`HomeScreen.tsx:20`). | Change it to: "Visitors tap Enquire and get the enquiry form on the home, with this business chosen." For active PLAY: "Visitors tap Enter PLAY." |
| P2 | `ORG-HOME/saved-1440-light.png` (PLAY "2 of 4") vs `ORG-HOME/home-1440-light.png` (PLAY still the hero) | PLAY can be moved down, but the home always makes it the hero, so its "2 of 4" misleads. | Lock PLAY at 1 of 4: disable both arrows with the hint "PLAY always leads the home", and number the other three 2 to 4. |
| P2 | `ORG-HOME/editor-390-*` | The uppercase overlines "BUSINESSES ON THE FLEXON HOME" and "RECENT CHANGES" break sentence case (rule 12). | See Global, overline. |
| Pass | `editor-1440-*`, `sheet-1440-dark.png`, `saved-*` | 1440 has two panes (list and Recent changes) and the sheet is a side drawer. The arrows and Edit pills are 44 px. The One line field shows its focus ring and a "75 of 140 characters" count. The dark segment thumb now has an outline. Saves are logged in Recent changes and the home updates (`ORG-HOME/home-*`). | Keep. |

## 3. Builds, Events, Venues (ECO-004 to 007): FAIL

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `ORG-HOME/saved-*` (VENUES set to Coming soon, EVENTS given a new line); code `src/features/eco/PillarScreen.tsx:39` reads `eco.pillars` (static copy); `src/features/play/shell/PlayShell.tsx:70-73` links all three always; `EnquiryForm` offers all three in "About" | The organiser's home edits stop at the home. With VENUES on Coming soon, `/venues` still shows a full view with a live enquiry form, the Play side rail still links it, and the enquiry chips still offer it. `/events` keeps the old line. This breaks rule 5 (a coming-soon business opens nothing) and D-32 (businesses are data). | `PillarScreen` reads title, line and status from `useHome()`. When the status is `coming_soon` it renders the header plus "Coming soon" and no form. `PlayShell` drops rail items whose business is `coming_soon` (or shows them unlinked with a "Coming soon" tag). `EnquiryForm` hides `coming_soon` businesses from the About chips. |
| P2 | `ECO-004/top-1440-light.png`, `top-390-dark.png` | Two visual languages for one business. The home uses night photos on colour panels with the yellow edge, while the pillar views use flat court art. A visitor who clicks FLEXON BUILDS in the Play rail lands in an older look. | Use the business picture from `useHome()` as the pillar header image, with the panel and yellow edge from `broadcastCss` (static, no loop). |
| P2 | `ECO-004/top-390-dark.png`, `top-1440-light.png` | There is a "SERVICE" eyebrow over FLEXON BUILDS, and the outlined "01" to "05" numbers on the service cards carry no sequence (craft floor: no eyebrows, no section numbers unless the order matters). | Delete the eyebrow and the numbers. Let the service name lead each card. |
| P2 | `ECO-004/top-1440-light.png` | The header court art is cut by the right edge, with the net bar over it (raised before and still open). | Anchor the art `right-8` and size it to the header height. |
| P2 | `ECO-004/top-*` | The pillar top bar has a "Log in" pill while the home has none (D-31: the home carries no role logins). | Drop it from `EcoShell` on pillar views, or say why they differ. |
| Pass | `PillarScreen.tsx:191-193` | The placeholder photo section now renders only on the demo backend (`demoCodeHint`), so visitors never see it. | Keep. |

## 4. Play shell and home (PLAY-001 to 005, NEW-001): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `PLAY-001/hero-390-light.png`, `hero-1440-light.png` | The hero matches APPROVED: no ball on the court, a static "Court 1, live" link, the holed brand ball. The Log in pill is centred in the bar, and no tab indicator shows on views that are not tabs. | Keep. |
| P2 | `PLAY-001/hero-1440-light.png` (rail), `PlayShell.tsx:73` | FLEXON VENUES uses the `arrow` icon, while every other rail row has a noun icon. | Give it a venue icon (add one to the icon set if it has none), in the same stroke. |
| P2 | `PLAY-011/today-390-dark.png`, `PLAY-017/m101-1440-dark.png` (Scorecard G1), `OWN-013/*-1440-dark.png` | At 15 to 20 px, Big Shoulders' "11" and "1" read as "II" and "I" in game columns and tables. 11 is the most common score in the sport. | For score and table figures under 24 px, add `tracking-[0.04em]`, or set them in Instrument Sans 700 tabular. Keep Big Shoulders for the big score boxes. |

## 5. Matches, match centre, court QR (PLAY-016 to 021, PLAY-042, NEW-004, NEW-010, NEW-026 to 028): FAIL

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `NEW-004/court-4-1440-light.png` | This is a stretched phone (CLAUDE.md rule 9). One match row runs across 1,100 px, with the names at x 190 and "12:30 PM" at x 920, and the rest of the page is empty. | Cap the content at `max-w-[720px]` and list the court's day under it ("Later on Court 4"). At `lg`, use two panes: Now/Next on the left, Later today on the right. |
| P2 | same | The "NEXT ON THIS COURT" overline is uppercase. | Use "Next on this court" in sentence case as the section head. |
| Pass | `NEW-010/following-390-dark.png`, `PLAY-021/upcoming-1440-light.png`, `PLAY-017/m101-1440-dark.png` | The Following row now shows the court. The pane before the match is filled (players with form squares, Before the match). The two-pane match centre matches the reference. | Keep. |

## 6. Tournaments and tournament page (PLAY-006 to 015, NEW-006 to 009): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `PLAY-011/today-390-dark.png`, `PLAY-010/diwali-overview-390-light.png` | The tabs fit or scroll. The category chips form one scrolling row. The current step and the date stamps are right. | Keep. |
| P2 | `PLAY-010/diwali-overview-1440-dark.png`, `_matchday/s1d-public-cup-player__1440-dark.png` | At 1440 the action column (fee in 16 px and a small Enter pill) floats top right beside a cover that stops at 740 px. It is the one action on the page and the weakest thing on it. | Make the action card sticky, put the fee in display size and Enter as the `lg` primary pill, or run the cover the full width. |
| P2 | `_matchday/s8b-standings-viewer__1440-light.png` (GD and PD), `OWN-013/*` (GD), `ORG-044/table-390-light.png` (+/-) | There are three labels for difference columns across the three audiences. The format step also says "Game difference is not used" for ties, yet the public and owner tables show GD. | Pick one label per metric (for example "+/-" for points, with the legend "Point difference") in `src/copy/en.ts` and `organiser-run.ts:292`, and drop GD from tables where it is not a tiebreak. |

## 7. Players, profile, alerts, rules (PLAY-022 to 025, PLAY-041, SYS-024): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `PLAY-022/list-390-light.png`, `PLAY-025/list-390-dark.png` | Ratings sit in their own column and are no longer cut. Unread alerts use a court-blue dot and tint, so red stays for Live. | Keep. |
| P2 | `PLAY-022/list-390-light.png` | The area line truncates ("Ballygunge, 3 titl…"). | On phones show the area only; titles are in the column from `md`. |

## 8. Entry and checkout (PLAY-026 to 034, PLAY-043, PLAY-044, NEW-025): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `PLAY-026/category-390-light.png`, `_matchday/s2a-ticket-pair1-player__390-dark.png`, `s2c-category-full-player__390-light.png` | The current step bar is court blue in light. The ticket, "Waiting for the partner" and "Join the waitlist" are clear. | Keep. |
| P2 | `src/copy/play-match.ts:360`, `PLAY-031/checkout-390-dark.png` | "Scan to pay with any UPI payment choice" is awkward. Google Pay and PhonePe are native apps, so "UPI app" is the right word there; the "web app" rule is about FLEXON itself. | "Scan with any UPI app: Google Pay, PhonePe, Paytm or BHIM." |
| P2 | `PLAY-026/category-390-light.png`, ticket | "22 TO 23 DEC" and "ENTRY NUMBER" are uppercase overlines. | See Global, overline. |

## 9. Log in and Me (PLAY-035 to 040, 045, 046, NEW-002, NEW-020): FAIL

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `PLAY-045/edit-390-light.png` | "Enter your area." stays under a field that now says "New Town". `src/features/play/account/EditDetailsSheet.tsx:41-42` sets errors only on Save and never clears them (rule 10: errors must be accurate). The organiser sheets already use `useFormErrors`. | Use `useFormErrors` here, and call `clearError('name')` or `clearError('area')` inside each `onChangeText`. |
| P2 | `PLAY-035/login-1440-light.png` | At 1440 the form is a 350 px column with the right 55% empty. | Add the slab panel with static court art from APPROVED item 57 in the right half, or centre the column as the owner login does. |
| P2 | `PLAY-037/me-768-dark.png` | My entries cards are plain rows (APPROVED known weak spot: same craft, not same loudness). | Add the small date stamp from `TournamentTile` to each entry card. |

## 10. Organiser login, Today, court board, venue board (ORG-001 to 004, 055, 070, NEW-013 to 019): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `ORG-004/board-1440-light.png`, `NEW-019/board-1440-dark.png`, `ORG-070/sheet-390-dark.png` | All four courts show at 1440x900, "Over by 8 min" replaces the odd count, the venue board reads at a distance, and check-in is evidenced. | Keep. |
| P2 | `NEW-019/board-1440-dark.png` | The venue board's "Live" marker is about 12 px, too small to see at 5 to 10 m. | Make it a 28 px live pill next to the court name. |
| P2 | `ORG-004/board-390-dark.png` | The tournament switch truncates ("Flexon Team League …"). | Let the switch scroll as a rail, or use short names. |
| P2 | `src/copy/organiser-ops.ts:34` ("Open the Sports Hub"), `owner.ts:50` ("Flexon Sports Hub"), `play.ts:8` | The public product's top bar says FLEXON PLAY, but these links say Sports Hub. | Use "FLEXON PLAY" in every link. |

## 11. Match control (ORG-005 to 010, 066, 075): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| P2 | `ORG-005/live-1440-dark.png`, `ORG-075/suspended-1440-light.png` | On the one screen about this match, the scoreboard uses 20 px score boxes and the lower half of the left pane is empty. | Use the large `Scoreboard` in the left pane at `lg`. |
| P2 | `ORG-005/live-390-light.png` | The history line "m101. Started" exposes an internal match code. | "Started", or "Match started", without the id. |

## 12. Tournament tabs, organiser (ORG-022 to 044, 054, 057, 061 to 063, 067, 069, 071 to 076, 078): FAIL

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `ORG-035/errors-390-light.png`; code `src/features/organiser/run/TeamsTab.tsx:66, 74-99, 195`, `create/FormBuilder.tsx:32`, `create/RegistrationTab.tsx:51` | These forms still keep their own error state and never clear it on change: Assign owner (name, mobile), Add a team, Rename, own questions, entry dates. The earlier critique saw "Enter the name" under "Riya Kapoor", and that code path is unchanged. | Switch each to `useFormErrors` and call `clearError(field)` in the change handler, as `MatchSheets.tsx:249` already does. |
| P2 | detector: `run/DrawTab.tsx:44`, `run/League.tsx:45`, `run/ScheduleTab.tsx:114`, `run/shared.tsx:138` | There are four `border-l-4` side stripes. The warn note and the clash marker use them as decoration (craft floor). The qualifier and playoff stripes now have a legend. | Warn note: icon tile plus `bg-sunken`. Clash: a "Clash" tag in the cell. Keep the qualifier stripes with their legend. |
| P2 | `ORG-041/built-1440-light.png` | The toast covers the court column headers. | Pad the scroll content by the toast height while one is showing. |
| Pass | `ORG-078/*-390-dark.png`, `ORG-074/preview-390-light.png`, `ORG-044/table-390-light.png` | The print view is light in dark mode. Team names no longer truncate. The announcement copy says "web app". | Keep. |

## 13. New tournament wizard (ORG-012 to 021, 060, 068, 077): FAIL

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| **P1** | `ORG-012/step1-390-dark.png` | Step labels break mid-word at 390: "Categori / es", "Registrat / ion form" (raised before, still open). `src/ui/Steps.tsx` renders every title in a `flex-1` cell. | Below `md`, render only the bars plus the current title and "Step 2 of 6" (the string is already in `kit.steps.progress`). |
| **P1** | `ORG-077/eligibility-390-dark.png` | The segment truncates: "Men, Women, Mixed …, Open". `src/ui/Seg.tsx:50` forces `numberOfLines={1}`. | When a label does not fit, render the choices as wrapping pills (the court and time pickers already do), or shorten the copy to "Mixed". |
| P2 | `ORG-077/eligibility-390-dark.png` | The fee field shows "1400". | Show "₹1,400" on blur. |
| Pass | `ORG-013/details-1440-light.png` | Dates are now "14 Dec 2026". The 1440 layout (step list, form, live tile preview) is a real desktop tool. | Keep. |

## 14. Entries, Setup, players directory (ORG-045 to 053, 056, 064, 065, NEW-018): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `ORG-045/all-390-light.png`, `ORG-045/all-1440-dark.png`, `ORG-064/edit-390-light.png` | To review comes first on phones. Money uses Indian grouping (₹1,91,000). The directory edits for real. | Keep. |
| P2 | `ORG-049/menu-390-dark.png` and the Courts setup | The "COURT QR" overline and other uppercase overlines. | See Global. |

## 15. Referee scorer and login (REF-001 to 018, NEW-003, NEW-021 to 024): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `REF-005/undone-390-dark.png`, `REF-003/scorer-390-light.png`, `REF-003/scorer-844x390.png`, `REF-014/change-ends-1440-dark.png`, `REF-009/final-390-light.png` | Toasts now sit in the hint slot and never cover a zone. The receiving zone and the slab buttons have visible edges (`zone-edge`, `slab-control-edge`). The court line is off the digit. In landscape, Undo sits at the far end. The end-change panel is constrained. The final copy is right. | Keep. |
| P2 | `REF-003/scorer-1440-light.png` | At 1440, "Tap if they won the rally" and the score-call caption are about 11 px under 200 px digits. | From `lg`, set them at 14 to 16 px. |
| P2 | `REF-001/login-390-light.png` | There is a "FLEXON" eyebrow over "Referee". | Delete it; the top bar carries the brand. |

## 16. Team owner (OWN-001 to 017): PASS

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| Pass | `OWN-004/open-390-light.png`, `OWN-004/missed-390-dark.png`, `OWN-007/picking-390-light.png` | "Pick lineup" sits inside the tie card. The window steps say "Was open" after the window closes. Submit stays disabled until every pick is made. | Keep. |
| P2 | `OWN-013/*-1440-dark.png` | The table label is "GD", and Big Shoulders "1" reads as "I". | See views 4 and 6. |

## 17. Matchday set (`_matchday/`)

| Severity | Evidence | What is wrong (rule) | Smallest fix |
|---|---|---|---|
| P2 | `s8g-play-home-champions-viewer__390-light.png`, `s8b-standings-viewer__*`, `s8d-bracket-final-set-viewer__*` | Fixture names "Das / Das", "Malik / Malik", "Rao / Rao" reach the Champions rail and the bracket. Reviewers read this as broken data. | Give the matchday fixtures distinct realistic pairs (QA, `e2e/matchday/_md.ts`). |
| P2 | across the set (report D6) | The Demo dock covers list content at 390. | Shoot through the role links (D-30). |
| Pass | `s6e-ref-offline-referee__390-dark.png`, `s1a-review-organiser__390-light.png`, `s2a-ticket-pair1-player__390-dark.png` | The offline strip, the review step and the ticket carry the same language as the feature evidence, with no drift. | Keep. |

---

## Global

- **Copy, "app":** no user-facing string says "app" for FLEXON. All hits in `src/copy` are code comments. Pass.
- **Motion (APPROVED rule 6, D-19, D-33):** outside the home, every animation is on the allowed list, and the tokens cap UI motion at 280 ms (`serve` is now 280). The home's loops, ticker and flicker are the D-33 exceptions and are gated correctly. Open items: the loop dissolve (P1, view 1) and the hover zoom (P2, view 1).
- **Contrast (rule 8):** the core pairs pass in both themes. Muted on surface is 6.1:1 (light) and 7.2:1 (dark). Live is 5.6:1 and 6.5:1. Outline is 3.9:1 on white and 4.5:1 on dark bg, both above the 3:1 needed for UI. Ink on live-slab is 6.7:1. Ball is never used as a text or bar colour on white any more.
- **P2, hex in the UI kit (rule 8, APPROVED rule 3):** `src/ui/Field.tsx:63` `#80837B`, `src/ui/Button.tsx:117` `#111111`, `src/ui/art/CourtPerspective.tsx:100-103` (four muted court colours). Move them into `tokens.ts` (`placeholder-slab`, `on-ball`, a `court-muted` group) and read them through `useTheme().colors`. `src/features/home/Broadcast.tsx:43` (native fallback) also uses a `border-l-4 border-ball` stripe; use the panel and yellow edge as on the web.
- **P2, uppercase overlines and eyebrows (rule 12, craft floor):** `src/ui/Text.tsx:37` `overline` is `uppercase tracking-wider` and is used 28 times ("22 TO 23 DEC", "ENTRY NUMBER", "NEXT ON THIS COURT", "BUSINESSES ON THE FLEXON HOME", "RECENT CHANGES", "COURT QR", "FLEXON" over Referee, "SERVICE"). Drop `uppercase` from the variant. Where one sits above a heading, move the fact into the heading's subline.
- **P2, brand casing:** sentences say "Flexon" ("tell Flexon what you need", "Flexon uses these details…") while every title says FLEXON. Pick one rule for running text and write it in `docs/decisions.md`.

## Fixed since the earlier critiques (verified in code or fresh evidence)

Hero second ball and the "Court 1, live" link. Log in pill alignment. Tab indicator on non-tab views. Tournament tabs and category chips at 390. Rating truncation. Following row court. The upcoming-match pane at 1440. Step bar contrast in light. Segment thumb in dark. Scorer toasts off the zones. Zone and button edges. Court line through the digit. Landscape Undo. Final-state copy. All four courts at 1440. Venue board scale. Indian dates. Decision codes and "API" in copy (now guarded by `src/copy/organiser.test.ts`). Pick lineup in the card. Window step wording. Submit lineup disabled. Entries order on phones. Print view in dark. Placeholder photos limited to the demo. Every evidence gap listed in the earlier reports (ORG-070, 074, 075, NEW-020, REF-011 and the rest) now has 390, 768 and 1440 frames in light and dark.

## Top 10 fixes, ranked by impact

1. **Re-cut the PLAY (and EVENTS) loop** so no double exposure shows every 4.5 s on the first screen everyone sees (`assets/video/home/play.mp4`, ffmpeg on the existing file). P1.
2. **Make the organiser's home edits reach every view of a business:** `/builds`, `/events` and `/venues` read `useHome()`; a coming-soon business opens nothing in the pillar view, the Play rail or the enquiry chips. P1.
3. **Clear form errors on change everywhere:** `EditDetailsSheet.tsx`, `TeamsTab.tsx` (assign owner, add team, rename), `FormBuilder.tsx`, `RegistrationTab.tsx`, all via `useFormErrors`. P1.
4. **Stop step labels breaking mid-word at 390:** `src/ui/Steps.tsx` shows the current title plus "Step n of N" below `md`. P1.
5. **Stop segment labels truncating:** `src/ui/Seg.tsx` wraps to pills when a label does not fit ("Mixed …"). P1.
6. **Rebuild the court QR view for desktop:** capped width plus the court's day list, or two panes at `lg` (`NEW-004`, CLAUDE.md rule 9). P1.
7. **Make the home editor speak the visitor's words:** "Open now / Taking enquiries / Coming soon", correct the Enquire helper text, and lock PLAY at place 1. P1 (status words, helper) and P2 (lock).
8. **Line up the three business panels at 768** (`broadcastCss.ts` `md` block, a `min-height` on `.fx-tile--svc .fx-body`) and close the light-theme gap above the enquiry band. P2.
9. **Make small numbers readable and consistent:** tracking or Instrument Sans for figures under 24 px ("11" reading as "II"), and one label for difference columns across the public, owner and organiser tables. P2.
10. **Systemic polish pass:** drop `uppercase` from the `overline` variant and delete the eyebrows ("SERVICE", "FLEXON"), move the remaining hex in `src/ui` into tokens, swap the decorative side stripes, use "FLEXON PLAY" for every "Sports Hub" link, and write "UPI app" in the checkout. P2.

## Decisions for the conductor to put to Ishan (as multiple choice, recommended first)

- **PLAY loop seam** (approved demo asset): (a) re-cut the existing loops to a hard cut or a dissolve of 160 ms or less, with no paid run (recommended); (b) keep the current dissolve; (c) drop the PLAY loop and keep the still.

Questions skipped: this report goes to the conductor, who decides what to send back to the builders. The one question Ishan has to answer is listed above.
