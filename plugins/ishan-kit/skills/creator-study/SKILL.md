---
name: creator-study
description: Study a creator's whole page (Instagram, YouTube, TikTok) - list every video, break each one down with evidence, and distil the techniques they teach or use into recipes the video agents can rebuild (effects-playbook), plus hooks, styles and templates. Use when Ishan says "learn from this creator", "scrape his page", "study this profile", "make the agents learn his edits/effects", or shares a creator who breaks down how to make effects, edits or content.
---

# Creator study

Turns one creator's page into skills the team can use. Runs on Ishan's computer: Instagram blocks cloud sessions (the proxy returns 403), and yt-dlp needs a normal home connection. Nothing is uploaded; nothing paid runs.

## 0. Setup (Windows, PowerShell)
- `winget install yt-dlp.yt-dlp Gyan.FFmpeg` if missing; Python with `faster-whisper` for transcripts (as in `reel-breakdown`).
- Work in `research/creators/<handle>/` in the IV-AI repo. One folder per video: `research/creators/<handle>/<video-id>/`.

## 1. List the page
- From a reel link, get the handle: `yt-dlp --skip-download --print "%(uploader_id)s %(channel)s" "<reel url>"`.
- List the videos: `yt-dlp --flat-playlist --print "%(id)s|%(title)s|%(upload_date)s" "https://www.instagram.com/<handle>/reels/"` into `index.tsv`. No login and no cookies (house rule). If Instagram answers 429 or a login wall, stop and ask Ishan, multiple choice: (a) share 10 to 20 specific reel links (recommended), (b) let you use a cookies.txt he exports, (c) skip. Never use browser cookies without his yes.
- Pace downloads: one at a time, 20 to 40 s apart, at most 40 per run; resume from `index.tsv` on the next run.
- Cloud sessions: even with the environment's network access open, Instagram answers yt-dlp from cloud addresses with a login wall ("Instagram sent an empty media response", seen 14 Oct 2026 on a public reel). Treat that like a 429: stop, and offer Ishan (a) uploading the videos (saved copies or screen recordings) into the chat, which gives the best frame-level evidence (recommended), (b) the creator's handle so you can look for the same tutorials on YouTube, TikTok or his website, or (c) skip.
- Uploaded videos: put each in `research/creators/<handle>/<n>/` and continue at step 3; ask for the handle and the reel links so every recipe keeps its source.

## 2. Pick what to study
Rank by relevance to Ishan's productions (`productions/README.md`): effects and edits he can use in reels (Unravel, BitSense, Kendu, events) first; pure promotion or sponsorship last. Study the top 15 to 25, newest first within ties. Record the choice in `index.tsv` (`studied` column).

## 3. Break each video down
Run `reel-breakdown` on each (contact sheet, 2 fps hook sheet, cuts, loudness, word-timed transcript). For tutorial-style videos also grab frames at every step the creator names ("step 1", "first", "then", tool names) with `watch`, so the method is captured, not just the result.

## 4. Distil the techniques
For every effect, edit or method the creator shows or teaches, write a recipe in `research/creators/<handle>/techniques.md`:

| Field | What to write |
|---|---|
| Name | The creator's name for it and the standard term (`animation-vocabulary`) |
| Looks like | One sentence plus the frame file that shows it |
| Their method | The tools and steps they show (After Effects, CapCut, Premiere, Blender, AI tools), quoted or paraphrased from the transcript with timestamps |
| Our rebuild | How to make it in IV-AI's stack: HyperFrames composition + GSAP (paused timeline, seek-safe), ffmpeg filters, `media-use` resolve-only assets, or a free asset source. Say plainly when it needs a paid AI tool or can't be rebuilt in code |
| Use when | Which kind of reel or production it suits, and when it would be wrong (house rules: no bounce on text, real product pixels, claims limits) |
| Difficulty | Easy (a filter or a GSAP tween), medium (masking, tracking, compositing), hard (3D, AI plates) |

Never invent a step the video doesn't show; mark guesses as "our guess".

## 5. Teach the team
- Add each recipe worth keeping to `ishan-kit:effects-playbook` (same fields, one section per technique, with the source link and creator).
- Hooks go to `hook-library` (next H number), looks to `style-library` (next S number).
- If three or more videos share one repeatable format, build a template in `templates/reels/<name>/` with a 540×960 preview.
- Build one proof: a 3 to 6 s HyperFrames test of the best technique in `research/creators/<handle>/proof/`, rendered at 540×960. A technique counts as learned only when the proof renders.
- File the creator in the library (`master-repo-librarian`): kind `learning`, bucket `video-reel-production`, summary of what the page teaches, and a keep or drop reason.

## 6. Report
One short message: videos found, studied, techniques added (names), templates or proofs made, anything blocked, and where the files are.
