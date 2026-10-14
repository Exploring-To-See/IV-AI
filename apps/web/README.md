# IV-AI web app

Live at https://claude.ai/artifact/PWMEeMP65ZbZhY7GNcdGqL (private to Ishan and the people he shares it with). `iv-ai.html` is the published source as of 14 Oct 2026 (version 1792009004-185d). Audit history in `audit/`.

## Views
Team chat (left) and, on the right: Missions, Agents, Library, Packs, README. Phones switch panes with a segmented control.

- **Team chat:** the Librarian files links, prompts and lessons as cards Ishan confirms; @Scout, @Vetter and @Composer answer by name; edits by command need confirmation. History is saved per person.
- **Missions:** the Orchestrator plans a job (stages, gates, library picks, scorecard, gaps). Video missions get a free 9:16 browser animatic with Reels safe zones; editors can attach a photo or clip per shot. Missions linked to a production repo show a **Production** panel: where the work lives, the current stage, the last run's note and output links, multiple-choice questions Ishan answers in place, and **Run next step in Claude Code** (owner only), which fires the mission runner. Status is `complete` only when the production delivered; a plan with every gate approved shows as `plan-approved`.
- **Library:** buckets rail, filters (in use, needs a decision, awaiting read, archived), entry detail with key files, repo health, overlap decisions and Read now.
- **Packs:** the Composer builds a pack for an audience; download as .md.
- **README:** the generated master README and a copyable bootstrap prompt.

## Runtime capabilities
`db`, `sample` (Claude calls on the viewer's own usage), `user` (profile names), `downloads`, `assets` (makes the page organization-internal while declared), and `mcp` with the Claude Code Remote connector's `fire_trigger` (Read now starts the scheduled read; Run next step starts the mission runner).

## Database
| Path | Holds |
|---|---|
| `items/<id>` | Library entries (same fields as `library/library.json`, plus `readAt`, `fileCount`, `vet`) |
| `items/<id>/files/<file>` | Key files stored by the scheduled read |
| `buckets/<id>` | The 8 buckets |
| `missions/<id>` | Missions (exported to `data/webapp/missions/`). Production missions add `production {repo, branch, rules, stage}` and `run {state, note, outputs, questions, answers, commit}`; gate clicks record `by`, `owner`, `at`. See `ops/mission-runner.md` |
| `packs/<id>` | Packs (exported to `data/webapp/packs/`) |
| `meta/config` | `triggerId` (scheduled read), `runnerId` (mission runner), `schedule` |
| `meta/readme`, `meta/sync` | Last README build and last scheduled-read run |
| `data/users/<id>/chat/messages/*` | Each person's private chat history |

## Editing it
Edit `iv-ai.html` here, then republish it to the same URL from a Claude session (Artifact publish with the artifact's `url`; keep the capabilities). Commit the file after each publish so this copy stays the current source.
