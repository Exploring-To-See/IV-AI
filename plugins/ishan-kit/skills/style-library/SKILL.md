---
name: style-library
description: Ishan's library of short-form video and post styles, each reverse-engineered from a reel he saved - layout, type, colour, captions, motion, audio, the template that builds it, and which of his content categories it suits (BitSense finance education, Unravel beauty brand, Kendu sports and events, Claude/dev and personal-brand content, client marketing). Use when choosing a look for a reel, carousel, episode or ad, when Ishan says "make it look like that reel", when building a new template, or to pick inspirations for a content category.
---

# Style library

Each style is a set of decisions you can reuse, not a creator's look to copy. Reference contact sheets are in IV-AI under `research/reels/<id>/` and `templates/reels/*/reference/`.

## Pick by category

| Category | First choice | Also good | Avoid |
|---|---|---|---|
| **BitSense** (money and Bitcoin education, Hinglish) | S5 Newsroom kinetic | S1 History mini-doc, S8 Diagram explainer, S3 Listicle | S6 (too loud for "education over hype") |
| **Unravel** (beauty brand, gated, real product pixels) | S4 Archival collage (brand story) | S3 Listicle (ingredients, routines), calm motion | Anything with unapproved claims on screen |
| **Kendu / sports and events** (tournaments, auctions, run clubs) | S9 Tool-card list (fixtures, rules, "4 things before matchday") | S3 Listicle, S2 Skit (behind the scenes) | — |
| **Claude, dev and Ishan's personal brand** | S7 Split talking head | S8 Diagram explainer, S9 Tool cards, S2 Skit | — |
| **Client marketing and ads** | S6 Neon mixed media (product reveals) | S4 Collage, S5 Newsroom | — |
| **Carousels (save-worthy)** | S10 Resource carousel | S3 as slides | — |
| **Brahmand thumbnails** (Hindi science, animated cast) | S11 Flat-vector Devanagari word | S13's before/after split | S12 (two channels own it), S13's host face (Brahmand has none) |

## The styles

### S1 History mini-doc (Hex Creatives, DeTi33ICNIC) — template `history-mini-doc`
- **Look:** AI or archive "period photo" plates in a warm sepia grade, slow push-in on every still, grain and vignette; one cyan X-ray flash on the key action; a paper-white year card.
- **Type:** condensed serif italic (Instrument Serif) on solid teal tabs, tilted −3° to +2°, stacking by the subject; one huge emphasis word with no tab.
- **Pace:** 38 cuts in 69 s (1.8 s average), faster in the climax and the montage. Narrator VO, music bed, −14 LUFS.
- **Structure:** cold open on the climax → "that moment is why..." → year card → problem → stakes → question → idea → test → climax → quote → ripple montage → callback loop.

### S2 3D two-hander skit (Can We Build This?, DePGWqgThxq) — template `dialogue-skit`
- **Look:** two stylised 3D characters at a desk at night, bokeh, shot/reverse-shot close-ups, an occasional wide two-shot.
- **Type:** Inter semibold, white, top-centre, whole line at once, max 2 lines, soft shadow.
- **Pace:** 2.4 s average shot; dry dialogue, no music; a silent deadpan beat at the end.

### S3 Listicle build (Let's Design, Dcv4bXgqYLT) — template `listicle-build`
- **Look:** one locked frame on textured off-white paper; title in tall condensed caps (Bebas Neue); numbered list on the left fills in as it is read; an example card swaps on the right.
- **Pace:** about 1.3 s per item, no camera cuts; flat rhythmic VO over a quiet bed.

### S4 Archival mixed-media collage (Kyle McCarthy, DdUeIGQJzOM) — template: build from `history-mini-doc` + collage layers
- **Look:** off-white paper ground; black-and-white public-domain clips as torn-paper cutouts that drift and overlap; hand-drawn doodles (yellow scribble halo, cyan dots, a red sticker nose, little clouds); occasional UI screenshots (a YouTube card) as evidence; the presenter cut in near the end, shot simply.
- **Type:** one huge white heavy sans keyword (Helvetica/Inter Black) over the image per beat; small black words scattered around the frame for the rest of the sentence.
- **Pace:** 3 s average shot but constant motion inside shots; VO from frame 0, −14 LUFS, no silences.
- **Assets:** public-domain footage (Prelinger Archives on the Internet Archive, the Met Open Access, D-Stock); check every clip is actually public domain.

### S5 Newsroom kinetic (asylum_decoded, DeG7Hy4sKVi) — template `newsroom-kinetic`
- **Look:** a fast documentary edit: photos of the named people with their name as a label, newspaper or report text with a pink highlighter sweep on the key figure, white cards with one black keyword, red for the critical number, a serif newspaper headline as the closer ("The Bubble Is Loud. The Buying...").
- **Type:** one keyword per cut in a bold sans; numbers set huge on white ("up 77%").
- **Pace:** 25 cuts in 42 s (1.6 s average), one cut per spoken phrase; dramatic VO, −14 LUFS, compressed (LRA 1.9).
- **Rule for BitSense:** every number from a primary source with its date; "no one knows" framing, never a crash prediction.

### S6 Neon mixed media (Ewerton Junior / invideo, DdMbG47xUDK)
- **Look:** saturated neon scribble bursts, red silhouettes, glossy 3D type ("SEGREDO"), surreal composites (a pool table on a boat, a door in the sky), VHS-style colour blooms; small white subtitles at the bottom.
- **Pace:** 2 s average shot, maximal energy. Made with paid AI tools in the reference; reproduce with HyperFrames layers plus approved AI plates only.

### S7 Split talking head, "Kallaway style" (Johannes Forseth, DbJ0mp1sbGL)
- **Look:** a 9:16 split: the top half is a clean white canvas where UI cards, pills, toggles and big type ("Be the CREATIVE DIRECTOR yourself") animate; the bottom half is the facecam. The opener puts a big grungy orange title behind the speaker (text behind the subject, needs a matte).
- **Type:** one or two words per caption, small white bold at the split line; UI cards in dark rounded rectangles.
- **Pace:** 6 s average shot (it's a talking head) with constant motion in the top half. Series framing ("Day 1 of recreating editing styles").

### S8 Diagram explainer with mascot (RickTheEngineer, DdrHAI1MrFb)
- **Look:** a light grey, grid-paper "app" board with a top bar ("SYSTEM DESIGN 101"); component cards (Load balancer, Cache, Queue...) build up into an architecture diagram that grows with the story; a persistent cartoon presenter stands at the left; bold red warning cards for mistakes.
- **Type:** karaoke captions at the bottom in a white pill, with the spoken keyword highlighted in yellow.
- **Pace:** one continuous 2.5 min shot with no cuts; the diagram is the edit. Steady VO, −14 LUFS.
- **Good for:** any mechanism: how UPI settles, how a block is added, how a tournament draw works.

### S9 Tool-card list with mascot (Ibra AI, DeNSNdCMxWb)
- **Look:** flat, bold vector illustrations on periwinkle/blue backgrounds; one item per scene with a huge condensed title (PONYTAIL), a GitHub-handle chip above it, and chunky stat pills ("≈ half the code"); a cartoon presenter points; it ends on a mock comment card ("COMMENT VIBE").
- **Pace:** about 9 s per item, single continuous animation; captions small at the bottom.

### S10 Resource carousel (slic.media, DeFBWx2E95r)
- **Look:** a carousel post: slide 1 is the negation hook ("Not Pixabay. Not Pexels. Not Mixkit."), then one resource per slide with what it is, its licence and whether credit is needed, then a save CTA.
- **Use:** save-worthy references; pair with S3 for a reel version.

### S11 Flat-vector Devanagari word thumbnail (आसान शब्दों में — Kurzgesagt, @kurzgesagt_hi)
- **Look:** one central flat-vector object on a dark saturated purple, blue or magenta base with hot accents and glow; 1 to 3 Devanagari words in a heavy white face, top centre, even when the video title is English. Occasionally text only ("नहीं*" on grey).
- **Evidence:** 15 thumbnails in `research/creators/kurzgesagt_hi/thumbnails.jpg` (26 Oct 2026). The channel itself is weak in Hindi (56.2K subs, 11K median): the look is good, the dubbed English titles are not.
- **For Brahmand:** the base template, plus a character's face reacting at the edge and a small "हिंदी" tag bottom left (from S12).

### S12 Black-space doc thumbnail (Sleep Over It and Cosmion, one operator)
- **Look:** black space, one photoreal AI or CGI cosmic subject, 2 to 3 English caps words (a thin white word plus one bold yellow or red word), a small white "हिन्दी" tag bottom left. The same template on every video.
- **Evidence:** 32 thumbnails in `research/creators/sleep_over_it/` and `cosmionspace/`; the channel's median rose from hundreds of views to 27.5K after it settled on one template, long videos and statement titles.
- **Use:** take the fixed template and the language tag; avoid the look itself (crowded, reads as AI slideshow).

### S13 Host + dark scene thumbnail (GetsetflySCIENCE)
- **Look:** the host's face in the left third, serious; a dark high-contrast AI or photo composite; 2 to 4 English words in heavy condensed caps, white with one red or yellow line; red arrows and circles; before/after splits with year chips ("1976 | 2026").
- **Evidence:** 15 thumbnails in `research/creators/getsetfly/thumbnails.jpg`; the face is on all 15.
- **Use:** BitSense and Ishan's personal brand if he is on camera; for Brahmand only the before/after split.

S11 to S13 are thumbnail (packaging) styles. The motion inside these channels' videos is not yet sampled: downloads hit YouTube's bot check on 26 Oct (see `research/creators/brahmand-copy-and-avoid.md`).

## Free assets worth using (from DeFBWx2E95r; check each licence at download)

Sonniss GDC bundles (pro SFX, free yearly bundles), Texturelabs (film, grain, paper, ink and lens textures), Noto Animated Emoji (CC BY 4.0, credit Google), 3dicons (1,440+ 3D icons, CC0), the Met Open Access (public-domain art, tick Open Access), Haikei (wave, blob and gradient generators), Prelinger Archives (old ads and home movies; use only items marked public domain), Eyecannndy (a library of named visual techniques). Also D-Stock (public-domain video finder, from DdUeIGQJzOM).

## Long-form editing styles waiting to be sampled

`research/styles/README.md` holds cards for 15 named YouTube editing styles (Vox, Johnny Harris, MagnatesMedia, Iman Gadzhi, Ali Abdaal, Imperial, Devin Jatho, Arsacre, Natt Jongsala, Gawx, Sam Kolder, Kurzgesagt, LEMMiNO; Maximize and Metro Media not identified). They come from what the channels are known for, not from measured frames, so they are not S-numbers yet. Quick picks until then: LEMMiNO for Unravel's calm premium motion, Kurzgesagt or Johnny Harris for BitSense concept and history episodes, Sam Kolder for Sprint Society and party aftermovies, Devin Jatho captions for Ishan's own talking-head reels.

## Adding a style

Break the reference down with `reel-breakdown`, add a section here (next S-number) with look, type, pace and fit, add it to the category table, and file the reel in the library.
