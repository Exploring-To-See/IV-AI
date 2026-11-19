# Mailflare (self-hosted workspace)

| Field | Value |
|---|---|
| id | mailflare |
| url | https://github.com/hieunc229/mailflare |
| kind | repo |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Self-hosted Google Workspace alternative: custom-domain email, calendar, drive, booking and built-in AI agents (with MCP). Deploys to Cloudflare Workers (D1, R2, Queues) with one button or as a single Docker container; a paid hosted cloud runs it for you. |
| useWhen | A business or production needs its own email, calendar and booking on a custom domain without Google Workspace, or you need the reference pattern for selling software as one-click self-host plus a paid cloud. |
| compare | Nothing else in the library does self-hosted mail and calendar. Its hosting model is the one IV-AI Office copies (apps/office/docs/DEPLOY.md). AGPL-3.0: never copy its code into anything sold. |
| tags | self-host, email, cloudflare, docker, business |
| priority | 0 |
| kit | — |
| repoPaths | `apps/office/docs/DEPLOY.md` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-19; stars: 7281; lastCommit: 2026-11-19; license: AGPL-3.0; pinned: cec33ee |
| overlap | — |
| origin | ishan |
| addedBy | ishan |
| addedAt | 2026-11-19 |
| updatedAt | 2026-11-19 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Nothing else in the library does self-hosted mail and calendar. Its hosting model is the one IV-AI Office copies (apps/office/docs/DEPLOY.md). AGPL-3.0: never copy its code into anything sold.

## How to use

Deploy per its README (Deploy to Cloudflare button, or docker compose with .env.docker); open /setup to create the admin, connect a domain. For product design, copy the pattern only: one deployment per customer, a paste-to-agent install prompt, a paid cloud on top.

## Install and setup

```
Cloudflare: Deploy button in the README (needs a scoped CF_TOKEN). Docker: cp .env.docker.example .env.docker && docker compose up -d --build
```
