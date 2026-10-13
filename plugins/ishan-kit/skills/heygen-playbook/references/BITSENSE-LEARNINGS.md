# Learnings

Durable lessons. Read this at the start of every episode, and add to it after each round of feedback.

## Build and tooling (from Ep 1)

- **Poppins keeps `₹` (U+20B9) in its *devanagari* Google subset.** Always load `devanagari` alongside latin and latin-ext, or ₹ silently falls back to a system font.
- **→ and ✓ are not in the Poppins or Inter Google subsets.** Use `glyphText()` from `components/Glyphs.tsx`, which draws them. Captions still read exactly like the script.
- **Scenes are mounted in `<Sequence from=…>`, so `useCurrentFrame()` inside them is *local*.** Every component that is timed by line or word frames must use `useGlobalFrame()` from `components/timeline.tsx`. Only `WipeIn` uses local frames, on purpose.
- **Never combine a centring `translate: -50% -50%` with `enter()` on the same element.** `enter()` sets `translate` and would override it. Centre with an outer div and animate an inner one.
- **Shop items sit on the counter by their real height** (`top = counterY - itemHeight`), not a width multiple.
- **Hold a beat before a transition effect.** In Ep 1, "Why?" needed about a second on screen before the rewind fired, so the rewind is anchored to "five thousand years", not to "Answer".
- **An empty screen at a scene's start reads as a glitch.** Put something on screen from the first frame: slots, a heading, the previous object.
- **Stills:** `npm run episode -- stills N "f1,f2,…"` bundles once and renders any frames, taking about 20 s for 20 stills. Use it for every review.
- **Remotion's bundled ffmpeg is minimal.** It has `loudnorm`, `volume`, `aresample`, `amix`, `apad`, `atrim`, `aformat`, the `png` encoder and `aac`/`libx264`. It has **no** `alimiter`, `drawtext` or `xstack`. For measurement, use `-vn … -c:a pcm_s16le -f null -`.
- **Render time:** on 4 CPU cores the 110 s video pass takes about 15 min; each audio-only pass takes about 4 min. `render N --reuse` keeps rendered parts, which helps when only the music or SFX changed.
- **Headless Chrome in the cloud container doesn't trust the proxy CA**, so Google Fonts fail there. Use `REMOTION_LOCAL_FONTS=1` with `public/fonts/`. On the user's machine, `@remotion/google-fonts` works as normal.

- **`review-animations` is user-only** (`disable-model-invocation: true`), so Claude can't invoke it and must not imitate it. Ask the user to run `/review-animations` on each draft.
- **SFX precedence:** a real file in `public/sfx/` wins, then a stand-in in `public/sfx/standin/<name>.wav` (from `npm run sfx`), then silence. The logic is in `components/EpisodeAudio.tsx`, and the pipeline reports the same way.

## V4 motion system (from the Ep 1 opening proof)

- **One coordinate system.** Every V4 SVG is `viewBox="0 0 1080 1920"` with `preserveAspectRatio="xMidYMid meet"`. Keep key content in x 80–1000, y 240–1480, and captions in y 1250–1420.
- **Invisible cuts come from shared geometry.** The object that crosses a scene boundary is computed by one function of the *global* frame plus VO beat frames (`episodes/ep001v4/opening.ts`), and both scenes call it. Check the frame pair either side of each cut.
- **A layer that fades while it slides reads as a grey sheet over navy.** When a printed skin lifts off paper, clear its paper fill first, then move the print.
- **A full-width shape that stops short of the frame bottom shows a hard band**, even outside the safe zone. Run it to y 1920 and fade it into navy.
- **Rajdhani 600 and Poppins 500 also keep ₹ only in the devanagari subset.**
- **The Remotion ESLint rule bans CSS `background-image`.** Tile textures with `<Img>`, and preload any plate that is only used inside an SVG `<pattern><image>` (`TexturePreload`).
- **Pulling frames from an MP4 with Remotion's ffmpeg:** it has no `select` filter and no image2 muxer. Use `-ss <(n+0.5)/30> -i file.mp4 -frames:v 1 -f image2pipe -c:v png - > fNNN.png`.
- **`renderStill` rejects `jpegQuality`** unless `imageFormat` is `"jpeg"`.
- **Proof before scale.** Build one continuous opening at full finish, get it approved, then expand the art style to the rest of the episode.

## HeyGen (from the Ep 1 avatar plan)

- **Two different HeyGen connectors.** *HyperFrames by HeyGen* builds motion-graphics projects. *HeyGen MCP* (`https://mcp.heygen.com/mcp/v1/`, a custom connector) holds your avatar looks, voices and `create_video`. Only the second can put your face in.
- **HyperFrames `compose` and `render_video` are rejected from Claude Code** ("disabled for local CLI/IDE agents"). Run them from a Claude.ai chat, or use the local `heygen-com/hyperframes` skills. The read tools (`list_projects`, `get_project`) still work here.
- **Avatar A-roll brief:** 9:16, chest-up, navy `#0B1426` or transparent background, no captions, music or B-roll, and the script word for word. We composite in Remotion and check the 88 s rule on the real file.

## HeyGen A-roll compositing (Ep 1 V4)

- **Photo avatar plus Avatar V:** a gesture `motionPrompt` is rejected unless the avatar group has a digital twin. Drop the prompt, or make a twin.
- **Transparent WebM works:** `outputFormat: "webm"` gives VP9 with alpha. In Remotion, use `<OffthreadVideo transparent muted trimBefore={from}>` inside a `<Sequence from={from}>`. Play the narration from an extracted WAV so it stays continuous across cuts.
- **The cloned voice reads at about 190 wpm**, against 145 planned: 81.7 s at 1.0×. `voiceSettings.speed: 0.85` gave 96.2 s. Budget about 30 credits per 100 s render on Pro.
- **HeyGen's SRT is phrase-level** (2–4 words per cue). Spreading each cue over its words by character count aligned all 263 words (`pipeline/heygen/aroll-timing.mjs`).
- **Hide wardrobe text in the video's own coordinates.** A screen-space fade alone leaks during pose transitions (circle ↔ full frame).
- **Downloads need the environment network allowlist** (`files2.heygen.ai`, `resource2.heygen.ai`). Custom connectors with those names don't help.

## Production direction (2026-10-06)

- **HeyGen Video Agent produces; Claude writes.** The user preferred HeyGen's Prompt-to-Video output to the Remotion build. See `docs/HEYGEN-PLAYBOOK.md`. Per episode, Claude delivers:
  - the script, with `<break time="Xs"/>` tags;
  - a hook batch;
  - a storyboard;
  - a brand-glossary pronunciation list (Hindi words → Devanagari, phrases for words that are also English);
  - a music and SFX cue sheet from HeyGen's catalog (`search_audio_sounds`);
  - the Video Agent prompt, run in chat mode.
- **Run a voice test before any video render.** Use `create_speech` on the full script. It returns the duration and word timestamps, so pace and the Bit of Sense ≤ 88 s are checked before credits go on a video.
- **Style: loud poster collage with real photos (user, 2026-10-06).** The user preferred the Yokoo cut's loud collage and real artefact photos, which is HeyGen's strength.
  - Default is the same loud collage in the BitSense palette (option C in `agent-v2/prompt-v2.md`), so the 101 episodes look consistent and saffron carries into the Bitcoin arc.
  - Pure Yokoo (option A) is the fallback.
  - Calm vector screenprint is Remotion-only.
- **Presenter mix (user):** open on the talking avatar, then mix in moving sticker cutouts of the presenter and graphics-only scenes, changing mode at least every ~10 s (`agent-v2/presenter-mix.md`).
  - Stickers come from `pipeline/heygen/stickers.py` (cream border, navy shadow).
  - Grab a transparent A-roll frame by naming `-c:v libvpx-vp9` before `-i`, or the alpha is lost.
- **KENDU T-shirt stays visible** (user, 2026-10-06): KENDU is the user's own brand, to promote subtly. Don't frame it out or crop above it. Mirrored cutouts are banned because they flip the lettering. If KENDU is ever a paid partner, India's ASCI rules need an ad disclosure.
- **Instagram is a Creator account,** so trending audio is available in-app.
- **Video Agent rejects audio files** in `files` (400). Name SFX by HeyGen catalog name in the prompt instead. Images (the presenter stickers) attach fine as asset IDs.
- **`create_speech` takes no glossary and Video Agent takes no engine.**
  - For the voice test, apply the glossary respellings to the text yourself.
  - Set the winning engine as the voice's default in the HeyGen app.
- **Ep 1 v2 voice test** (ElevenLabs `eleven_multilingual_v2`, 0.9×, hook #1):
  - 93.2 s total; the Bit of Sense starts at 74.4 s;
  - every `<break/>` was honoured;
  - -18.6 LUFS;
  - 4 credits.
- **Glossary gotcha:** "ki" is both की (possessive) and कि (the conjunction "that"). Use a phrase term for the conjunction ("ki hum sab" → कि हम सब).
- **Voice engine:** the user set "Ishan - Voice" to ElevenLabs Multilingual v2 in the HeyGen app (2026-10-06), so Video Agent now uses it.
- **No "kirana":** the user finds it tacky. Prefer casual English-led words: shop, groceries, "Notice kiya?", "Let's rewind".
- **"Apna note" needs care:** ₹1 notes (Government of India) don't carry "I promise to pay the bearer". Say "five hundred ka note", not "koi bhi note".
- **Ep 1 v3 hybrid pipeline (built 2026-10-06):**
  - **Base:** Video Agent renders voice only (no SFX or music), with POST zones left clear (`agent-v3/agent-message.txt`). Its `video_url` has **no burned captions**; the SRT is in `subtitle_url`.
  - **Timing:** `pipeline/heygen/srt-timing.py` turns the SRT into `timing.json` plus `captions.json`.
  - **Cutout:** the base audio is uploaded as an asset, then `create_video_from_avatar` (webm, Avatar V) renders a talking cutout lip-synced to the base.
  - **Composite:** `Ep001Hybrid` (Remotion) lays the 8 cutout styles, SFX, captions and the Bit of Sense card over the base.
  - **Agent pacing:** the agent adds about 1.2 s between scenes, so 97 s of narration became 106.2 s, with the Bit of Sense at 85.6 s. That's under 88 s, but only just: budget scripts to about 92 s of narration.
  - **Bundled ffmpeg** (Remotion compositor) has no `rawvideo` muxer. Pipe `image2pipe` PNGs and split them on IEND.
- **Talking cutouts:**
  - A transparent webm driven by the final narration audio, plus our compositing, is the reliable route (playbook §2.8).
  - Look Packs give new outfits of the same avatar, which fixes the KENDU T-shirt.

- **v4 direction (user, 2026-10-06): HeyGen renders, Claude doesn't.**
  - Pick the best HeyGen model per scene (cinematic avatar, Studio avatar, heygen-video-1 text/image/reference-to-video).
  - Stitch the scenes in `create_video_from_studio`. Remotion compositing is out for this direction.
  - The user's per-video budget is about 100 credits.
- **Voice v4:**
  - Preset **Aaditya K** (`fb16efd4`) on **eleven_v4 at 1.2×**, with no emotion tags.
  - The full 224-word script runs **82.7 s**, with pitch SD about 2.3× Ishan's clone. Each full `create_speech` costs 4 credits.
  - eleven_v3 tags work ([whispers] is quieter, [excited] louder) but add 1–1.7 s of pause each. On eleven_v3 at 1.1× the same script ran 110.9 s.
  - `create_speech` returns MP3 bytes even when the URL ends in `.wav`, and its word timestamps give the scene cut points.
- **No Seedance (user, 2026-10-06).** The user rejected the cinematic-avatar pilot: it "looks very fake and lesser impact". The presenter is always the real photo avatar (Avatar V, lip-synced). Use `create_video_from_avatar` with a background image to place them in a scene.
- **COST TRAP: `create_video_from_cinematic_avatar` (Seedance) cost 177 premium credits for one 7 s 1080p clip** (pilot 2026-10-06).
  - The help centre quotes a flat 60 credits per 720p clip and 150 per 1080p clip at any length, so if it is used at all, use 720p and 15 s.
  - **Check the price of every new HeyGen model before the first call.** Never submit one blind on a budget.

- **v5 feedback (user, 2026-10-06), and the fixes:**
  - **"First avatar starts after an abrupt pause & sounds off."** The eleven_v4 take dropped to 128 Hz on "Bas… ek piece of paper hai", against about 190 Hz on its neighbours, and "Bas…" added about 1 s of pauses. The avatar scene also had no ambience while the B-roll scenes around it did.
    - Fix: re-voice only the hook with "Bas," (2 credits) and splice it into the master narration.
    - **Rule:** after any TTS, run a per-line pitch check (`pitch.py`) and re-voice outliers more than 4 semitones off their neighbours.
    - **Rule:** carry ambience or room tone under every beat, so the track never drops to digital silence.
  - **"AI avatar size is very big on screen."** A full-frame close-up loses to the cinematic B-roll.
    - Fix: the presenter becomes a die-cut sticker cutout (Avatar V transparent WebM, lip-synced to the exact narration lines) that changes size and position per beat, over the HeyGen footage.
  - **"Captions look so bad."**
    - Fix: kinetic captions that rotate three looks by act (stroked Poppins, boxed Barlow Condensed, italic condensed).
    - Impact words get their own motion (slam, wobble, scramble, stamp, join, shake, or behind the presenter).
    - Motion accents carry the spoken words: era chips, the clay ledger, NOTE → GOLD, the payment tick, the recap row, the Bit of Sense card, the follow button.
  - **HeyGen Studio can't layer a cutout over footage or animate captions**, so the layering is composited (`shorts/src/episodes/ep001v5/`). Every picture is still a HeyGen render.
- **Cheap lip-synced cutouts:** join only the lines where the presenter appears, with 0.5 s pads, into one audio file. One transparent render (27 s, 10 credits) then serves every beat, via the offsets in `cutout-map.json`.

## Episode template and Ep 1 v6 (2026-10-09)

- **The template is the format.** `shorts/src/template/` + one `episode.json` (and `words.json`) per episode. Every choice is data:
  - scenes, presenter beats, impacts, chips, accents, stickers, SFX;
  - the caption band and the end screen.
  - Rules T1–T11 are in `content/research/template-research-2026-10.md`; changes are logged in `docs/TEMPLATE-CHANGELOG.md`.
  - Run `node pipeline/template/qa.mjs <episode.json> <words.json>` before rendering.
- **Captions live in one band (T1, user: "better align captions").** The centre is y 1262, x 505, max width 820, for every look.
  - Faces stay above y 1190: the bust chin is y + 360·s.
  - An impact word replaces the caption for its beat. A clip's own baked title (e.g. "5,000 YEARS") also hides it.
- **Presenter presence is about half the runtime, and it never repeats back to back (T9, user, 2026-10-09).**
  - Frames: bust, circle bubble, gold coin, magnifier lens, facecam, BREAKING news box, phone.
  - Moves: pop, peek, roll, drop-and-point-up, sway, shake, walk-in, grow.
  - One Avatar V render of the whole narration (29 credits for 83 s) lip-syncs every beat. Once an episode has more than ~8 beats, that beats joining lines.
- **Never crop the presenter's head in a frame (user, 2026-10-09: "the face is getting cut in coins").** In the source, the head runs from hair top ≈ 240 to chin ≈ 930, x 256–842, so about 400 px around (549, 620).
  - Every framed shape (bubble, coin, lens, facecam, news, phone) zooms the picture out inside the frame (`INNER` in `template/Cutout.tsx`) and is drawn larger on screen.
  - The crown, chin and ears always show, with a margin.
  - Check a close-up still of every framed beat before rendering.
- **Tone: exciting for Gen Z and millennials (user, 2026-10-09).** Energy comes from motion, SFX and reaction stickers, never from claims (see `content/brand/voice-guide.md`).
- **No EP chip, no progress bar (user, 2026-10-09: "I didn't like the episode name and timeline you added, looks really bad").** This overrides the kickoff's series marks ("EP n/101" chip top-left; the Ledger bar at 100 % on the last frame).
  - Both are off in the template (`hud` in `episode.json`, default off). The era chips move up to y 270.
  - The Ledger Line motif can still appear inside scenes (trust or credit lines, the blocks from Ep 71). It is just not a progress bar.
- **The episode title is pinned top-centre (user, 2026-10-10).** Ep 1 is renamed on screen to "What is money?", replacing "Money hai kya?".
  - Frame 0 shows it as the oversized headline over the hook footage.
  - After the first line it shrinks into a small, quiet pill at top centre and stays all episode (`hud.title: "pin"`).
  - It steps aside only for the Bit of Sense card, which takes it as its question and answers it, and for the end card.
  - Era chips sit just under it (y 345).
- **The Bit of Sense answers the title.** The card reads BIT OF SENSE / WHAT IS MONEY? / ~~PAPER~~ / TRUST / "a promise we all agree to keep".
  - No "AAJ KA" and no tiny sub-labels.
  - The precise claim is "money is an agreement; its value comes from trust". Keep the card wording true to that, not "money = trust" alone.
- **One prop per shot.** Never add a presenter frame that duplicates something the footage already shows: a second magnifier on the promise shot looked "disoriented". Never put a 0.7 s presenter bubble inside a fast transition (the time tunnel); the user called it "very bad".
- **A reference image is a quality bar, not a look to copy (user, 2026-10-10).** A gold luxury layout copied from a reference looked "completely odd". The end card stays in the episode's own language:
  - HeyGen photoreal footage;
  - the card fold;
  - Barlow italic headlines, era chips, the cream-outlined presenter sticker and the saffron FOLLOW pill.
- **The end card continues the last shot (2026-10-10).** HeyGen `image_to_video` from the final scene's last frame (3 credits) keeps the footage moving with no cut, then it folds into a photo card. The presenter carries on from the last beat's pose and says the follow line. Captions step aside; the card carries the words.
- **The end screen is short and loops (T4).** It holds:
  - tomorrow's curriculum title on a card;
  - the wordmark (its only appearance) and the tagline;
  - a profile bubble, FOLLOW and a save line;
  - the disclaimer.
  - The last 10 frames play into the exact frame-0 source frame, and the hook headline returns, so the replay is seamless.
- **Check footage for baked titles before placing graphics.** 02-rewind has "5,000 YEARS" from ~8.9 s, 08-1971 slams "1971" in at ~40.5 s, and 12-promise has its own magnifier. Record them as `clipEvents` and keep overlays clear of them.

## Ep 2 workflow: script first, stills-driven look (2026-10-10)

- **The user edits the script before anything is built.** The draft goes to them as an editable HTML page (`content/episodes/epNNN/draft/script.html`, published as an Artifact) with live word and time counters, a fact sheet and a Copy button. Only after they send the edited words do I convert it to the YAML episode page. A draft is never `spec.md`.
- **Fact-check before drafting.** For Ep 2 the barter claims were checked in the original texts (Smith, Jevons) and in Graeber's *Debt* for Humphrey's quote. Where scholars disagree the VO says "aksar" (often). Full log: `content/research/style-and-prompt-review-2026-10.md`.
- **Ep 2 can be built from stills.** The user will supply ChatGPT-rendered stills of themselves in about eight expressions (plain background, same face, KENDU tee readable, not mirrored). Motion comes from the template (card folds, parallax, stickers); lip-synced clips from HeyGen are optional. Only use stills the user approves.
- **Avatar stills come as PDFs (2026-10-10).** Extract them with `pipeline/avatars/pdfimg.py`, then cut them out with `pipeline/avatars/sticker.py`. Both need only PIL and run with `python -I`. On a white background the edge flood-fill gives a clean matte. The 22 px cream sticker border hides the hair fringe. It also keeps a dark outfit readable on the navy brand background. Check every set for:
  - likeness against the last episode's presenter;
  - mirroring (fringe side);
  - the outfit;
  - hands and teeth at full size.
  One outfit per episode: never mix stills and an avatar in different clothes.
- **Styles are chapter looks on one constant skeleton.** Captions, chips, FOLLOW and the presenter sticker never change, so every episode still looks like BitSense. The six candidates (collage, chalkboard, flat vector, isometric, blueprint, pixel) are in the research doc; none has performance data behind it.
- **Do not copy a third-party prompt wholesale.** The "Explainer Motion Studio" prompt conflicts with our rules on approval gates, burned-in captions and no real UIs. The adoptable parts are listed as T12 to T20 in the research doc, pending the user's approval.

- **Questions are multiple choice (user rule, 2026-10-10).** Every question to the user goes through AskUserQuestion with the recommended option first. Only uploads are asked for in plain text.
- **Titles are English (user rule, 2026-10-10).** Episode titles, the pinned headline and platform titles are English; the VO and captions stay Hinglish.

- **`create_speech` break tags overshoot (2026-10-11).** On eleven_v4 at 1.2×, `<break time="0.4s"/>` gave about 1.4 s of silence, and 0.3 s and 0.5 s gave about 1.0 s and 1.1 to 1.5 s. Either leave the breaks out and let punctuation pace the read, or trim the gaps afterwards inside silences found with `silencedetect` (free). The word timestamps around a break are unreliable: re-anchor them from the measured silence.
- **Stills-driven episodes run on the template (Ep 2).** Drawn scenes (`scenes[].art` plus an art registry), presenter stills (`stills[]`) and the end card from a still are all opt-in, so clip-based episodes are untouched. Log in-scene beats as `clipEvents`, or the pace check reports false 20 s gaps.

## Ep 3 look: Vox-style documentary collage (user, 2026-10-12)

- **Ep 3 is Vox style throughout, on Ep 1's skeleton.** The skeleton is the talking cutout in frames, the pinned title, the caption band, the BoS card and the end card. Kit: `shorts/src/episodes/ep003/vox/Vox.tsx`. Research and test: `content/research/vox-style-2026-10.md`.
- **The user kept three devices:**
  - quote clippings with a saffron highlighter (real sources only, quoted word for word, cuts marked "…");
  - hand-drawn circles, 1-2-3 badges and ₹ stamps on blank tags;
  - graphics stepped at 12 fps over smooth footage, with a sepia lean, grain and dust.
- **Dropped: the "JOB n" lower-thirds.** They repeat the caption. The caption band carries the words; the overlays point and quote.
- **Clips show hands and objects only (user rule, 2026-10-12).** No photoreal faces of AI-generated people. Every HeyGen prompt says "only hands, no faces"; a clip that shows a face is regenerated, never covered up.
- **"No text" in a prompt is not enough.** HeyGen still drew a calendar ("जनवरी 2024") and a fake Hindi newspaper. Name plain surfaces in the prompt (a bare wall, an empty shelf) and leave out paper, calendars, signs and screens.

## Content

- Ep 1 VO is 263 words at an estimated 150 wpm, giving 110.5 s total, with the Bit of Sense at 85.2 s. Real Bulbul timing can differ by ±5%. Re-check the 88 s rule after voicing.
