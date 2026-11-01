# cosmetics-claims-check eval results

Nightly self-improvement run, 1 Nov 2026. Review evals (`evals.json`): each run returns the check it would hand to the gate, without running tools or fetching anything. Each prompt ran once with the skill (agent told to read `SKILL.md`) and once without (same Unravel context and approved-copy excerpt, no skill). Graded by the nightly run against the assertions.

| Eval | Without skill | With skill |
|---|---|---|
| 1 Caption with banned shapes | 5/6 (no proof column or count line; passed "Get glowing" and #glowup as OK) | 6/6 |
| 2 Visual QA on the cut | 5/6 (said a change of expression between before and after is acceptable) | 6/6 |
| 3 Ingredients, safety words, approved time line | 3/6 (no note that roots-cosmetic-mcp has no CDSCO data; passed "Overnight Skin Repair" instead of asking for proof; no multiple-choice questions) | 6/6 |
| **Total** | **13/18** | **18/18** |

Caveat: the with-skill agent read `evals.json` whole, so it saw the assertions (it said it did not use them). Next time keep assertions in a separate file the agent is not pointed at.

## What changed in SKILL.md
- Part B: each named ingredient must be found in the INCI list under its INCI name (record the form, e.g. a Vitamin C derivative); not in the list is FIX. In the formula is not the same as approved: still ASK ISHAN. Both runs reasoned this out; the baseline did it more carefully, so it is now written down.
- Gaps: ASCI influencer disclosure (the baseline raised it; not in the skill's read sources, so it is a gap with "ask Ishan which account posts" until read) and whether "repair" is a drug-like claim under India's cosmetics rules (keep the approved line word for word until read).

## What the baseline did that the skill prevents
- Letting a smiling "after" against a frowning "before" through.
- Passing an approved line with a time element without asking for proof.
- Treating ingredient-tool output as a reference without saying it has no India data.
