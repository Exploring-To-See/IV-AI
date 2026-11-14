# sarvamai/skills: text-to-speech skill (official)

| Field | Value |
|---|---|
| id | sarvam-skills-text-to-speech |
| url | https://www.skills.sh/sarvamai/skills/text-to-speech |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | queued |
| summary | Sarvam's own agent skill for the Bulbul API (REST, HTTP streaming, WebSocket, pronunciation dictionaries). Says bulbul:v4-flash is the recommended model (222 persona IDs named voice_language_style, e.g. aparna_hi_customer; default shubh_enhi_ads); bulbul:v3 stays the default when model is omitted. English-Hindi code-mixing uses an _enhi_ persona, not advised for occasional loanwords. Old short speaker names like shubh return 400. Repo github.com/sarvamai/skills, licence not stated on the page. |
| useWhen | Before writing or changing any Sarvam TTS call in the kit, to get v4 speaker IDs and code-mix personas right. |
| compare | — |
| tags | skill, tts, sarvam, hinglish, queued-vetting |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | pasted |
| confidence | low |
| health | — |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-11-14 |
| updatedAt | 2026-11-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** In use.

## Captured text

> Video editor + sound desk: tells the voice script which _enhi_ persona to use for Roman Hinglish lines and that old speaker names fail on v4. Vet at a pinned commit (skill-vetting, licence check) before use; never via npx skills add.
