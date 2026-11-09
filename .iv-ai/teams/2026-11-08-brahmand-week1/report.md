# Report: team 2026-11-08-brahmand-week1 (IV-AI Brahmand, Week 1 launch review)

Ishan asked (8 Nov): "Use all IV-AI resources to do it best." The orchestrator ran `/team` with 7 specialists in one parallel wave, then merged their work. The wave paused twice on the account's 5-hour usage limit; each specialist was resumed from its saved transcript.

## What was made (all committed)

| Area | Where | What changed |
|---|---|---|
| Hooks | `productions/brahmand/scripts/ep01-parts/v6-ivai-log/HOOKS.md` | Every post scored on 3 layers (visual, spoken, text), with 4 scored alternatives and a winner. Winners use 7 hook patterns (H1, H2, H4, H9, H10, H11, H12). Fixed: a teaser that opened on a greeting, a false Reel 3 hook ("can't reach"), an overclaimed Reel 7 hook, and Reels 5 and 6 sharing a shape |
| Scripts | `v6-ivai-log/REEL1.md` (draft 5), `WEEK1.md` (draft 3), `check.py` | Line edit for retention and voice. Real story shapes per Reel (heist, continuous zoom, two-step journey, rising wonder). The self-intro now appears only in Reels 1 and 2. Key numbers land between 44 and 65 s. 99 to 117 s spoken. All checks pass (word range, 14-word cap, banned words, fact ids) |
| Facts | `scripts/ep01-parts/CLAIMS-AUDIT-2026-11-09.md`, `FACT-CHECK.md` | 12 lines fixed: four clocks not two; Frisch–Smith not Rossi–Hall; 4.6 km not 4.7; only Andromeda's light is 2.5 million years old; NavIC's "map gaya" overclaim; lifetime assumptions shown on screen; "clock slow" not "time slow"; NASA credit on the 36 minutes. F51 corrected, F55 added, N6 and N7 logged (unused). Sources re-read; NASA's ISS page has changed |
| Packaging | `launch/kit-v2/PACKAGING.md` | Statement titles for every Short, with a reserve. 3 long-video packages for Test & Compare (control: "Time Travel to the Future Has Already Happened. The Past?"). Final cover words. Day-by-day distribution with a Related-video chain, playlists, pins and a Story routine. Metrics and 12 Week 2 rules. Risk check against YouTube's inauthentic-content rule |
| Copy | `launch/kit-v2/PUBLISH-PACKS.md` | Captions, Short descriptions with sources, pinned comments and Story text for all 9 posts. The long-video description has chapters and sources. Bio (139 characters) and channel description (906) rewritten without AI tells |
| Design | `launch/kit-v2/out/` (v3; v2 kept in `out-v2/`), `src/build.cjs`, `src/cover-words.json`, `DESIGN-REVIEW.md` | Covers scored 4–7 before, 8–10 after; thumbnails 3–6 before, 8–9 after. Each cover equals frame 0, with IV-AI large and "LOG 00N" on its screen. Real NASA photos on 4 covers and thumbnail B, with credits. The banner uses the Roman wordmark. Browser-checked text safety |
| Production | `productions/brahmand/production/PRODUCTION-PLAN.md`, `ledger.md` | Every script row has a route. First takes 182 credits; ceiling 273; worst case 300, inside the approved 320. The frame-0 rule saved 27 credits. Audio plan, timeline 9–19 Nov |
| Licences | `templates/brahmand-kit/assets/textures/CREDITS.md` | The Earth textures were untracked until now. They are byte-identical to Solar System Scope's files (CC BY 4.0); the credit line is required |
| Library and skills | `library/library.json` (+2 entries), `plugins/ishan-kit/skills/heygen-playbook/SKILL.md`, `dist/heygen-playbook.zip`, `.iv-ai/memory/*.md` (7 roles) | The playbook now notes that `create_speech` takes a brand glossary and caps text at 5,000 characters. Each role's lessons were saved for future teams |

## Decisions taken by the orchestrator (`decisions.md`)
- IV-AI orbits at GPS height (series canon, now in the bible).
- The frame-0 rule (the cover equals the first frame; IV-AI is always our own layer there).
- Reel 1's frame 0 shows IV-AI at cover size.
- Strategist titles win over copywriter titles; fact fixes win over everything.
- "Shukla" is named on the Reel 6 cover. The rule bans likeness, not names.

## Waiting on Ishan (asked together in one multiple-choice question)
Bio choice; Story language; collabs and Premiere; the Gate 5 test on Tue 10 Nov (~12 credits, within 320); how to show Shukla (Reel 6) and Chandrasekhar (Reel 5); real NASA photos on covers; how TTS speaks numbers; the Week 1 hook A/B test; three refused source pages to open in a browser; an outside expert read.

## Still open
- **HeyGen music:** the commercial terms for the music and SFX catalogue are not found online; check them in the HeyGen account.
- **To confirm in the apps:** Related-video targets for Shorts, playlists that mix Shorts and long videos, editing Instagram covers after posting.
- **Tool gaps** before the build: speech-to-voices converter, pitch check, SRT export, two-pass loudness.
- **Creative QA:** the creative-qa gate runs on the rendered previews (not yet made).

## Skills and library entries used
- **Skills:** team-orchestrator, hook-library, viral-hooks, ig-reel, marketing-psychology, storytelling-and-narrative, scripting-and-storyboarding, educational-content-and-how-to, viral-short-form, gated-production, platform-fluency, viral-instagram-reels, viral-youtube-shorts, youtube, instagram-reels-publishing, thumbnail-design, content-calendar, ig-caption, ig-human, viral-captions-and-ctas, copy-editing, copywriting, style-library, impeccable, effects-playbook, heygen-playbook, ai-music-and-sound.
- **Library entries:** creator-study-hindi-science-leaders, heygen-cost-trap, heygen-playbook, bitsense-learnings, asset-nasa-3d-resources, asset-esa-webb-hubble, asset-solar-system-scope, asset-black-hole-webgl, asset-kenney-space-kit, asset-poly-haven, asset-threejs, hook-library.

## Cost
0 HeyGen credits spent by the team (planning only).
