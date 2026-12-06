# Live listings until the backend exists

Since 6 Dec 2026 the web app shows real nights from `apps/nightwatch/data/live/events.json`. A city with live rows shows only real nights; other cities keep the sample data, each night marked "Sample".

## How a refresh works
1. Ishan runs the ChatGPT prompt below (it already does Kolkata) and saves the answer as a `.json` file.
2. He gives the file to any Claude session: "add these live listings".
3. Claude runs `npm run live:add -- <file>` in `apps/nightwatch`, checks the output, builds, and ships it.

`live:add` keeps it honest:
- It drops rows with no source link, no city or a bad date, and lists them.
- It drops nights already over (a night runs 6 AM to 6 AM IST).
- Each file names its run in `generatedBy` ("chatgpt", "highape"). A new file replaces only its own run's rows for its cities. The same night found by two runs shows once, with both sources.

Fields the web app can't verify stay empty and show as "Not announced" or "(tbc)". Nothing is filled with a guess. We link to posters and never copy them.

## Runs so far
- 6 Dec, HighApe (Claude): 193 nights, Bengaluru, Goa, Hyderabad, Mumbai.
- 6 Dec, ChatGPT (Ishan): two files, 40 rows, all 8 cities, from District and BookMyShow pages; 36 new nights after merging duplicates (same link and date). Artwork URLs were left out: rights unclear, we link to the listing instead. Claude did not reopen District or BookMyShow pages (their terms ban automated reading), so these rows carry ChatGPT's check time.
- ChatGPT's "handoff" format (city names, `time`, `price` text, `ticketUrl`, `lastChecked`) is converted with `python3 scripts/live-handoff.py <handoff.json> [run.json] > out.json` before `live:add`; source notes in its descriptions are dropped, not shown.

## Sources Claude may read itself
- **HighApe** (Bengaluru, Mumbai, Goa, Hyderabad): no scraping clause in its terms, robots allows crawling, one page a second. HighApe sends Kolkata, Delhi and Chennai to its Bengaluru page, and its Pune page lists no events.
- Not District, Swiggy Scenes, AllEvents, thumpN (their terms ban it), BookMyShow or SortMyScene (they block bots), or Instagram (official API only). Ishan's ChatGPT run covers those cities from what he can see.

## The ChatGPT prompt (paste as is; change the date and cities)

```text
You are the data desk for Nightwatch, an India nightlife guide. Today is <DATE, e.g. 6 Dec 2026>.
Find nightlife events in <CITIES: Kolkata, Delhi NCR, Pune, Chennai> from tonight through the next 14 nights:
club nights, DJ nights, raves, gigs and concerts at bars, clubs and venues. Not workshops, treks, tours,
comedy, quizzes, screenings or daytime activities.

Rules:
- Every event must come from a page you actually opened: the venue's or organiser's own post or site,
  or a ticket page. Put that link in sourceUrl. No link, no row.
- Never invent or guess. If a field isn't stated on the source, use null. Do not assume a start time.
- Dates are the night the event starts, as YYYY-MM-DD. Times are 24-hour India time ("21:30").
- Prices are the lowest listed price in rupees as a number; 0 if free; null if not shown.
- One row per night. A weekly night that runs on 3 dates is 3 rows.
- Don't copy posters or long descriptions. One short line of your own words at most.

Reply with ONLY this JSON, no other text:
{
  "generatedAt": "<now, ISO with +05:30>",
  "generatedBy": "chatgpt",
  "events": [
    {
      "title": "Event name as listed",
      "city": "kolkata | delhi-ncr | pune | chennai | mumbai | bengaluru | goa | hyderabad",
      "date": "2026-12-06",
      "startTime": "21:00 or null",
      "endTime": "01:00 or null",
      "venue": "Venue name",
      "area": "Neighbourhood or null",
      "artists": ["DJ name", "..."],
      "promoter": "Organiser name or null",
      "genres": ["techno", "house", "bollywood", "bollywood-techno", "hip-hop", "commercial", "live", "melodic", "trance"],
      "priceFrom": 999,
      "status": "on-sale | few-left | sold-out | announced | postponed | cancelled | null",
      "bookingUrl": "ticket page or the organiser's post, or null",
      "bookingSeller": "District | BookMyShow | SortMyScene | Skillbox | HighApe | Instagram | ... or null",
      "instagram": "@organiser_or_venue_handle or null",
      "sourceUrl": "the page you read this on",
      "sourceName": "e.g. @venuehandle or District",
      "checkedAt": "<when you read it, ISO with +05:30>",
      "description": "one short line or null",
      "minAge": null, "entryPolicy": null, "cover": null, "dressCode": null
    }
  ]
}
```

## Ends when
The engineer's database and twice-daily ingest go live (`BACKLOG.md`). Then this file and `data/live/` retire.
