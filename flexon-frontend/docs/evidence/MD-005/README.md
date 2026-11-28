# MD-005 evidence

Matchday: the referee loses signal, keeps scoring, reconnects; nothing lost or doubled.

Covered by the matchday simulation: [../_matchday/report.md](../_matchday/report.md) (the conductor saves the verifier's report there; raw step results in `../_matchday/results-390.json` and `results-1440.json`; spec `e2e/matchday/matchday.spec.ts`, screenshots in `../_matchday/`).

- What ran: Steps 6 and 7 of the simulation: browser offline plus __FLEXON_MOCK__.network.setOffline on the referee tab, 6 taps saved ("6 rallies saved"), the viewer unchanged meanwhile; back online "Sent 6 saved rallies", Synced; the public feed equals the scorer's calls in tap order, once each.
- What did not: Not run: reload while offline, confirm only after Synced, the walkover conflict, a second device during the outage.

The simulation does not replace this feature's own acceptance steps; the conductor decides the status from the report.
