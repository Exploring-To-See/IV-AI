# Newsroom kinetic (reel template)

A 15–45 s fast documentary-news edit: one spoken phrase per cut, cycling through named photos, a highlighted quote, big numbers on white cards and a serif headline closer. Built from **instagram.com/reel/DeG7Hy4sKVi** (asylum_decoded, 2026-10-05, 42.3 s, 16:9 in the original), which you shared for design templates and inspirations. It's style S5 in `style-library` and the first choice for BitSense.

- Composition: `index.html` (HyperFrames, 1080×1920, 30 fps, 17 s with the default beats)
- Preview: `preview-540x960.mp4` (placeholder photos, no audio)
- Reference: `reference/contact-sheet-1fps.jpg`, `reference/transcript-timed.txt`
- Default copy: the 15 August 1971 "Nixon shock" (gold convertibility suspended; $35 an ounce under Bretton Woods). Check it with `money-educator` before publishing.

## Analysis of the reference

- **Cut list:** 25 cuts in 42.3 s (1.6 s average): `1.28 2.88 3.52 4.72 5.92 7.20 8.48 9.84 11.76 13.92 14.72 17.04 18.32 23.28 25.04 26.88 27.68 28.96 29.60 30.80 32.40 34.00 38.40 39.20 40.08`. Every cut lands on a spoken phrase.
- **Beat kinds:** photos of named people with the name as the caption (Nvidia, Microsoft, Amazon, Tesla); a newspaper column with the key figure swept by a pink highlighter; white cards with one bold black word ("Meanwhile"); huge numbers ("up 77%", "1 in 3 dollars"); a serif newspaper headline at the end ("The Bubble Is Loud. The Buying..."); stock B-roll of money and trading floors.
- **Type:** a bold geometric sans for keywords (one per cut, centred), red for the critical word, serif for article and headline.
- **Motion:** quick push-ins on stills, photo-stack shuffles, a highlighter wipe, short word pops; nothing bounces.
- **Audio:** single dramatic VO from frame 0 with no pauses over 0.4 s, music bed, −14.1 LUFS, LRA 1.9 (heavily compressed).
- **Hook formula:** H2 *stakes + specific number + your money*: "Seven companies are holding up your entire retirement." Then seven names in four seconds.
- **Ending:** a two-sided tension line ("The bubble talk is loud. The buying is louder.") and a question in the caption to drive comments.

## How to fill it in

1. Write the VO first (one phrase per beat, about 2.5–3 words per second), fact-checked.
2. Turn each phrase into a beat in `script`, one per `|`:
   - `photo: <label> @<what the image shows> ~<seconds>` uses the next URL from `images`
   - `article: <quote or report text, *highlighted phrase*> ~<s>`
   - `card: <a few words, *red word*> ~<s>`
   - `number: <big number> <what it means> ~<s>`
   - `headline: <closing line, *red word*> ~<s>`
3. Set the root `data-duration` in `index.html` to the sum of the `~` values.
4. Photos: real, licensed or public-domain images only (no AI faces of real people, no third-party logos). Add them in order to `images`.
5. Add the VO as `<audio id="vo" src="assets/vo.mp3" data-start="0">` inside `#root`; music under it at about −20 dB; mix to −14 LUFS, true peak ≤ −1.5 dBTP.
6. Preview and render with `npx hyperframes@0.8.150` (set `DO_NOT_TRACK=1`).

## Variables

`script`, `images`, `paper`, `ink`, `red`, `highlighter`.
