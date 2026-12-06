# Nightwatch: where we are and the road to launch

Updated 6 Dec 2026. Owner: Ishan. Built and run by the Nightwatch build loop (`LOOP.md`), twice a day.

## Decisions so far (Ishan)
- Web app, not a native app. Live: https://nightwatch-rouge.vercel.app (Vercel, `main`, root `apps/nightwatch`).
- Launch **one city first: Kolkata**, then add a city every 2-3 weeks (8 planned: Mumbai, Delhi NCR, Bengaluru, Goa, Pune, Hyderabad, Kolkata, Chennai; candidates for 9 and 10: Chandigarh tri-city, Jaipur).
- Data refresh **twice a day, 12 PM and 12 AM IST**.
- Sources come in three kinds: **ticket platforms, venues, promoters**. AI vets new sources, Ishan decides weekly.
- Ticket platforms: **partner first**. No crawling against a site's terms (`research/nightwatch/data/SOURCES-ACCESS.md`). Launch on Instagram (official Meta API), organiser submissions, AllEvents' official API and links the team adds in admin.
- Sign-up is phone OTP only. Promo messages are a **separate tick, nudged with a perk**, not compulsory (DPDP Act s.6; `research/nightwatch/data/LAW-AND-COSTS.md`).
- Accounts approved: Neon Postgres (free), Meta developer app + Nightwatch Instagram business account, Claude API for reading posters, Vercel Pro at launch.
- The loop may merge its own work when build, tests and live checks pass.
- Backend, accounts and data are handled by Ishan's engineer; he and Ishan decide together. Handover: https://claude.ai/artifact/L1FAV4E3MEn5QodLekPL1J. The build loop does frontend, brand, audits and growth only.
- Until the backend exists, real nights come from `data/live/events.json`: Claude reads HighApe (allowed), Ishan's ChatGPT run covers the rest (`LIVE.md`). Sample nights are marked "Sample" (6 Dec).
- Wordmark: **C**, lowercase Syne with the live eye as the dot on the i (6 Dec).
- The eye gets a v2 with a real wow factor, built to become an AI guide character later.

## Status (6 Dec 2026)
| Area | Done | Left |
|---|---|---|
| Frontend | 14 views, 8 cities, poster look, swipe deck, Explore tiles, Atlas search, Book sheet, follow/save, SEO, share images | Wordmark choice, eye v2, PWA install + push, real images |
| Data | Real nights in all 8 cities (229 on 6 Dec: HighApe + Ishan's ChatGPT run); tours, festivals and profiles still sample, labelled. Data contract (`lib/types.ts`), backend brief (`BACKEND.md`) | Database, source registry, ingest pipeline, review queue, admin |
| Sources | Research done; 89 starter venues/promoters (79 verified) | Ishan's missing Kolkata handles, partner emails sent, Meta app |
| Accounts | none | Neon, Meta app + IG business, Claude API key, Vercel Pro, domain |
| Users | OTP dialog (UI only) | Real OTP (WhatsApp auth template), sessions, consent records, follows in DB |
| Alerts | Channel switches (UI) | Web push (Android works in browser; iPhone needs Add to Home Screen), WhatsApp utility + opted-in marketing |
| Legal | none | Privacy policy, terms, grievance officer, consent log, age 18+/21+ notice |
| Business | Partner page with lead forms | Pricing for featured listings, partner outreach, launch plan for Kolkata |

**Launch readiness: about 35%.** The look is done; the data engine and accounts are the critical path.

## Road to the Kolkata launch
1. **Foundations (this week):** database schema, source registry, admin (add link, vet, review queue), ingest pipeline with tests, twice-daily schedule, consent flow. Runs on sample data until keys exist.
2. **Accounts (Ishan, about 1 hour):** Neon, Meta app + Instagram business account, Claude API key, then set env vars on Vercel. Steps in `SETUP.md`.
3. **First real data:** Kolkata venues and promoters via Instagram Business Discovery, extracted into events, every new event through the review queue for the first 2 weeks.
4. **Partners:** send the emails in `PARTNERS.md` (District, SortMyScene, HighApe, Skillbox, Swiggy Scenes, BookMyShow, AllEvents). Book buttons go to the ticket page; Instagram-only nights go to the organiser's post; claimed organisers get their own Book.
5. **Trust and law:** privacy policy, terms, grievance contact, consent log, 18+ notice.
6. **Soft launch in Kolkata:** 50-100 friends and promoters, fix what breaks, then public.

## How Nightwatch makes money (phase 2, hooks already in the UI)
Featured listings for venues and promoters · paid marketing messages to opted-in users · ticket affiliate commission (AllEvents, partner deals) · later first-party tickets and tables. First goal is trust: every good night in Kolkata, correct, before anything is sold.

## Numbers we will watch
Events listed per city per week · share of events confirmed by 2 sources · Book clicks (the main metric) · follows · promo opt-in rate · organisers claimed.
