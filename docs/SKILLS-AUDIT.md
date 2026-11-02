# Skills audit

14 Oct 2026. Question from Ishan: did IV-AI really use every skill it has, and is each one used where it should be?

## Short answer
No, not before today. The skills were installed and vetted, but a third of them were never wired to anything that would call them, and IV-AI's own web app, plugin and house skills were built without the review skills IV-AI ships.

## 1. Wiring: who can call each skill
- 103 skills in 7 plugins. Before today, **29 were in no `/team` role**, so `/team` could never hire them. Now every skill has a role except `team-orchestrator` (it is the orchestrator). `review-animations` is user-only, so creative-qa asks Ishan to run it.
- Gaps this caused, now fixed:
  - The Unravel plan reported "no music licensing source", yet `ai-music-and-sound` was installed and unused. It now sits with the video editor and producer.
  - Cover frames (Unravel Gate 8) had no owner; `thumbnail-design` now sits with the designer and social strategist.
  - `hyperframes-creative` (creative direction, palettes, beats) and `media-use` (voice, captions, assets) now sit with the designer, motion designer and video editor.
  - BitSense's own `bitsense-episode` and `bitsense-template-research` were unreachable from `/team`; now with the producer, video editor and scriptwriter.
  - `client-proposal` (HouseView, Travel portal) now sits with the product PM; `codebase-audit` with backend and QA; the Superpowers process skills with the engineering leads; `skill-creator` and `writing-skills` with the librarian.
- Library: all 24 third-party sources have an entry, so `compose_stack` can recommend them; the house skills each have their own entry.

## 2. Were IV-AI's own skills used on IV-AI?

| Part of IV-AI | Skills that fit | Used? |
|---|---|---|
| Web app (what Ishan uses daily) | `impeccable`, `design-taste-frontend`, `emil-design-eng`, `ui-ux-pro-max`, `frontend-design` | **Done 14 Oct**: audit and fix pass, 14/20 to 17/20 (`apps/web/audit/2026-10-14.md`) |
| Plugin, MCP server, web app code | `/council`, `codebase-audit`, `security-best-practices`, `code-simplifier` | Plugin, MCP server and scripts reviewed 15 Oct, web app code 17 Oct (nightly runs) |
| New house skills (`creator-study`, `effects-playbook`, `link-learn`, `iv-ai-library`) | `skill-creator`, `writing-skills` | `effects-playbook` tested 18 Oct, `creator-study` 20 Oct, `link-learn` 21 Oct, `iv-ai-library` 22 Oct (all four done) |
| Docs and messages | `ig-human`, `copy-editing` | No |
| Whether the picks are right | Benchmarker (`/iv-ai:bench`) | First run 23 Oct (Unravel end card, `research/bench/`) |
| Productions (Unravel Gate 7) | `gated-production`, Unravel house rules, `reel-breakdown` method, HyperFrames | Yes |

## 3. Next passes, in order
1. ~~Audit and fix the web app~~ (done 14 Oct).
2. ~~Review of the plugin, MCP server and scripts with `codebase-audit` and `security-best-practices`~~ (done 15 Oct by the nightly run: `vet_folder` no longer follows symlinks or crashes on one, redacts secrets it finds, and survives unreadable files; tool limits are clamped; library ids are checked as safe file names; the public build matches private owners case-insensitively). ~~The same review of the web app code (`apps/web/iv-ai.html`)~~ (done 17 Oct by the nightly run: no critical or high issues; two low fixes prepared on `improve/2026-10-17` for republishing; database write rules for link viewers left as a question for Ishan. See `apps/web/audit/2026-10-17-code.md`).
3. ~~`skill-creator` eval pass on the four new house skills. `effects-playbook` done 18 Oct by the nightly run (3 production briefs: 15/15 with the skill vs 9/15 without; tone map, gap flagging and approvals list added; `effects-playbook/evals/RESULTS.md`). `creator-study` done 20 Oct by the nightly run (3 planning evals: 17/17 with the edited skill vs 9/17 without; added the keep-the-method-not-the-material rule, ranking from metadata before downloads, and the "download everything" answer; `creator-study/evals/RESULTS.md`). `link-learn` done 21 Oct by the nightly run (3 planning evals: 16/16 with the edited skill vs 11/16 without; English-only subtitles, the GitHub install and role-wiring path, no reuse of footage or audio; `link-learn/evals/RESULTS.md`). `iv-ai-library` done 22 Oct by the nightly run (3 planning evals: 15/15 with the edited skill vs 12/15 without; read the production's own facts before picking, report uncovered words as gaps, give each entry its real status; `iv-ai-library/evals/RESULTS.md`). All four done.~~
4. ~~First Benchmarker run on the Unravel brief~~ (done 23 Oct by the nightly run: Unravel end card, HyperFrames 23/25 vs the rough cut's ffmpeg PNG-layer path 21/25, both free and frame-identical across two renders; Remotion leg waits for Ishan's yes to install it. See `research/bench/2026-10-23-unravel-endcard/RESULTS.md`).
5. ~~`skill-creator` eval pass on `cosmetics-claims-check`~~ (done 1 Nov by the nightly run: 3 review evals, 18/18 with the skill vs 13/18 without; Part B now checks each named ingredient against the INCI list and treats in-formula but unapproved as ASK ISHAN; influencer disclosure and the "repair" wording added to Gaps; `cosmetics-claims-check/evals/RESULTS.md`).
