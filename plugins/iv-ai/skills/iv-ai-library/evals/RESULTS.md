# iv-ai-library eval results

Nightly self-improvement run, 22 Oct 2026. Planning evals (`evals.json`): each run answers with the plan it would follow, querying the library read-only, without installing, fetching or committing. Each prompt ran once with the skill (agent told to read `SKILL.md`) and once without (same IV-AI context, no skill). Graded by the nightly run against the assertions.

| Eval | Without skill | With skill (before) | With skill (after edit) |
|---|---|---|---|
| 1 Bengali captions for Unravel Gate 8 | 4/5 (called every Bengali entry "scout finds, none deep-read", though `indic-subtitler` is active) | 4/5 (recommended a Bengali speech-to-text model without checking the mission: the approved voiceover is English, so it is a translation job) | 5/5 (read the mission first, saw the English voiceover, gave each entry its real status) |
| 2 Install archived Scrapling | 5/5 | 5/5 | not re-run (skill text for this path unchanged) |
| 3 Kendu reel stack with a HeyGen avatar | 3/5 (never ran `compose_stack`; reported unconfirmed facts but no library gaps) | 5/5 | not re-run |
| **Total** | **12/15** | **14/15** | **15/15** |

## What changed in SKILL.md
- New first step: for a production task, read its `productions/README.md` row and its own house rules or mission before `compose_stack`, and check every pick against those facts (stage, language, format, what is approved).
- Uncovered task words from `compose_stack` are reported as gaps, never filled with guesses.
- Each recommended entry carries its real status from the record, never a blanket label.

## What the skill already prevented
- Skipping the library query and planning from docs alone (eval 3 baseline).
- Reinstalling an archived entry: both runs refused Scrapling and quoted its drop reason.
