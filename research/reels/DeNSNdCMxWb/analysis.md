# Reel analysis: DeNSNdCMxWb

- **Link:** https://www.instagram.com/reel/DeNSNdCMxWb/
- **Source:** Ibra AI (@ibraviz.ai), 2026-10-07, 38.4 s, 9:16, 30 fps
- **Why it's here:** You asked to download all the commands and train the necessary agents.
- **Evidence:** `contact-1fps.jpg`, `cuts.txt`, `audio.txt`, `transcript.txt` (made with `ishan-kit:reel-breakdown`; transcript by local faster-whisper)

- **Format:** a flat-illustration tool list with a mascot (style **S9**); one item per scene, a GitHub-handle chip above each title, ending on a mock comment card. 0 cuts.
- **Hook:** **H5** *before you X, do these N*.
- **The four plugins, vetted (see SKILLS.md section 6):**
  - **Ponytail** (DietrichGebert/ponytail, MIT): **adopted** as `dev-kit:ponytail`, skill only, without its always-on hooks; used by the new `code-simplifier` agent. Its "about half the code" is the author's own benchmark on one model.
  - **Agent Skills** (addyosmani/agent-skills, MIT): **9 of 25 adopted** (interview-me, api-and-interface-design, observability-and-instrumentation, performance-optimization, ci-cd-and-automation, shipping-and-launch, documentation-and-adrs, deprecation-and-migration, context-engineering) plus its checklists; the rest duplicate Superpowers. Its orchestration-patterns reference shaped `/team` (depth 1, parallel fan-out, no router persona).
  - **OmniRoute** (diegosouzapw/OmniRoute): **dropped**. It's a 25,000-file gateway app that sends your code and prompts through about 150 third-party free-tier providers.
  - **Graphify** (Graphify-Labs/graphify): **on demand, not installed**. It's a Python codebase knowledge-graph tool whose extraction calls external LLM APIs, and its docs suggest a `curl | sh` installer.
