# Brahmand cast: Tara + Pathik

A proposal for Ishan to approve (CHANNEL.md section 6: "designed by the team, Ishan approves"). Nothing here is public.

## 1. Three pairings, one sheet, then a pick

![pairings](pairings-sketch.png)

| | Pairing | For | Against |
|---|---|---|---|
| **A (picked)** | **Tara**, a 27-year-old stargazer (curious) + **Pathik**, a small battered space probe that has "been there" (knows) | Fits all three pillars: cosmos (he has flown it), how tech works (he *is* a machine: antenna, solar power, radio delay), AI and the future (a thinking machine talking to a person). Two silhouettes that cannot be confused (human with a bun, box with a dish), still readable at 64 px. His screen face gives the cleanest lip sync and blink of any option. Adult, warm, funny without being childish. Nothing chai: no overlap with Botu or Kulhad Dadi. | A probe with a face could blur into real missions, so he is fictional and must credit real missions by name (rule in his sheet). |
| B | Kishore, a chaiwala turned astronomer (knows) + Doorbeen, a talking telescope (curious) | Very Indian, a lovely self-taught-man story | Chai overlaps Chai Pe AI. A telescope on a tripod has almost no poses (cannot point, cannot be surprised with its body). Cosmos only. |
| C | Raju, an auto-rickshaw driver (curious) + Ketu, a comet (knows) | Funny, street-level, instantly local | A comet has no hands and its tail falls apart at small sizes. Reads younger and more comic than the brief's adult tone. A comet explaining UPI or AI is a stretch. |

Why A over the others, in one line: it is the only pair whose "one who knows" can honestly speak for all three pillars, and the only one whose both characters can do all four poses.

Gender note: the curious one is a woman, so her questions are written as the smart wrong guesses most adults make, never as ignorance, and she corrects herself for good once corrected (her sheet, "never does").

## 2. What is in this folder

| Path | What |
|---|---|
| `tara/CHARACTER.md`, `pathik/CHARACTER.md` | Character sheets: personality, how they speak, catchphrase, what they never do, Kokoro voice and speed |
| `tara/sheet.png`, `pathik/sheet.png` | Visual sheets: 4 poses, mouth set, blink, size test at 110 / 64 / 40 px, on a light background |
| `<who>/{talk,think,surprised,point}.svg/.png` | Full figure, default mouth, eyes open. 1024 x 1024, transparent. Use for thumbnails and as Wan2GP reference stills |
| `<who>/face-<pose>.svg/.png` | Head crop of each pose (2x), for thumbnails and carousels |
| `<who>/layers/<pose>/base.svg/.png` | The pose with no mouth (1024 board) |
| `<who>/layers/<pose>/mouth-{X,A,B,C,D,E,F,G,H}.svg/.png` | One mouth shape each, already placed and rotated for that pose: stack on `base` with no offset |
| `<who>/layers/<pose>/blink.svg/.png` | Closed eyes, stack on top while blinking |
| `mouth-alignment-sheet.png` | Every pose x every mouth, stacked from the PNG layers |
| `rig.js`, `rig.json` | Everything above as data for HyperFrames (below) |
| `pairings-sketch.svg/.png` | The three pairings |

## 3. Mouth set (Rhubarb Lip Sync letters)

| Letter | Shape | Sounds |
|---|---|---|
| X | rest, lips closed and relaxed | silence |
| A | lips pressed | M, B, P |
| B | slightly open, teeth showing | K, S, T, EE and most consonants |
| C | open | EH, AE |
| D | wide open | AA |
| E | slightly rounded | AO, ER |
| F | puckered | OO, W |
| G | upper teeth on lower lip | F, V |
| H | open, tongue up | L |

The talking-characters demo makes loudness letters (X, A small, B mid, C wide, O round). `rig.amplitudeToRhubarb` maps them: X to X, A to B, B to C, C to D, O to F, so the existing `tools/mouth_timeline.py` output works today. For phoneme-accurate shapes later, run Rhubarb (MIT) with `--recognizer phonetic` on each character's wav and use its letters directly (it also emits A to H and X).

Alignment: every mouth is drawn inside the head's own transform, so it moves with the head in every pose. `src/build.mjs` checks all 72 combinations (2 characters x 4 poses x 9 mouths): the separate layer lands within 0 px of the in-head mouth, and every shape stays inside the face (Tara's face ellipse, Pathik's screen). Result in `../build-report.json`.

## 4. Using the rig in HyperFrames

```html
<script src="../../brand/cast/rig.js"></script>
<svg viewBox="0 0 1024 1024" id="tara"></svg>
<script>
  const P = BRAHMAND_RIG.characters.tara.poses.talk;
  const svg = document.getElementById('tara');
  svg.innerHTML = P.base;                                  // has empty .rig-mouth-slot and .rig-blink-slot inside the head
  const slot = svg.querySelector('.rig-mouth-slot');
  const setMouth = (L) => { slot.innerHTML = P.mouths[L]; }; // hard switch per frame, hold >= 2 frames, no tween
  const blink = (on) => { svg.querySelector('.rig-blink-slot').innerHTML = on ? P.blink : ''; };
</script>
```

Groups to animate with GSAP (use `svgOrigin` with the pivots in the rig): Tara `.rig-head` (pivot 512 470, tilt 2 to 4 degrees toward the listener), `.rig-arm-l`, `.rig-arm-r`, `.rig-body` (breathe 1.5%); Pathik `.rig-root` (hover y +/- 6 px over 4 s), `.rig-dish`, `.rig-panel`, `.rig-boom`. Motion rules are in `rig.motion` and BRAND.md section 6. To change a pose, edit its parameters in `src/cast.mjs` and rebuild; never redraw by hand.

## 5. Wan2GP (later, on Ishan's GPU)

Use `<who>/<pose>.png` on a plain Night background as the reference still. Pathik is a non-human face (a screen), which talking-head models are not trained on: test one clip of each character first (as the Chai Pe AI research says for Botu). Tara is a flat-vector human, a better bet for InfiniteTalk or MultiTalk.
