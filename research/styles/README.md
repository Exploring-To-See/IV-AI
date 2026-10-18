# 15 editing styles (from Ishan's link, 17 Oct 2026)

Source: an Instagram reel Ishan sent (instagram.com/p/DeZn_Q0g8ff), "15 Video Editing Styles That Every Editor Should Master". The list in his screenshot: Vox, Johnny Harris, MagnatesMedia, Iman Gadzhi, Ali Abdaal, Imperial, Maximize, Devin Jatho, Arsacre, Natt Jongsala, GRAWX, Sam Kolder, Kurzgesagt, LEMMiNO, Metro Media. The reel itself is unread (Instagram refuses automated readers) and its creator sends the 15 links only by DM.

**Status: cards written, frames pending.** On 18 Oct the channels were listed (each folder's `index.tsv` holds the latest 30 uploads with views; `sample.txt` the most-viewed one), but YouTube answered the first downloads with 429 Too Many Requests, so sampling stopped as the house rule says. The cards below come from what these channels are widely known for, not from frames we measured: no cut rates or numbers are claimed. Before a style is used as a template, sample its video (first 60 s, contact sheet, cut count) with `link-learn` and correct the card.

Fix for the next sampling run: ask for English subtitles only (`--sub-langs en`); the `en.*` pattern also requested every auto-translated track, which is what drew the 429.

| # | Style | Channel found | Most viewed of the latest 30 (18 Oct) | Best fit for Ishan's work |
|---|---|---|---|---|
| 1 | Vox | @Vox | "How to undo the damage of sitting all day" (a Gray Area podcast cut, not their explainer look; pick an explainer when sampling) | BitSense |
| 2 | Johnny Harris | @johnnyharris | "Is Fascism Back?", 7.8M views | BitSense history and money episodes |
| 3 | MagnatesMedia | MagnatesMedia (UCE4Gn00XZbpWvGUfIslT-tA) | "Rockefeller: The World's First Billionaire", 7.7M | BitSense money history; Ishan's personal brand |
| 4 | Iman Gadzhi | @ImanGadzhi | "Laziest Way To Make Money With AI", 1.6M | Ishan's personal brand, Kendu |
| 5 | Ali Abdaal | @aliabdaal | "you only need a phone", 1.0M | Ishan's personal brand, IV-AI explainers |
| 6 | Imperial | IMPERIAL (UCczAxLCL79gHXKYaEc9k-ZQ) | "The Most Famous Killing in History", 5.0M | BitSense history (needs 3D) |
| 7 | Maximize | not identified | | |
| 8 | Devin Jatho | Devin Jatho (UCdv-qNvPEyYiR6s1BbkoB2A), Shorts tab | listed | Ishan's talking-head reels, Kendu |
| 9 | Arsacre | Arsacre (UCjMPYoyp6QBZ0l_VKkHRoTQ) | not listed yet | Client launch videos (HouseView, Flexon, Sojourn), IV-AI pitch |
| 10 | Natt Jongsala | Natt Jongsala (UCDRfVyJDTMM-yubZuFqc0jA) | not listed yet | Reels for every brand |
| 11 | GRAWX | our guess: Gawx (Gawx Art, UCFDxyA1H3VEN0VQwfMe2VMQ); no "GRAWX" channel found | not listed yet | Hashtag Fridays, Kendu music and party content |
| 12 | Sam Kolder | @SamKolder | not listed yet | Sprint Society runs, Kendu events, party aftermovies |
| 13 | Kurzgesagt | @kurzgesagt | not listed yet | BitSense explainers |
| 14 | LEMMiNO | @LEMMiNO | "The Unbreakable Kryptos Code", 9.3M (listed 18 Oct) | BitSense Bitcoin arc; Unravel's calm premium motion |
| 15 | Metro Media | not identified | | |

## The cards

Each card: what defines the look, how to rebuild it in IV-AI's stack, and the caution. "Known for" lines are general knowledge, to be checked against frames.

**1. Vox (explainer collage).** Known for: archival footage and document scans with a highlighter swipe across the key line, paper and print textures, animated maps and charts that build on screen, a calm narrator over a music bed. Rebuild: HyperFrames with `hyperframes-animation` (draw-on highlighter, chart build), texture overlays from `media-use`; closest house style S5 Newsroom kinetic and S8 Diagram explainer. Caution: only real, sourced documents on screen (BitSense's no-invented-facts rule).

**2. Johnny Harris (map storytelling).** Known for: maps as the main stage with zooms from globe to street, hand-drawn annotations and arrows on maps, a desk of physical props and pinned notes, the presenter talking to camera between map sequences, warm filmic grade. Rebuild: map plates with SVG paths drawn on (`hyperframes-keyframes` for the zooms); BitSense's Ledger Line could travel across a map the same way.

**3. MagnatesMedia (business documentary).** Known for: archival photos given depth with 2.5D parallax and slow push-ins, newspaper headline inserts, a dark dramatic grade and score, chaptered story arcs about a founder or company. Rebuild: parallax from layered stills (cut-outs via background removal), push-ins in HyperFrames; pairs with S1 History mini-doc.

**4. Iman Gadzhi (cinematic personal brand).** Known for: cinematic talking head with shallow depth of field, luxury lifestyle b-roll, moody grade, bold kinetic keywords, heavy sound design (risers, whooshes, hits) and speed ramps. Rebuild: footage-led, so it needs Ishan's own shoot; captions and hits in HyperFrames, grade in FilmCraft or Resolve. Caution: lifestyle money claims are off-brand for BitSense.

**5. Ali Abdaal (clean educational talking head).** Known for: bright, friendly talking head, simple cuts, on-screen text callouts and screenshot pop-ups that support the point, very little flash. Rebuild: S7 Split talking head plus pop-up cards; the easiest style here to shoot on a phone.

**6. Imperial (3D animated history).** Known for: fully animated 3D history scenes (made in Blender, per a "How To Animate Like Imperial" tutorial found on YouTube), slow cinematic camera moves, narrator VO. Freelancers group it with Fern and Hoog. Rebuild: the hardest here; Three.js skills or Blender for scenes, HyperFrames for titles. Try one 5 s shot before committing a BitSense episode to it.

**7. Maximize.** Not identified: no channel by that name found in a YouTube search. Ask for the creator's DM links (comment "STYLES" on the reel) or the right handle.

**8. Devin Jatho (short-form talking head).** Known for: talking-head reels, and his captions specifically (per Submagic's write-up): Montserrat Extra Bold, all caps, three light colours, a glow and a floating motion. His channel also teaches realistic green-screen backgrounds. Rebuild: caption style in HyperFrames (`remotion-captions`-style word timing, glow via text-shadow); a ready look for Ishan's own reels. Caution for Unravel: no glow or float on brand text (calm, no bounce).

**9. Arsacre (SaaS motion graphics).** Known for: 2D/3D product launch videos for software, After Effects plus Blender, per his course titles ("SaaS Motion Graphics Masterclass", launch videos for SaaSWAVE). Rebuild: UI screens animated in HyperFrames (real screenshots, `hyperframes-keyframes` camera moves), EffectCraft for named effects. Fits a launch video for any client web build and the IV-AI pitch.

**10. Natt Jongsala (viral reel editing).** Known for: short-form viral reels and teaching them in CapCut ("MASTER CapCut in 30 DAYS", "4 hours editing tutorial - Viral Reel"); other editors post "How to edit like Natt Jongsala" breakdowns. The specific look is not checked yet: sample before writing more.

**11. GRAWX → our guess Gawx.** No "GRAWX" channel found; Gawx (Gawx Art) is the closest match, with films such as "Fred again..: Behind The Sound" and "Perfect Imperfection.". If right, this is the experimental, music-led film look. Confirm the handle before using it.

**12. Sam Kolder (travel hype edit).** Known for: transitions that hide the cut (whip pans, match moves, masking through objects), speed ramps on the beat, drone shots, saturated grade, music-first cutting. Rebuild: footage-led; transitions in HyperFrames or EffectCraft, beat markers from `hyperframes-cli beats`. The natural look for Sprint Society runs and party aftermovies.

**13. Kurzgesagt (flat vector science animation).** Known for: flat vector 2D animation with saturated colours on dark backgrounds, recurring bird characters, constant gentle motion, music by Epic Mountain, a calm explaining narrator. Rebuild: SVG scenes plus GSAP in HyperFrames, the S8 Diagram explainer pushed further. A strong candidate for BitSense's concept episodes. Caution: use our own characters and palette, never their birds.

**14. LEMMiNO (minimal dark documentary).** Known for: restrained dark visuals, precise motion graphics and 3D, clean sans typography, slow measured pacing, and his own ambient score. Rebuild: HyperFrames with ease-out only, long holds, one accent colour. Its calm, premium text motion matches Unravel's rule (no bounce, ease-out) better than any other style on this list.

**15. Metro Media.** Not identified: the name matches unrelated channels (a sound system, TV idents). Needs the right handle.

## What to do next
1. Sample styles 1 to 6 and 8 to 14 when YouTube allows: first 60 s, contact sheet, cut count, transcript (`link-learn` step 2, English subtitles only).
2. Promote the ones that hold up into `style-library` as S11 onward, starting with LEMMiNO (Unravel), Kurzgesagt and Johnny Harris (BitSense) and Sam Kolder (Sprint Society).
3. Ask the reel's creator for the DM links to settle Maximize, Metro Media and GRAWX.
