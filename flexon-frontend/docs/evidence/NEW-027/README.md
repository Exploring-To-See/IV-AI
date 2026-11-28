# NEW-027 evidence

NEW-027 is the match summary engine (`src/features/play/match/summary.ts`): it has no view of its own.

- Steps 1 to 4: `summary-tests.txt`, the unit test run of `summary.test.ts` (seeded m101 game line, a 5-point run, same items for the same log, none for an empty log, no clock, network or text service).
- The lines in a view: NEW-028 evidence `run-*` shows "5-point run for Rao / Nair, 10-6" in the rally feed, and `game-1-*` the game line.
