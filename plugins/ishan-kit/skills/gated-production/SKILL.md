---
name: gated-production
description: Ishan's rules for any agent-run creative production that costs money or ships to a brand or client - reels, ads, AI video, avatars, voiceover, images. Use at the start of any paid AI production (HeyGen, ElevenLabs, image or video models), any client or brand reel, or whenever someone says "make the video", "generate", "render the final", "go ahead and produce". Enforces approval gates, cheapest-preview-first, a credit ledger, a decision log, claims limits and render-twice QA.
---

# Gated production

Distilled from Unravel's `CLAUDE.md` (Exploring-To-See/unravel, branch unravel-reel-01), the rules Ishan approved on 2026-10-10. The main session is the **Producer**; Ishan (or the client he names) is the **owner** and approves every gate.

## Non-negotiable rules

1. **Approval gates.** Stop at every gate, show the work, and wait for an explicit "approved". Never start the next phase on silence. Questions to the owner are multiple choice (AskUserQuestion, recommended option first).
2. **No paid generation or final render without approval.** Image/video generations, voice, avatar renders and full-resolution renders happen only after the gate that covers them.
3. **Cheapest preview first.** Static HTML frames → PNG boards → low-res animatic (540×960) → approved AI plates → 1080×1920 final.
4. **Credit discipline.** Check the balance before and after every paid call (HeyGen: `get_current_user`). Log every call in `production/ledger.md` (date, tool, shot, cost, result). Max 2 takes per shot, then stop and report. Check the price of a model before its first call (see `heygen-playbook`).
5. **Real product pixels.** A product label or logo is never AI-redrawn in a hero moment. Composite the real PNG wherever it is readable.
6. **Analyse, don't assume.** Review every reference and every generated clip frame by frame (ffmpeg contact sheets, the `watch` skill) before commenting on it.
7. **Claims.** On-screen and spoken claims are limited to approved copy. No stats, percentages, "clinically proven", "dermatologist tested", "100% organic" or time promises unless the owner supplies proof. India: follow ASCI; paid partnerships need a disclosure.
8. **Mobile-first review.** The owner reviews on a phone. Commit every review artefact (PNG boards, MP4 previews under 15 MB) and give its path. Keep messages short.
9. **Text motion.** No bounce or overshoot on text, logo or UI. Ease-out, calm, premium. Physical objects may follow real physics (one damped bounce).
10. **Skills install to the project** and get committed, so every new session has them (or install the Master Repo kits).
11. **Never** write a model identifier into commits or files, never commit keys, never upload or publish on the owner's behalf.

## Gates (adapt per project; write them into the project's brief)

| Gate | Shows | Paid? |
|---|---|---|
| 0 Intake | Brief read back, open questions as multiple choice | no |
| 1 Skills | Skill shortlist (see `skill-vetting`) | no |
| 2 References | Contact sheets and analysis of every reference; design tokens (`design-dna`) | no |
| 3 Options | 2–3 directions side by side on one phone-scrollable HTML page, plus PNGs | no |
| 4 Storyboard | Beats with VO, on-screen text, motion, SFX; PNG board | no |
| 5 Test shot | One paid shot (or voice test) before the rest | yes, approved |
| 6 Animatic | 540×960 preview with real timing | no |
| 7 Generation | Remaining paid plates, max 2 takes each | yes, approved |
| 8 Final | 1080×1920 master, captions, `.srt`, QA report | render only |

## Project files

- `production/ledger.md` — every paid call: date, tool, shot, credits, result.
- `production/decisions.md` — one line per creative decision: date, decision, why, who decided.
- `production/intake.md` — approved changes to the brief.

## QA before calling anything done

- Render the same frame twice and diff the two. They must be identical (no flicker or randomness).
- Take a still at every text beat and review it at 390 px wide.
- Watch the cut muted, then listen to the audio alone.
- Every fix ships with a before/after frame pair.
- Copy: never put the full voiceover line on screen; on-screen text anchors key words only.
- Captions: burned in for sound-off viewing, plus a `.srt`; no more than 3 flashes per second.
- Sound: one motif returns on the key idea; true peak ≤ −1.5 dBTP; integrated loudness −14 LUFS (measure with ffmpeg `loudnorm` in print mode). If the second `loudnorm` pass still falls short, add a gain-and-limiter pass (Unravel Gate 7: −14.8 to −14.3 LUFS at −1.6 dBTP).
- A gate's QA report ships with the gate's output, not after it (Unravel: the 12 Oct rough cut went out without its Gate 7 report).
- Commit every generated intermediate a cut depends on, or a script that rebuilds it from committed inputs; otherwise the cut cannot be re-rendered (Unravel: the jar sequence was never committed; `tools/jar_seq.py` now rebuilds it from `product.png`).
- AI clips of a product being applied: end the shot before the product turns into a patch or smear and give the time to another shot (Unravel v2: apply shot cut at 3.05 s of clip B).
