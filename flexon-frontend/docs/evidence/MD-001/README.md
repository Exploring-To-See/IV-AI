# MD-001 evidence

Matchday: start, score, public sees every rally, confirm updates standings and bracket.

Covered by the matchday simulation: [../_matchday/report.md](../_matchday/report.md) (the conductor saves the verifier's report there; raw step results in `../_matchday/results-390.json` and `results-1440.json`; spec `e2e/matchday/matchday.spec.ts`, screenshots in `../_matchday/`).

- What ran: Steps 6, 7 and 8 of the simulation: the organiser calls and starts a match on Court 4, the Court 4 referee (PIN 2580) scores it, a logged-out viewer on /play/match/<id> follows every rally with no reload, the referee confirms, the result locks, the public standings and bracket update.
- What did not: Run on the simulation's own tournament (Matchday Doubles Cup), not on m104/m101 of the seed. Not run: acceptance step 5 (a second referee on Court 1 finishing m101) and step 6 (only the organiser's Correct the result changes a confirmed score).

The simulation does not replace this feature's own acceptance steps; the conductor decides the status from the report.
