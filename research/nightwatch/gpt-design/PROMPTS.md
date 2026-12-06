# Nightwatch redesign: ChatGPT prompts

Harness step: `ops/gpt-design.md`. Paste each message into **one** ChatGPT chat, in order. Wait for each answer before the next.

---

## Message 1: brief and Direction A

```
You are a senior brand and web designer for music and nightlife brands. Design a premium web app called NIGHTWATCH.

WHAT IT IS
India's nightlife guide: club nights, DJ sets, festivals and artist tours in Mumbai, Delhi NCR, Bengaluru, Goa, Pune, Hyderabad, Kolkata and Chennai. People open it to answer one question: "What's on tonight, and how do I get in?" They follow artists, venues and tours to get alerts, and tap through to book.

WHAT'S WRONG TODAY
It reads like a document: too much text, too much scrolling, too many explanations. A first-time visitor can't tell what it is in 3 seconds. Fix that.

RULES FOR EVERY SCREEN
- One screen, one idea. Understood in 3 seconds without reading.
- Posters and artists do the talking. Max 3 short words per card label.
- Details hide behind a tap (sheets, tabs, expanding panels), never on the page by default.
- Feels like a premium entertainment brand, not a template or a dashboard.
- Phone first (390 x 844), then desktop (1440 x 900).
- Fonts must be free to use on the web (Google Fonts). No logos of other brands.

VIEWS (keep these, rethink the layout)
1. Home: pick a city, see tonight at a glance
2. City tonight: tonight / this weekend / genres
3. Event: poster, line-up, date, venue, price, entry rules, Book button
4. Artist: photo, genres, upcoming nights, Follow
5. Tours: artist tours with city stops
6. Search
7. Following and alerts

SAMPLE CONTENT (use these names)
Events: Warehouse Ritual 04, Bolly Techno Night, Sunday Sundowner, Cypher Vol. 9, Afters at the Mill. Tour: Kaal Bhairav Sound: India Tour. Genres: Techno, House, Melodic, Bolly-tech, Hip-hop. Prices like Rs 999, Rs 1,500.

DIRECTION A: "POSTER-FIRST"
Opens on a full-screen stack of tonight's posters for your city. Swipe or tap. Huge type, three words per card, book in two taps. Everything else lives behind bottom tabs: Tonight, Explore, Search, Following. Spirit of the best ticketing web apps for gig-goers, but its own look.

DELIVER FOR DIRECTION A, NOW
1. A one-page brand board image: logo wordmark, colour palette with hex codes, 2 fonts with names, poster style, button and card style, motion notes.
2. Phone mockup images (390 x 844) of: Home, City tonight, Event, Artist.
3. One desktop mockup image (1440 x 900) of Home.
4. Under the images, a short spec: hex colours, font names and sizes, spacing scale, corner radius, and how each tap or swipe animates.
```

## Message 2: Direction B

```
Now DIRECTION B: "CINEMATIC"
Opens on a dark, full-bleed moving hero (looping DJ or crowd video still, grain, light leaks) with the city's biggest night and one Book button. Loud display type, artists front and centre, sections reveal on scroll like a film title sequence, but still one idea per screen and no walls of text. Spirit of underground music broadcasters, but its own look.

Same rules, views and sample content as Direction A. Deliver the same 4 things: brand board, 4 phone mockups, 1 desktop Home, short spec.
```

## Message 3: the code

```
Now build each direction's Home view as a working prototype I can open in a browser.
- One file per direction: nightwatch-A.html and nightwatch-B.html.
- Plain HTML, CSS and a little JavaScript, everything in the one file. Google Fonts allowed. No other libraries.
- Responsive: phone first, works at 390 px and 1440 px wide.
- Include the real interactions: swipe or tap through posters (A), scroll reveals (B), city picker, bottom tabs, a Book sheet that slides up.
- Use CSS custom properties for every colour, font and spacing value at the top of the file.
- Placeholder images: CSS gradients or inline SVG, no external image links.
Give me both files to download.
```

## Message 4: brand book

```
Last: turn both directions into one brand book PDF, 8 to 12 pages: cover, the idea in one line, logo and wordmark rules, colour, type, poster system, cards and buttons, motion, do and don't, and the 4 phone screens per direction. Give me the PDF to download.
```

---

## What to send back

Download everything ChatGPT made and send it to Claude in the IV-AI session (attach in chat), or drop it in `research/nightwatch/gpt-design/<date>/`:

- `A-board.png`, `A-home.png`, `A-city.png`, `A-event.png`, `A-artist.png`, `A-desktop.png` (and the same with `B-`)
- `nightwatch-A.html`, `nightwatch-B.html`
- the brand book PDF
- the text specs (copy and paste them into a note)

Then tell Claude which direction you pick, or "mix": e.g. "A's home, B's event view".
