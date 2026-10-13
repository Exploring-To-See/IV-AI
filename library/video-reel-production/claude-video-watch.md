# watch: let Claude watch a video

| Field | Value |
|---|---|
| id | claude-video-watch |
| url | https://github.com/bradautomates/claude-video |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Downloads a video with yt-dlp, pulls frames with ffmpeg and gets the transcript from captions or local Whisper, so Claude can analyse what is in a reel or clip. |
| useWhen | You need Claude to study a reference reel, a competitor video or your own render frame by frame. |
| compare | Chosen over khou/watch-video (5 stars) and Mharis-code/videoanalyzer (sends audio to OpenAI/Groq). |
| tags | video, analysis, ffmpeg, transcript |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/watch` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; stars: 18300; lastCommit: 2026-09-25; license: MIT; pinned: 03ceb42f7fa2c4439aca01752118044baabffb8f |
| overlap | — |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Chosen over khou/watch-video (5 stars) and Mharis-code/videoanalyzer (sends audio to OpenAI/Groq).

## How to use

Run it on a URL or local file. Keep GEMINI_API_KEY unset so nothing is sent to Google. Instagram is blocked from cloud sandboxes, so download reels yourself and pass the file.

## Install and setup

```
/plugin install video-kit@iv-ai   (pinned bradautomates/claude-video@03ceb42; refresh with node scripts/skills-sync.mjs --only claude-video)
```
