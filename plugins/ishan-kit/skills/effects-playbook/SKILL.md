---
name: effects-playbook
description: IV-AI's playbook of video effects, edits and motion techniques learned from reference creators, each with how to rebuild it in HyperFrames/GSAP/ffmpeg and when to use it. Use when planning or building a reel, short, ad or motion graphic and choosing effects, transitions, caption styles or edit rhythms; when a brief says "make it look like <creator>", "add a cool effect", "crazy edits", "keep people watching", or asks for a shot-by-shot effects or edit plan; and whenever creator-study adds techniques. Use it even when the brief only names a brand's mood (calm, premium, energetic), since the tone map picks the starting set.
---

# Effects playbook

Every entry was seen in a real reference (source given). Rebuilds use IV-AI's stack: HyperFrames compositions with a paused GSAP timeline (seek-safe, deterministic), ffmpeg for grading and assembly, free assets before paid generation. House rules still win: no bounce or overshoot on text, logo or UI; real product pixels for labels; claims only from approved copy; previews at 540×960 first.

New techniques arrive through `link-learn` and `creator-study`. Add them in the same format; keep the list grouped.

## How to use it on a brief

1. **Match the tone first, then pick.** Each entry's "Use when" says where it fits; the quick map below is the usual starting set. A calm premium brand and a fast explainer want almost opposite entries, so deciding the tone first prevents a pile of mismatched effects.

   | Tone | Start from | Keep out (stated in the entries) |
   |---|---|---|
   | Calm, premium product (Unravel) | Ken Burns on still plates, Real-pixel product over an AI plate | Neon scribbles, Cut on every spoken phrase |
   | Fast explainer or listicle (BitSense) | List that fills in, Cut on every spoken phrase, Karaoke captions with a highlighted keyword | |
   | Energetic promo or event (Kendu, Hashtag Fridays) | Neon scribbles and mixed media | |
   | Talking head or founder | Text behind the subject, Split talking head | |
   | Voiceover over stills or archive | Motion inside a held shot, One huge keyword, Ken Burns on still plates | |
   | Story with a payoff | Cold open on the climax, then loop; Word-by-word captions on coloured tabs | |

2. **Name the entry you used** for each shot or beat, so the plan can be checked against its source. Prefer a few techniques done cleanly over every entry at once: each extra effect competes for the same 1 to 2 seconds of attention.
3. **Mark anything not in this playbook** as your own suggestion with no reference behind it, and list it under "gaps to file" so `creator-study` or `link-learn` can confirm it later. This keeps the playbook a record of things actually seen working.
4. **List what needs Ishan before building:** any paid plate (AI composites, generated video or voice), product photos or footage, approved copy, and the 540×960 preview check.

## Hooks and openings

### Cold open on the climax, then loop
- **Looks like:** the first frame is the story's most dramatic moment; the last shot returns to it so the reel loops.
- **Seen in:** Hex Creatives history mini-doc (instagram.com/reel/DeTi33ICNIC).
- **Rebuild:** template `history-mini-doc`; put the climax plate at 0 s and repeat it as the final shot with the same framing so the loop is seamless.
- **Use when:** stories with a payoff (money history for BitSense, brand origin stories). Not for product demos.

### Text behind the subject
- **Looks like:** a huge title sits behind the speaker's head, in front of the background.
- **Seen in:** Johannes Forseth's "CLAUDE CODE" opener (instagram.com/reel/DbJ0mp1sbGL).
- **Rebuild:** cut the subject out (`hyperframes-cli remove-background`, local), stack background → title → subject cutout in the composition; animate the title with an ease-out scale.
- **Use when:** talking-head openers and founder content. Difficulty: medium.

## Cutting and rhythm

### Cut on every spoken phrase
- **Looks like:** a new image on each phrase, averaging 1.6 s per shot, never on silence.
- **Seen in:** asylum_decoded newsroom edit (instagram.com/reel/DeG7Hy4sKVi).
- **Rebuild:** template `newsroom-kinetic`; derive cut points from the word-timed transcript (phrase ends), not from a fixed beat.
- **Use when:** fast explainers and BitSense market topics. Too busy for calm brand reels like Unravel.

### Motion inside a held shot
- **Looks like:** few cuts, but collage pieces keep drifting, sliding and stacking inside each shot.
- **Seen in:** Kyle McCarthy archival collage (instagram.com/reel/DdUeIGQJzOM).
- **Rebuild:** each cutout as its own layer with a slow GSAP x/y/rotation drift (sine.inOut, 3 to 6 s); new pieces enter on the keyword.
- **Use when:** voiceover reels made from stills or archive material.

### Match cut on momentum
- **Looks like:** one round thing spins or scales toward the viewer and, at the fastest point of the move, the picture cuts to a different round thing in the same place, still moving the same way; the eye doesn't register the cut.
- **Seen in:** School of Motion, "Seamless Storytelling: The Power of Match Cuts in Animation" (schoolofmotion.com/blog/match-cuts, undated, read 2 Dec 2026): a twelve-frame move cut on frame six, the next shot picked up on frame seven, subject at the same position, shape matched across the cut. Method only.
- **Rebuild:** shot A's move runs frames 0 to 11 on one ease; cut after frame 5. Key shot B so its frame 0 matches A's frame 6: same screen centre (`toScreen()` of both subjects in the Brahmand kit), similar size, same direction and speed of spin or scale; B finishes the move on the second half of the same ease. Line subjects up from projected centres and radii, not by eye; check the cut frame by frame at 540x960 before any final.
- **Use when:** joining scenes or Parts through a shape that repeats (clock face to Earth to Saturn), or holding one thing constant while the backdrop jumps forward in time. Not for text, logos or UI (no-overshoot rule; type reads better on a plain cut).

### Sound roles: whoosh, riser, impact, click
- **Looks like (sounds like):** each sound effect has one job tied to the picture: a whoosh follows something moving (a pan, zoom, glide or throw), a riser holds the viewer before a reveal or scene change, an impact lands on the moment that matters, a click ticks each item of a fast sequence. Weight sets tone: heavy and slow is serious, light and high is fun, a short whip is comic or sudden, a soft long wind whoosh is gliding.
- **Seen in:** Tim Runia, "The ONLY 3 Sound Effects You Need to Tell Any Story" (YouTube JOm_EqBoW0M, 4 Mar 2026), captions read 3 Dec 2026: riser into impact ("build and drop") for reveals; a low rumble riser layered with a cymbal riser before a smash cut that drops into silence; music cut out and a deep impact on the new shot's first frame; a whoosh into an impact to make a cut stand out; "three or four related shots, each one hitting on a click". The video sells his SFX pack; method only.
- **Rebuild:** keep a ledger row per sound (file, licence, role, cue). In HyperFrames, place each sound by its cue, not by ear: a whoosh's loudest point on the fastest frame of its tween (Gavin Herman, 19 Nov), a riser's end and the bed's cut on the reveal's first word time, a deep impact on the new shot's frame 0, a click on each item's entry frame. Render a 0 to 10 s SFX-only stem and check every hit against the ledger before the mux, then run the full-length loudness check.
- **Use when:** a Part has a twist or reveal, a camera glide, or a list that fills in. Not on every cut (Brahmand BRAND keep-out "whoosh on every cut"), not on caption chunks, and not more than one deep impact per Part on a calm brand.

## Text and captions

### One huge keyword, the rest small
- **Looks like:** one heavy white word per beat, the rest of the sentence in small words scattered around it.
- **Seen in:** Kyle McCarthy (DdUeIGQJzOM).
- **Rebuild:** split the transcript per beat; the stressed word gets the display style, the others a small style placed around it; enter with ease-out, no bounce.

### Highlighter sweep on quoted text
- **Looks like:** a pink highlighter draws across a line of newspaper text as it is read.
- **Seen in:** asylum_decoded (DeG7Hy4sKVi).
- **Rebuild:** a rectangle behind the text with `scaleX` 0 → 1 from the left (power2.out, 0.4 s), timed to the spoken words.

### Word-by-word captions on coloured tabs
- **Looks like:** serif caption words appear one at a time on solid tabs.
- **Seen in:** Hex Creatives (DeTi33ICNIC).
- **Rebuild:** template `history-mini-doc` caption track; one tab per word from the word timings.

### List that fills in as it's read
- **Looks like:** an empty numbered list is visible from frame 0; each item's name appears as it is spoken while an example card swaps beside it.
- **Seen in:** Let's Design (instagram.com/reel/Dcv4bXgqYLT).
- **Rebuild:** template `listicle-build`.
- **Use when:** "N things" reels; strong for saves.

### Karaoke captions with a highlighted keyword
- **Looks like:** captions follow the voice word by word; the keyword turns yellow.
- **Seen in:** RickTheEngineer diagram explainer (instagram.com/reel/DdrHAI1MrFb).
- **Rebuild:** caption track from word timings; colour the keyword with a GSAP `color` tween at its start time.

## Layouts

### Split talking head (Kallaway style)
- **Looks like:** top half is a white canvas with animated cards and big type; bottom half is the facecam; short captions at the split.
- **Seen in:** Johannes Forseth (DbJ0mp1sbGL), style S7.
- **Rebuild:** two regions in one composition; the motion lives in the top half; the speaker's footage is masked to the bottom half.

### Shot and reverse shot with top-centre captions
- **Looks like:** a two-character deadpan dialogue, cutting between speakers, captions top centre.
- **Seen in:** Can We Build This? (instagram.com/reel/DePGWqgThxq).
- **Rebuild:** template `dialogue-skit`.

### Diagram that builds itself
- **Looks like:** one continuous board where component cards appear and connect as they are explained; no cuts.
- **Seen in:** RickTheEngineer (DdrHAI1MrFb), style S8.
- **Rebuild:** SVG cards and connector paths drawn with a stroke-dashoffset tween; camera pans with a seek-safe keyframe (`hyperframes-keyframes`).

### Tutorial device frame with zoom, tap ripple and cursor
- **Looks like:** a phone or laptop mockup holds the screen recording; the camera pushes into the region being used, a ring ripples where the finger taps, a cursor glides to each click, and a callout sits beside the zoomed device.
- **Seen in:** our own long-video kit (`templates/long/kaise-kare/`, 26 Oct 2026), built for Hinglish phone how-tos.
- **Rebuild:** template `kaise-kare`, `mode` phone or laptop. Move the cursor with x/y transforms (left/top fails `gsap_non_transform_motion` lint); keep tap rings at opacity 0 until their beat; put layout transforms on a wrapper and animate the child.
- **Use when:** any screen tutorial; cut the phone beat to 9:16 with `shortsSafe` for Shorts.

### Mascot corner pop-up with a speech bubble
- **Looks like:** a small character pops into a corner and asks the beginner's question in a bubble ("Bhaiya, yeh free hai?"), then leaves.
- **Seen in:** `templates/long/kaise-kare/` (Botu), 26 Oct 2026.
- **Rebuild:** character SVG on a wrapper anchored to the corner, one damped landing (characters may bounce, text may not), bubble text with ease-out; out in half the in-time.
- **Use when:** long explainers that need a pattern interrupt every 30 to 60 s.

### Two talking characters with lip sync from their own voices
- **Looks like:** two cartoon characters on screen, each mouth moving only with its own AI voice, captions under the speaker, speaker tag highlights.
- **Seen in:** our talking-characters demo (`productions/chai-pe-ai/demos/talking-characters/`, 26 Oct 2026), Kokoro voices, no human recording.
- **Rebuild:** one wav per character; `tools/mouth_timeline.py` turns each into mouth shapes (syllable-relative loudness: local 0.3 s max, 10 dB window, 2-frame hold); swap mouth layers per frame in HyperFrames; caption breaks from Whisper word timings. Upgrade: Rhubarb Lip Sync visemes; GPU route: Wan2GP InfiniteTalk or MultiTalk.
- **Use when:** faceless channels with a cast (Brahmand), dialogue Shorts, explainers where Ishan should not record.

## Effects

### Neon scribbles and mixed media
- **Looks like:** hand-drawn neon scribble bursts, red silhouettes, glossy 3D type, surreal composites, VHS colour blooms.
- **Seen in:** Ewerton Junior (instagram.com/reel/DdMbG47xUDK), style S6.
- **Rebuild:** scribbles as SVG paths drawn on with stroke-dashoffset; silhouettes from a cutout filled with a flat colour; VHS bloom with ffmpeg (`gblur` + `colorbalance`, slight chroma shift). The surreal composites in the original came from an AI tool: treat them as a paid plate needing approval.
- **Use when:** energetic promo and event reels (Kendu, Hashtag Fridays). Never on Unravel (premium, calm).

### Ken Burns on still plates
- **Looks like:** slow push-ins and drifts that give period photos or product stills motion.
- **Seen in:** Hex Creatives (DeTi33ICNIC); Unravel reel jar reveal.
- **Rebuild:** `hyperframes-keyframes` scale 1.0 → 1.08 over the shot with a slight x/y drift, ease-out; one direction per shot.

### Real-pixel product over an AI plate
- **Looks like:** an AI-generated scene with the real product composited in, so the label is always correct.
- **Seen in:** Unravel rough cut (burst 1.6 to 3.6 s, built by `tools/jar_seq.py` in the Unravel repo).
- **Rebuild:** render the product PNG as an RGBA sequence with its own push-in, overlay it on the plate, and grade both together.
- **Use when:** any brand reel with a readable label (house rule).

### Calm text entries (Ben Marriott's type set)
- **Looks like:** English text that arrives fast and settles, never bounces: short-travel position plus fade on the steepest ease-out; a 104 to 100 % scale with blur 20 to 0 ("focus-in"); text rising out of a 2 px line that draws from its centre (trim 50/50 to 0/100, text masked above the line, a mirrored copy below); a slow tracking creep (+30 on 600, about +5 %, over about 5 s) for a title card; a thin 2 pt stroke with a 35 % fill revealed by a feathered mask moving up.
- **Seen in:** Ben Marriott, "5 Essential Type Animations in After Effects" (YouTube jS1YMWkm4DQ, 31 Oct 2020; captions read 25 Nov 2026). Method only.
- **Rebuild:** canvas in `templates/brahmand-kit/kit/core.js` as pure functions of t: opacity and position on the same ease-out quart, `g.filter = "blur(Npx)"` for focus-in, a `clip()` rect for the line mask, `g.letterSpacing` for tracking. Keep caption outlines as they are (legibility, not the decorative stroke).
- **Use when:** end and bridge cards (Brahmand `bridgeCard()`), a single key-fact chip, the long video's episode-title card and end plate. Text out of a line at most once per video.

## Learning queue
Creators to study next with `creator-study` (on Ishan's computer):
- @willrvail (Will Vail), from instagram.com/reel/Deb-VcJRpxp: breaks down how other creators' effects and edits are made. Ishan asked (14 Oct 2026) to study the whole page and add his techniques here. Instagram refuses automated readers, so this waits on Ishan uploading 10 to 20 of his breakdowns (or a YouTube channel if he has one).
- jason_swet profile: Instagram, so it also waits on uploads.
- Hindi science leaders for Brahmand (T12, 26 Oct 2026): Kurzgesagt's Hindi channel (@kurzgesagt_hi), GetsetflySCIENCE (@GetSetFly), Sleep Over It (@sleep_over_it). Listings, thumbnails and packaging findings are in `research/creators/`; the 10 videos to break down are marked in each `index.tsv`. YouTube's bot check stopped the downloads, so no motion technique is filed yet. Waiting on Ishan: run the PowerShell download in `research/creators/brahmand-copy-and-avoid.md` on his PC, or upload the files. Then measure Kurzgesagt's camera moves and per-sentence visual changes, Getsetfly's host-versus-visuals ratio, and the faceless pair's slow-pan pacing, and add the recipes here.
