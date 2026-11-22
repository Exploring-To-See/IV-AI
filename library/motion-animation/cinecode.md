# cinecode: films written in code (sarpstar)

| Field | Value |
|---|---|
| id | cinecode |
| url | https://github.com/sarpstar/cinecode |
| kind | skill |
| bucket | Motion and animation craft (`motion-animation`) |
| status | queued |
| summary | A Claude Code skill that makes short films, ads, product videos and music videos entirely in code (three.js scenes rendered in headless Chrome, Web Audio or recorded sound, ffmpeg), with a Quick mode (one HTML file, a few gates) and a Film mode (six gated steps), ending in an MP4 at -14 LUFS. |
| useWhen | Planning a code-made brand or product film (for example the Unravel brand film once product photos and films exist) and you want its ad rules, camera vocabulary, looks and licence log as reading; or a Benchmarker run against HyperFrames. |
| compare | Overlaps HyperFrames (IV-AI's video engine, with hyperframes-keyframes for camera moves) and genjutsu. Its value to us is the written craft rules for ad and product films, which are sharper than what we hold, not its renderer. |
| tags | film, three-js, product-ad, motion, code-video, reference |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-22; stars: 2900; lastCommit: 2026-11-13; license: MIT; pinned: c8a3e7552699360a2b0142c9620882af2069eedb |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Overlaps HyperFrames (IV-AI's video engine, with hyperframes-keyframes for camera moves) and genjutsu. Its value to us is the written craft rules for ad and product films, which are sharper than what we hold, not its renderer.

## How to use

Read, do not install yet: references/purpose-ad.md (product and brand within the first 2 to 3 s, the specificity and competitor swap test, every number and claim on screen comes from the brief or the product), camera-moves.md, looks.md (8 look families, visual cliches as of Oct 2026), motion.md, assets-and-licences.md (LICENSES.csv row per outside file, unknown licence = not used). Apply them inside a HyperFrames composition. If a full trial is wanted, vet at the pinned commit in a throwaway project and leave its hooks out.

## Install and setup

```
Not installed. If ever trialled: pin c8a3e7552699360a2b0142c9620882af2069eedb in SKILLS.md and copy SKILL.md and references/ only; exclude the hooks block and scripts/ until each script is read. Never its own installer.
```

## Captured text

> Filed on 22 Nov 2026 from Ishan's screenshots (an Instagram reel and X posts listing design resources), asked for the Unravel Beauty Secrets website v2 and its future brand film. Instagram and X were not opened (they refuse automated readers); everything was checked from the names. Vetting notes (static read, nothing run): 168 files, 38 Python/Node scripts. SKILL.md registers UserPromptSubmit, Stop and PreToolUse (matcher *) hooks that run its own scripts/hook.cjs and guard.py on every prompt and tool call. scripts/usage.py reads Claude Code's local session files (~/.claude/projects) to count tokens; local only. keys.py stores GEMINI, ELEVENLABS and PIXABAY keys in ~/.cinecode/keys.env (ElevenLabs is paid: gate it). asset_search.py calls Openverse, NASA, Met, Cleveland, Art Institute, Poly Haven and Pixabay APIs. No curl-pipe-shell installer found. Defaults and trigger words are Turkish; replies follow the user's language.
