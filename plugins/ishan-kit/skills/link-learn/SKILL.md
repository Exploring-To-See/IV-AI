---
name: link-learn
description: Learn from any link Ishan pastes (YouTube, Instagram, X, TikTok, GitHub, articles). Fetch everything it points to, including a whole channel when it is a creator, learn what Ishan asks or what fits his work, and file it into the library and the right playbook. Use whenever Ishan pastes a link, with or without instructions, says "learn this", "study this", "add this", "use this", or uploads videos he saved from a link.
---

# Link learn

One entry point for every link. Ishan's instruction decides what to learn; with no instruction, learn what helps his live productions (`productions/README.md`) and say what you chose. Work in the IV-AI repo.

## 1. Check the site first
Run WebFetch on the link before anything else. If WebFetch refuses the site (`ROBOTS_DISALLOWED` or a legal block), the site does not allow automated readers: **do not download it by any other route** (no yt-dlp, curl, scripts, mirrors, caches or embed pages). Go to step 3, the upload route.

Known on 14 Oct 2026: YouTube is allowed. Instagram and X refuse.

## 2. Allowed sites: fetch everything
Setup in a cloud session (once): `env no_proxy=localhost,127.0.0.1 NO_PROXY=localhost,127.0.0.1 pip install --break-system-packages -U --pre "yt-dlp[default]" faster-whisper` (pypi.org is on the proxy bypass list but has no DNS, so pip must go through the proxy). For YouTube add `--js-runtimes node` to yt-dlp.

| Link | Fetch |
|---|---|
| YouTube video or Short | `yt-dlp --js-runtimes node -o "<dir>/%(id)s.%(ext)s" --write-info-json --write-auto-subs --sub-langs en <url>` (English only: `en.*` pulls every translated track), then `reel-breakdown` |
| YouTube channel, @handle or playlist | `yt-dlp --js-runtimes node --flat-playlist --print "%(id)s|%(title)s|%(upload_date)s|%(duration)s|%(view_count)s" <url>` into `index.tsv`, then `creator-study` from step 2 (rank, study the best 15 to 25) |
| GitHub repo, skill or plugin | `master-repo-librarian` and `skill-vetting`: shallow clone, read, never run its scripts. To install, pin its commit in the `SKILLS.md` manifest and run `node scripts/skills-sync.mjs --only <id>` (never `npx skills add` or its own installer); its licence goes next to it (no licence: library reference only, and say so). Then wire it to the role that will use it: that role's `skills` in `plugins/team-kit/skills/team-orchestrator/roster.json` and the agent's Skills line in `plugins/team-kit/agents/<role>.md`, or `/team` can never hire it |
| Article, docs, prompt page | WebFetch; keep the useful text as captured text |
| TikTok or anything else with video | WebFetch first (step 1); if allowed, yt-dlp as for YouTube |

Pace channel downloads one at a time, 20 to 40 s apart, at most 40 per run. A 429, a bot check or a login wall: stop and report. Never use cookies or a login without Ishan's yes.

## 3. Refused sites: Ishan's browser or his uploads
File the link in the library straight away (Ishan's instruction as captured text) and, in the web app database, set `learn: {state: "waiting", at, route: "browser"}`. The queue is worked through in **batch mode** (step 3b) whenever Ishan says so from his desktop. If he wants one link now, use the first route the session has:
- **A browser on Ishan's side** (the desktop app's built-in browser, or Claude in Chrome; read that browser's skill first). Browse like a viewer: open the profile, scroll the grid to list every post into `index.tsv`, open each one, read the caption, and step through the video taking screenshots (every 0.5 s for the first 12 s, then every 1 s) for the breakdown. Never log in on his behalf, never export cookies, never download the files.
- **Uploads:** ask Ishan in one short message for saved copies or screen recordings (Instagram: Share, then Download, when the creator allows it). For a profile, ask for the 10 to 20 posts he rates most.
- Either way, ask whether the creator also has a YouTube channel: that can be fetched in full.

The `vidIQ` connector (YouTube, Instagram and TikTok research) can list a creator's posts with stats if Ishan connects it; it does not give the videos.

## 3b. Batch mode: "learn my links"
When Ishan says "learn my links", "run the queue" or `/iv-ai:learn-queue` in a chat linked to his computer (the Claude desktop app):
1. Query the web app's `items` where `learn.state == "waiting"`; take them oldest first (up to 20 per run, more if he asks).
2. Read the built-in-browser skill (or the chrome-browser skill), then open each link in that browser and look at it as in step 3: caption via page text, the video stepped through with screenshots, captions on if offered. A profile: list the grid into `research/creators/<handle>/index.tsv` and look at the 10 most useful posts.
3. If Instagram asks for a login, ask Ishan to sign in himself in that browser pane, then carry on. Never type his password, never like, follow, comment, save or post.
4. Learn and file each one (steps 4 to 5); set `learn.state` to `done`, `needs-sound` (spoken explanation with no captions) or `blocked`.
5. One closing message: what was learned, which posts need a screen recording with sound, what was blocked.
Keep going until the queue is empty or he stops you; tell him roughly how many are left at the start.

## 4. Learn
Look before writing: every video gets `reel-breakdown` (contact sheet, hook sheet, cuts, loudness, word-timed transcript), and tutorials also get frames at each named step. Then file what it teaches where the team will use it:

| What the link teaches | Where it goes |
|---|---|
| Effects, edits, transitions, motion | Recipes in `effects-playbook` (fields from `creator-study` step 4), plus a 3 to 6 s HyperFrames proof at 540×960 for the best one |
| Hooks, formats, looks | `hook-library` (next H number), `style-library` (next S number); a template in `templates/reels/` when three or more videos share a format |
| A tool, repo, skill, MCP or connector | A library entry with install, comparison and repo health; vet before installing |
| A prompt, workflow, cheat code or lesson | A library entry of that kind, with the working text captured |
| A production reference (for Unravel, BitSense, Kendu...) | The analysis in that production's repo or brief, linked from its `productions/README.md` row |

Never invent a step, number or claim the source doesn't show; quote with timestamps and mark guesses "our guess".

## 5. File, sync, commit
- Evidence: one video in `research/reels/<id>/` (short) or `research/videos/<platform>-<id>/` (long); a creator in `research/creators/<handle>/`. Commit analyses, sheets and transcripts; keep the video files themselves out of git (and never reuse the creator's footage or audio).
- Library: `master-repo-librarian` fields, `node scripts/library.mjs build`, `node scripts/build_plugin.mjs`, then the same entry in the web app database (newer copy wins).
- Commit and push; update `docs/STATUS.md` when it changes what IV-AI can do.

## 6. Report
One short message: what was fetched, what was learned (names), where it went, and anything waiting on an upload. Say which entries and skills you used.
