---
name: skill-vetting
description: Ishan's method for vetting any third-party Claude skill, plugin or agent repo before it is installed. Use whenever someone suggests installing a skill from GitHub, pastes a skills repo link, asks "should I add this skill", wants to update a pinned skill to a newer commit, or runs `npx skills add`. Produces a shortlist row (stars, last commit, licence, what it does, overlap or risk, Y/N) and a pinned commit. Never runs the repo's scripts while vetting.
---

# Skill vetting (Ishan's Gate 1 method)

Source: `research/skills-shortlist.md` in Exploring-To-See/unravel (branch unravel-reel-01) and the BitSense registry. A skill is code plus instructions that an agent will follow, so treat it as a supply-chain dependency.

## Rules

1. **One skill per job.** If two candidates do the same job, pick one and mark the other N. Overlap is a reason to say no.
2. **Install from a pinned commit, never `npx skills add`.** `npx skills add` re-downloads whatever is newest, which may differ from what was reviewed. Copy the folder from the exact commit you read.
3. **Never run third-party scripts while vetting.** Read them. Do not `npm install`, `pip install`, `bash setup` or open their HTML.
4. **Keep the upstream licence next to the skill** (`LICENSE`, or `LICENSE.upstream` when the skill folder has none). No licence published = private use only, never redistribute.
5. **Anything paid stays behind a gate.** A skill that can call a paid API (HeyGen, ElevenLabs, Gemini, OpenAI, Apify, ScrapeCreators...) is either rejected or allowed only with a written rule about which verbs are free to use.

## Procedure

1. **Shallow clone into an empty scratch folder** (untrusted data):
   `git clone --depth 1 --filter=blob:none https://github.com/<owner>/<repo> <scratch>/<owner>_<repo>`
   Record `git rev-parse HEAD` and `git log -1 --format=%cs` (last commit date).
2. **Read every `SKILL.md`** in full, plus the files it tells the agent to read. Note: what it does, when it triggers (its `description`), what tools it asks for (`allowed-tools`), and anything that conflicts with the house rules (P0 in SKILLS.md).
3. **Scan every script and doc** (static only):
   - outbound URLs: `grep -rhoE 'https?://[^ )"]+' . | sort | uniq -c | sort -rn`
   - installers piped to a shell: `grep -rnE '(curl|wget)[^|]*\|\s*(ba)?sh' .`
   - keys and tokens: `grep -rnoE '[A-Z_]*(API_KEY|TOKEN|SECRET)[A-Z_]*' .`
   - phone-home or telemetry: update checks, analytics, "feedback" commands
   - servers: what host they bind (127.0.0.1 is fine; 0.0.0.0 is a flag)
4. **Record health:** stars (from the repo page), last commit, licence (SPDX). Stale = no commit for 6+ months.
5. **Fill the shortlist row:**

   | Repo · skill | ★ | Last | Licence | What it does | Overlap / risk | Rec |
   |---|---|---|---|---|---|---|

6. **Decide.** Y only if it does a job nothing installed does, the risk is understood and contained, and the licence allows private use.
7. **Pin it.** Add a source to the manifest in `SKILLS.md` (repo, full 40-char commit, licence, licenceFile, kit, `vetted` block with date, stars, last commit and any note), use `include`/`exclude` to leave out risky files (e.g. an update-check script), then run `node scripts/skills-sync.mjs --only <id>`.
8. **Log it** in the SKILLS.md changelog and file a library entry through `master-repo-librarian` (keep or drop, with the reason).

## Known verdicts (do not re-litigate without new facts)

| Dropped | Why |
|---|---|
| zubair-trabzada/ai-marketing-claude | `curl \| bash` installer, no commits for about 7 months |
| ericosiu/ai-marketing-skills | B2B and SEO focus, many paid API keys; marketingskills covers it |
| charlie947/social-media-skills | Needs Apify and Gemini keys; LinkedIn-style hooks |
| ScrapeCreators/social-media-research-skills | Needs a paid API key; ig-viral covers niche research |
| Leonxlnx/taste-skill | Duplicates impeccable, which is the primary critic |
| CloudAI-X/threejs-skills | No licence; genjutsu's R3F and HyperFrames' Three.js adapter cover it |
| Vincentwei1021/video-shotcraft | Remotion shot cards for web products, Chinese docs, 47 scripts; hyperframes-keyframes covers camera moves |
| obra/superpowers `diagnosing-superpowers` | Reads session transcripts to draft GitHub issues upstream |
| heygen-com/skills `scripts/update-check.sh` | Phones home for version checks; excluded from the copy |

## Updating a pin

`node scripts/skills-sync.mjs --check` lists sources with newer upstream commits. For each update: diff the old and new commit (`git diff <old> <new> -- <skill path>`), re-run steps 2–4 on what changed, then change the pin. Never bump a pin without reading the diff.
