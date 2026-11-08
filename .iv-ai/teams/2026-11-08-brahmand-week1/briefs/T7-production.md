# T7 (producer): shot lists and credit plan for building Week 1 (plan only, no paid calls)

Inputs: `v6-ivai-log/REEL1.md`, `WEEK1.md`, `LAUNCH-KIT.md` sections 6 and 9, `productions/brahmand/scripts/SERIES-BIBLE-v2.md` section 8, `productions/brahmand/parts/ep01-reel1-v7/` (the last build: `reel1-sf.js`, `tools/mix.py`, `heygen-test/README.md`, `render-ishu/README.md` with measured credit costs), `templates/brahmand-kit/` (our free renderer), `productions/brahmand/shorts/README.md` (Remotion route), `.iv-ai/teams/2026-10-26-brahmand/decisions.md`.

Do:
1. Load these skills:
   - `plugins/ishan-kit/skills/gated-production/SKILL.md`
   - `plugins/ishan-kit/skills/heygen-playbook/SKILL.md`
   - `plugins/ishan-kit/skills/effects-playbook/SKILL.md`
   - `plugins/marketing-kit/skills/ai-music-and-sound/SKILL.md`

   Read these library entries:
   - `library/video-reel-production/heygen-cost-trap.md`
   - `heygen-playbook.md`
   - the `library/motion-animation/asset-*.md` entries (NASA 3D, ESA/Webb, Solar System Scope, black-hole WebGL, Kenney space kit, Poly Haven)
2. **Shot list per Reel** (9 posts plus the long video). For every row of the script's "What we see", choose the cheapest route that keeps quality:
   - (a) free: our three.js/shader kit, diagrams, typography, existing clips in `productions/brahmand/shorts/public/brahmand/r1/`
   - (b) free: real NASA/ESA/ISRO imagery with a clear licence
   - (c) HeyGen `image_to_video` on our own composed frame (about 3 credits per clip)
   - (d) HeyGen `reference_to_video` with IV-AI's render (about 1 credit per second)

   Mark IV-AI's 3 to 4 hero moments per Reel.
3. **Credit ledger.** Estimate each Reel and the total against the approved ~320. Name the riskiest calls and the max-2-takes rule.
4. **Audio plan.** Manav voice settings, one speech call per Reel, the music bed source and licence (HeyGen catalogue), SFX list per Reel, loudness −14 LUFS / ≤ −1.5 dBTP.
5. **Build order and timeline** from 9 to 19 Nov. Note where Ishan's previews are needed. Give the pipeline steps per Reel with the exact tools in the repo.

Deliverable: `agents/producer/out/PRODUCTION-PLAN.md` (per-Reel shot table with route and credits, ledger, audio plan, timeline, risks).

Accept:
- Every "What we see" row has a route.
- The total is within 320 credits, or the overrun is flagged with cuts.
- Every external asset has a named licence.
- Zero paid calls made.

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
