# src/lib: the rules engines

Pure functions that hold every rule of the web app. No I/O, no `Date.now()`, no unseeded randomness: "now" and seeds are arguments, so the same input always gives the same output on every device. Nothing here imports React Native, the theme or the API client.

- Types and schemas: `src/contract/rules.ts` (D-10). Sides are `0` (A) and `1` (B), pairs are `[sideA, sideB]`, instants are ISO strings, money is integer paise.
- Rules: `docs/decisions.md` (L-10, C-13 to C-36, D-E rows) and `docs/00-audit.md` sections 5, 6, 8.4 and 11.
- Tests sit next to the code (`*.test.ts`). `npx jest src/lib` runs them; `npx jest src/lib --coverage --collectCoverageFrom='src/lib/**/*.ts'` shows coverage.
- Only screens are barred from importing an engine directly: they go through `src/api` hooks. The mock backend calls the functions below.

## scoring

A match is its log of events. `replay` folds the log into the state after every event; nothing else is stored while a match is live.

| Function | What it gives |
|---|---|
| `replay(events, rules, opts?)` | `{ initial, states, final }`: `states[i]` is the state after `events[i]`. `opts.firstServer` picks who serves first in game 1 (default side A) |
| `applyEvent(state, event, rules, opts?)`, `initialState(rules, opts?)` | One step of the fold, for a live scorer |
| `undo(events)` | The log without its last rally (timeouts stay). Replay it for the state before, across game and match boundaries |
| `scoreCall(state, rules)` | "6–6–2" (side-out doubles), "7–4" (everything else), "Final" |
| `resultOf(state)` | The result "Confirm result" stores, or null while live |
| `walkoverResult(winner, rules)` | Straight games to the target at nil, flagged `walkover` (C-27) |
| `resultFromGames(games, rules)` | A corrected or desk-entered result, or the reason the scores cannot be right (audit question 5) |
| `summary(result, names)` | "Sen / Mehta won 2–0, 11–5, 11–8" |
| `stats(events, rules, opts?)` | Rallies won, points, points on serve, longest run, side-outs |
| `momentum(events, n = 24)` | Winners of the last `n` rallies, oldest first |
| `mergeQueue(serverLog, queue)` | Offline queue merged by `clientId` and `seq`: duplicates dropped, order restored, idempotent |
| `defaultRules(format)` | L-10 defaults: doubles side-out to 11, best of 3; singles rally to 15, one game |
| `gamesNeeded(rules)`, `firstServerOfGame(i, opts?)`, `usesServerNumber(rules)` | Small helpers |

```ts
import { defaultRules, mergeQueue, replay, resultOf, undo } from '@/lib/scoring';

const rules = defaultRules('doubles');
const log = mergeQueue(serverLog, offlineQueue);   // safe to call twice
const { final } = replay(log, rules, { firstServer: 0 });
final.call;                                        // "6–6–2"
final.matchOver ? resultOf(final) : null;          // what "Confirm result" stores
const before = replay(undo(log), rules).final;     // undo is replay of n-1
```

State after each event carries: `points`, `gamesWon`, `games`, `gameNumber`, `server`, `serverNumber`, `serviceCourt`, `call`, `sideOuts`, `gameOver`, `gameEnded`, `matchOver`, `winner`, `timeouts`, `timeoutsLeft`, `counted`, `note`. The engine reproduces all 22 browser-verified vectors (377 states) of `reference/prototype-data/scoring-golden.json`.

## standings

| Function | What it gives |
|---|---|
| `standings(entryIds, matches, options?)` | Group table rows: played, won, lost, games, points, table points, `rank`, `qualifies`, `decidedBy` |
| `leagueStandings(teamIds, ties, options?)` | League table from ties (adds drawn, matches for and against) |
| `tieResult(matches)` | Matches, games and points of one league tie and its winner (null for a draw) |

Order: table points (2 a win by default); head to head only when exactly two rows are level; then game difference, point difference, points scored; then `options.manualOrder`; rows nothing separates are marked `unresolved` and listed by id. Leagues put match difference first. `options.qualifiers` sets how many rows go through. Walkovers count as recorded.

```ts
import { standings } from '@/lib/standings';

const rows = standings(group, finishedMatches, { pointsPerWin: 2, qualifiers: 2 });
rows[0]; // { id, rank: 1, played, won, lost, gameDiff, pointDiff, tablePoints, qualifies: true, decidedBy: null }
```

## draw

| Function | What it gives |
|---|---|
| `makeGroups(entries, groupCount, shuffleSeed)` | Groups by snake seeding; unseeded entries follow in a seeded shuffle |
| `swapEntries(groups, a, b)` | Tap to swap, inside a group or across two |
| `roundRobin(entryIds)` | Rounds by the circle method, with a bye for odd sizes |
| `groupFixtures(groups)` | Every group match with stable ids ("g1r2m1") |
| `groupKnockout(groupCount, qualifiers, options?)` | Bracket for 1, 2 or 4 groups and top 1 or 2: winners meet runners-up from another group |
| `advancers(tables)`, `placeQualifiers(bracket, rankings)` | From group tables into the bracket slots |
| `seededKnockout(seededEntryIds, options?)` | Pure knockout; the top seeds get the byes |
| `advance(bracket, matchId, winner)` | Records a winner and moves them on (the loser too, into a third-place match) |
| `setSlot(bracket, matchId, side, entryId)` | Hand edit; clears results that depended on the slot |

`options.thirdPlace` adds a third-place match (off by default).

```ts
import { advance, advancers, groupKnockout, makeGroups, placeQualifiers } from '@/lib/draw';

const groups = makeGroups(entries, 4, drawSeed);
let bracket = groupKnockout(4, 2);                       // A1 v B2, C1 v D2, B1 v A2, D1 v C2
bracket = placeQualifiers(bracket, advancers(tables));
bracket = advance(bracket, 'r1m1', 0);                   // winner is now in r2m1
```

## schedule

| Function | What it gives |
|---|---|
| `buildSchedule(fixtures, config)` | Slots from each day's first match time, the match length and the courts; what does not fit is `unscheduled` |
| `findClashes(slots, options?)` | Court clashes, a player or team on two courts, back-to-back matches |
| `moveSlot(slots, fixtureId, to, options?)` | The moved schedule and the clashes the move causes (the move is still made) |
| `daySummary(matches, now)` | Played of total, on court, next start, on time or late by N minutes |

Nobody is put on two courts at once; a match is played back to back only when the court would otherwise stay empty; play never runs past a day's end.

```ts
import { buildSchedule, moveSlot } from '@/lib/schedule';

const { slots, unscheduled } = buildSchedule(fixtures, { days, matchMinutes: 30, courts: 4 });
const moved = moveSlot(slots, 'g1r1m1', { startsAt: '2026-10-24T09:30:00.000Z', court: 2 });
moved.clashes; // [] or [{ type: 'participant', fixtureIds, participants }]
```

## window

| Function | What it gives |
|---|---|
| `lineupWindow(tieStart, options?)` | Opens 30 minutes before the tie, closes at its start; derived from the start, so it moves with the tie |
| `windowState(now, tieStart, options?)` | `state`, `msUntilOpen`, `msLeft`, and `progress` for the countdown ring |
| `walkoverState(now, calledAt, options?)` | Whether the organiser may award a walkover (10 minutes after the call) and the time left |
| `validateLineup(picks, squad, tieMatches)` | Typed errors; an empty list means the lineup can be submitted |
| `lineupStatus(phase, submitted)` | `not_open`, `to_submit`, `submitted`, `locked` or `missing` (never an automatic forfeit) |
| `removeFromLineup(picks, playerId)` | Picks with that player's matches cleared, and which matches |
| `canRemoveFromSquad(size, min, seasonStarted)` | False once the season has started and the squad is at its minimum |

```ts
import { validateLineup, windowState } from '@/lib/window';

const w = windowState(now, tie.startsAt);     // { state: 'open', msLeft: 1122000, progress: 0.62, ... }
const errors = validateLineup(picks, squad, tieMatches);
// [{ code: 'mixed_needs_man_and_woman', matchId: 'xd', playerId: null }]
```

## entries

| Function | What it gives |
|---|---|
| `places(entries, categories, options?)` | Taken, left, waitlisted and `isFull` for each category and the tournament (C-13) |
| `isFull(entries, category, options?)` | One category |
| `waitlist(entries, categoryId)` | The waitlist in order: payment time, then creation time |
| `promotions(entries, category, options?)` | Entry ids to offer the free places to; the organiser confirms |
| `entryPhase(now, window)` | `not_open`, `open` or `closed` from the dates and "closed by hand" (C-36) |
| `entryOffer(phase, categoryFull, whenFull)` | `enter`, `waitlist`, `full`, `not_open` or `closed` |
| `tournamentProgress(input)` | The six steps with their state, steps done and the next step |

```ts
import { entryOffer, entryPhase, places, tournamentProgress } from '@/lib/entries';

const summary = places(entries, categories);          // total: { max: 80, taken: 50, left: 30, ... }
const phase = entryPhase(now, { opensAt, closesAt, closedByHand });
entryOffer(phase, summary.byCategory[id]?.isFull ?? false, 'waitlist'); // 'enter' | 'waitlist' | ...
tournamentProgress({ published: true, entryPhase: phase, drawConfirmed: false, schedulePublished: false, resultsPublished: false }).next;
```

## money

Integer paise in, integer paise out.

| Function | What it gives |
|---|---|
| `moneyTotals(payments, tournamentIds?)` | Collected, gateway fees and refunded for a scope (C-28) |
| `gatewayFee(amountPaise, options?)` | Razorpay estimate: 2% plus 18% GST on the fee (`feeBps`, `gstBps`) |
| `gstSplit(inclusivePaise, options?)` | Taxable value, CGST and SGST (or IGST) of a GST-inclusive price |
| `refundDue(policy, payment, now, entriesCloseAt)` | What the refund policy gives back, and the most that can be refunded |
| `teamFeeState(paid, now, firstTieStart)` | `paid`, `due` or `overdue` (audit question 17) |
| `formatInr(paise, options?)` | "₹1,400", "₹1,34,400", "₹3,171.84"; `wholeRupees` rounds |
| `formatInrShort(paise)` | "₹3,172", "₹1.34L", "₹1.25Cr" |

```ts
import { formatInrShort, gatewayFee, gstSplit, moneyTotals } from '@/lib/money';

gatewayFee(140_000);                 // { feePaise: 2800, gstPaise: 504, totalPaise: 3304 }
gstSplit(140_000);                   // { taxablePaise: 118644, cgstPaise: 10678, sgstPaise: 10678, igstPaise: 0, gstPaise: 21356 }
formatInrShort(moneyTotals(payments, ['kolkata-open']).collectedPaise); // "₹1.34L"
```

## rating

The Flexon rating: 2.00 to 6.00, Elo-style on the games of a match (L-08, audit question 11).

| Function | What it gives |
|---|---|
| `rateMatch(ratings, result, options?)` | New ratings of both sides; partners move by the same amount; a walkover changes nothing |
| `expectedScore(rating, opponent, options?)` | Share of games a side is expected to win |
| `sideRating(ratings)` | A player's rating, or the pair average in doubles |

Options: `k` (most a rating moves in one match, default 0.10), `spread` (gap that means 10 to 1, default 1.00), `min` 2, `max` 6.

```ts
import { rateMatch } from '@/lib/rating';

rateMatch([[4.21, 3.79], [4.5, 3.5]], result); // 2–0 to side A: [[4.26, 3.84], [4.45, 3.45]]
```

## format

Text in the Indian formats. The time zone is an argument (default `Asia/Kolkata`); the device's zone is never read. A date may be a calendar date ("2026-10-24") or an instant.

| Function | Example |
|---|---|
| `formatTime(instant, timeZone?)` | "3:00 PM" |
| `formatTimeRange(start, end, timeZone?)` | "2:30 to 3:00 PM", "11:45 AM to 12:15 PM" |
| `formatDate(value, options?)` | "24 Oct", "24 Oct 2026" |
| `formatDateRange(start, end, options?)` | "24 to 25 Oct", "28 Sep to 1 Oct", "5 to 7 Dec 2025" |
| `formatWhen(instant, now, options?)` | "Today, 3:00 PM, Court 2", "Tomorrow, 10:00 AM", "24 Oct, 3:00 PM" |
| `formatDay(value, now, timeZone?)` | "Today, 30 Sep", "Tomorrow, 1 Oct", "24 Oct" |
| `formatCountdown(ms)` | "18:42", "1:05:00" |
| `pairName(fullNames)`, `lastName(fullName)` | "Sen / Mehta", "Sen" |
| `roundLabel(round, totalRounds, index?)` | "Quarter-final 3", "Semi-final 1", "Final", "Round of 16, match 5" |
| `roundTitle(round, totalRounds)` | "Quarter-finals", "Final" |
| `groupLabel(groupIndex)` | "Group A" |
| `formatPhone(phone)` | "+91 98300 12345" |

```ts
import { formatDateRange, formatWhen, pairName, roundLabel } from '@/lib/format';

formatWhen(match.startsAt, now, { court: 2 });               // "Today, 3:00 PM, Court 2"
formatDateRange(t.startsOn, t.endsOn, { now });              // "24 to 25 Oct"
`${roundLabel(1, 3, 3)}: ${pairName(['Arjun Sen', 'Rohan Mehta'])}`; // "Quarter-final 3: Sen / Mehta"
```

## random and testing

- `random/`: `createRandom(seed)` and `shuffle(items, seed)`, the only source of randomness an engine may use.
- `testing/`: helpers for tests only (`log('0011a')`, `gen(seed)`, `randomLog`, `deepFreeze`). Never imported by an engine or a screen.
