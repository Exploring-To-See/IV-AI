# HeyGen speech for Hinglish: about 1 credit a take; align by sentence onto Roman scripts

| Field | Value |
|---|---|
| id | learning-heygen-tts-alignment |
| url | — |
| kind | learning |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | HeyGen MCP speech (Manav, ElevenLabs voice) cost about 1 credit per call for 18-106 s takes, with word and character timings. Devanagari TTS text has more words than the Roman script, so align by sentence, then by share of spoken words. |
| useWhen | When voicing Hinglish or any script whose spoken form differs from its caption form (numbers spelled out, acronyms read letter by letter). |
| compare | Complements heygen-cost-trap. |
| tags | heygen, tts, hinglish, captions, srt, alignment |
| priority | 1 |
| kit | team-kit |
| repoPaths | `templates/brahmand-kit/kit/align_voice.py`, `productions/brahmand/production/voice/README.md`, `productions/brahmand/production/ledger.md` |
| basis | measured in production |
| confidence | high |
| health | — |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | — |
| updatedAt | 2026-11-09 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Complements heygen-cost-trap.

## How to use

- Ask for withTimestamps and mp3 (wav is refused). Save the words and characters as JSON with the mp3.
- Keep the same . ? ! sentence breaks in the TTS text and the Roman script. Then use templates/brahmand-kit/kit/align_voice.py, which also writes an SRT.
- If the response is too large and gets cut, rebuild the characters from the words plus the sentence-end times.
- Cue lookups must normalise both sides (norm(word)), or a cue with a comma or full stop fires at the shot start.

## Captured text

> 10 Nov 2026: 5 takes, 346 s of speech, 5 credits (balance 1,054 to 1,049).
