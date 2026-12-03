# Nightwatch (frontend, phase 1)

Every night out in India: club nights, DJ sets, festivals and artist tours, from ticket sites, venue and promoter Instagram pages, and listings. Search, follow, book.

**Status:** frontend preview. All listings are invented sample data (`lib/data/`). The backend brief is in [BACKEND.md](BACKEND.md).

## Run it (PowerShell)

```powershell
cd apps/nightwatch
npm install
npm run dev        # http://localhost:3000
npm run build; npm run start   # production check
```

## Views

| Route | What it is |
|---|---|
| `/` | All India: city picker, featured, tonight everywhere, tours, festivals, seasonal guides |
| `/[city]`, `/[city]/[genre]` | City feed grouped by night. Filters: date, no cover, area, genre (with counts) |
| `/event/[slug]` | Full event page. From a feed it opens as a bottom sheet (phone) or side panel (desktop) |
| `/artist`, `/venue`, `/promoter/[slug]` | Profiles with follow buttons and upcoming nights |
| `/tours`, `/tours/[slug]` | Who's touring India: city-by-artist grid, alerts per tour |
| `/festivals`, `/festivals/[slug]` | Festival guide |
| `/nights/[hub]` | Seasonal guides (NYE, Goa in December, Christmas weekend) |
| `/search` | Events, artists, venues and promoters |
| `/following` | Alerts, follows, saved nights, alert channels (phone OTP sign-in) |
| `/partners`, `/about` | Lead forms (list, claim, featured, ticketing, brands) and how we source listings |

## Code map

- `lib/types.ts`: the data contract. `lib/api.ts` is the only data entry point (swap for real API calls).
- `lib/time.ts`: IST and "night runs 6 AM to 6 AM" rules.
- `lib/seo.tsx`: JSON-LD. `app/sitemap.ts`, `app/robots.ts`.
- `components/store.tsx`: viewer state (sign-in, follows, saved, channels); localStorage for now.
- `app/@modal/(.)event/[slug]`: intercepted route that opens the event sheet.
- Design tokens are in `app/globals.css` (`@theme`). Fonts: Archivo (width axis), Geist, Geist Mono.

## Design rules

- Dark only. Strobe yellow means "tonight", never decoration. UV is brand and follow. Ember means sold out or an alert.
- Posters lead. When a listing has no art, `Poster` draws a typographic flyer.
- Always show the cover charge, entry rules, source and last-checked time. Never invent a value: show "Not announced".
- Mobile first: bottom tabs, sheets, sticky filters, swipeable rails.
