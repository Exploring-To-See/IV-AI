# API gaps reported by the screen builders

Collected by the conductor from each builder's report. A contract-keeper pass fixes them after the screens land, then the affected acceptance steps are re-run. Tick each when fixed.

## Play (browse and match builders)
- [ ] No server clock read: screens use `tournament.day` or the device clock (resend timers, countdown ring, "today").
- [ ] Champions return player ids only; add names (or a player ref).
- [ ] Test hook cannot call the API as another role; `__FLEXON_MOCK__.flush()` misses the client's pending saves.
- [ ] `alerts.follow` only adds categories; add a set-exact or remove-category form so narrowing a follow is one call.
- [ ] `matches.list` cannot sort newest first (Results paging).
- [ ] `EntryView` has no tournament status (Withdraw needs it).
- [ ] Logging in with a new mobile never asks for a name.
- [ ] PLAY-032 step 5: no "entry received" message while an entry waits for the partner.

## Team owner
- [ ] Receipt has no team name (OWN-016 step 2).
- [ ] A new owner's account name is the masked mobile, not the name the organiser registered.
- [ ] The moved-tie alert is not surfaced in the owner view (API exposes it to owners? check `alerts:{userId}` for owners).

## Organiser: tournament creator
- [ ] No announcement method (ORG-074 failed for this reason).
- [ ] Changing a tournament's dates (postpone) sends no alerts (ORG-076).
- [ ] Format has no third-place or rest field (ORG-068 stores them as rules lines).
- [ ] `schedule.build` caps rest at 60 minutes; the wizard allows 0 to 120 (align: 0 to 60 recommended).
- [ ] Categories have no rating ceiling or age group (ORG-077 only has gender).
- [ ] The edit history does not record venue changes.
- [ ] Exported entries carry no mobile numbers (ORG-073).
- [ ] Golden point not shown on the public Rules tab.
- [ ] ORG-062: a mock read through the test hook saw the old cover id after a change (investigate store vs hook snapshot).

## Organiser: operations
- [ ] Match-day check-in API (ORG-070 failed for this reason).
- [ ] Suspend and resume a match: `MatchStatus` `suspended` (ORG-075 failed for this reason).
- [ ] Extend the late-arrival clock (state machine 2 lists an `extend` audit entry; ORG-066 has no Extend).
- [ ] Approve a lineup (only Send back exists).
- [ ] Enquiries have no "new" flag (Setup row counts all received).
- [ ] With the ticker off, the seed shows referees as offline (seed heartbeat).

## Organiser: running tabs
- [ ] Organiser methods to list players with mobiles, edit a player and change a player's mobile (ORG-064 editing failed).
- [ ] Teams by owner read (the directory matches owners by name today).
- [ ] Desk entries: honour "close when full", and send confirmations to both players' mobiles (ORG-029 step 3 failed).
- [ ] Withdrawing an entry in play must withdraw its remaining matches (ORG-067 steps 2 and 4 failed).
- [ ] `draw.setSeeds` writes no history and does not refresh entry reads (ORG-071).
- [ ] New league's public Bracket tab missing (ORG-054 step 3 failed).
- [ ] ORG-036 step 5 (lineup marked incomplete, owner alerted when a squad player is removed) unchecked.

## Referee
- [x] (`deviceIdOf` single flight, saved before first use; regression tests in `hooks.test.tsx`) **Bug, P0:** `rally-queue.ts` `deviceIdOf` races and makes two device ids on a fresh device; after a reload the referee's own phone reads "scored on another device", saved rallies are dropped and the lock is never released. Specs work around it with `keepDeviceId` in `e2e/features/_ref.ts`; remove the workaround after the fix.
- [ ] `useRallyQueue` should expose the saved (unsent) log so "Undo to…" can name queued rallies after an offline reload.
- [ ] Penalty preview calls the engine's `applyEvent` from `src/features/ref/model.ts`: expose a preview through the hook or contract instead.
- [ ] Cache the match for offline reloads in the API layer; then drop the local copy in `src/features/ref/device.ts`.
- [ ] Undo cannot remove a penalty or time-out (REF-016 step 5); decide with the engine whether `undo` covers them (rulebook: penalties can be rescinded by the referee).
- [ ] Seed has no category played to 21 (REF-015 step 5 untested).

## After the engine's undo change (D-E26)
- [ ] **Bug:** `src/api/mock/domain/play.ts` around line 190 checks that the undo names the last rally, then removes the last event; with a time-out after that rally it removes the time-out instead. Use `describeUndo(...).event`.
- [ ] `src/api/hooks/rally-queue.ts` around line 257 picks the last rally; use `describeUndo(...).event`.
- [ ] `undo_to` accepts only rallies; accept any event (the engine's `undoTo` handles it).

## UI follow-ups (not API)
- [ ] Play tiles and the tournament header should pass `cover` to `TournamentTile` (ORG-060 step 4).
- [ ] Play shell: link to the FLEXON home below 1024 px (ECO-003 step 3).
- [ ] Editing categories after publishing is not built.
- [ ] Home live band shows its loading block for about 100 ms after a reload (ECO-001 step 2).
- [ ] Theme: the default theme shows briefly before the saved one on reload.
- [ ] Referee: the named Undo label truncates at 768.
- [ ] Match control and seed test: handle the new `suspended` status (MatchControlScreen.tsx lines 92, 128).
- [ ] Play match model: replace `gamePointOf` and `isMatchPoint` with the engine's `gamePoint` and `matchPoint` (return arrays of sides; both at golden point).
- [ ] REF-011: return to organiser match control on closing the scorer opened from there (`?from=`).
