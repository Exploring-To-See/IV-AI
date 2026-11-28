# MD-004 evidence

Matchday: a league tie from the lineup window to the league table.

Covered by the matchday simulation: [../_matchday/report.md](../_matchday/report.md) (the conductor saves the verifier's report there; raw step results in `../_matchday/results-390.json` and `results-1440.json`; spec `e2e/matchday/matchday.spec.ts`, screenshots in `../_matchday/`).

- What ran: Steps 4 and 5 of the simulation on the seed league tie (tie-03): at 2:29 PM no lineup can be picked; at 2:35 PM both owners submit; neither sees the other's; the organiser sees both under To review; at the (moved) start both lineups are shown.
- What did not: Not run: the window-open alert at 2:30 PM, the tie's three matches scored and the league table, the 3:00:01 PM negative. The league made in the wizard (Matchday Team League) was published only; its teams and ties were not built.

The simulation does not replace this feature's own acceptance steps; the conductor decides the status from the report.
