# Nightwatch logo: ChatGPT prompts

Ishan's picks (5 Dec, mark lab https://claude.ai/artifact/A9avNeHJ1dRe4SwE2oVWey): **M4 the watcher** eye, **W4 extended caps** wordmark, **G1 midnight blue** ground, **B1 ticket stub** buttons. Paste into one new ChatGPT chat, in order.

---

## Message 1: explore

```
You are a senior identity designer for music and nightlife brands. Design the logo for NIGHTWATCH, India's nightlife guide web app (club nights, DJ sets, festivals and artist tours in 8 cities; people find tonight's night and book their way in).

DECIDED ALREADY
- Symbol: "The Watcher": one eye whose iris is a vinyl record. It will be animated in code: it blinks, follows the pointer, winks when you follow an artist, and the record spins faster when you book. So the drawing must be simple, flat and geometric: an almond eye outline, a record iris with a few grooves and a centre label, a small highlight. Optional: short light rays above it like stage beams or lashes.
- Wordmark: NIGHTWATCH in heavy EXTENDED capitals (think Unbounded ExtraBold, Archivo Expanded Black, or Monument Extended style; must be a free Google Font or drawn custom).
- Colours: ground Midnight #0E1430, ink Paper #F4F0E7, signal Orange #FF5938, warm Gold #FFC387. One accent per lockup.
- Research: the strongest club marks (Boiler Room, NTS, Rinse, Ministry of Sound) are one heavy typeface plus one simple shape that can live alone as the app icon; circles read as records; colour is strict; no gradients, no ornament, no tagline in the logo.

DELIVER NOW
One board image, 8 numbered logo explorations on #0E1430, each showing: the eye mark alone, and the horizontal lockup (mark + NIGHTWATCH). Vary: eye shape (almond, round, half-closed lid), record detail (grooves, label, spindle), rays or no rays, mark inside a circle or square badge or free, mark position (before the name, replacing the A or the O-shaped part of a letter, above the name), weight of outline. Number them 1 to 8 and add one line on each.
```

## Message 2: refine the chosen one

Replace `N` with the number Ishan picks.

```
Go with option N. Build the full logo system:
1. Primary horizontal lockup, stacked lockup, mark alone, and a 1:1 app icon (1024 px) and favicon (32 px) version.
2. Colour versions: on Midnight, on Paper #F4F0E7, single-colour white, single-colour black.
3. Clear space and minimum size rules.
4. The eye's animation states as a storyboard: idle (slow blink every 3 to 5 s), watching (iris follows the pointer), wink (on Follow), fast spin + small sparkle (on Book), sleepy half-lid (sold out). Keep shapes identical across states so it can be coded.
5. Give me every logo version as a clean SVG file to download (flat shapes, no embedded images, no text elements: convert type to outlines, viewBox set, colours as fills). Also a PNG board of the whole system.
```

## Message 3: brand book v2

```
Now update the NIGHTWATCH brand book with these decisions and give me the PDF:
- Logo system from above.
- Ground Midnight #0E1430 everywhere the old black was; surfaces one step lighter (#171C3D), lines #2A2F55.
- Buttons "ticket stub": Book is an orange #FF5938 ticket with half-circle notches on both short sides, a dashed perforation and the price on the stub ("BOOK | Rs 999"). Follow is an outline pill that fills Paper when on ("+ Follow" to "✓ Following"). Tags are small dashed-outline labels; "Tonight" has a pulsing orange dot.
- Type: wordmark extended caps; posters Barlow Condensed ExtraBold; text DM Sans.
- Keep Direction A's layout (poster-first: one poster fills the deck, swipe for the next night, bottom tabs Tonight, Explore, Search, Following), but fewer words per screen.
- Show Home, City tonight, Event (with the Book ticket), Artist (with Follow) on phone, and Home on desktop.
```

## Send back

All SVG files, the PNG boards and the brand book PDF. Attach them in the IV-AI session, or drop them in `research/nightwatch/gpt-design/<date>/`. Say which option number you picked.
