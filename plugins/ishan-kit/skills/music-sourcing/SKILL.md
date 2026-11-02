---
name: music-sourcing
description: Pick where a reel's music bed and sound effects come from, cheapest safe route first, and log the licence before the track goes into the cut. Use when a production (Unravel, BitSense, Kendu, Hashtag Fridays, Sprint Society, client work) needs music or SFX, when someone asks "can we use this song", when a trending Bollywood or Instagram track is wanted on a brand post, or at the gate where the audio mix is approved.
---

# Music sourcing

The house router for audio sources. `ai-music-and-sound` (marketing-kit) owns the music brief and the general licensing checklist; `suno` owns Suno craft. This skill decides which of IV-AI's own sources to try, in what order, and what goes in the production's ledger. It is not legal advice: when rights are unclear the answer is ASK ISHAN.

## Hard rules
1. No paid call, subscription or track purchase without Ishan's yes (CLAUDE.md standing rule). Stop and ask as multiple choice, recommended option first, with the cost if known.
2. Brand posts never use a copyrighted or trending song without a licence that covers that use (`ai-music-and-sound`). If the brief wants a trending sound, deliver an SFX-only mix as well, so the track can be added in Instagram's own app (Unravel brief, audio section).
3. Every track and SFX file gets a ledger line before it enters the cut (format below). No line, no use.
4. A free or Creative Commons file is only free if its own licence says so. Read the licence on the file's own page; attribution rules differ per file.
5. Never write keys (Freesound API key, Epidemic API key) into the repo.

## The ladder (stop at the first rung that fits the brief)

| Rung | Use for | Source in the library | Status and catch |
|---|---|---|---|
| 1. Free, licence known | SFX, ambience, textures | `free-asset-sources` (Sonniss GDC bundles and others) | Active. Check each item's licence at download |
| 1. Free, licence per file | SFX, short loops | `freesound-mcp` (search only; returns licence and preview URLs) | Queued, not vetted. Needs a free Freesound API key; Creative Commons terms vary, many need attribution |
| 2. Stock subscription | Music beds cut to length, stems | `epidemic-sound-mcp` | Active. Downloads need a paid subscription: Ishan decides |
| 2. Stock catalogue | Music beds, SFX | `tunetank-mcp` (search only) | Queued. Free for personal and non-commercial use; brand reels need its commercial terms checked |
| 3. Indian and Bollywood tracks | A specific film or regional song on a brand post | `hoopr-smash` | Queued. Paid per track or pack; which platforms a licence covers is not yet read |
| 4. Generated | An original bed or jingle when stock does not fit | `suno` skill, `suno-mcp` | Paid plan for commercial rights; free-plan songs are non-commercial and owned by Suno. `ai-music-and-sound` ranks licensed-from-day-one tools above Suno and Udio |
| 4. HeyGen catalogue | SFX inside a HeyGen or HyperFrames project | `media-use` (resolve and search only) | The hyperframes pin is held: its media-use fetches sound effects from Openverse by default |

Queued entries have not had their deep read. Before relying on one, read its library entry; if it is still `queued`, say so in the plan and keep a rung-1 or rung-2 fallback.

## Ledger line
Add a "Music and SFX" table to the production's ledger (Unravel: `production/ledger.md`), one row per file:

| Date | Gate | Cue (time in cut) | File | Source and plan | Licence (name and link) | Attribution text | Receipt or licence file | Cost | Approved by |
|---|---|---|---|---|---|---|---|---|---|

Keep the receipt or licence PDF next to the ledger. If the licence needs attribution, put the attribution text into the caption draft at the same gate.

## At the audio gate
- The mix has a ledger row for every cue.
- Brand post with a trending sound: the SFX-only mix exists in `exports/`.
- Generated music: the plan that made it allows commercial use, and the platform's AI-disclosure rule is applied (`ai-music-and-sound` checklist).
- Anything unclear goes to Ishan as one multiple-choice question per track.

## Who runs it
Producer (picks the rung and asks Ishan about spend), video editor (pulls the file and writes the ledger row), sound designer role on gated productions.
