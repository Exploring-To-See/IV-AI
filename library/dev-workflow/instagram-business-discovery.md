# Instagram Business Discovery API: read public business accounts officially

| Field | Value |
|---|---|
| id | instagram-business-discovery |
| url | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery |
| kind | connector |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Meta Graph API field that lets our own Instagram professional account read another Business/Creator account's public posts (caption, permalink, timestamp, media_url). Standard Access is enough when only our account uses the app. Personal accounts are not readable; scraping Instagram is banned. |
| useWhen | A product needs posts from venues, promoters or brands on Instagram without scraping. |
| compare | Only official route; oEmbed is display-only. Research: research/nightwatch/data/SOURCES-ACCESS.md |
| tags | instagram, api, data, nightwatch |
| priority | 0 |
| kit | — |
| repoPaths | `apps/nightwatch/lib/ingest/instagram.ts` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | claude |
| addedBy | nightwatch-data |
| addedAt | 2026-12-06 |
| updatedAt | 2026-12-06 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Only official route; oEmbed is display-only. Research: research/nightwatch/data/SOURCES-ACCESS.md

## How to use

Facebook Login setup with a linked Page (or Unified Login with a business portfolio); token with instagram_basic, pages_read_engagement, instagram_manage_insights. GET /{our-ig-id}?fields=business_discovery.username(handle){media{caption,permalink,timestamp}}. Code: apps/nightwatch/lib/ingest/instagram.ts.
