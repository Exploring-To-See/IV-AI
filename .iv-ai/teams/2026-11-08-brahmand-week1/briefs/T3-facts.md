# T3 (fact-checker): verify every claim in the Week 1 package

Inputs: `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md`, `v6-ivai-log/REEL1.md`, `v6-ivai-log/WEEK1.md` (Reels 2 to 7, posting copy, long-video outline), `productions/brahmand/launch/kit-v2/LAUNCH-KIT.md` (teaser, trailer, cover and thumbnail words, channel description, bio).

Do:
1. Load `plugins/ishan-kit/skills/gated-production/SKILL.md` (the claims gate).
2. List every factual claim, number, name and date in those files (spoken lines, on-screen text, titles, captions, pinned comments). For each: the FACT-CHECK id, and a verdict: OK, imprecise (with a fix of the same length), or unsupported (with a fix or a cut).
3. Re-open the primary source (WebFetch) for: F28, F29, F31 (GPS, Ohio State page), F12/F13 (Hafele–Keating), F20/F21 (NIST 2010), F22 (JILA 2022), N1 to N5 (NASA black hole page), I1 to I5, F33 (NASA ISS), F47 to F49 (NASA Space Place, Night Sky Network). Note any page that changed or disagrees.
4. Recompute every "our arithmetic" row (F9, F17, F23, F27, F30, F34, F37, F50 to F54) and confirm the rounded numbers used on screen.
5. Flag wording risks: "first", "largest", "proven", "younger", ageing claims, and anything a physicist would call wrong (for example "time slow" phrasing, or "the clock" vs "time").

Deliverable: `agents/fact-checker/out/CLAIMS-AUDIT.md`, with:
- a table: file, line, claim, id, verdict, fix;
- a "sources re-read" list with what each page says now;
- the arithmetic re-done;
- a top-10 list of the most important fixes.

Accept:
- Every Reel line containing a number is listed.
- Every source in step 3 is opened, or marked as unreachable with the error.
- Every fix keeps the same length and stays in English-led Hinglish.

## Report (end your final message with this block)
```
REPORT
status: done | blocked | failed
deliverables: [paths]
acceptance: [each criterion: pass/fail + evidence]
requests: [{ act, to, subject, body, needs_human }]
lessons: [one-line durable lessons]
skills_used: [names]
```
