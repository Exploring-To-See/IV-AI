# Monsoon Pickle League registration and console

| Field | Value |
|---|---|
| id | pickleball-tournament-repo |
| url | https://github.com/rg6830303/Pickleball-Tournament |
| kind | repo |
| bucket | Event and sports tech (`event-sports-tech`) |
| status | active |
| summary | One repo, one Vercel project, two domains: a public registration site and a login-protected organiser console, plain HTML/CSS/JS on Supabase, routed by host-based rewrites in vercel.json. |
| useWhen | Building a registration site with UPI payment screenshots, jersey preview and an admin console for any tournament. |
| compare | Simpler static stack than Sprint Society; best for one-off events. |
| tags | pickleball, registration, supabase, vercel, event |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | — |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Simpler static stack than Sprint Society; best for one-off events.

## How to use

Copy vercel.json's host-based rewrites to serve two apps from one repo. Config lives in site/js/config.js and admin/js/config.js.
