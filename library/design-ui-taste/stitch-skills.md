# Stitch skills (google-labs-code): DESIGN.md, design and build skills for Google Stitch

| Field | Value |
|---|---|
| id | stitch-skills |
| url | https://github.com/google-labs-code/stitch-skills |
| kind | plugin |
| bucket | Design and UI taste (`design-ui-taste`) |
| status | queued |
| summary | Three plugins (stitch-design, stitch-build, stitch-utilities) of agent skills for Google Stitch: design-md, extract-design-md (DESIGN.md from React, Vue, Svelte, Angular or plain CSS source), generate-design, enhance-prompt, stitch-loop, taste-design, and React, React Native, shadcn and Remotion build skills. |
| useWhen | Only if a project adopts DESIGN.md and wants it extracted from existing source (extract-design-md has a plain-css reference), or if Ishan starts using Google Stitch. |
| compare | Mostly needs a Stitch login. design-md-format covers the file itself; impeccable, design-dna and ui-ux-pro-max cover critique and taste. taste-design here is another taste skill: taste-skill was already dropped for overlapping impeccable. |
| tags | stitch, design-md, google, design-system, skills |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-22; stars: 11900; lastCommit: 2026-11-20; license: Apache-2.0; pinned: 62fdcd679747aca0792e5dd6591b10ddfad56825 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Mostly needs a Stitch login. design-md-format covers the file itself; impeccable, design-dna and ui-ux-pro-max cover critique and taste. taste-design here is another taste skill: taste-skill was already dropped for overlapping impeccable.

## How to use

Vet extract-design-md alone (SKILL.md and references/plain-css.md) if needed; the other skills call the Stitch MCP server and need a Stitch account. Skip the build skills: Remotion and React output do not fit IV-AI's HyperFrames and plain-HTML work.

## Install and setup

```
Not installed. README offers npx plugins add; never use it. Pin 62fdcd679747aca0792e5dd6591b10ddfad56825 and copy single skill folders if one is approved.
```

## Captured text

> Filed on 22 Nov 2026 from Ishan's screenshots (an Instagram reel and X posts listing design resources), asked for the Unravel Beauty Secrets website v2 and its future brand film. Instagram and X were not opened (they refuse automated readers); everything was checked from the names. Read README, design-md and extract-design-md SKILL.md. Scripts present but not run: fetch-stitch.sh, download-stitch-asset.sh, verify-setup.sh, upload_to_stitch.py, extract_inline_html.ts.
