# Indic Subtitler: open-source Indic language captions

| Field | Value |
|---|---|
| id | indic-subtitler |
| url | https://github.com/kurianbenoy/Indic-Subtitler |
| kind | repo |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Open-source web app (Next.js UI, FastAPI on Modal) that transcribes and translates audio or video in 12+ Indic languages, Bengali included, via SeamlessM4T, faster-whisper or WhisperX. |
| useWhen | You need Bengali, Hindi or other Indic captions or .srt files for a reel and want an open model route instead of a paid captioning service. |
| compare | Fills the Bengali gap that Remotion official skills (captions) and BitSense house skills leave, since those assume English or Hinglish transcripts. Kinocut can burn in the resulting .srt. Hackathon-grade app, less polished than a skill. |
| tags | captions, subtitles, bengali, indic, asr |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-15; lastCommit: 2026-09-07; license: MIT |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Fills the Bengali gap that Remotion official skills (captions) and BitSense house skills leave, since those assume English or Hinglish transcripts. Kinocut can burn in the resulting .srt. Hackathon-grade app, less polished than a skill.

## How to use

1. Try the hosted demo at indicsubtitler.in first. 2. For self-hosting, deploy api/server.py on Modal. 3. POST base64 audio or a YouTube ID with a target language. 4. Pick SeamlessM4T or faster-whisper for Bengali; WhisperX lacks it.

## Install and setup

```
cd api
pip install -r requirements.txt
modal deploy server.py
(Needs Python 3.8+ and a Modal account. UI is a Next.js app in ui/.)
```

## Captured text

> Candidate for the Bengali voice and captions gap (Unravel); would sit with the video editor's captions step. Low confidence until the repo is read.
