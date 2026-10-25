# Hypit: agent video production and reference-video cloning

| Field | Value |
|---|---|
| id | skill-hypit |
| url | https://github.com/hypit-ai/hypit |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Skill + CLI (@hypit/hypit, Node 22.15+) that lets Claude Code direct and produce videos: watch a reference video and rebuild it as an editable, word-anchored workflow (footage, captions, B-roll, effects, motion graphics), or start from a brief or template. Captions, motion graphics and code-rendered visuals compile without any model; generated images, video and voice go through providers you connect (HypiHub, HiAPI, Pollo, your own API or local models). |
| useWhen | Ishan wants a format cloned from a top-performing reel or Short (keep the method, not the material), or a talking-head / A-roll edit with captions and B-roll anchored to the words. For brand templates we already own, HyperFrames stays first. |
| compare | Overlaps HyperFrames (our motion-graphics engine) on captions and motion; adds reference-video cloning, word-anchored editing and a production loop for generated media. Keep both: HyperFrames for our templates, Hypit for cloning formats and A-roll edits. |
| tags | video, clone, captions, motion-graphics, agent, chai-pe-ai |
| priority | 1 |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/hypit` |
| basis | read-repo |
| confidence | high |
| health | stars: 25600; forks: 2900; lastCommit: 2026-10-23; license: Hypit Open Source License: modified Apache-2.0; own-organisation and client work allowed; no SaaS/multi-tenant, no commercial redistribution; outputs belong to the user; pinned: e26d9142fd8a6f78bf4f3cdb800d6205f4ecca16 |
| overlap | withId: hyperframes-skills; keep: this; reason: Both kept: different jobs (cloning and A-roll edits vs our own templates). |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-25 |
| updatedAt | 2026-10-25 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Overlaps HyperFrames (our motion-graphics engine) on captions and motion; adds reference-video cloning, word-anchored editing and a production loop for generated media. Keep both: HyperFrames for our templates, Hypit for cloning formats and A-roll edits.

## How to use

Skill is in video-kit (plugins/video-kit/skills/hypit), wired to video-editor and motion-designer. On first use the skill checks for the CLI; install it with `npm install --global @hypit/hypit` only after Ishan's yes on connecting any model provider (paid). Feed it the reference, the script and our brand tokens; render without generation models first.

## Install and setup

```
Skill: node scripts/skills-sync.mjs --only hypit (pinned e26d914). CLI: npm install --global @hypit/hypit (Node 22.15+).
```

## Captured text

> Vetted 25 Oct 2026 at the pinned commit: read SKILL.md, references/environment and LICENSE; no scripts run; no telemetry libraries or npm install hooks found. README promotes paid model hubs with referral links and a Google Drive 'free avatars' folder: ignore those. Licence clause 1b: never bundle Hypit in a paid or public IV-AI build. Ishan asked to check it on 25 Oct while the AI-channel research ran.
