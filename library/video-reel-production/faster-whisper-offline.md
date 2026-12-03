# faster-whisper (SYSTRAN): Whisper on CTranslate2, run offline from a local model folder

| Field | Value |
|---|---|
| id | faster-whisper-offline |
| url | https://github.com/SYSTRAN/faster-whisper |
| kind | repo |
| bucket | Video and reel production (`video-reel-production`) |
| status | queued |
| summary | MIT-licensed Whisper reimplementation on CTranslate2; word_timestamps=True gives per-word times, runs on CPU with int8. Load the model from a local folder (WhisperModel('<dir>')) so no HuggingFace API call is needed; HF's model API rate-limited the cloud machine on 3 Dec 2026 while the plain resolve/main file URLs downloaded. Deterministic with beam 5, temperature 0, fixed cpu_threads, num_workers 1, no VAD. |
| useWhen | Measuring or correcting caption timing against real speech, or a listen-check of TTS lines (check_asr.py). |
| compare | — |
| tags | asr, whisper, captions, sync, audio, tool |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | pasted |
| confidence | low |
| health | — |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-12-03 |
| updatedAt | 2026-12-03 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** In use.

## Captured text

> Video editor + sound desk (Brahmand): powers templates/brahmand-kit/tools/caption_sync.py (3 Dec 2026) and check_asr.py. Prompt with the line's Devanagari for timing, drop heard words in silence, refuse corrections under 80 % coverage.
