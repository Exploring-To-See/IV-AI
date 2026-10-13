# Listicle build (reel template)

A 15–30 s "N things every X should know" reel: a numbered list fills in line by line as the voiceover reads it, with one example card per item. Built from **instagram.com/reel/Dcv4bXgqYLT** (Let's Design, @lets_desygn, 2026-09-01, 27.0 s, 1080×1920, 30 fps), which you shared as a reference to analyse.

- Composition: `index.html` (HyperFrames, 1080×1920, 30 fps, 17.2 s with the default 12 items)
- Preview: `preview-540x960.mp4` (placeholder poster cards, no audio)
- Reference: `reference/contact-sheet-1fps.jpg`, `reference/transcript-timed.txt`

## Analysis of the reference

**Format.** One locked frame, no camera cuts (scene detection found none after the first frame). Title "20 DESIGN STYLES" in a tall condensed bold sans (Bebas-like) at the top; the numbers 1–20 are visible from frame 0 as an empty list on the left; each item's name appears next to its number as it is spoken; on the right, an example poster in that style swaps in for each item. A small handle sits at the bottom. Paper-white textured background.

**Timing.** 20 items in 25.9 s: about 1.3 s per item (VO reads each name, then a 0.4–0.6 s pause; silences detected at regular ~1.4 s intervals). Item 1 starts at 0.0 s: there is no intro, the empty numbered list *is* the hook. The full list holds for about 1 s at the end.

**Hook formula.** *A visible promise of a complete set*: the title states a number, the empty slots 1–20 show the viewer exactly what they will get, and the example card is a new picture every 1.3 s, so the eye never rests. It is built to be saved (a reference list), which is why the post's caption is just "Follow for more" plus hashtags.

**Text and caption style.** No captions beyond the list itself; the list is the transcript. Title about 110 px condensed caps; items about 36 px semibold sans in near-black; numbers bold. Generous margins: the list occupies the left half, the card the right half, vertically centred against the list.

**Motion.** Minimal: names appear instantly (a short fade and slide works), the card hard-swaps on each item. No transitions, no camera moves, no bounce. The pace comes from the swaps.

**Audio structure.** A single VO reading the names in a flat, rhythmic cadence, over a quiet music bed (integrated −14.2 LUFS, LRA 2.2 LU). Pauses between names are regular, so the swaps feel like a beat.

## How to fill it in

1. **Pick the set**: a number plus a noun the audience wants to collect ("12 ways India pays", "10 money words your bank uses"). 8–20 items; each name 1–3 words.
2. **Voice it**: read the names at an even pace (about 1.3 s per item). Measure the real pace and set `secondsPerItem`, `introHold` and `endHold`; set the root `data-duration` to `introHold + items × secondsPerItem + endHold`.
3. **Example cards**: one image per item in `images` (`|` separated, same order). Portrait 11:16 works best (440×640 frame). Blank entries show a placeholder poster with the item name. Use real, licensed or self-made examples; no third-party logos.
4. **Brand**: `title`, `handle`, `paper`, `ink`, `current` (colour of the item being read).
5. **Preview and render**: `npx hyperframes@0.8.150 snapshot --at 0.3,3,9,16`, then `render` (set `DO_NOT_TRACK=1`). Add the VO as `<audio id="vo" src="assets/vo.mp3" data-start="0">` inside `#root`.

## Variables

`title`, `items`, `images`, `handle`, `secondsPerItem`, `introHold`, `endHold`, `paper`, `ink`, `current`.
