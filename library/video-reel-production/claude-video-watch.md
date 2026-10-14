# watch: let Claude watch a video

| Field | Value |
|---|---|
| id | claude-video-watch |
| url | https://github.com/bradautomates/claude-video |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Skill that turns a video URL or local file into timestamped frames (ffmpeg) and a transcript (captions first, then local WhisperX or Groq/OpenAI), so the agent can answer questions about it. |
| useWhen | You need Claude to study a reference reel, a competitor video or your own render frame by frame, from Claude Code. |
| compare | No other active entry analyses video. Chosen over khou/watch-video and Mharis-code/videoanalyzer. Complements HyperFrames and Remotion for checking renders. |
| tags | video, analysis, ffmpeg, transcript, whisper |
| priority | 0 |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/watch` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; lastCommit: 2026-09-25; license: MIT; stars: 18400 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** No other active entry analyses video. Chosen over khou/watch-video and Mharis-code/videoanalyzer. Complements HyperFrames and Remotion for checking renders.

## How to use

1. Install in Claude Code (not Chat or Cowork). 2. First run asks the engine; pick local and leave GEMINI_API_KEY, GROQ_API_KEY and OPENAI_API_KEY unset to keep media local. 3. Run /watch on a URL or file; for Instagram, download first.

## Install and setup

```
# inside Claude Code
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video
# other agents
npx skills add bradautomates/claude-video -g --skill watch
# needs ffmpeg and yt-dlp; first run: python3 scripts/setup.py --json
# your pin: commit 03ceb42
```
