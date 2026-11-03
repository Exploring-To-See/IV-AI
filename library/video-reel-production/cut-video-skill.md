# Cut Video skill (tighten talking-head recordings)

| Field | Value |
|---|---|
| id | cut-video-skill |
| url | https://github.com/louisedesadeleer/cut-video |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | queued |
| summary | MIT Claude Code skill (last commit 9 Jul 2026): makes a proxy, transcribes with Whisper tiny.en, aligns words with the Montreal Forced Aligner, plans tone-aware cuts (silences, fillers, retakes, keeps laughs), shows the plan before cutting, then checks every keep boundary. Ships make_review.py. |
| useWhen | A long talking-head or podcast recording needs its silences, fillers and retakes removed before the edit. |
| compare | — |
| tags | editing, silence-cut, whisper, talking-head, scout |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | pasted |
| confidence | low |
| health | — |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-11-02 |
| updatedAt | 2026-11-02 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** In use.

## Captured text

> Helps the video editor on Chai Pe AI and BitSense talking-head takes; English Whisper model only, so Hinglish or Bengali speech is untested. Vet before pinning (it runs Python and MFA).
