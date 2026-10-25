# AI ya Asli? (reel template)

A 20 s guessing game for Chai Pe AI's series S1 (`productions/chai-pe-ai/CHANNEL.md`, section 5): two panels, one made by AI, a "Comment A ya B" prompt, a 3-2-1 countdown, a stamp reveal, the one clue to spot it, and Botu's follow card. It follows the channel look (section 7): Paper background, Baloo 2 and Inter, Ink outlines, red "AI" and green "ASLI". Motion is calm and eases out, with no bounce on text. Only Botu lands with one damped bounce.

- Composition: `index.html` (HyperFrames, 1080×1920, 30 fps, 20.0 s with the default beat lengths)
- Preview: `preview-540x960.mp4` (placeholder hand art, no audio, 600 frames)
- Reference stills: `reference/still-hook-0.5s.jpg`, `still-reveal-11.6s.jpg`, `still-clue-14.6s.jpg`, `still-endcard-19s.jpg`
- Botu on the end card: `assets/botu-wave.svg`, a copy of `productions/chai-pe-ai/brand/botu/wave.svg` (brand kit, 25 Oct 2026). If the brand Botu changes, copy it again. Leave `botu` blank to use the built-in SVG Botu instead, whose steam rises and whose arm waves.
- Fonts ship locally (`assets/fonts/`, OFL licences alongside). GSAP is loaded from `assets/vendor/`. Nothing is fetched from a CDN.
- This template is original. It is not built from a reference reel. The format comes from the channel bible.

## Format and beats

The five beat lengths are variables, and every time below is derived from them. Total = `hookSeconds + lookSeconds + 3 + revealSeconds + clueSeconds + endSeconds`, which is 1.5 + 6.5 + 3 + 2.5 + 3.5 + 3 = **20.0 s** by default. If you change any beat length, set the root `data-duration` to the new total. The page also writes its computed total to `#root[data-computed-duration]`.

| Beat | Default time | What is on screen | Motion (what moves, ease, duration) |
|---|---|---|---|
| Hook | 0 – 1.5 | "**AI** ya **Asli?**" huge in the centre, with the hook line under it. Both are on screen from frame 0, so the thumbnail reads | Slow push-in (scale 1.50 → 1.58, linear). At 1.15 s the title settles into the header (0.6 s, power4.out) and the hook line lifts away (0.2 s) |
| Panels | 1.35 – 1.95 | Panels A and B, each with a letter badge | Slide up 90 px and fade in (0.55 s, power4.out). B starts 0.1 s after A. The images push in slowly (1.0 → 1.06) until the clue |
| Prompt | 2.1 | "Comment A ya B" pill with a comment icon | Rises 30 px (0.45 s, power4.out) |
| Look | 1.5 – 8.0 | Viewers study both panels | Pattern interrupts: A lifts 14 px and its badge turns Masala at about 4.0 s, then B does the same 1.4 s later (0.35 s in, 0.4 s back) |
| Countdown | 8.0 – 11.0 | A 3-2-1 disc in the gap between the panels | The disc scales in (0.3 s). Each number scales 1.3 → 1 (0.25 s, power4.out), and a Masala ring drains every second (linear) |
| Reveal | 11.0 – 13.5 | Red "AI" stamp on the AI panel, green "ASLI" stamp on the real one, coloured borders | The AI stamp lands first: scale 1.7 → 1 with a −9° tilt (0.24 s, power4.out), plus a white flash on that panel (0.35 s). ASLI follows 0.3 s later. The prompt drops out |
| Clue | 13.5 – 17.0 | "CLUE / haath ki ungliyan dekho" card in the prompt row. A red circle sits on the clue spot of the AI panel | The card rises (0.45 s). The real panel's image fades to 40 %, and the AI stamp clears off the clue. The AI image pushes in towards the clue spot (1.06 → 1.22, power2.out). The circle draws on (0.6 s) |
| End card | 17.0 – 20.0 | Paper wipes up. Botu, then the "Chai Pe AI" wordmark, the CTA pill "Follow for daily AI tricks" and the handle | Wipe (0.5 s, power4.out). Botu drops in with one damped bounce (fall 0.45 s, squash 0.08 s, 42 px rebound), then sways ±3°. The wordmark, CTA and handle rise in, 0.25 s apart |

**Burned-in caption track.** The band at 1290–1470 px sits clear of the panels and of Instagram's bottom UI. Captions are Baloo 2 ExtraBold, white, with a 6 px Ink outline (12 px stroke painted under the fill), and the keyword is in Masala. Each line appears whole: it fades up 10 px in 0.14 s and cuts out hard. Captions stay on top of every layer, the end card included.

**Placeholder art.** When an image is blank, its panel shows a drawn hand: the AI panel has six fingers and the real one has five. This matches the default clue, so the preview plays as a complete round. A small "placeholder · imageA" note marks the art as a stand-in.

**Effects used** (`effects-playbook`): Ken Burns on still plates (the slow push-in, then the push towards the clue), Karaoke captions with a highlighted keyword (here a whole line at a time, with the keyword in Masala), and the list-reveal timing idea of one new thing every 1 to 2 s. My own additions with no reference behind them, filed as gaps: the stamp reveal, the countdown disc with a draining ring, and the clue circle drawn on with stroke-dashoffset.

## How to fill it in

1. **Pick the pair.** Use two images of the same subject with the same framing and similar light, so the only tell is the clue. Use our own photos, licensed ones or public-domain ones. Never show a real person's face without rights (CHANNEL.md section 9). Any AI image comes from a free tool on Ishan's side; paid generation needs his go-ahead first. Panels are 460×680 (about 2:3 portrait) and the image is cropped to cover. Put the files in `assets/` and set `imageA`/`imageB` to, for example, `assets/round-01-a.jpg`.
   - **Text round** (a message or caption written by AI or by a person): leave the image blank and set `textA`/`textB`. Keep each under about 120 characters.
2. **Set the answer and clue.** Set `answer` to `A` or `B`. Write `clue` as a short Hinglish instruction ("haath ki ungliyan dekho", "background ka text padho"). Then set `clueX`/`clueY` (% across and down the AI panel) and `clueSize` so the circle sits on the tell. Snapshot at the clue beat to check it. Only state a clue that you can see in that image. Don't make general claims such as "AI always gets X wrong".
3. **Voice it.** Ishan records Botu's line on his phone, using the default captions as a script. Measure where each line starts and ends, and write the `captions` track as `start-end text|…`, marking the keyword with `*word*`. Change `lookSeconds` and the other beat lengths if the VO needs more time, and update the root `data-duration` to match. Add the VO inside `#root` as `<audio id="vo" src="assets/vo.mp3" data-start="0"></audio>`. A tick SFX on each countdown second also works, as `<audio id="tick">`, timed to the countdown start. Mix to −14 LUFS with a true peak at or below −1.5 dBTP, and export a matching `.srt` from the same caption times.
4. **Brand.** The colour variables default to the CHANNEL.md tokens. `handle` defaults to `@chaipe.ai`, which is **not yet confirmed available** (CHANNEL.md section 2), so check it before posting.
5. **Check, preview and render** from this folder (PowerShell: set the two variables with `$env:DO_NOT_TRACK=1; $env:HYPERFRAMES_NO_TELEMETRY=1`):
   ```
   npx hyperframes@0.8.150 check
   npx hyperframes@0.8.150 snapshot --at 0.5,4.4,9.5,11.6,14.6,19
   npx hyperframes@0.8.150 render --quality draft --output renders/draft.mp4
   ffmpeg -i renders/draft.mp4 -an -vf scale=540:960:flags=lanczos -c:v libx264 -crf 28 -pix_fmt yuv420p preview-540x960.mp4
   ```
   Look at the 540×960 preview before the final `render --quality delivery` at 1080×1920. Add `--variables-file round.json` to render a round without editing the HTML.

## Variables

`title`, `kicker`, `imageA`, `imageB`, `textA`, `textB`, `answer`, `clue`, `clueX`, `clueY`, `clueSize`, `prompt`, `cta`, `brand`, `handle`, `botu`, `captions`, `hookSeconds`, `lookSeconds`, `revealSeconds`, `clueSeconds`, `endSeconds`, `paper`, `chai`, `masala`, `ink`, `sahi`, `aiRed`.

## Check notes (25 Oct 2026)

- `hyperframes check` passes, with 0 lint errors, 0 runtime, 0 layout and 0 motion findings. Two kinds of warning remain:
  - **Caption keywords**: Masala on Paper measures 2.35:1. The auditor does not see the 6 px Ink outline the brand specifies for captions, and on screen the outlined keyword reads clearly.
  - **File length**: the file is over 300 lines. Like the other reel templates, it is one monolithic file on purpose.
- **Contrast finding for the brand kit**: Sahi `#21A366` on Paper `#FFF4E0` is 2.97:1, just under AA large-text (3:1). The title's "Asli?" therefore uses Sahi mixed with 10 % Ink. Stamps and borders keep the pure token.
- Timeline rule learned here: when a `fromTo` runs on a property that an earlier tween also animates (the reveal flash, the second push-in), give it `immediateRender: false`. Otherwise its start value shows from frame 0; the first build had panel A washed out for the whole game.
- A round line cap on a dash-hidden circle still draws a dot. Keep the clue circle at opacity 0 until it draws, because the dot gives the answer away.
