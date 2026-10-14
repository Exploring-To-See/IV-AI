# HeyGen cost traps and voice rules

| Field | Value |
|---|---|
| id | heygen-cost-trap |
| url | — |
| kind | cheatcode |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Seedance cinematic avatar cost 177 premium credits for one 7 s 1080p clip. Run a voice test first, pitch-check every line, and keep ambience under every beat. |
| useWhen | Before any paid HeyGen call or new HeyGen model. |
| compare | Distilled from BitSense learnings. |
| tags | heygen, credits, cost, voice |
| priority | 1 |
| kit | ishan-kit |
| repoPaths | `plugins/ishan-kit/skills/heygen-playbook` |
| basis | pasted |
| confidence | high |
| health | — |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Distilled from BitSense learnings.

## How to use

- Check the price of every new model before the first call
- Run create_speech on the full script first (about 4 credits) to check pace and length
- Re-voice any line more than 4 semitones off its neighbours
- Join only the presenter lines into one audio file so one transparent cutout render serves every beat

## Captured text

> COST TRAP: create_video_from_cinematic_avatar (Seedance) cost 177 premium credits for one 7 s 1080p clip. The help centre quotes a flat 60 credits per 720p clip and 150 per 1080p clip at any length, so if it is used at all, use 720p and 15 s. Check the price of every new HeyGen model before the first call. Never submit one blind on a budget.
> 
> Voice: run create_speech on the full script before any video render; it returns duration and word timestamps. After any TTS, run a per-line pitch check and re-voice outliers more than 4 semitones off their neighbours. Carry ambience or room tone under every beat so the track never drops to digital silence.
> 
> Cheap lip-synced cutouts: join only the lines where the presenter appears, with 0.5 s pads, into one audio file. One transparent render then serves every beat via offsets.
