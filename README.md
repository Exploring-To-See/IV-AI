# IV-AI

Ishan's Master Repo: every skill, agent, command, workflow, template and lesson he uses, packaged as a private Claude Code plugin marketplace (`iv-ai`), plus **`/team`**, which builds an AI team for any task.

## Use it in any project

```
/plugin marketplace add Exploring-To-See/IV-AI
/plugin install team-kit@iv-ai
```

Then install the kits the project needs (`video-kit`, `design-kit`, `marketing-kit`, `dev-kit`, `ishan-kit`, all `@iv-ai`), and type `/team <your task>`.

## What's inside

| Kit | Skills | Agents | Commands | For |
|---|---|---|---|---|
| `team-kit` | 1 | 13 | `/team` | Builds and runs an AI team: library search, hiring from a 21-role roster, parallel waves, QA and approval gates, memory |
| `video-kit` | 24 | — | — | HyperFrames (8), Remotion (4), watch, HeyGen avatar and video, GSAP, motion-design, Emil Kowalski, genjutsu |
| `design-kit` | 7 | — | — | impeccable, design-dna, ui-ux-pro-max, frontend-design, canvas-design, theme-factory, ascii-to-infographic |
| `marketing-kit` | 25 | — | — | marketingskills, Instagram agent skills, social-media-skills, Vyral, YouTube, platform-fluency |
| `dev-kit` | 28 | 8 | `/council` `/team-review` `/audit` `/pm` | Superpowers, security, codebase-audit, system-design-ladder, Ponytail, Addy Osmani's agent skills, the engineering council |
| `ishan-kit` | 14 | — | — | BitSense skills, money and Bitcoin educators, skill vetting, gated production, client proposals, HeyGen playbook, print pipeline, reel breakdown, hook and style libraries, librarian |

- **Start here:** `docs/STATUS.md` (where everything lives and what's next), `CLAUDE.md` (standing instructions), `MASTER_README.md` (the library index), `SKILLS.md` (registry, priorities, pinned sources).
- **Plan:** `docs/ROADMAP.md` · **Vision and product:** `docs/STRATEGY.md` · **Live work:** `productions/README.md`
- **Web app:** https://claude.ai/artifact/PWMEeMP65ZbZhY7GNcdGqL (source in `apps/web/`)
- **Reel templates:** `templates/reels/` (history-mini-doc, dialogue-skit, listicle-build, newsroom-kinetic), each with `template.md` and a 540×960 preview.
- **Research:** `research/reels/` (breakdowns of every reference reel).
- **claude.ai:** `dist/` holds one upload-ready zip per chat-friendly skill.

## Maintain it

```
node scripts/skills-sync.mjs            # install or refresh third-party skills from their pins
node scripts/skills-sync.mjs --check    # upstream updates
node scripts/library.mjs search <words> # find an entry
node scripts/library.mjs build          # regenerate library/ and MASTER_README.md
python scripts/build_dist.py            # rebuild the claude.ai zips
claude plugin validate .
```

Private on purpose: the Remotion licence limits company use and two sources publish no licence.
