# Nightwatch backlog

The build loop takes the top open job each run (`LOOP.md`). One job per run, done end to end: build, test, check live, log. Mark `[x]` with the date and PR. Ishan can reorder by editing this file.

**Since 6 Dec 2026 the backend, accounts and data belong to Ishan's engineer** (handover: https://claude.ai/artifact/L1FAV4E3MEn5QodLekPL1J). Items marked **(engineer)** are not for the loop: it works on frontend, brand, audits and growth only, and never edits `lib/ingest/`, `lib/api.ts`, `db/`, `app/api/` or `.github/workflows/` unless Ishan asks.

## Now: foundations
- [x] 6 Dec: plan, backlog, loop, questions, partner emails, setup steps
- [x] 6 Dec: database schema `apps/nightwatch/db/schema.sql`
- [x] 6 Dec: ingest core with tests (normalise, JSON-LD, dedupe, diff, lifecycle) in `apps/nightwatch/lib/ingest/`
- [x] 6 Dec: source registry seeded from research (`lib/data/sources.ts`)
- [x] 6 Dec: admin view `/admin` (sources by city, kind and status; add link; weekly vetting list), locked by `ADMIN_PASSWORD`
- [x] 6 Dec: ingest endpoint `/api/cron/ingest` + GitHub Actions schedule at 12 PM and 12 AM IST
- [x] 6 Dec: sign-up consent: separate unticked promo tick with a perk, itemised notice
- [ ] **(engineer)** Database wiring (after the wordmark): `lib/db.ts` (Neon serverless), `lib/api.ts` reads the DB when `DATABASE_URL` is set, sample data otherwise; migration script
- [ ] **(engineer)** Admin writes: add/approve/pause sources and review queue actions saved to the DB
- [ ] **(engineer)** Instagram adapter live test once the Meta token exists (Business Discovery), then Claude extraction with the review queue
- [x] 6 Dec: wordmark board (`research/nightwatch/brand/wordmark-board.html`); Ishan picked **C**
- [ ] Apply wordmark C site-wide: Syne ExtraBold lowercase "nightwatch" with the live eye as the dot on the i (header, share images, icons, `brand/logo.cjs` + `node brand/build.cjs`, Syne is OFL: keep its licence in `brand/`)
- [ ] Eye v2 lab: 3 directions for a wow, interactive watcher that can become the AI character (WebGL or canvas, reacts to time of night, scroll, the music genre, Book and Follow)

## Next: launch Kolkata
- [ ] **(engineer)** Real OTP: WhatsApp authentication template (Meta Cloud API), SMS fallback later; sessions; consent records table
- [ ] **(engineer)** Follows, saves and alert settings in the DB (`components/store.tsx` swaps localStorage for `/me/*`)
- [ ] PWA: manifest, install prompt on Android, Add to Home Screen guide on iPhone, service worker, web push for followed venues and promoters
- [ ] Booking rules: ticket link when a platform lists it, else organiser's Instagram post, else DM; claimed organisers' own Book
- [ ] **(engineer)** Organiser claim flow and submissions into the review queue
- [ ] Privacy policy, terms, grievance officer, 18+ notice, consent log export
- [ ] **(engineer)** Analytics: Book clicks, follows, opt-in rate (PostHog or Vercel Analytics)
- [ ] **(engineer)** Image re-hosting (R2) only with the organiser's OK; otherwise show the post link
- [ ] Kolkata data QA: every night this weekend checked against the venue's own post
- [ ] Weekly source vetting digest for Ishan (Monday), with MCQ decisions

## Later
- [ ] **(engineer)** AllEvents official API adapter (needs their key)
- [ ] **(engineer)** Partner feed adapters as deals land (District, SortMyScene, HighApe, Skillbox)
- [ ] Featured listings: pricing page, payments (Razorpay), invoices with GST
- [ ] **(engineer)** WhatsApp marketing to opted-in users, frequency caps, STOP handling
- [ ] Atlas: live layer (tonight's crowd pulse from Book clicks), deck.gl columns
- [ ] Next cities: Mumbai, Bengaluru, Delhi NCR, Goa, Pune, Hyderabad, Chennai, then Chandigarh, Jaipur
- [ ] The eye as an AI guide ("what's good tonight near me?")
