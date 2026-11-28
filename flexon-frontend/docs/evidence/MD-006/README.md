# MD-006 evidence

Matchday: a tournament through all six steps.

Covered by the matchday simulation: [../_matchday/report.md](../_matchday/report.md) (the conductor saves the verifier's report there; raw step results in `../_matchday/results-390.json` and `results-1440.json`; spec `e2e/matchday/matchday.spec.ts`, screenshots in `../_matchday/`).

- What ran: Steps 1, 3 and 8 of the simulation: published, entries open, entries closed (public page "Entries closed", no Enter), draw confirmed (public Standings and Bracket), schedule published, results published (Completed, champions on the organiser's overview and under Champions on /play).
- What did not: Not checked: "only the next step has a button" at every stage and the API refusing later steps; the organiser's tile "All steps done".

The simulation does not replace this feature's own acceptance steps; the conductor decides the status from the report.
