# Nightwatch backend brief (for the engineer)

The frontend is done and runs on sample data. Your job is to make `lib/api.ts` return real data with the **same types** (`lib/types.ts`). No component should need to change.

## 1. Recommended stack

| Piece | Choice | Why |
|---|---|---|
| Web | This Next.js 16 app on Vercel (or Cloudflare via OpenNext) | City, genre, artist and event pages render on the server for SEO |
| Database | Postgres (Neon or Supabase) + Drizzle ORM | Relational data, full-text search, `pg_trgm` for fuzzy dedupe |
| Jobs | Trigger.dev or Inngest (cron + queues) | Crawls, retries, rate limits, alert fan-out |
| Crawling | Playwright for JS-heavy sites, plain fetch elsewhere | Ticket sites render client-side |
| Extraction | Claude (structured output) on page text, captions and poster images | Turns messy listings and flyers into `NightEvent` |
| Images | Re-host on our own CDN (`cdn.nightwatch.in`, R2/S3) | Don't hotlink; add the host in `next.config.ts` |
| Auth | Phone OTP via MSG91 or Twilio Verify (DLT-registered sender for India) | The UI is already built (`components/auth-dialog.tsx`) |
| Alerts | WhatsApp Cloud API (approved templates, opt-in stored) + Web Push (VAPID) + email (Resend) | The channel switches already exist on `/following` |
| Analytics | PostHog | Funnels: city → event → booking click |

## 2. Sources and how to read them

- **Ticket sites:** District, BookMyShow, SortMyScene, Skillbox, HighApe, Swiggy Scenes, Townscript, Allevents (discovery only). Read the city/category listing pages, then each event page. Respect robots.txt and rate limits. Prefer affiliate or partner feeds where they exist, and check each site's terms before you crawl it.
- **Instagram:** use the **Instagram Graph API (Business Discovery)** from our own business account to read public Business/Creator profiles' recent media. Never scrape logged-in Instagram. Accounts that are not Business/Creator can only be added through organiser submissions or claims.
- **Organiser submissions:** `/partners#list` and `#claim` post to `POST /leads`. Treat them as a source.
- **Secondary listings** (allevents, city blogs): discovery only. An event seen only there gets `verification: tentative` and the "Dates tentative" badge.

## 3. Registry: which venues, promoters and artists to track

- **Auto-add** every venue, organiser and artist named on any ticket listing or tagged in an ingested post.
- **Tracked** (checked daily): 2+ events in the last 90 days, or claimed, or 1,000+ IG followers.
- **Hot** (every 4 hours, Thu to Sat): has an event in the next 7 days, or is a tour promoter.
- **Dormant** (weekly): nothing posted in 60 days.
- Store `instagram`, `website`, `phone` and `usualEntry`, plus where each value came from.

## 4. Pipeline

`crawl → extract → normalise → dedupe → diff → publish → notify`

- **Extract:** Claude, prompted with `NightEvent` as the JSON schema. Leave unknown fields empty; never guess a price or a time. Keep a confidence score. Anything under the threshold goes to a review queue (a small admin view, phase 1.5).
- **Normalise:** IST times. A night runs 6 AM to 6 AM, so a 2 AM set belongs to the night before (`lib/time.ts` has the rule). Prices in whole rupees. Keep the cover charge separate from the ticket price.
- **Dedupe key:** city + night date + normalised venue + fuzzy title/artist overlap (`pg_trgm` > 0.6). Canonicalise ticket URLs (strip `utm_*`, `fbclid`). Separate tour stops and repeat nights are different events.
- **Diff:** material fields are date, time, venue, lineup, price and status. Write an `EventChange` row only when one of them really changes. A re-check that only updates `lastChecked` is not a change and must not alert anyone.
- **A missing page is not a cancellation.** Mark it cancelled only when a source says so.

## 5. API (mirror of `lib/api.ts`)

```
GET  /events?city&genre&when&area&noCover&q        → NightEvent[]
GET  /events/:slug                                  → NightEvent
GET  /cities, /genres, /genres/counts?city
GET  /artists/:slug, /venues/:slug, /promoters/:slug (+ /events)
GET  /tours, /tours/:slug, /festivals, /festivals/:slug, /hubs/:slug/events
POST /auth/otp {phone} · POST /auth/verify {phone, code} → session cookie
GET  /me/following · POST/DELETE /me/follows {kind, id}
GET  /me/saved · POST/DELETE /me/saved {eventId}
GET  /me/notifications · PATCH /me/channels {whatsapp, push, email, digest}
POST /leads {intent, ...fields}
POST /click {eventId, bookingKind}   ← outbound booking clicks; the main traffic metric
```

The viewer state in `components/store.tsx` uses localStorage today. Swap its persistence for the `/me/*` calls and keep the hook API the same.

## 6. Alerts

- Triggers: a new event from something you follow · a new tour stop · tickets open · few left · a material change to a saved or followed night · the Thursday weekly digest.
- Limits: at most 1 WhatsApp message a day per person (changes to saved nights are exempt). Batch everything else into the digest.
- WhatsApp needs explicit opt-in (the checkbox in the sign-in dialog) and pre-approved templates.

## 7. SEO (already in the frontend)

- URLs: `/[city]`, `/[city]/[genre]`, `/event/[slug]`, `/artist/[slug]`, `/tours/[slug]`, `/festivals/[slug]`, `/nights/[hub]`.
- JSON-LD: `MusicEvent` with `AggregateOffer`, `ItemList`, `BreadcrumbList`, `WebSite` `SearchAction`. Plus `sitemap.xml` and `robots.txt`.
- Done: share images for home, each city, event, artist, tour and festival (`lib/og.tsx`, fonts in `assets/fonts/`), and `/llms.txt` (a plain map of the site for AI search).
- To add: incremental revalidation per city (`revalidateTag('city:mumbai')` after each publish) so share images and `llms.txt` refresh with the data.

## 8. Phase-2 hooks already in the UI (don't build yet)

`featured` flag and badge · "Claim this page" and `claimed` badge · lead forms for featured, ticketing and brands · `TicketTier` (tiers, sold-out phases, table prices) · follower counts per page · outbound click tracking.
