# Open questions

Every question still open for Flexon or for the backend engineer, with the default the build uses now. Nothing here blocks the build: each default is what the mock backend does today, and what the Supabase backend should do until someone decides otherwise. To decide one, append a row to `docs/decisions.md` (never edit an old row) and update this file.

Sources gathered:

- `docs/00-audit.md` section 11 (37 questions)
- `docs/questions-log.md`
- `docs/api-gaps.md` (unticked items)
- `docs/state-machines.md` "Open points"
- `docs/rules/rules-analysis.md` (rules not modelled)
- the rows of `docs/decisions.md` that say a value was "in no source" or needs sign-off
- the `TODO(engineer):` notes of `docs/supabase-schema.sql`

**Who**: F is Flexon (Ishan for Flexon), E is the backend engineer. **When**: "before launch" must be answered before go-live; "later" can wait.

## Counts

| Group | Open | Of which before launch |
|---|---|---|
| A. Flexon sign-off on values the build chose | 14 | 11 |
| B. Behaviour defaults from the state machines | 10 | 5 |
| C. Rules not modelled | 11 | 0 |
| D. Backend engineer | 16 | 13 |
| E. UI follow-ups (for the UI builders, not the backend) | 9 | 0 |
| **Total open** | **60** | **29** |

Section F lists the 37 audit questions of `docs/00-audit.md` section 11. 33 are answered, by a decision or by a built default. 3 are open and carried into A: 11 as A-01, 28 (half answered) as A-12, and 30 as A-14. Question 20 is built as its default and only waits for Flexon to confirm it. Of the 24 questions in `docs/questions-log.md`, 23 are answered and 1 is open (24, carried into A as A-13). Two of the twelve state machine open points are answered (8 and 10); the other ten are in B.

## A. Flexon sign-off on values the build chose

| ID | Question | Default the build uses now | Source | Who | When |
|---|---|---|---|---|---|
| A-01 | **Flexon rating formula.** Each side moves by K × (share of games won − share expected), with the expected share from the Elo curve on the pair's average. Are K and the spread right? | K = 0.10; spread = 1.00 (one full point is 10 to 1); both partners move by the same amount; clamped to 2.00 to 6.00; a walkover or forfeit changes nothing. Both values are settings | D-E11 ("K and spread were in no source and need Flexon's sign-off"); audit 11 | F | before launch |
| A-02 | **Starting rating** of a new player (first login, desk entry, squad player) | 3.00 (`src/api/mock/handlers/auth.ts`, `domain/entries.ts`) | in no source; schema TODO | F | before launch |
| A-03 | **Gender** of a player made at first login or added at the desk with no gender given: men's, women's and mixed checks depend on it | The mock sets `M` at first login until the player edits Me; desk entries take it from the category | in no source (`src/api/mock/handlers/auth.ts:110`) | F, E | before launch |
| A-04 | **Gateway fee rounding and the refund after closing.** The fee estimate is 2% plus 18% GST on the fee, each rounded half a paisa up (₹1,400 gives ₹33.04). Under "until entries close", nothing is refunded by rule after the closing time | As stated | D-E09 ("Rounding and the after-close case were in no source") | F | before launch |
| A-05 | **League tie result and draw.** A tie is won on more matches, then games, then points; level on all three is a draw worth 1 table point | As stated (a setting); the table order follows D-21 | D-E05 ("The league rules were in no source"), D-E22 | F | before launch |
| A-06 | **Lineup limits.** A player may be in one doubles or singles match plus the mixed doubles; mixed is one men's and one women's player; a missing lineup at the start is `missing`, never an automatic forfeit | As stated | D-E13; audit 11 questions 3 and 4 (answered by this default) | F | before launch |
| A-07 | **Rules readings where the rulebook is silent**: a second verbal warning counts as a technical warning (D-E19); retirement at 10–10 gives 12–10 (D-E20, "our reading" of 23.A.4); under side-out scoring a golden point is won only on serve (D-E21; IPA FAQ Q16 and Q17 do not say); a standard time-out before the first rally is accepted (D-E18) | As stated | D-E18 to D-E21; `docs/rules/rules-analysis.md` notes | F (with the IPA if needed) | before launch |
| A-08 | **Knockout shapes and third place.** 4 groups top 2 give quarter-finals A1 v B2, C1 v D2, B1 v A2, D1 v C2; 2 groups top 2 give semi-finals; 1 group's top 2 play a final; no third-place match unless the category asks (none, match or consolation) | As stated | D-E06, D-E25; audit 11 question 6 (decided by the build, never confirmed by Flexon) | F | before launch |
| A-09 | **Photo sizes for entry and squad photos** | Longest edge 1024 px, WebP at 0.85 (covers 1600 px, gallery 2048 px from the brief) | D-C21 ("not set by D-25") | F | later |
| A-10 | **Passkeys** as an extra login (NEW-029) | Not built; logins stay as L-11 | D-C12, D-24 ("needs Ishan's decision first") | F | later |
| A-11 | **GSTIN** for the GST invoice | `gstin: null`; the invoice prints "To be added" | `src/contract/payment.ts`; `src/copy/play-match.ts` | F | before launch |
| A-12 | **Content of `/builds`, `/events` and `/venues`**, and who reads enquiries | The build's own copy for each view; enquiries are saved and listed for organisers (`enquiries.list`, with a "new" flag, D-C28); no email is sent to Flexon when one arrives | audit 11 question 28 (half answered) | F | before launch |
| A-13 | **Flexon's WhatsApp and phone number** beside the enquiry form | `contactMobile: null` in `src/copy/eco.ts`, so the call and WhatsApp buttons are hidden | questions-log 24 ("Ishan will send it later") | F | before launch |
| A-14 | **Screen sizes checked.** Proposal §14 says "every screen checked at 4 sizes"; the evidence covers 390, 768 and 1440 px in light and dark | Three sizes; the audit's suggested fourth (360 px) is not in the evidence | audit 11 question 30; CLAUDE.md hard rule 1 | F | later (matchday QA) |

## B. Behaviour defaults from the state machines

| ID | Question | Default the build uses now | Source | Who | When |
|---|---|---|---|---|---|
| B-01 | Does a waitlisted entry pay when it joins the waitlist, or when it is promoted? | No payment on joining; a promoted entry pays then. Paid entries still come first in the list (D-E10), so the order is payment time, then joining time | state machines open point 1; D-E10, D-18 | F | before launch |
| B-02 | Which entry statuses hold a place? | A place is taken once the fee is captured (or on submit when the fee is off): `pending_partner` within its hold, `pending_review` and `confirmed` hold one; `pending_payment` and `waitlist` do not. Capacity is checked again at capture | open point 2 | F, E | before launch |
| B-03 | When the closing date passes, is "Close entries" done by itself? | The public sees "Entries closed"; the organiser still presses Close entries before the draw | open point 3 | F | later |
| B-04 | If one lineup is missing at the start, is the other team's lineup shown? | No: lineups are shown to both teams only when both are locked | open point 4 | F | later |
| B-05 | A rejected lineup that is not replaced by the start | It stands (C-25); the organiser's remedy is a forfeit or a correction | open point 5 | F | later |
| B-06 | Does moving one match of a league tie move the whole tie? | Yes: the tie's start and court move, and every match of it (the `move-match` stub does the same) | open point 6 | F | later |
| B-07 | Can a live match change court, and can a forfeit be awarded on a live match? | Yes to both, as in the prototype's match control. The rules analysis (G-10, 16.N) suggests allowing a court change only between games | open point 7; rules-analysis G-10 | F | before launch |
| B-08 | When is a scorer lock released? | When the scorer is closed, after 60 seconds without contact from the device, or when an organiser takes over (logged as `scorer_takeover`, so the takeover half of the point is answered). Per SEC-04 the lock is bound to the server session | open point 8; docs/security-review.md SEC-04 | E | before launch |
| B-09 | Can an invited partner decline? | No decline action: the 48-hour hold runs out, or the organiser changes the partner | open point 9 | F | later |
| B-10 | What turns an `upcoming` tournament `live`? And when a correction changes a knockout winner after the next round was played, what happens? | Live on the first day's date or the first match started, whichever comes first. On a late correction, the state machine's default is to flag the later match for the organiser. The draw engine instead clears results downstream when a result changes (D-E06). The backend must pick one | open points 11 and 12; D-E06 | F, E | before launch |

Answered: open point 8's takeover log (audit action `scorer_takeover`) and open point 10, cancelling a tournament (D-26: postpone or cancel with refunds; `cancel_tournament` RPC).

## C. Rules not modelled

From `docs/rules/rules-analysis.md` sections 5 and 6. The P0 gaps G-01 to G-08 and G-13, G-14, G-16 are built (D-23). G-11 and G-12 are covered by D-21, G-10's suspend and resume by D-C24, G-17's 15-second warning by the referee views, G-18's printable score sheet by D-26, and G-22's eligibility by D-C26. These are not built:

| ID | Rule | Default the build uses now | Source | When |
|---|---|---|---|---|
| C-01 | Challenges to the head referee or the tournament director, and the penalty for an upheld ruling (20.J) | Not recorded; the referee logs any resulting penalty or time-out by hand | G-09 | later |
| C-02 | Notes in the wizard when a format is outside the official options (one game to 11 only in round robins of 6 or more; no rally scoring in double-elimination doubles; the two-match minimum, 15.F) | No note; any combination is accepted | G-15, G-16 | later |
| C-03 | Best of 5 and the 7-point bad-weather game (15.C) | The engine accepts any odd best-of and any target; the wizard offers best of 1 or 3 and targets 11, 15, 21 | G-19 | later |
| C-04 | Fault and replay reasons (Appendix A) | Taps record only who won the rally; no replay event | G-20 | later |
| C-05 | Paddle and apparel check at the pre-match check (17.C.1, 18.A, 18.B) | Not in the pre-match check; a match forfeit can be logged with cause `equipment` | G-21 | later |
| C-06 | Line judges and overrules (19.C, 19.F, 19.G) | Not modelled ("not needed for FLEXON's local events") | G-23 | later |
| C-07 | Double elimination and its tie-breaker match to 15 (15.B.1) | Single elimination only, with optional consolation | G-24 | later |
| C-08 | A penalty carried to the player's next match (22.A.2); ejection and expulsion (22.L, 22.M) | A penalty logged after a match ends is ignored (D-E19); no eject control | G-25 | later |
| C-09 | Both sides absent at the call (Case 4-23: a coin toss decides) | The organiser decides the winner by hand (state machine 2) | state-machines.md | later |
| C-10 | Two-bounce allowance in adaptive play (25.B.3.a) | Explained in the rules guide only; no control | rules-analysis section 6 | later |
| C-11 | Warm-up minutes before a match | Not a setting; the match slot length covers it | rules-analysis section 6 | later |

## D. Backend engineer

From the Supabase stub, the schema draft and the security review. These are decisions to make while implementing, not questions for Flexon (unless marked F).

| ID | Question | Default or suggestion | Source | When |
|---|---|---|---|---|
| D-01 | Referee sessions: a custom-signed JWT with a `court` claim (the stub), or an anonymous Supabase sign-in plus a `referee_sessions` row? | Either; the schema has `referee_sessions` and a `referee_court()` helper that reads the claim. Whichever is chosen, a new PIN must end the court's sessions at once (D-C16) | schema TODO; `src/api/supabase/auth.ts` | before launch |
| D-02 | How does the browser get the Razorpay key id for Checkout? | Either `EXPO_PUBLIC_RAZORPAY_KEY_ID` at build time, or the key id returned with the order (a contract change). SEC-24 also adds the three verify fields to `PayInput` | README; docs/security-review.md SEC-24 | before launch |
| D-03 | The VAPID public key for web push | `EXPO_PUBLIC_VAPID_PUBLIC_KEY` at build time (proposed) | README | before launch |
| D-04 | Realtime presence for the referee heartbeat needs client inserts on `realtime.messages`, which SEC-05 rules out | `scoring.heartbeat` as an Edge Function call that upserts `referee_presence` and sends `organiser:today` `referee` | schema Realtime section; SEC-05 | before launch |
| D-05 | Alerts realtime: Postgres changes on `alerts` (the stub) or a broadcast on the private `alerts:{userId}` channel? | Either; both are drafted in the schema | schema Realtime section | before launch |
| D-06 | Tournament photos before publishing: a public bucket serves every object by URL whatever the policy | Keep `tournament-media` public (draft paths hold an unguessable media id), or make it private with signed URLs | schema Storage section | before launch |
| D-07 | `OrganiserAccount.userId` is required in the contract, but an organiser is added by email before their first login | Create the auth user when the organiser is added (admin API), or make `userId` nullable in the contract | schema TODO | before launch |
| D-08 | A public league team entry (C-37) exists before its `teams` row, which `decide_entries` creates on approval | The schema keeps `entries.team_name` for it; or create the team row at entry time | schema TODO | before launch |
| D-09 | Owner alerts go to the account of the registered mobile (D-C30), but that account may not exist yet | Create the `users` row then, or hold the alert by mobile until the first login | schema TODO | before launch |
| D-10 | The acting role: `is_organiser()` is allow-list membership only | Also require the acting role (`users.active_role`, copied into the JWT by a Custom Access Token hook), so a person who is organiser and player sees player views as a player (D-C14) | schema TODO | before launch |
| D-11 | Engines in Edge Functions: `src/lib` is pure TypeScript, but Edge Functions run on Deno | Import through an import map, or bundle per function; never write the rules again | README | before launch |
| D-12 | Receipt and GST invoice number format (a consecutive series per financial year), and the first entry number | Sequences in the schema; agree the format with Flexon's accountant (F) | schema TODO | before launch |
| D-13 | The `system.now` stub reads `app_settings.time_zone`, every other stub reads `settings` | One `settings` table with a `venue` key | schema TODO | later |
| D-14 | Both adapters are in the bundle (`src/api/index.ts`, "shortcut", HRD-002) | Split them with a build-time import once the mock's size shows in the performance budget | `src/api/index.ts` | later |
| D-15 | Supabase auth shares one session across tabs by default; decide whether the referee court login should be per tab | The mock keeps one session per tab (`src/api/mock/README.md`, matchday D2 and D3), so one browser can be organiser, referee, owner and player at once. On Supabase a referee who logs in on a shared laptop replaces the organiser's session in every tab: either keep it (one person per browser) or keep the referee's court session per tab (session storage) | matchday report D2, D3 | before launch |
| D-16 | Loop upload: the FLEXON home's picture loops (D-33) are fixed files per business (`assets/video/home`), shown only while the business still has its shipped still; an organiser's new picture switches its loop off | A `loop` field on each business: a `site_video` media purpose (short muted MP4, an upload size and length limit, a poster from the picture), `site.updateBusiness` taking a `loopId`, logged as a `site_edit` like the other fields. Until then the loops are web app assets | `docs/design/directions/home-v4/README.md` ("Loop (future field)"), `src/features/home/loops.web.ts` | later |

## E. UI follow-ups (for the UI builders, not the backend)

Unticked in `docs/api-gaps.md`. Listed so nothing is lost; none needs the backend.

| ID | Item | Now |
|---|---|---|
| E-01 | Play tiles and the tournament header should pass `cover` to `TournamentTile` (ORG-060 step 4) | Court art shows even when a cover is set |
| E-02 | Play shell: a link to the FLEXON home below 1024 px (ECO-003 step 3) | No link at that width |
| E-03 | Editing categories after publishing | Not built (`tournaments.saveCategories` exists in the API) |
| E-04 | Home live band shows its loading block for about 100 ms after a reload (ECO-001 step 2) | As stated |
| E-05 | The default theme shows briefly before the saved one on reload | As stated |
| E-06 | Referee: the named Undo label truncates at 768 px | As stated |
| E-07 | Match control and the seed test must handle the `suspended` status (`MatchControlScreen.tsx`) | May fall through to another status label |
| E-08 | Play match model: replace `gamePointOf` and `isMatchPoint` with the engine's `gamePoint` and `matchPoint` (both sides at a golden point) | The view's own helpers |
| E-09 | REF-011: return to organiser match control on closing a scorer opened from there (`?from=`) | Closes to the referee view |

Also unticked in `docs/api-gaps.md`, but answered: "Undo cannot remove a penalty or time-out (REF-016 step 5)". D-E26 and D-C32 make Undo take the last event of any kind, in the engine, the mock and the queue. The box should be ticked once REF-016 is re-run.

## F. Audit section 11: status of each question

| # | Question (short) | Status |
|---|---|---|
| 1 | Demo clock and the league | Answered: C-29, D-C4 |
| 2 | Lineup approval | Answered: C-25, D-C28 (`teams.approveLineup`) |
| 3 | No lineup at the start | Answered: D-E13 (`missing`, no automatic forfeit); see A-06 |
| 4 | Lineup eligibility details | Answered: D-E13; see A-06 |
| 5 | Correcting a result | Answered: L-12, D-E12 |
| 6 | Knockout shape | Decided by the build: D-E06, D-E25; sign-off in A-08 |
| 7 | Three-way ties | Answered: D-21 (official order, questions-log 21) |
| 8 | Entries money scope | Answered: C-28 |
| 9 | Diwali places count | Answered: C-13 |
| 10 | Moved quarter-final alert | Answered: C-14 |
| 11 | Flexon rating scale and formula | Scale answered (questions-log 11); formula open: A-01 |
| 12 | Time-outs | Answered: D-E01, D-E18 (by target, kinds; D-23) |
| 13 | First server and ends | Answered: D-E02, D-23, D-E16, D-E17 |
| 14 | Referee after "Confirm result" | Answered: C-33 |
| 15 | Walkover score and timing | Answered: C-27, then D-22 (late arrival from the call) |
| 16 | Public league team entry | Answered: C-37, D-C16; backend detail in D-08 |
| 17 | Owner payments | Answered: D-E13 (`due`, then `overdue`; nothing blocked) |
| 18 | Partner confirmation and the 48 hours | Answered: D-18, state machine 3 |
| 19 | Waitlist order and promotion | Answered: D-E10, D-18; payment timing in B-01 |
| 20 | Logged-in player entering again skips "Verify mobile" | Default built (step 3 shows the verified mobile; step 2 is pre-filled); no decision row. Open for confirmation |
| 21 | WhatsApp beyond login codes | Answered: C-22 |
| 22 | Login code channels | Answered: C-21 |
| 23 | Tournament tabs | Answered: C-23, D-12, D-15 |
| 24 | "Events" tab beside FLEXON EVENTS | Answered: C-32, then D-12 and D-15 (four Play destinations) |
| 25 | Corner style | Answered: C-12, D-17 |
| 26 | Semibold weight | Answered: D-17 (the approved design's type, `src/theme/tokens.ts`) |
| 27 | Amber and violet accents | Answered: D-17 |
| 28 | Content of the information views, and enquiries | Half answered (enquiries API, D-C28); content open: A-12 |
| 29 | Splash | Answered: C-11, then D-12 (no blocking splash) and D-19 |
| 30 | The four screen sizes | Open: A-14 |
| 31 | Demo helpers | Answered: questions-log 9, D-13 |
| 32 | Squad edge cases | Answered: D-E13, D-C28 |
| 33 | Score on the Watch tab | Answered: C-38 |
| 34 | Organiser accounts | Default built: an allow-list of named organiser emails (`setup.addOrganiser`); no decision row |
| 35 | Where the audit log is read | Default built: History on match control and the tournament, and the activity log on Today |
| 36 | Per-category format | Answered: C-17, C-18 |
| 37 | Name in the Play top bar | Answered: D-15 (FLEXON PLAY) |

Questions 20, 34 and 35 are built as their defaults, and no decision row records them. Question 20 waits only for Flexon's confirmation and is not counted in the totals above.
