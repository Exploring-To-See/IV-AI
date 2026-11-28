# API gaps reported by the screen builders

Collected by the conductor from each builder's report. A contract-keeper pass fixes them after the screens land, then the affected acceptance steps are re-run. Tick each when fixed.

## Play (browse and match builders)
- [x] No server clock read: screens use `tournament.day` or the device clock (resend timers, countdown ring, "today"). Done: `system.now`.
- [x] Champions return player ids only; add names (or a player ref). Done: `TournamentView.champions[].players`, `teamName`, `categoryName`.
- [x] Test hook cannot call the API as another role; `__FLEXON_MOCK__.flush()` misses the client's pending saves. Done: `__FLEXON_MOCK__.session.call(role, method, input)`; `flush()` waits for calls in flight.
- [x] `alerts.follow` only adds categories; add a set-exact or remove-category form so narrowing a follow is one call. Done: `alerts.follow` `mode: 'set'`.
- [x] `matches.list` cannot sort newest first (Results paging). Done: `matches.list` `sort: 'newest'`.
- [x] `EntryView` has no tournament status (Withdraw needs it). Done: `EntryView.tournamentStatus`.
- [x] Logging in with a new mobile never asks for a name. Done: `CodeRequest.isNewAccount`, then `verifyCode` `name`.
- [x] PLAY-032 step 5: no "entry received" message while an entry waits for the partner. Done: outbox kind `entry_received`.

## Team owner
- [x] Receipt has no team name (OWN-016 step 2). Done: `Receipt.teamName`.
- [x] A new owner's account name is the masked mobile, not the name the organiser registered. Done: first login takes the registered `owner.name`; receipts name the owner as registered.
- [x] The moved-tie alert is not surfaced in the owner view (API exposes it to owners? check `alerts:{userId}` for owners). Done: API checked: `tie_moved` reaches `alerts.list({ audience: "owner" })` and `alerts:{userId}`; owner resolved by registered mobile too. The owner view must list it.

## Organiser: tournament creator
- [x] No announcement method (ORG-074 failed for this reason). Done: `tournaments.previewAnnouncement`, `tournaments.announce`.
- [x] Changing a tournament's dates (postpone) sends no alerts (ORG-076). Done: alert kind `tournament_dates` from `tournaments.update`.
- [x] Format has no third-place or rest field (ORG-068 stores them as rules lines). Done: `Format.thirdPlace`, `Format.minRestMinutes`.
- [x] `schedule.build` caps rest at 60 minutes; the wizard allows 0 to 120 (align: 0 to 60 recommended). Done: 0 to 60 everywhere in the contract (D-C27); the wizard UI still allows 120.
- [x] Categories have no rating ceiling or age group (ORG-077 only has gender). Done: `Category.ratingCeiling`, `Category.ageGroup`, `CategoryView.ineligibleReason`, desk `allowException`.
- [x] The edit history does not record venue changes. Done: `venueName` in the `tournament_edit` before and after.
- [x] Exported entries carry no mobile numbers (ORG-073). Done: `EntryView.mobiles` (organisers only).
- [x] Golden point not shown on the public Rules tab. Done: API: `rules.goldenPointAt` is on the public category (tested); the Rules tab must print it.
- [x] ORG-062: a mock read through the test hook saw the old cover id after a change (investigate store vs hook snapshot). Done: cause: a read made before the update answered; `flush()` now waits for calls in flight.

## Organiser: operations
- [x] Match-day check-in API (ORG-070 failed for this reason). Done: `entries.checkIn`, `EntryView.isCheckedIn`, `MatchView.checkIn`, `entries.list` `matchDay`.
- [x] Suspend and resume a match: `MatchStatus` `suspended` (ORG-075 failed for this reason). Done: `matches.suspend`, `matches.resume`, `MatchStatus` `suspended`, `Match.suspension`, `suspension` event.
- [x] Extend the late-arrival clock (state machine 2 lists an `extend` audit entry; ORG-066 has no Extend). Done: `matches.extendCall`, `Match.callExtendedMinutes`, audit `call_extend`.
- [x] Approve a lineup (only Send back exists). Done: `teams.approveLineup`, `Lineup.approvedAt`.
- [x] Enquiries have no "new" flag (Setup row counts all received). Done: `Enquiry.isNew`, `enquiries.markRead`, filter `isNew`.
- [x] With the ticker off, the seed shows referees as offline (seed heartbeat). Done: seed devices keep their heartbeat with the ticker off.

## Organiser: running tabs
- [x] Organiser methods to list players with mobiles, edit a player and change a player's mobile (ORG-064 editing failed). Done: `players.listAll`, `players.update`, `players.changeMobile`.
- [x] Teams by owner read (the directory matches owners by name today). Done: `teams.listOwnedBy`.
- [x] Desk entries: honour "close when full", and send confirmations to both players' mobiles (ORG-029 step 3 failed). Done: `category_full` when set to close; `entry_confirmation` to each player.
- [x] Withdrawing an entry in play must withdraw its remaining matches (ORG-067 steps 2 and 4 failed). Done: remaining matches completed as withdrawals (`outcome: withdrawn`); a reason is required.
- [x] `draw.setSeeds` writes no history and does not refresh entry reads (ORG-071). Done: `draw_edit` audit with seeds; refused once confirmed; `draw` writes refresh `entries`.
- [x] New league's public Bracket tab missing (ORG-054 step 3 failed). Done: league `CategoryView.hasDraw` once ties exist.
- [x] ORG-036 step 5 (lineup marked incomplete, owner alerted when a squad player is removed) unchecked. Done: `Lineup.clearedMatchIds`, owner alert `lineup_incomplete` (tested).

## Referee
- [x] (`deviceIdOf` single flight, saved before first use; regression tests in `hooks.test.tsx`) **Bug, P0:** `rally-queue.ts` `deviceIdOf` races and makes two device ids on a fresh device; after a reload the referee's own phone reads "scored on another device", saved rallies are dropped and the lock is never released. Specs worked around it with `keepDeviceId` in `e2e/features/_ref.ts`; the workaround is removed.
- [x] `useRallyQueue` should expose the saved (unsent) log so "Undo to…" can name queued rallies after an offline reload. Done: `RallyQueueState.log`, `saved`.
- [x] Penalty preview calls the engine's `applyEvent` from `src/features/ref/model.ts`: expose a preview through the hook or contract instead. Done: `useRallyQueue().preview(tap)`.
- [x] Cache the match for offline reloads in the API layer; then drop the local copy in `src/features/ref/device.ts`. Done: `useCourtMatch(court)`; the court view uses it and the local copy is gone.
- [x] Undo cannot remove a penalty or time-out (REF-016 step 5); decide with the engine whether `undo` covers them (rulebook: penalties can be rescinded by the referee). Done (D-E26): the scorer's Undo names and removes the last event of any kind through `useRallyQueue().describeUndo`; REF-016 step 5 undoes a technical foul and a time-out.
- [ ] Taps are stamped with the device clock (`createRallyQueue` `now`), the seed with the mock clock, so "Undo to" times can run out of order (critique P2 15). Stamp taps with the backend's now (`system.now`) or the mock clock.
- [x] Seed has no category played to 21 (REF-015 step 5 untested). Done: `kol26-md21`, match `m201`.

## After the engine's undo change (D-E26)
- [x] **Bug:** `src/api/mock/domain/play.ts` around line 190 checks that the undo names the last rally, then removes the last event; with a time-out after that rally it removes the time-out instead. Use `describeUndo(...).event`. Done: `describeUndo(...).event`.
- [x] `src/api/hooks/rally-queue.ts` around line 257 picks the last rally; use `describeUndo(...).event`. Done: `describeUndo`; also `useRallyQueue().describeUndo(names)`.
- [x] `undo_to` accepts only rallies; accept any event (the engine's `undoTo` handles it). Done: mock `undo_to`, `scoring.describeUndoTo` and the queue accept any event.

## UI follow-ups (not API)
- [ ] Play tiles and the tournament header should pass `cover` to `TournamentTile` (ORG-060 step 4).
- [ ] Play shell: link to the FLEXON home below 1024 px (ECO-003 step 3).
- [ ] Editing categories after publishing is not built.
- [ ] Home live band shows its loading block for about 100 ms after a reload (ECO-001 step 2).
- [ ] Theme: the default theme shows briefly before the saved one on reload.
- [x] Referee: the named Undo label truncates at 768. Done: the scorer's Undo wraps to two lines (`UndoButton` in `src/features/ref/parts.tsx`); REF-003 checks no scorer label is cut.
- [ ] Match control and seed test: handle the new `suspended` status (MatchControlScreen.tsx lines 92, 128).
- [ ] Play match model: replace `gamePointOf` and `isMatchPoint` with the engine's `gamePoint` and `matchPoint` (return arrays of sides; both at golden point).
- [x] REF-011: return to organiser match control on closing the scorer opened from there (`?from=`). Done: `/ref/court/[n]?from=/organiser/...` closes back there (organiser paths only).
