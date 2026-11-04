# IV-AI roadmap

Written 14 Oct 2026 after collecting every session's work into this repo. IV-AI is judged by what it ships, so the plan is built around finished production.

## Honest assessment

IV-AI has more capability than it uses. It holds 100 skills, 21 agents, 4 templates and a vetted library, but it has not finished one piece of real work yet. These are the reasons:

1. **It plans but does not produce.** The web app's agents are prompts inside one Claude call: they can write a plan, a script or a shot list, but they cannot read a repo, render a frame or commit a file. The Unravel mission is "complete" with every gate ticked, yet no reel exists. Real execution (`/team`, HyperFrames renders, reel analysis) only happened when Claude Code ran on Ishan's computer.
2. **It does not know Ishan's work.** Until today there was no list of live productions, so every mission started from zero instead of from Unravel's brief, BitSense's house rules or HouseView's proposal.
3. **Its pieces drifted.** The library existed in three shapes (web app database, repo, plugin zip) that nobody kept in sync. Fixed by hand today; not yet automatic.
4. **The product layer got ahead of the engine.** A pitch deck, packs and a plugin with an MCP server exist before a single measured result. Buyers will ask for proof, and the proof is shipped work plus Benchmarker numbers.
5. **The web app grew by bolt-ons.** Three rebuilds in two days into one 128 KB page. It works, but it has not been audited against its own design kit.

## What "much better" means

IV-AI is good when, for any production in `productions/README.md`, Ishan can open a mission, approve gates from his phone, and receive the finished deliverable (a rendered reel, a deck, a proposal, a deployed page) with the skills used and the costs logged. Concretely:

| Check | Target |
|---|---|
| Missions that end in a delivered file | Every mission; "complete" means a file exists, not a plan |
| Each reel template | One real rendered example, not placeholders |
| Gates | Approved from the web app; the work continues without Ishan opening Claude Code |
| Library and repo | Same 82+ entries everywhere, synced automatically |
| The web app itself | Passes an `impeccable` audit with no critical issues |
| Claims about IV-AI | Backed by Benchmarker runs (same brief, two stacks, scored) |

## Plan

### Phase 0: one home (done 14 Oct)
Repo is the source of truth; database merged; web app source, mission, packs, scheduled-task setup, status, strategy and productions are all here; the project docs point here.

### Phase 1: make it produce
1. **Mission runner.** A scheduled task with no schedule, started by a "Run in Claude Code" button on a mission (the web app already calls scheduled tasks for Read now). It clones this repo and the production's repo, works through the mission with `/team` and the kits, stops at each gate, commits outputs under `missions/<id>/` in the production repo, uploads previews to the web app, and writes progress back to the mission. Approving a gate in the web app starts the next run.
   **Done 14 Oct:** scheduled task "IV-AI mission runner" (`ops/mission-runner.md`) and the web app's Production panel (Run next step, outputs, multiple-choice questions). Differences from the plan: outputs are committed in the production repo's own layout (its house rules win), previews are linked from GitHub rather than uploaded, and Ishan presses Continue after approving rather than an approval starting a run by itself.
2. **Productions in the web app.** A Productions view that reads `productions/README.md` data: each production with its last stage, next deliverable and a "Start mission" button.
3. **First real delivery.** Run one production end to end through the runner and fix whatever breaks. **Chosen 14 Oct: the Unravel reel**, now at Gate 7. Candidates: the Unravel reel (needs facts and footage), BitSense Ep 2 (all inputs exist), the HouseView proposal pack, or a Kendu tee-campaign reel from a template.

### Self-improvement loop (from 15 Oct)
- Nightly **IV-AI self-improvement** run (`ops/self-improve.md`, log in `docs/IMPROVEMENTS.md`): library sync, Scout (at most 8 new sources a night, `origin: scout`), pinned-source update checks prepared on `improve/<date>` branches, lessons from production repos, and one improvement from the Next passes list. Ishan's only touch point: "merge improvements" when a branch is waiting.
- **From 4 Nov (Ishan):** the nightly run improves the IV-AI Brahmand channel (`productions/brahmand/IMPROVE.md`): learn from creators, video lessons and new Claude and AI features, then one desk ships one scored upgrade a night. Library sync and pin checks continue as a short tail.

### Phase 2: make it excellent
4. Rebuild the web app with its own `design-kit` (audit first, then fix), add a template gallery with real previews, and show every agent's output with the skills it used.
5. Automate two-way sync in the scheduled read (database ⇄ `library/library.json`, newer copy wins, then commit and push). **Script done 24 Oct:** `node scripts/library.mjs sync <dump-dir> --versions <ids.json> --write` does the merge and writes the database batch (`ops/scheduled-read.md`); putting it into the scheduled read's prompt waits for Ishan's yes.
6. Fill the gaps the Unravel mission found: a cosmetics claims checker, a music licensing source, a phone packshot guide, Bengali voice and captions. **Claims checker done 31 Oct:** house skill `ishan-kit:cosmetics-claims-check` (approved copy, house bans, ASCI's 2014 fairness guidelines and the Aug 2026 summer report; PASS, FIX or ASK ISHAN with a proof column), carried by the copywriter, fact-checker and creative QA. Eval pass 1 Nov: 18/18 with the skill vs 13/18 without. **Music licensing done 2 Nov:** house skill `ishan-kit:music-sourcing` (a ladder from free and licence-known sources to stock, Indian tracks and generated music, no spend without Ishan, a ledger line per cue), carried by the producer and video editor; which paid source to subscribe to stays his call. **Packshot guide done 3 Nov:** house skill `ishan-kit:packshot-guide` (shot list per SKU, phone light for glossy jars, real pack pixels wherever the label reads, a product-frame gate check), carried by the producer, designer and creative QA. Still open: Bengali voice and captions (IndicTrans2 queued 31 Oct, Sarvam MCP 3 Nov).
7. First Benchmarker runs (HyperFrames vs Remotion on the same reel brief). **Started 23 Oct:** Unravel end card, HyperFrames vs the ffmpeg layer path (`research/bench/2026-10-23-unravel-endcard/`); the Remotion leg waits for Ishan's yes to install it.

### Phase 3: make it sellable
8. **Done 14 Oct** (rebuilt in `plugins/iv-ai/`, `scripts/build_plugin.mjs --public` for the export). Was: put the plugin and MCP server into this repo (`mcp/`, from the 13 Oct zip if Ishan still has it, otherwise rebuilt from `scripts/library.mjs`), with a pack-only export that strips private notes.
9. Set prices, fill the deck placeholders, and add a hosted MCP connector for marketplaces that need one.
