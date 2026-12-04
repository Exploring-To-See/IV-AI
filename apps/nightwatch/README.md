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
- `lib/seo.tsx`: JSON-LD. `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`.
- `lib/og.tsx`: one share-card renderer; each shareable route has an `opengraph-image.tsx` next to its page.
- `components/store.tsx`: viewer state (sign-in, follows, saved, channels); localStorage for now.
- `app/@modal/(.)event/[slug]`: intercepted route that opens the event sheet.
- Design tokens are in `app/globals.css` (`@theme`). Fonts: Archivo (width axis), Geist, Geist Mono.

## Design rules

- Dark only. Strobe yellow means "tonight", never decoration. UV is brand and follow. Ember means sold out or an alert.
- Posters lead. When a listing has no art, `Poster` draws a typographic flyer.
- Always show the cover charge, entry rules, source and last-checked time. Never invent a value: show "Not announced".
- Mobile first: bottom tabs, sheets, sticky filters, swipeable rails.

## Design review (3 Dec 2026)

One pass with the repo's `impeccable` checklist (quality floor, polish, audit), checked by script at 360 px and on desktop:
- Removed small labels above headings; the counts now sit in the sentence under each heading.
- Replaced the big-number stats block on city pages with one sentence.
- Replaced ✦ and → text glyphs with Lucide icons.
- Turned the three identical partner cards into one statement with a list of links.
- Tap targets are now 40 px or more on phone: chips, save, follow and header buttons.
- Genres with no nights get a dashed outline instead of being faded out.
- Reduced motion now stops movement but keeps fades.
- Scrollbar, caret and checkbox colours come from the palette.
- The event sheet poster drops its lettering, since the title is set right below it.
- The city feed is one continuous poster wall with a date tile for each night, sized to fit at every width.

Result: no sideways scrolling and no console errors on 13 views; every control has a name; one main heading per page. Still under 40 px: inline text links and footer links, which are spaced apart.

## Design links learned (3 Dec 2026)

The 18 design links went through `link-learn` into the library (and the library web app). Applied here:
- **Share image for every event** (`app/event/[slug]/opengraph-image.tsx`), from posts.design's teaser and OG examples. Poster colours, title in Archivo extra-condensed black, date and venue in Geist Mono (static fonts in `assets/fonts/`, OFL).
- **Tilting posters** on the city feed's featured night and the full event page: beUI's `TiltCard` (MIT, vetted, copied from a pinned commit into `components/vendor/beui/`). Mouse and trackpad only; off on touch and with reduced motion.

- **Second showcase pass:** the header bell swings with a lagging clapper and strobe ring waves when there is something unread (beUI's notification bell); follow buttons morph plus into a tick (beUI's follow glyph) and press in on tap.
- **Ticket flow on phone:** the poster is shorter on phone (5:4) so the title shows on the first screen, and a bar above the tabs keeps the price and a Tickets button in reach until the tickets section scrolls in.
- `/search` now has a screen-reader heading (it had none).

Waiting: landddding.com and the 2 X posts (need Ishan's browser); Motionin's cursor spotlight (paid).
