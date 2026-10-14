---
name: reel-breakdown
description: Breaks any short video (Instagram reel, Short, TikTok, ad, your own render) into evidence - a timestamped 1 fps contact sheet, a 2 fps hook sheet of the first 12 s, the cut list with average shot length, loudness and silences, and a local word-timed transcript - then a written analysis of format, captions, motion, audio, hook formula and CTA. Use when Ishan shares a reel or video link "as a reference", says "analyse this", "learn from this creator", "turn this into a template", or before any template or style is built from a video.
---

# Reel breakdown

Run locally; nothing is uploaded. Pairs with the `watch` skill (video-kit) for frame-level questions, with `GEMINI_API_KEY` unset.

## 1. Get the file

- Run WebFetch on the link first. If it refuses the site (`ROBOTS_DISALLOWED`, as Instagram and X do), don't download it by another route: ask Ishan to upload the video (saved copy or screen recording) and use that file.
- Allowed sites (YouTube): `yt-dlp --js-runtimes node -o "<dir>/%(id)s.%(ext)s" --write-info-json "<url>"` (no login, no cookies). The `.info.json` has the creator, caption, likes and date.
- Rate-limited (HTTP 429), a bot check or a login wall: stop and say so. Never use browser cookies without asking Ishan.
- An uploaded file: ask for the original link and the creator's handle so the analysis keeps its source.

## 2. Run the breakdown

```
python -I scripts/breakdown.py <video.mp4> --out <dir>/breakdown
```

Outputs `contact-1fps.jpg`, `hook-2fps.jpg`, `cuts.txt`, `audio.txt`, `transcript.txt`, `summary.json`. The transcript needs `pip install faster-whisper` (the `small` model, CPU, about 500 MB once); `--no-transcript` skips it.

## 3. Look, then write the analysis

Open both sheets and look at them before writing anything. Then fill in:

| Field | What to write |
|---|---|
| Source | creator, handle, date, duration, size, fps, likes |
| Format | talking head / voiceover over plates / animation / list / skit / diagram; aspect ratio |
| Cut list | cuts, average shot, where the pace speeds up |
| Text and captions | font family (closest open font), size, colour, box or not, position, word-by-word or whole line, emphasis treatment |
| Motion | camera moves on stills, transitions, kinetic type, effects (flash, collage, scribbles) |
| Audio | VO or dialogue, music bed, SFX, integrated LUFS and LRA, silences |
| Hook formula | the first 3 s in three layers (visual, spoken, text) and the formula's name from `hook-library` |
| Structure | beats with timings |
| CTA | comment keyword, save, follow, question |
| Reusable for Ishan | which category it fits (`style-library`), what to copy, what not to |

Save it as `research/reels/<id>/analysis.md` in IV-AI, with the contact sheet, and file the reference in the library (`master-repo-librarian`). If it should become a template, build it in `templates/reels/<name>/` (HyperFrames, variables, `template.md`, a 540×960 preview).
