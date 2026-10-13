# History mini-doc (reel template)

A 60–70 s cinematic history story that opens on its own climax, tells how it happened, and loops back to the first frame. Built from **instagram.com/reel/DeTi33ICNIC** (Hex Creatives, 2026-10-10, 68.8 s, 1080×1920, 24 fps), which you asked to turn into a reusable template.

- Composition: `index.html` (HyperFrames, 1080×1920, 30 fps, 68.8 s with the default beats)
- Preview: `preview-540x960.mp4` (placeholder plates, no audio)
- Reference: `reference/contact-sheet-1fps.jpg`, `reference/hook-0-12s-2fps.jpg`, `reference/transcript-timed.txt`
- Default copy is an original BitSense-style sample (the stone money of Yap). It is illustrative: fact-check it with `money-educator` before publishing.

## Analysis of the reference

**Format.** Voiceover-led narrated history. AI-generated "period photo" plates (Victorian colour-tinted), mostly static images given motion by the edit. The subject is Elisha Otis and the 1854 safety-elevator demonstration.

**Cut list** (scene changes, grouped within 0.5 s; 38 cuts, average shot 1.8 s):
`0.08 1.58 5.33 7.92 9.25 10.75 12.08 13.42 14.33 15.25 17.00 18.08 21.00 23.67 25.92 29.83 30.67 32.58 34.00 35.25 37.50 39.00 40.50 42.33 44.75 48.17 51.33 54.75 56.00 57.25 58.58 59.75 60.42 61.17 61.75 62.50 65.17 67.33`. Shots get shorter in the climax (about 1.5 s from 39–49 s) and in the city montage (about 0.7 s, 59–62 s).

**Beats and timings (reference VO):**

| # | Time | Beat | Reference line (paraphrased) |
|---|---|---|---|
| B1 | 0.0–4.1 | Cold open on the climax, mid-action | He climbed onto a platform, had a man cut the only cable, and waited |
| B2 | 4.4–7.7 | Thesis: why it matters today | That 3-second moment is why we can build skyscrapers |
| B3 | 8.0–8.9 | Year card | It's 1854. |
| B4 | 9.3–11.8 | Protagonist and the problem | (inventor) has a problem nobody wants to solve |
| B5 | 12.1–23.2 | Context and stakes | elevators exist, cables snap, so buildings stop at six floors |
| B6 | 23.6–25.7 | The question in the viewer's head | Why build higher if nobody will go up? |
| B7 | 25.9–30.8 | The idea, and the doubt | he invents a safety brake; nobody believes him |
| B8 | 31.0–38.4 | The stage | he asks a showman for a stage; thousands watching |
| B9 | 38.7–49.2 | Climax, beat by beat | rides up, nods, axe cuts the cable, crowd screams, it drops inches |
| B10 | 49.6–53.4 | The line people remember | "All safe, gentlemen. All safe." |
| B11 | 53.8–62.1 | Ripple montage | three years later... cities build upward; four city names |
| B12 | 62.5–67.1 | Callback that loops | every skyline traces back to one man on a platform and one axe |
| — | 67.2–68.8 | Black tail | loop restarts on B1 |

**Hook formula.** *In medias res + payoff promise*: open on the most dramatic second of the story with no context (frame 0 is already action), resolve curiosity with a "that moment is why <thing you know> exists today" line by 7–8 s, then hard-reset with a year card. The callback line closes the loop and the last shot is the first shot, so a rewatch feels seamless.

**Text and caption style.**
- Every spoken word is on screen, revealed word by word in sync with the VO.
- Condensed serif italic (closest open font: Instrument Serif Italic), about 60 px at 1080 wide, off-white on a solid teal tab (#1D5B69-ish) with a soft shadow. Each phrase gets its own tab; tabs stack 2–3 deep within a shot and stay until the cut.
- Tabs are tilted −3° to +2°, placed near the subject (by the hand, under the face, beside the object), alternating left and right edges.
- Emphasis words become huge (about 150 px) with no tab: "platform,", "skyscrapers". The year card is a paper-white full frame with black serif "It's 1854." and a faint ghost of the next plate.

**Motion.**
- Slow push-in and drift on every still (the camera never stops), with hard cuts on the VO beat.
- A cyan X-ray flash (about 0.25 s, screen blend, flickering) on the moment the cable is cut at 2 s.
- White dissolve into the year card; parallax or zoom on the long climax shots; a rapid montage cut for the cities.
- Light film grain and a vignette throughout; colour grade warm sepia, modern shots cooler.

**Audio structure.**
- Single narrator VO (male, calm documentary pace about 3 words per second) from frame 0 to 67 s.
- A continuous music or tension bed with no silences longer than 0.4 s; loudness −14.1 LUFS integrated, LRA 1.8 LU (very compressed), peaks near 0 dBFS.
- Reads as an SFX-light mix: the narration carries it, with impact hits on cuts in the climax.

## How to fill it in

1. **Write the script in the 12 beats** (table above). Keep B1 under 4.5 s and spoken mid-action; B2 must name the modern payoff; B3 is just the year. Split each beat into 1–3 short phrases with `|` (each phrase becomes a tab). Wrap a word in `*stars*` to make it the huge emphasis word; a phrase that is only `*word*` renders huge with no tab.
2. **Voice it first** (cheapest proof). Use `create_speech` (HeyGen MCP, ~4 credits) or your own recording, only after approval (`gated-production`). Transcribe it locally and set `timing` to the 13 beat lengths (12 beats + the black tail). Then set the root `data-duration` in `index.html` to the sum.
3. **Make one plate per beat** (B3 needs none). The grey placeholder on each beat says what to show. Use real archive images where you can, or AI stills after approval; keep a consistent grade. `img11` takes one URL per montage item, `|` separated. Set `img12` to the same image as `img1` for the loop.
4. **Add audio**: drop `vo.mp3` and a music bed into `assets/` and add the two `<audio id=...>` elements inside `#root` (see `hyperframes-core/references/variables-and-media.md`); duck the bed under the VO, and mix to −14 LUFS with true peak ≤ −1.5 dBTP.
5. **Preview, then render**:
   ```
   npx hyperframes@0.8.150 snapshot --at 1,6,9,30,60
   npx hyperframes@0.8.150 render -q draft -o renders/draft.mp4
   npx hyperframes@0.8.150 render --variables-file my-episode.json -o renders/final.mp4
   ```
   Set `DO_NOT_TRACK=1` (PowerShell: `$env:DO_NOT_TRACK=1`) so the CLI sends no telemetry.

## Variables

`timing`, `line1`–`line12`, `img1`, `img2`, `img4`–`img12`, `tab`, `ink`, `paper`, `flashBeat` (which beat gets the X-ray flash; 0 for none). Example override file:

```json
{ "line1": "He signed a note|for a debt|he could never pay.", "line3": "It's 1694.", "img1": "assets/b1.jpg", "flashBeat": 1 }
```
