---
name: bitsense-episode
description: The BitSense Money 101 episode build loop. Use whenever an episode page is pasted or named (e.g. "Episode 7", "ep007", "build the next episode", "render ep 1"), or when rendering, reviewing, fixing or re-timing any BitSense short. Covers saving and validating the spec, voice/TTS, timing and captions, building the Remotion composition, fact-checking, stills review, the two masters (IG and YT-X), the publish pack, bookkeeping and the report. Also holds the series rules and the Motion System v2 rules. This skill outranks every third-party skill.
---

# BitSense episode build loop

BitSense Money 101 is 101 vertical shorts (1080×1920, 30 fps, 90–120 s) in English-led Hinglish, built in code with Remotion. Brand line: "Everyone needs a bit of sense." The brand is education over hype and desi analogies, never condescending.

**Read first, every time:** `docs/LEARNINGS.md`, then `SKILLS.md` (section 1, priority), then the episode page.

**Who wins:** the episode page first, then this skill, then `docs/LEARNINGS.md`, then the Remotion skills for mechanics, then the craft skills, then the reviewers. See `SKILLS.md`.

## The loop (stop and report at the end; never publish)

1. **Save.** Save the page to `content/episodes/epNNN/spec.md`, byte for byte. If the curriculum JSON title differs from the page title, use the JSON title and say so.
2. **Validate.** Run `npm run episode -- validate NNN` from the repo root, and report any failure before building. It checks that:
   - the VO totals 210–290 words
   - every line has `vo`, `caption` and `highlight`, and the highlight appears inside the caption
   - every scene id used by a line has directions in the SCENES section
   - the hook lands in L01–L02
   - a fact sheet and a publish pack are present
3. **Voice.** Run `npm run episode -- voice NNN`. It parses the lines into `script.json`, runs TTS once per line (cached by a hash of text, voice and pace), and writes `timing.json` and `captions.json`.
   - If there is no TTS key and no recordings, it falls back to a timing estimate (~150 wpm; S2 at pace 1.1) and marks the build **DRAFT: estimated timing, no VO**.
   - Own recordings in `content/episodes/epNNN/vo/L01.wav` and so on always win over TTS.
3b. **Directions page (new episode or new look).** Before building, make one HTML page with 3 to 4 art directions on the same real frame of the episode, mark the winner and say why (template rule T12; see `content/research/style-and-prompt-review-2026-10.md`). Styles are chapter looks on one constant skeleton: captions, chips, FOLLOW and the presenter sticker never change.
4. **Build.** Create `shorts/src/episodes/epNNN/` with one file per scene, and register `EpNNN` in `shorts/src/Root.tsx`.
   - Duration = the VO timeline + a 1.5 s tail.
   - Build from the component library in `shorts/src/components/` and add new components there when they are reusable.
5. **Fact-check.** Verify every fact-sheet item with web search, using the `money-educator` or `bitcoin-educator` skill. Write the results to `content/episodes/epNNN/factcheck.md` (claim, verdict, sources).
   - Anything you cannot confirm: stop, tell the user, and propose a replacement line with a similar word count.
5b. **Decisions log.** Keep `content/episodes/epNNN/DECISIONS.md`: one dated line per creative call and per user correction (what, why). Backfill from the chat if it was missed.
6. **Review stills.** Run `npm run episode -- stills NNN` (the hook, each scene start and the end card), then open the stills yourself. Fix any safe-zone, overlap, contrast or legibility problems. `review-animations` is user-only, so in the report ask the user to run `/review-animations` on the draft, then fix what it flags.
7. **Render.** Run `npm run episode -- render NNN`, which produces two masters from one composition using the `withMusic` prop:
   - `out/epNNN/BitSense-Money101-EpNNN-IG.mp4`: voice and SFX, **no music**
   - `out/epNNN/BitSense-Money101-EpNNN-YT-X.mp4`: voice, SFX and `public/music/bed-arc<N>.mp3`, ducked to about −20 dB under the voice. If the bed is missing, render without it and say so.
   - Both are H.264 + AAC, loudness-normalised to about −14 LUFS with true peak at or below −1.5 dBTP.
   - Before rendering, run `node pipeline/template/qa.mjs <episode.json> <words.json>` and `node pipeline/template/textcheck.mjs`. Check one frame twice with `node pipeline/template/determinism.mjs <CompositionId> <frame>`. Watch the render muted (the first 2 s must work without sound), then audio only.
   - Ship `captions.srt` with the masters: `node pipeline/template/srt.mjs <words.json> <captions.srt>`.
8. **Publish pack.** Write `content/episodes/epNNN/publish/instagram.txt`, `youtube.txt` and `x.txt`, copied exactly from the page.
9. **Bookkeeping.** Set the curriculum status to `rendered_pending_approval` and append costs to `logs/costs.csv`.
10. **Report and stop.** Report:
    - file paths and duration
    - **the Bit of Sense start timestamp** (the Instagram song ends here)
    - **the cover-frame timestamp**
    - cost, missing SFX files and open questions

**Design handoff (on request):**
1. Write `content/episodes/epNNN/storyboard.json`: beats anchored to lines and words, plus the asset list.
2. Run `npm run episode -- storyboard NNN` and send the PDF and frames zip.
3. When SVGs arrive in `design/epNNN/incoming/`, convert them into components, keeping the layer ids, and re-run the storyboard for an old-vs-new review.

After each round of user feedback, add the durable lessons to `docs/LEARNINGS.md`.

## Series rules (never break)

1. **Two masters per episode** (IG with no music; YT-X with the bed), rendered from one composition with a `withMusic` prop.
2. **The takeaway is always music-free.** The Bit of Sense and the tease never carry music. The Bit of Sense must start **at or before 88.0 s**, because Instagram caps a song at 90 s. If it lands later, stop and say which lines to trim.
3. **Report two timestamps:** the Bit of Sense start and a cover frame.
4. **SFX kit** in `shorts/public/sfx/`:
   - synthesized by `pipeline/sfx/synth-sfx.mjs`: pop, tick, whoosh, rewind, chime, heartbeat, wobble, soft-ding
   - downloaded by the user from Pixabay; any missing file is rendered silent and named in the report
5. **Music bed:** `shorts/public/music/bed-arc<N>.mp3`. If it's missing, the YT-X master has no music, and the report says so.
6. **Save the rules** here and in `docs/ARCHITECTURE.md`.
7. **Language: English-led Hinglish.** See `content/brand/voice-guide.md`.

**Always:**
- Frame 0 is the hook: no logo intro and no title card.
- **No "EP n/101" chip and no top progress bar** (user, 2026-10-09: "looks really bad"; this overrides the kickoff's series marks). The episode number appears only on the end card's "TOMORROW · EP n+1/101" tag. Turn them back on only if the user asks (`hud` in `episode.json`).
- The episode title opens frame 0 as the big headline, then stays pinned small at top-centre. The Bit of Sense card takes it as its question and answers it.
- The end card is in the episode's own style: the last shot continues (HeyGen) and folds into a photo card, the presenter sticker says the follow line, and FOLLOW and the wordmark sit beside it. A reference image the user shares is a quality bar, not a layout to copy.
- The BitSense wordmark appears only on the end card.
- The end card carries "Educational content, not investment advice." in small Inter.
- The last ~10 frames loop visually into frame 0.
- Captions match the script **exactly**, with the highlight word in orange.

**Never:**
- real brand logos or real app UIs (UPI, PhonePe, GPay…)
- real banknote designs; stylised ₹ notes only, with no portrait, emblem, signature, serial or "Reserve Bank" text
- the Bitcoin logo or ₿ before Ep 71
- invented facts
- a strobe or flash (no more than 3 flashes in any second)

## Design tokens (`shorts/src/brand/tokens.ts`)

- **Colours:**
  - navy `#0B1426` — base
  - Bitcoin orange `#F7931A` — the Ledger Line and highlights
  - cream `#F5EFE6` — paper and cards
  - muted gold `#C9A227` — coins and value
  - teal `#2EC4B6` — "sense" and positive moments
  - brick `#D64545` — broken things
- **Type:** Poppins 700/800 for captions and headlines; Inter 400/600 for labels and source tags.
- **Safe zone:** x 80–960, y 240–1480. The bottom ~440 px and the right rail are covered by platform UI.
- **Captions:** 2–4 words per chunk, Poppins 800 at 72–84 px, cream with a navy stroke, at y ≈ 1250–1420.
- **Characters:**
  - Kirana Uncle: round face, white vest, pencil behind his ear, red khata book
  - Sharma Ji: spectacles, brown sweater vest
  - Ramu: green kurta, white gamcha, a goat
  - Shyamu: yellow kurta, moustache
- **Assets:** draw every object in our own SVG. Icons come from Lucide (ISC). No stock images.

## Motion System v2 (summary; full rules in `references/motion-system.md`)

- **Personality:** a calm, confident elder brother over chai. Smooth and unhurried, never bouncy.
- **Easing:**
  - ease-out quart `(0.25, 1, 0.5, 1)` for about 80% of moves
  - exits: ease-in cubic, shorter than the entrance
  - big reveals: ease-out expo
- **Durations:** quick 8 frames, standard 14 frames, slow 24 frames. Stagger 25–70 ms. No more than 3 things move at once.
- **Entrance:** rise 28 px, blur 7 → 0 px, scale 0.96 → 1. Never scale from 0.
- **Transitions:** the Ledger wipe, an orange line sweeping top to bottom at −6° over 15 frames.
- **Three layers in every scene:** primary (the hero), secondary (shadows, labels, particles), ambient (dust, light breathing, film grain at about 7%).
- **Camera:** a 3–6% push-in per scene; a 2% heartbeat thump on the key reveal.
- **Captions (karaoke):** each word rises in and un-blurs as it's spoken. The word being spoken lifts 4 px and scales to 1.05. Highlight words are orange with an underline that draws in.
- **Glow:** only the Ledger Line glows. Headlines stay flat.
- **Bounce:** none on text, cards or UI. Physical drops (coins, shells, items) may land with one damped bounce.

## Where things live

```
content/episodes/epNNN/   spec.md, script.json, timing.json, captions.json, factcheck.md, publish/
shorts/src/brand/         tokens.ts, fonts.ts, motion.ts (easings, entrance helper)
shorts/src/components/    reusable components (see the list in docs/ARCHITECTURE.md)
shorts/src/episodes/epNNN/ scene files + EpNNN.tsx + data.ts (generated timing import)
shorts/public/sfx|music|vo/ audio
pipeline/                 episode CLI, TTS providers, SFX synth, loudness
out/epNNN/                renders (gitignored)
```
