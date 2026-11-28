# MD-002 evidence

Matchday: moves of a match and a league tie, alerts and the new lineup window.

Covered by the matchday simulation: [../_matchday/report.md](../_matchday/report.md) (the conductor saves the verifier's report there; raw step results in `../_matchday/results-390.json` and `results-1440.json`; spec `e2e/matchday/matchday.spec.ts`, screenshots in `../_matchday/`).

- What ran: Step 5 of the simulation: the organiser moves the tie Salt Lake Smashers v New Town Dinks (l07) from 3:00 PM to 3:30 PM in match control; the owner's tab follows with no reload (3:30 PM, the moved notice, "Lineup window opens at 3:00 PM", lineup kept); the owner has a tie_moved alert.
- What did not: FAILED: a player following l07 gets no alert (defect D1 in the report). Not run: the move of m104 to 1:00 PM on Court 3, the second move to 4:00 PM, the history rows, the clash negative.

The simulation does not replace this feature's own acceptance steps; the conductor decides the status from the report.
