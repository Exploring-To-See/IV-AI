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
| Web app (what Ishan uses daily) | `impeccable`, `design-taste-frontend`, `emil-design-eng`, `ui-ux-pro-max`, `frontend-design` | No. Built by hand and never audited (Roadmap Phase 2, item 4) |
| Plugin, MCP server, web app code | `/council`, `codebase-audit`, `security-best-practices`, `code-simplifier` | No. Tested by hand only |
| New house skills (`creator-study`, `effects-playbook`, `link-learn`, `iv-ai-library`) | `skill-creator`, `writing-skills` | No. Written without the test-and-eval loop |
| Docs and messages | `ig-human`, `copy-editing` | No |
| Whether the picks are right | Benchmarker (`/iv-ai:bench`) | Never run |
| Productions (Unravel Gate 7) | `gated-production`, Unravel house rules, `reel-breakdown` method, HyperFrames | Yes |

## 3. Next passes, in order
1. Audit and fix the web app with `impeccable` (audit first), `emil-design-eng` and `ui-ux-pro-max`.
2. `/council` review of the plugin, MCP server and web app code with `codebase-audit` and `security-best-practices`.
3. `skill-creator` eval pass on the four new house skills.
4. First Benchmarker run on the Unravel brief.
