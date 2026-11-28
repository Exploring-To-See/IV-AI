# MD-003 evidence

Matchday: publish, enter and pay, approve, withdraw and refund.

Covered by the matchday simulation: [../_matchday/report.md](../_matchday/report.md) (the conductor saves the verifier's report there; raw step results in `../_matchday/results-390.json` and `results-1440.json`; spec `e2e/matchday/matchday.spec.ts`, screenshots in `../_matchday/`).

- What ran: Steps 1 to 3 of the simulation: a doubles tournament published from the wizard with a cover photo; players enter through the entry link and pay by UPI, card and net banking; partners confirm from the partner link; find-me-a-partner players paired by the organiser; a desk entry; the category fills and a pair joins the waitlist; the organiser approves.
- What did not: Not run: the own question "Which club do you train at?", the receipt and GST invoice on /play/me, the collected amount, the withdrawal and refund, the duplicate-entry negative.

The simulation does not replace this feature's own acceptance steps; the conductor decides the status from the report.
