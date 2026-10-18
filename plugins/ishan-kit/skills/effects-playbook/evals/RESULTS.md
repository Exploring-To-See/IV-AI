# effects-playbook eval results

## 2026-10-18 (nightly self-improvement run, skill-creator pass)

Three briefs from Ishan's productions (`evals.json`): a calm Unravel product reel, a fast BitSense listicle, an energetic Kendu promo in the Ewerton Junior style. Each run is one planning-only subagent (no renders, no paid calls, no web). Assertions are checked by regex on the saved plan; five per brief.

| Run | Unravel | BitSense | Kendu | Total |
|---|---|---|---|---|
| Iteration 1, without the skill | 4/5 | 3/5 | 2/5 | 9/15 |
| Iteration 1, with the skill (before this run's edit) | 5/5 | 5/5 | 5/5 | 15/15 |
| Iteration 2, with the edited skill | 5/5 | 5/5 | 5/5 | 15/15 |

What the baseline missed: no "no bounce" rule (2 briefs), no listicle-build layout, no ffmpeg VHS recipe, no flag that AI composites are paid and need approval, no real-product-pixels rule.

What changed in the skill (iteration 2): a "How to use it on a brief" section with a tone map (each row only uses what the entries already say), name the entry used per beat, mark unreferenced ideas as gaps to file, and list what needs Ishan before building. The description now also triggers on mood-only briefs and shot-by-shot effect plans.

Effect seen in iteration 2: every plan listed its own unreferenced ideas as gaps to file (iteration 1 did this in one of three); the BitSense plan dropped from 9 effects to 5 and from 1,863 to 1,223 words; the Unravel plan used the two calm entries from the tone map instead of four.

Limits: one run per configuration, so no variance figures; the assertions pass for any plan that follows the skill's house rules, so they show the gap to the baseline, not differences between skill versions. Next: a human look at the three iteration-2 plans, and a trigger-description check.
