---
name: cosmetics-claims-check
description: Check skincare, beauty and personal-care ad copy, voiceover, captions and visuals for an Indian brand against ASCI's rules and the production's approved copy before anything is published. Use when writing or reviewing claims such as brighten, glow, de-tan, repair, anti-ageing, SPF or instant results, when a reel shows skin before and after, or when a script, caption or end card for Unravel (or any cosmetics client) reaches a gate.
---

# Cosmetics claims check

A gate check, not a copywriting skill. It returns PASS, FIX (with a safer line) or ASK ISHAN (proof needed) for every claim in a script, caption, on-screen text, end card or visual. The copywriter runs it on drafts; the fact-checker runs it again at the gate; creative QA runs part C on the cut.

This skill is not legal advice. When a claim is borderline, the answer is ASK ISHAN, not a guess.

## Sources (only these; add a line here when a new one is read)

| Source | What it says | How it was read |
|---|---|---|
| Production house rules (for Unravel: `UNRAVEL_BRIEF.md` rule 7 and section 4, `CLAUDE.md` rule 7, `research/design-language.md`) | On-screen claims only from the approved copy list. No stats, percentages, "clinically proven", "dermatologist tested", "100% organic" or time promises unless Ishan supplies proof. No numeric or ingredient-count claims, no comparative or superlative claims | Read from the Unravel repo, branch `unravel-reel-01` |
| ASCI guidelines for skin lightening and fairness ads (2014) | 1. No discrimination because of skin colour; darker skin is not shown as unattractive, unhappy, depressed or concerned. 2. No post-production visual effects on the model to exaggerate efficacy; the model's expression stays the same before and after use. 3. Darker or lighter skin is not tied to any socio-economic strata, caste, community, religion, profession or ethnicity. 4. No gender-based discrimination because of skin colour | Read 31 Oct 2026 in two reports of the final guidelines (cosmeticsdesign-asia.com, 26 Aug 2014; exchange4media.com, 20 Aug 2014). ASCI's own text not read yet; Mintel says there are more points than these four |
| ASCI press release "The Heat Is On" (6 Aug 2026) | 39 of 40 summer ads needed changes; sun protection and tan removal were the worst category; instant beauty claims ("De-tan and Glow in 30 Seconds") were changed or pulled; brightening and tan-removal ads aimed at children were flagged for colour stereotypes; evidence must exist before a claim goes live | From the library entry `asci-heat-is-on-2026` (Scout summary, confidence low). The PDF itself was not re-read for this skill |
| `roots-cosmetic-mcp` (library) | Ingredient safety for 12 jurisdictions; no India CDSCO | Library entry; covers ingredients, not ad wording |

## A. Words (every line of VO, caption, on-screen text, hashtags, end card)

For each claim, in this order:

1. **On the approved list?** Match it to the production's approved copy (Unravel brief section 4; pack text such as "Brighten & Renew" counts because it is printed on the pack). Not on the list: FIX to the nearest approved line, or ASK ISHAN.
2. **Banned shapes** (house rules): numbers and percentages, ingredient counts, "clinically proven", "dermatologist tested", "100% organic", comparatives and superlatives ("best", "the last serum you'll ever need"), scarcity ("limited units"). Any of these: FIX.
3. **Time promises.** "In 30 seconds", "instantly", "in 7 days", "overnight results". ASCI pulled instant beauty claims in 2026; the house rules ban time promises without proof. If an approved line carries a time element (Unravel's "Overnight Skin Repair"), keep it word for word and mark ASK ISHAN: proof on file?
4. **Result verbs.** Brighten, glow, repair, renew, de-tan, anti-ageing, SPF: allowed only as the approved line says them. Do not upgrade "visible glow" to "glowing skin in days", or "brighten" to "lighten" or "fairer".
5. **Colour and status.** Any line that links lighter skin to confidence, success, marriage, a job, class, caste, community or gender: FIX (ASCI 2014, points 1, 3, 4). "Brighten" must read as radiance, never as a skin-tone change.
6. **Children.** No brightening, tan-removal or skin-tone claims aimed at or shown on children (ASCI 2026 flag).
7. **Evidence line.** Every claim that survives gets a note: "approved copy, proof: <file or 'Ishan to confirm'>". The fact-checker does not pass a gate with an empty proof column for result or time claims.

## B. Ingredients

If the script names an ingredient or the INCI list is on file, screen it with `roots-cosmetic-mcp` (`check_formula`, with a jurisdiction) and note that it has no India CDSCO data. Never write a safety claim ("safe for all skin", "chemical-free") from that output.

Two more checks before any named ingredient passes:
- **It is in the formula, under its INCI name.** Find each named ingredient in the INCI list on file and record the form (Vitamin C may be a derivative; Hyaluronic Acid may be Sodium Hyaluronate). Not in the list: FIX, the line is false.
- **In the formula is not the same as approved.** An ingredient that is in the INCI list but not in the approved copy is still ASK ISHAN for on-screen or VO use.

## C. Pictures (creative QA, on the cut)

1. **No retouching that shows efficacy.** No skin smoothing, brightening grade, blemish removal or face filter on the model in any shot that implies a result (ASCI 2014, point 2). A global grade across every shot is fine; a grade that changes only the "after" is not.
2. **Same expression before and after.** If a before and after appears, the model's expression, light and camera match; a sad "before" and a smiling "after" is a FIX.
3. **Darker skin is never the problem.** No shot frames darker skin as unhappy or worried.
4. **Real pack pixels.** The pack and its label text are the real product image, never AI-drawn letters (Unravel Gate 7 QA lesson; the label claim must read exactly as printed).

## Output

One table per deliverable, saved beside it as `claims-check.md`:

| # | Where (time or line) | Text or shot | Verdict | Why (rule) | Safer line or fix | Proof |
|---|---|---|---|---|---|---|

Then one line: `Claims: <n> PASS, <n> FIX, <n> ASK ISHAN`. A deliverable with any FIX does not pass its gate; ASK ISHAN items go into the gate's questions, as multiple choice with the recommended option first.

## Worked example (Unravel VO-1, Gate 3)

"The day ends. I slow down. A little goodness of Vitamin C, powered with Hyaluronic Acid. While I sleep, my skin repairs. I wake up to a visible glow. Unravel. Brighten and renew."

| # | Text | Verdict | Why | Fix | Proof |
|---|---|---|---|---|---|
| 1 | "goodness of Vitamin C, powered with Hyaluronic Acid" | PASS | Approved copy | | Approved list |
| 2 | "While I sleep, my skin repairs" | ASK ISHAN | Approved "Overnight Skin Repair", reworded, and carries a time element | Keep "Overnight skin repair" word for word, or confirm proof | Ishan to confirm |
| 3 | "I wake up to a visible glow" | ASK ISHAN | Approved "Visible Glow", but tied to one night | "For a visible glow" | Ishan to confirm |
| 4 | "Brighten and renew" | PASS | Printed on the pack; read as radiance | | Pack |

`Claims: 2 PASS, 0 FIX, 2 ASK ISHAN`. This example is IV-AI's own reading of the house rules, for training the check; Ishan's Gate 3 decision overrides it.

## Gaps (fill when read, never guess)

- ASCI's own code text (Chapter I on truthful and substantiated claims) and the full fairness guideline list.
- India's drugs and cosmetics rules on what a cosmetic may claim (CDSCO).
- The full 6 Aug 2026 ASCI PDF (re-read before relying on its examples).
- ASCI's influencer guidelines (disclosure when a creator or paid partner posts the reel rather than the brand handle). Until read, ask Ishan which account posts.
- Whether "repair" is a drug-like claim under India's cosmetics rules. Until read, keep "Overnight Skin Repair" word for word and never extend it ("heals", "treats").
