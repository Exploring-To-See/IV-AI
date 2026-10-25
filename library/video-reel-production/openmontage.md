# OpenMontage: agentic video production pipelines

| Field | Value |
|---|---|
| id | openmontage |
| url | https://github.com/calesthio/OpenMontage |
| kind | repo |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | AGPL-3.0 agentic video production system run from a coding agent: 13 pipeline definitions (animated-explainer, animation, avatar-spokesperson, character-animation, cinematic, clip-factory, documentary-montage, hybrid, localization-dub, podcast-repurpose, screen-demo, talking-head, framework-smoke), a director skill per stage, Piper TTS, free stock (Pexels, Pixabay, Unsplash keys), Remotion or HyperFrames, FFmpeg, multi-point self-review. |
| useWhen | Benchmarking IV-AI’s pipeline against a full open one, or borrowing ideas: approval gates, budget caps, post-render self-review, free stock sourcing, and its character-animation pipeline (how it keeps a character consistent) if Ishan picks a faceless cartoon channel. |
| compare | Broader than Gated production workflow (Unravel): same approval-before-spend idea plus budget caps and auto QA. Uses the same renderers as HyperFrames skills and Remotion official skills. Awesome Claude Video Skills indexes options; this is one full system. |
| tags | video, pipeline, remotion, hyperframes, agent, agpl |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-25; lastCommit: 2026-10-23; license: AGPL-3.0; pinned: e01dbf4 (read only) |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-25 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Broader than Gated production workflow (Unravel): same approval-before-spend idea plus budget caps and auto QA. Uses the same renderers as HyperFrames skills and Remotion official skills. Awesome Claude Video Skills indexes options; this is one full system.

## How to use

Read only. 1. Read README, AGENT_GUIDE.md and skills/INDEX.md. 2. Study skills/meta (checkpoint-protocol, reviewer) and the pipeline director skills. 3. Copy ideas, not code, since AGPL-3.0 obliges sharing source of derived work.

## Install and setup

```
git clone https://github.com/calesthio/OpenMontage.git
cd OpenMontage
make setup
# Needs Python 3.10+, FFmpeg, Node.js 18+. API keys in .env are optional (FAL_KEY, PEXELS_API_KEY, ELEVENLABS_API_KEY, HEYGEN_API_KEY and others).
```

## Captured text

> Reference for the producer and video editor roles and for a Benchmarker run (its stack vs IV-AI's on one brief). autoae.online lists it as AGPL-3.0, which matters before reusing any code; read only. 25 Oct 2026 re-check (Ishan asked "do we need OpenMontage?"): not installed. Answer: no as a pipeline (AGPL would oblige open-sourcing anything built on its code, and it duplicates /team + HyperFrames + Hypit; its best demos use paid models). Yes as a read-only idea source.
