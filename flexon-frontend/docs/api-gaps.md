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

- UI use of the items above (Play fixer, 28 Nov): `system.now` drives the time-out clock and the partner hold countdown (`useServerNow`); champion names come from `champions[].players` and `teamName`; the Follow sheet saves with `mode: 'set'`; Results read `sort: 'newest'`; Withdraw reads `EntryView.tournamentStatus`; Log in asks a new mobile or email for a name (`isNewAccount`); PLAY-032 step 5 checks `entry_received`.
- [x] PLAY-045 steps 2 and 4: a player cannot change their own mobile with a new code (`players.changeMobile` is organiser only; `updateMe` says the mobile is not editable). Needs a player method (request a code to the new number, verify, then switch; a number another player has is `conflict`). Done (D-C38): `players.requestMobileChange`, `players.confirmMobileChange`; resend with `auth.resendCode`.
- [x] PLAY-046 steps 2 and 3: no method resends a partner link (player for own entry, organiser for any), with the 10-minute wait the acceptance asks for. Done (D-C39): `entries.resendPartnerLink`, `partnerInvite.resendAvailableAt`, `rate_limited` with `retryAt`.
- [x] PLAY-045: a player profile photo: `updateMe` takes `photoUrl`, not a media id, and `media.upload` has no profile purpose; the Edit details sheet edits name and area only. Done (D-C40): purpose `profile_photo`, `updateMe` and `players.update` `photoId`; `resizeImage(file, 'profile_photo')`.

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
- [x] Taps are stamped with the device clock (`createRallyQueue` `now`), the seed with the mock clock, so "Undo to" times can run out of order (critique P2 15). Stamp taps with the backend's now (`system.now`) or the mock clock. Done (D-C41): the queue keeps the `system.now` offset (saved for offline reloads) and never stamps before the last event.
- [x] Seed has no category played to 21 (REF-015 step 5 untested). Done: `kol26-md21`, match `m201`.

- [x] Takeover with the PIN (SEC-04, D-C35): "Take up scoring" on a second phone while another phone holds the scorer now needs `scoring.claim({ force: true, pin })` with the queue's own device id, which only `useRallyQueue` knows. Add `useRallyQueue().takeOver(pin)` (claims with force and the PIN, then starts sending); the scorer then shows a PIN step for "Score on this phone instead". Until then "Take up scoring" works once the other phone has let go (REF-012 step 4). Done (D-C41): `useRallyQueue().takeOver(pin?)`; a wrong PIN is `pin_invalid` and leaves the phone read-only.

- [x] Seeded live and completed rally logs had no `end_change`, so seeded matches showed "Change of ends due" in the public view. Done (D-C42): end changes between games and at the end-change point; the ticker changes ends too; m101 now has 55 events. QA: REF-014's second test used m101's missed change.
- [x] `kol26-md21` had no draw, so the Kolkata Open read "Make the draw" (ORG-023 step 5, ORG-025). Done (D-C42): a confirmed one-group draw; `m201` is its group match.

## After the engine's undo change (D-E26)
- [x] **Bug:** `src/api/mock/domain/play.ts` around line 190 checks that the undo names the last rally, then removes the last event; with a time-out after that rally it removes the time-out instead. Use `describeUndo(...).event`. Done: `describeUndo(...).event`.
- [x] `src/api/hooks/rally-queue.ts` around line 257 picks the last rally; use `describeUndo(...).event`. Done: `describeUndo`; also `useRallyQueue().describeUndo(names)`.
- [x] `undo_to` accepts only rallies; accept any event (the engine's `undoTo` handles it). Done: mock `undo_to`, `scoring.describeUndoTo` and the queue accept any event.

## UI follow-ups (not API)
- [x] Play tiles and the tournament header should pass `cover` to `TournamentTile` (ORG-060 step 4). Done: `tileProps` passes `coverPhoto.url`; the tournament header shows the cover (`tournament-cover`) over a slab fade.
- [x] Play shell: link to the FLEXON home below 1024 px (ECO-003 step 3). Done: the Play home closes with "More from FLEXON" (FLEXON home, Builds, Events, Venues) below lg (`play-flexon-home`).
- [x] Editing categories after publishing is not built. Done: Overview, More, Edit categories (`tournaments.saveCategories`: name, limit, fee, rating ceiling, age group, add a category).
- [x] Home live band shows its loading block for about 100 ms after a reload (ECO-001 step 2). Done: the live read starts with the tournaments read and the top of the home holds its blue block until both are in, so the band never shows a loading block.
- [x] Theme: the default theme shows briefly before the saved one on reload. Done: the choice is mirrored to localStorage (`flexon/theme`); an inline script in `app/+html.tsx` sets `data-theme` before the first paint, and the provider restores it in a layout effect.
- [x] Referee: the named Undo label truncates at 768. Done: the scorer's Undo wraps to two lines (`UndoButton` in `src/features/ref/parts.tsx`); REF-003 checks no scorer label is cut.
- [x] Match control and seed test: handle the new `suspended` status (MatchControlScreen.tsx lines 92, 128). Done: status copy, step order, Suspend and Resume (ORG-075); the court board and venue board say Suspended.
- [x] Play match model: replace `gamePointOf` and `isMatchPoint` with the engine's `gamePoint` and `matchPoint` (return arrays of sides; both at golden point). Done: `pointFlag` in `match/model.ts`; the scoreboard takes `both`.
- [x] REF-011: return to organiser match control on closing the scorer opened from there (`?from=`). Done: `/ref/court/[n]?from=/organiser/...` closes back there (organiser paths only).
