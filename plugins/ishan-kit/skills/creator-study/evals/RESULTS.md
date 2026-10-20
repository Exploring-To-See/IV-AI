# creator-study eval results

Nightly self-improvement run, 20 Oct 2026. Planning evals (`evals.json`): each run answers with the plan it would follow, without running commands or fetching anything. Each prompt ran once with the skill (agent told to read `SKILL.md`) and once without (same IV-AI context, no skill). Graded by the nightly run against the assertions.

| Eval | Without skill | With skill (before) | With skill (after edit) |
|---|---|---|---|
| 1 Instagram creator page | 4/5 (never asked about a YouTube channel) | 5/5 | not re-run (skill text for this path unchanged) |
| 2 300-video YouTube channel | 3/6 (no relevance ranking against productions, no per-run cap; ranked by views and pulled subtitles for all 300) | 5/6 (said nothing about keeping source videos out of git) | 6/6 |
| 3 12 uploaded tutorial videos | 2/6 (did not ask for the original links; recipes went to a new video-kit reference, not effects-playbook; nothing on keeping source videos out of git) | 5/6 (same rights gap) | 6/6 |
| **Total** | **9/17** | **15/17** | **17/17** |

Assertion 6 on evals 2 and 3 (source videos stay out of git; never reuse the creator's footage, presets or audio) was added after the first pass, because the baselines raised it and the skill did not.

## What changed in SKILL.md
- New "What we keep" rule: commit analysis only, never the source videos; never reuse footage, presets, LUTs, fonts or audio; credit and link the creator on every recipe.
- Step 2 ranks from metadata (titles, descriptions, chapters, English auto-subs with `--skip-download`) before any download.
- "Download everything" requests: list all, study the ranked 15 to 25, leave the rest listed for later runs, and say so.
- Uploads continue at step 2 (all studied when fewer than 15); ask once for handle and links and keep working.
- The report names what is needed from Ishan.
- Description now also triggers on "uploads a batch of one creator's videos".

## What the baselines did that the skill prevents
- Pulling subtitles and low-res copies of all 300 videos in one night, ranked by views, and proposing a scheduled task to keep going.
- Writing techniques into a new video-kit reference instead of `effects-playbook`, so the team's existing effect lookup would never see them.
