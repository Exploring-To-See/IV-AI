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

## UI follow-ups (not API)
- [ ] Play tiles and the tournament header should pass `cover` to `TournamentTile` (ORG-060 step 4).
- [ ] Play shell: link to the FLEXON home below 1024 px (ECO-003 step 3).
- [ ] Editing categories after publishing is not built.
- [ ] Home live band shows its loading block for about 100 ms after a reload (ECO-001 step 2).
- [ ] Theme: the default theme shows briefly before the saved one on reload.
