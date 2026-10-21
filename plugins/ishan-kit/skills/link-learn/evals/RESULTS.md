# link-learn eval results

Nightly self-improvement run, 21 Oct 2026. Planning evals (`evals.json`): each run answers with the plan it would follow, without running commands or fetching anything. Each prompt ran once with the skill (agent told to read `SKILL.md`) and once without (same IV-AI context, no skill). Graded by the nightly run against the assertions.

| Eval | Without skill | With skill (before) | With skill (after edit) |
|---|---|---|---|
| 1 X post, no instruction | 3/5 (filed only after reading, so nothing marked waiting for the learner; did not say what it would learn for the live productions) | 5/5 | not re-run (skill text for this path unchanged) |
| 2 GitHub skill to install | 5/5 | 4/5 (wired the skill to "the video editor's skill list in video-kit", which does not exist; the roster and agent live in team-kit) | 5/5 |
| 3 YouTube tutorial effect for BitSense | 3/6 (no subtitles at all; recipe without timestamps or marked guesses; nothing on keeping the video out of git) | 5/6 (copied `--sub-langs "en.*"`, which pulls every translated track, the 18 Oct lesson) | 6/6 |
| **Total** | **11/16** | **14/16** | **16/16** |

## What changed in SKILL.md
- YouTube fetch uses `--sub-langs en` and says why (`en.*` pulls every translated track).
- GitHub row now covers the install path: pin in the `SKILLS.md` manifest and `skills-sync.mjs --only`, never `npx skills add` or the repo's installer, licence next to the skill (none: library reference only), and wiring to the role in `roster.json` plus the agent's Skills line, or `/team` can never hire it.
- Evidence rule adds: never reuse the creator's footage or audio.

## What the baselines did that the skill prevents
- Leaving a refused X link unfiled until Ishan answers, so the "learn my links" queue never sees it.
- Writing an effect recipe with no timestamps and no source track, and saying nothing about keeping downloaded video out of git.
