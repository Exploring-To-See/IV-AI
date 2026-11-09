# IV-AI Brahmand Week 1: production plan (T7, producer)

Plan only. **No HeyGen or other paid call was made to write this.** The approved budget is about 320 HeyGen credits. Ishan's rule from 8 Nov: check the balance before and after every call, and stop and ask if the total runs more than 10% over (above 352).

Inputs read:
- Scripts: `v6-ivai-log/REEL1.md` (draft 4) and `WEEK1.md` (draft 2).
- `LAUNCH-KIT.md` sections 6 and 9, and `SERIES-BIBLE-v2.md` section 8.
- The last build, `parts/ep01-reel1-v7/` (`reel1-sf.js`, `tools/mix.py`, `heygen-test/README.md`, `render-ishu/README.md`).
- `templates/brahmand-kit/`, `shorts/README.md` and `parts/ep01-reel1-v6/CLIPS.md`.
- Both teams' `decisions.md`.
- The asset library entries.
- The skills gated-production, heygen-playbook, effects-playbook and ai-music-and-sound.

The shot tables follow the current script drafts, row by row. **Revision 2 (9 Nov)** brings in the hook-writer's winners (`agents/hook-writer/out/HOOKS.md`):
- the new frame 0 and first shots for every post;
- the new first lines for Reels 1, 2, 3, 6 and 7, the teaser (no "Namaste") and the long-video cold open.

The scriptwriter (T2) may still edit other lines. Each route is chosen by what the picture is, not by its words, so when the orchestrator merges a rewritten row, it keeps the route of the picture that row shows. A row with a new kind of picture defaults to route (a).

---

## 0. Decisions this plan makes (and why)

1. **IV-AI's hero moments are mostly free.** The kit draws IV-AI from Ishan's exact render (`cast-final/src/ivai-image.js`), with its screen-face talking from `mouth.json`, a blink, a bob, a glow and an eye-glint. The bible says IV-AI is "always Ishan's satellite render, never redrawn". HeyGen `reference_to_video` redraws the satellite with a model. So route (d) is kept for one or two moments per Reel where IV-AI has to *move through* the world in a way a still can't (flying beside a wing, swooping over hills). The rest of the heroes come from the kit or from (c).
2. **(c) beats (d) for picture motion.** `image_to_video` starts from *our* frame, so the world matches the free kit shots. It held the painted style in all 5 test clips on 7 Nov. It costs about 3 credits a clip, against about 6 for 5 s of (d).
3. **No AI faces, ever.** Route (c) and (d) prompts allow hands only. Real people (Shukla, Chandrasekhar, Rossi and Hall, Hafele and Keating) never go through an AI model. The clips from 7 Nov with Ishu in them (`heygen-test/a1` to `a5`, `render-ishu/r1` to `r5`) are retired along with Ishu and are not reused.
4. **Clips stay at 768p.** 2k bills 3×, and 1080p is unmeasured for these tools. The kit upscales inside the composite, which is what v7 did.
5. **Never in Week 1:**
   - Seedance cinematic avatar (the 177-credit trap).
   - Video Agent (about 40 credits a minute; we composite ourselves).
   - Avatar renders.
   - `text_to_video` (photoreal is the look Ishan rejected on 5 Nov). We reuse the 12 clips already paid for.
6. **Frame 0 = the cover, and it is always built in the kit** (rule from T1, 9 Nov). In the first frame of every post:
   - IV-AI is already moving, with "LOG 00N" on its screen.
   - The cover is that same frame 0 with the hook text card on it.
   - Hawking and Shukla never appear in frame 0.

   How it is built:
   - **IV-AI at frame 0 is always the kit's own layer**: the exact render, with "LOG 00N" drawn on its screen by our code, bobbing or gliding. It never comes from a (d) clip, and never sits inside a (c) clip, because the model garbles text and drifts the satellite.
   - When frame 0 needs a moving world, the world is a (c) clip made **without IV-AI**. `image_to_video` starts on our composed frame, so frame 0 is pixel for pixel our frame. The prompt keeps a clear patch of sky where the kit lays IV-AI on top.
   - The cover JPG is rendered from the same timeline at t = 0 (`render.mjs --still 0` at 1080×1920, with the hook card on), so the cover and frame 0 can never disagree. The designer (T6) rebuilds the `launch/kit-v2/out/cover-*.jpg` set from these stills.
   - Frame-0 rules:
     - IV-AI sits in the upper middle, at least 22% of the frame width, so "LOG 00N" can be read on a 390 px phone preview.
     - The hook text sits inside the middle 3:4.
     - Nothing important goes in the bottom 20% (the platform UI).

## 1. Unit costs used (measured on this account; the source is given for each)

| Call | Measured | Plan value | Source |
|---|---|---|---|
| `create_speech`, Manav | about 4 credits per 80 s; a 25 s take cost 1 to 2 | **0.05 per second, rounded up per call** | heygen-playbook; `voice-test/round4/README.md` |
| `image_to_video`, 768p, 6 to 8 s | 15 credits for 5 clips (1,183 → 1,171 after 4, then one 8 s clip) | **3 per clip** | `heygen-test/README.md` |
| `reference_to_video`, 768p | 41 credits for 36 s across 5 clips (1,168 → 1,127) | **about 1.14 per second; 5 s = 6, 6 s = 7** | `render-ishu/README.md` |
| `text_to_video` | 12 clips plus narration = 40 (223 → 183) | not used (12 clips reused for free) | `parts/ep01-reel1-v6/CLIPS.md` |

The balance was last seen at 1,127 (7 Nov). Expected after Week 1: about 1,127 − 320 = about 807, or more if the reserve is not used.

## 2. Routes and the assets each one may use

| Route | What | Licence (named) | Credit line |
|---|---|---|---|
| **a** | Our kit: `templates/brahmand-kit/` (three.js r181 **MIT**, GSAP 3.15 **GSAP Standard License**, fonts Anek Devanagari and Mukta **SIL OFL 1.1**). Also the style-frame paint and shaders (`style-frame/src/paint.mjs`, `scene.js`, `black-hole/index.html`), all **ours** | as listed | none needed |
| a | Saturn maps (Solar System Scope) | **CC BY 4.0** (read 26 Oct) | "Saturn maps: Solar System Scope, CC BY 4.0, shaded and recoloured" |
| a | **Earth maps in `brahmand-kit/assets/textures/earth-*-2k`** | **NOT RECORDED** (no CREDITS line; KIT-NEEDS row 16 says "texture licence to record") | Must be fixed before the first publish (risk R4). Swap for Solar System Scope's 2k Earth maps (CC BY 4.0) if the source can't be traced |
| a | Existing paid clips `shorts/public/brahmand/r1/c01` to `c12` (HeyGen `text_to_video`, ours, already paid) | HeyGen output made on our paid plan | none; AI label rules (section 7) |
| a | Optional props: Kenney Space Kit (**CC0**), Poly Haven HDRIs and foil textures (**CC0**) | CC0 | none |
| a | Optional 3D: NASA 3D Resources (ISS and spacecraft, *if the model is in the repo's list; check before planning on it*) | **NASA Media Usage Guidelines** (no NASA logo, no implied endorsement) | "Model: NASA" |
| a | SFX in `shorts/public/brahmand/sfx/` (HeyGen catalogue) | HeyGen terms (see R6) | none |
| a | SFX in `plugins/video-kit/skills/media-use/audio/assets/sfx/` | **Pixabay Content License** | none |
| **b** | NASA Image and Video Library, the NASA SVS 2024 black-hole visualisation, NASA SDO Sun, and ISS crew Earth photos of India at night | **NASA Media Usage Guidelines** (read the item page on download; some items carry third-party rights; identifiable people need care, R7) | the item's own credit, e.g. "NASA's Goddard Space Flight Center"; Hawking: "Photo: NASA/Paul E. Alers" |
| b | ESA/Hubble or ESA/Webb (Andromeda, deep fields) | **CC BY 4.0** (the full credit line from the item, changes noted) | e.g. "ESA/Hubble …, CC BY 4.0, cropped and graded" |
| b | Einstein 1921 by F. Schmutzer (Wikimedia Commons; download still pending after a 429) | **Public domain** (per the file page, checked 27 Oct) | "Photo: Ferdinand Schmutzer, 1921 (public domain)" |
| **c** | HeyGen `image_to_video` on our composed, text-free 9:16 frame | output on our paid plan | — |
| **d** | HeyGen `reference_to_video`. References: IV-AI's render (HeyGen asset `cdfa9d0ab1904a5292daddc545cde097`, already uploaded) plus our world still | output on our paid plan | — |

**Never used:**
- Interstellar stills or the Endurance design.
- Nobel medal art or logos.
- Scans of Science journal pages.
- Images from ISRO, TIFR (GRAPES-3) or IIA (Hanle). Their terms are unclear, so we draw our own and label the shot "illustration".
- Airline liveries.
- The oseiskar black-hole sky image (CC BY-NC).
- Any drawn map of India's borders (R8).

Each route-(b) item gets a row in a new `productions/brahmand/parts/w1-assets/CREDITS.md` *at download time*: URL, licence text read, date, and changes made. The orchestrator creates the file; I write only inside my out folder.

---

## 3. Shot lists

Legend:
- **★ Hn** marks an IV-AI hero moment.
- Credits are the plan values from section 1.
- (c) frames are composed in the kit with **no text**; captions and numbers are added after, because the model garbles text.
- Rows longer than about 3 s get a second picture inside the same route (a camera move, a new layer, or a number landing), to keep a new picture every 2 to 3 s (bible section 5).

### Teaser: "Meet IV-AI" (about 16 s, about 40 words; no "Namaste"; voice 1)

New first line: "Clock check. Mera clock aaj phir tumhare clock se aage nikal gaya." Hook text: MY CLOCK RUNS AHEAD OF YOURS. The strategist (T4) owns the cover words; MEET IV-AI may stay as the end card.

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| T1 (frame 0) | ★ H1: IV-AI mid-boot in orbit, its screen flickering "LOG 000". A clock readout on its face ticks ahead of a small clock glowing on India's coast below. Hook card on | a | kit: IV-AI layer (boot flicker and LOG 000 drawn on the screen) + kit night Earth (India's coast as lights, no borders) + a kit `clock()` glow | 0 |
| T2 | ★ H2: the boot finishes; the panels catch the sun; IV-AI turns to camera ("Main IV-AI hoon, ek chhota sa satellite...") | a | kit: turn plus the talking face from `mouth.json`. **Was a (d) clip; dropped**, because frame 0 is now mid-boot, so the power-on is already happening in the kit | 0 (was 6) |
| T3 | Flashes of the 7 worlds ("Pehla season: TIME") | a | frame 0 stills from the built Reels | 0 |
| T4 | ★ H3: IV-AI holds as the end card lands ("MEET IV-AI" or the cover words) | a | kit typography | 0 |
| | **Teaser total** (voice only) | | | **1** (was 7) |

### Trailer: "7 days of TIME" (about 28 s; voice 2)

New first line: "Saat din. Saat true stories. Sab time ki, sab sach." Then the flashes run as written. Hook text: 7 DAYS. 7 TRUE STORIES OF TIME.

| # | What we see | Route | Credits |
|---|---|---|---|
| 1 (frame 0) | ★ H1: seven dark tiles in a row, SUN to SAT, each holding its Reel's cover silhouette. Tile 1 lights as a clock ticks, and IV-AI (kit layer, "LOG 000") drifts along the row | a: kit layout + the 7 frame 0 stills | 0 |
| 2 to 8 | Each tile opens into a flash of its Reel's hook shot, then closes; the next tile lights | a: cut from the Reels' own footage | 0 |
| 9 | ★ H2: IV-AI closes on "Season 1: TIME. Sunday se." | a | 0 |
| | **Trailer total** (voice only) | | **2** |

### Reel 1: You time travel every day (287 words, about 117 s; voice 6)

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: a phone glows in a hand on a busy Indian street at night; the map's blue dot pulses and drifts at about 5 s. Above, IV-AI glides across the sky, with "LOG 001" on its screen. Hook card: YOU TIME TRAVEL EVERY DAY. New line: "Tum roz thoda sa future mein jaate ho. Ise ignore karo, toh tumhara map roz 10 km galat." | c + a | C1 world only (no IV-AI): painted street from paint.mjs + hand + our map UI; "crowd bokeh drifts, slow push; keep the upper sky clear". The kit's IV-AI layer and the blue dot (kit, so the drift times to the voice) go on top. Fallback world: `c06-phone` (a), if its contact sheet leaves room for IV-AI | 3 |
| 2 | Pull up through the city lights into orbit; IV-AI turns to camera ("Main IV-AI hoon...") | a | kit: one continuous camera (city plate → shader sky → Earth); IV-AI grows from the frame 0 glide into close-up | 0 |
| 3 | ★ H2: IV-AI flies alongside a GPS satellite; a clock opens on its side; "20,200 km" | d | D1: IV-AI ref + our GPS-satellite still (kit primitives or Kenney CC0, restyled); 5 s | 6 |
| 4 | Four light-lines from four satellites to one phone | a | kit Earth + `lightRay` | 0 |
| 5 | The lines become four circles that cross at one blue dot | a | kit 2D map overlay | 0 |
| 6 | The dot jitters; "1 ns = 30 cm"; IV-AI leans in | a | kit | 0 |
| 7 | IV-AI's face narrows; Einstein's 1915 page flutters past | a / b | our drawn page (no real text), or Einstein 1921 Schmutzer (PD) | 0 |
| 8 | The satellite clock spins faster than a ground clock; "+45 µs" | a | kit `clock()` props | 0 |
| 9 | Speed lines; IV-AI races beside the satellite; "−7" | c | C2: our composed frame (IV-AI image + satellite + streaks) | 3 |
| 10 | ★ H3: "+38 µs / day" lands big; eye-glint chime | a | kit face `eyes` + `slam()` | 0 |
| 11 | Down to the phone; the dot slides off the road; "+10 km / day" (now a callback to the hook: "Yaad hai wo 10 km?") | a | kit map, repeating the frame 0 phone framing so the callback reads | 0 |
| 12 | The dot lands in another city; "70 km / week" | a | kit, as a night-lights view, not a border map (R8) | 0 |
| 13 | Gloved hands tune a satellite clock before launch; the dot snaps back | a | existing `c05-lab` (atomic clock, gloved hand), graded to the brand. Fallback (c) | 0 |
| 14 | ★ H4: IV-AI swings over India; NavIC's satellites glint above the subcontinent | d | D2: IV-AI ref + our kit still of night-side India; 5 s | 6 |
| 15 | One satellite's three clock lights go dark, one by one | a | kit satellite prop with 3 lamps | 0 |
| 16 | The satellite still blinks; its line to the map fades | a | kit | 0 |
| 17 | Back up to orbit: city lights below, IV-AI looking down | c | C3: composed frame of IV-AI over the kit's night Earth, slow drift | 3 |
| 18 | IV-AI waves (cable arm); Earth turns; end pill "Tomorrow: 1971, four clocks fly round the world" | a | kit | 0 |
| | **Reel 1:** 3 (c) = 9 · 2 (d) = 12 · voice 6 | | | **27** |

### Reel 2: The clocks came back disagreeing (about 255 words, about 104 s; voice 6)

New lines:
- Line 1: "Ye clocks abhi duniya ghoom ke aaye hain. Aur inka time match nahi kar raha."
- Line 2: "1971. Hafele aur Keating ka experiment. Main IV-AI, aur ye kahani ek heist jaisi hai."
- Hook card: THE CLOCKS CAME BACK DISAGREEING.

The heist opens on the end (H1), so the 1970s lab moves from row 10 to frame 0, and row 10 returns to the same clip.

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: the clock boxes arrive at the observatory lab; a "≠" blinks between the readouts; IV-AI peers in at the doorway, "LOG 002" on its screen | c + a | C3 world only: composed painted 1970s lab with clock racks, the boxes being wheeled in (no people's faces, no USNO logo or real building). The kit's IV-AI layer, and the "≠" and readouts (kit text), go on top | 3 (C3, moved up) |
| 2 | A 1971 airliner bursts out of dawn clouds ("1971. Hafele aur Keating...") | c | C1: our painted early-70s jet with **no livery**, over a painted dawn cloud deck | 3 |
| 2b | ★ H2: IV-AI glides beside the wing ("Main IV-AI...") | d | D1: IV-AI ref + our C1 frame; 5 s | 6 |
| 3 | Inside: the clock boxes ticking, strapped in | c | C2: composed painted cabin with the boxes (no people) | 3 |
| 4 | The plane's clock dial slows next to a ground clock | a | kit clocks | 0 |
| 5 | The plane climbs; the gravity glow fades with height | a | kit diagram | 0 |
| 6 | Split screen: speed lines (−) and altitude (+) on two meters | a | kit | 0 |
| 7 | Pull out: Earth spinning under the plane's path | a | kit Earth + path arc | 0 |
| 8 | Two planes on the globe, long vs short speed lines | a | kit | 0 |
| 9 | Two counters: "east −", "west +" | a | kit | 0 |
| 10 | Back to the frame 0 lab: the boxes are opened and compared (the loop closes) | a | the rest of C3 (its last 3 s) + kit readouts | 0 |
| 11 | ★ H3: "−59 ns" and "+273 ns" land big; eye-glint | a | kit | 0 |
| 12 | The predicted numbers slide in beside the measured ones | a | kit typography | 0 |
| 13 | A second splits into a billion slivers | a | kit shader | 0 |
| 14 | A journal page flutters; newer clocks glow | a | our drawn page with only "Science, 1972" (no scan) | 0 |
| 15 | A window seat over India at dusk, the wing lit | a → c | existing `c04-plane`, graded; C4 only if it fails the preview | 0 (3 if C4) |
| 16 | A wristwatch ticks on the passenger's wrist | a | kit clock as a wristwatch, hand only | 0 |
| 17 | ★ H4: IV-AI loops round Earth and winks ("bina ticket ke") | d | D2: IV-AI ref + kit Earth still; 5 s | 6 |
| 18 | End pill: "Tomorrow: the particles that shouldn't reach you" | a | kit | 0 |
| | **Reel 2:** 3 (c) = 9 (+3 if C4) · 2 (d) = 12 · voice 6 | | | **27 (30 with C4)** |

### Reel 3: These shouldn't get past 660 m (about 250 words, about 101 s; voice 6)

New line 1: "Inhe lagbhag 660 metre mein khatam ho jaana chahiye. Phir bhi ye Ooty mein zameen tak pahunchte hain." Hook card: THESE SHOULDN'T GET PAST 660 M.

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: one muon falls past IV-AI, its "2.2 µs" timer running out; the "660 m" ruler stops far above the hills; "LOG 003" on IV-AI's screen | a | kit: IV-AI layer + muon streak + timer + ruler (all kit graphics, deterministic) over a painted Nilgiri ridge plate with parallax | 0 |
| 1b | "Phir bhi ye Ooty mein...": streaks keep falling through the glowing air all the way to the Nilgiri hills | c | C1, moved from frame 0 to about 4 s: composed painted ridge + shader air glow + streaks | 3 |
| 2 | ★ H2: IV-AI looks down at the atmosphere's edge ("Main IV-AI hoon...") | d | D1: IV-AI ref + kit Earth-limb still; 5 s | 6 |
| 3 | A ray hits the air; a spray of muons | a | kit particle shower | 0 |
| 4 | A muon with a tiny timer, "2.2 µs" | a | kit | 0 |
| 5 | A ruler drops from the sky: "660 m" | a | kit | 0 |
| 6 | The ruler stops far above a mountain; empty ground below | a | kit + painted silhouettes | 0 |
| 7 | A 1940 bench with a clicking counter; a mountain, then a city | c | C2: composed painted 1940 bench and counter (no faces); the mountain and city are (a) silhouettes | 3 |
| 8 | The Denver counter keeps clicking | a | kit counter digits | 0 |
| 9 | A muon with speed lines; its timer slows | a | kit | 0 |
| 10 | ★ H3: "×7 slower" lands big; eye-glint | a | kit | 0 |
| 11 | The ruler stretches down past the mountain; "4.6 km" | a | kit | 0 |
| 12 | Two timers side by side: the muon's and ours | a | kit | 0 |
| 13 | Chip: "Rossi & Hall: counts matched time dilation, roughly" | a | kit typography | 0 |
| 14 | ★ H4: IV-AI swoops down over Ooty's hills to a long hall of steel tubes | d | D2: IV-AI ref + our painted ridge and hall (an illustration, labelled as one); 5 s | 6 |
| 15 | Rows of counters light up as muons pass | a | kit: a three.js grid of tubes lighting in a ripple (deterministic) | 0 |
| 16 | A muon lands beside a chai cup on a hill-station balcony; IV-AI peeks in (kit layer) | c | C3: composed balcony + the style-frame chai glass art (ours) + IV-AI image | 3 |
| 17 | End pill: "Tomorrow: your head is older than your feet" | a | kit | 0 |
| | **Reel 3:** 3 (c) = 9 · 2 (d) = 12 · voice 6 | | | **27** |

### Reel 4: Your head is older than your feet (249 words, about 101 s; voice 6)

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: a Mumbai high-rise at dusk, with IV-AI already hovering at the glowing 20th-floor window, "LOG 004" on its screen. The building's lights come on floor by floor. Hook card (line unchanged) | c + a | C1 world only: composed painted high-rise in the style-frame city language, with a slow push. The kit's IV-AI layer and the floor-by-floor lights (a kit mask, so they rise in time with the voice) go on top | 3 |
| 2 | IV-AI turns from the window to camera ("Main IV-AI hoon. Ye mazaak nahi, yaar...") | a | kit turn and talking face over the rest of C1. **Was a (d) "peeks in" clip; dropped**, because frame 0 now has IV-AI at the window | 0 (was 6) |
| 3 | Space bends like a sheet under Earth; clocks slow near it | a | kit spacetime grid + clocks | 0 |
| 4 | IV-AI's clock spins a little faster than one on the ground | a | kit | 0 |
| 5 | Zoom down from orbit into the building | a | kit continuous camera, Earth → city plate | 0 |
| 6 | A wall clock shrugs; an atomic clock glows | a | kit | 0 |
| 7 | A lab: two clocks, one a foot higher | c | C2: composed painted lab bench with two rigs, one raised (we don't reuse `c05-lab` here: Reel 1 already used it) | 3 |
| 8 | ★ H2: "33 cm" lands big; eye-glint | a | kit | 0 |
| 9 | A staircase; a figure two steps up; "+90 ns / lifetime" | a | kit diagram silhouette (no face) | 0 |
| 10 | A glowing atom cloud; a 1 mm ruler | a | kit shader | 0 |
| 11 | The ruler tick pulses | a | kit | 0 |
| 12 | Back to the high-rise; a "60 m" bracket | a | C1's last frame + kit bracket | 0 |
| 13 | "+16 µs / lifetime" glows beside the window | a | kit | 0 |
| 14 | A person standing; a bracket head to feet, "+476 ns" | a | diagram silhouette | 0 |
| 15 | A hill town at night, warm lights, a toy-train track | c | C3: composed painted hill town (generic, no real landmark) | 3 |
| 16 | ★ H3: IV-AI turns towards a faint black-hole glow; end pill "Tomorrow: 6 hours near a black hole" | a | kit + a small render of our black-hole shader | 0 |
| | **Reel 4:** 3 (c) = 9 · 0 (d) · voice 6 | | | **15** (was 21) |

### Reel 5: 6 hours here = 36 min younger (259 words, about 105 s; voice 6)

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: IV-AI, small and silhouetted against the swirling disc, edges along it, nervous, "LOG 005" on its screen. A small ship's clock barely ticks. Hook card (line unchanged) | a | `style-frame/black-hole/index.html` (ours, seeded, the disc swirling from frame 0) + the kit's IV-AI layer (rim-lit by the disc) + a kit `clock()` | 0 |
| 2 | IV-AI drifts nearer, its screen face nervous ("Main IV-AI hoon... thoda darr raha hoon") | a | kit: IV-AI layer over the shader. **Was a (c) composite; dropped**, because the kit does the same drift with the exact render | 0 (was 3) |
| 3 | A camera probe falls towards the disc; "NASA, 2024" | b → a | NASA SVS 2024 visualisation **only after its page licence is read** (FACT-CHECK N-note). Fallback: our shader with a probe | 0 |
| 4 | The Milky Way's centre glows; "4.3 million Suns" | a | kit sky shader | 0 |
| 5 | A small ship orbits close; a mothership waits far away | a | kit (Kenney CC0 ships, restyled) | 0 |
| 6 | The orbiting ship's clock barely moves; the far one races | a | kit clocks | 0 |
| 7 | Seen from far away, the falling camera freezes near the edge; chip "as seen from far away" | b → a | NASA SVS frames (same check), or the shader | 0 |
| 8 | An old star chart: "frozen stars" | a | our drawn chart | 0 |
| 9 | ★ H2: the ship docks; "36 min younger" lands big; eye-glint | a | kit | 0 |
| 10 | The disc spins faster; the counter jumps to years | a | shader spin parameter | 0 |
| 11 | A lone ship in orbit; "23 years" | a | **generic ship, never Interstellar stills or the Endurance design** | 0 |
| 12 | A gold medal glints ("Physics Nobel, 2017") | a | generic medal illustration, no Nobel design | 0 |
| 13 | An illustrated 1930s Madras college facade; a young man with a notebook | a | our painted generic facade; the figure **from behind, hands and notebook only**; never animated by AI (R7) | 0 |
| 14 | A dying star shrinks; a scale reads "Chandrasekhar limit" | a | kit | 0 |
| 15 | The star collapses into a dark point; "Nobel 1983" | a | kit | 0 |
| 16 | ★ H3: IV-AI backs away from the disc with a nervous smile | d | D1: IV-AI ref + our shader still; 5 s | 6 |
| 17 | End pill: "Tomorrow: an Indian astronaut came home younger" | a | kit | 0 |
| | **Reel 5:** 0 (c) · 1 (d) = 6 · voice 6 | | | **12** (was 15) |

### Reel 6: Higher up. Yet he aged less (about 228 words, about 93 s; voice 5)

New line 1: "Upar time fast chalta hai, na? Par Shubhanshu Shukla 18 din space station pe rahe, aur younger laute." Hook card: HIGHER UP. YET HE AGED LESS. **Shukla is named in line 1 but not shown at frame 0.** His image appears only from row 3, and only as an official, credited photo.

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: the ISS over India's coast at night, with IV-AI pacing it, "LOG 006" on its screen. Two small clocks hang beside them, the ISS one just behind | a (+ b) | kit: night Earth (India as coast lights, no borders) + an ISS model (NASA 3D Resources if listed, NASA guidelines, credit "Model: NASA"; else a kit primitive) + the IV-AI layer + two `clock()`s. Optional backdrop: a NASA ISS photo of India at night, after its page is read | 0 |
| 2 | IV-AI turns to camera beside the ISS ("Main IV-AI hoon. Kitne younger? Chalo, hisaab lagaate hain") | a | kit. **Was a (d) "floats beside the ISS" clip; dropped**, because frame 0 already shows that | 0 (was 6) |
| 3 | An official mission photo with its credit (Shukla's first appearance) | b | **needs Ishan (R7)**: an official ISRO, Axiom or NASA photo only with its licence read. Fallback: a typographic name card (a) | 0 |
| 4 | Sunrise flares across the ISS window, again and again | a | kit: sun sweep repeated on a painted cupola | 0 |
| 5 | Callback: the "+45 / −7" counters from Reel 1 | a | reuse the Reel 1 kit assets | 0 |
| 6 | The counters flip; two meters: gravity small, speed big | a | kit | 0 |
| 7 | The ISS clock ticks slightly behind a ground clock | a | kit | 0 |
| 8 | ★ H2: "0.44 ms" lands big; eye-glint | a | kit | 0 |
| 9 | A calendar flips six months; "4.5 ms" | a | kit | 0 |
| 10 | The capsule splashes down (**no crew faces**; the script line "smiling crew steps out" changes to the capsule only, R7) | c | C1: composed painted capsule under parachutes → splash (no branding). If Ishan picks T1's splashdown frame 0 (option C) for the A/B test, this same clip opens that variant, with the IV-AI layer and LOG 006 on top (no extra credit) | 3 |
| 11 | A sleek rocket at near-light speed; star streaks; "99.5% c" | a | existing `c09-rocket`, graded. Fallback: kit | 0 |
| 12 | Split screen: the rocket calendar flips once, Earth's ten times | a | kit | 0 |
| 13 | Two siblings at a door in an Indian home, one suddenly older | a | painted silhouettes (no AI faces) | 0 |
| 14 | The rocket strains at a glowing wall | a | kit | 0 |
| 15 | An energy bar climbs off the screen | a | kit | 0 |
| 16 | ★ H3: IV-AI pats the rocket and grins | d | D2: IV-AI ref + our kit rocket still; 5 s | 6 |
| 17 | End pill: "Tomorrow: you see the past every night" | a | kit | 0 |
| | **Reel 6:** 1 (c) = 3 · 1 (d) = 6 · voice 5 | | | **14** (was 20) |

### Reel 7: No telescope. 2.5 million-year-old light (about 230 words, about 93 s; voice 5)

New lines:
- Line 1: "Na telescope, na machine. Bas aankhein, aur 25 lakh saal purani light."
- Line 2: "Bas ek dark sky chahiye, jaise Ladakh ka Hanle."
- Hook card: NO TELESCOPE. 2.5 MILLION-YEAR-OLD LIGHT.
- Line 9 (Hanle) becomes a callback.

| # | What we see | Route | Asset or tool | Credits |
|---|---|---|---|---|
| 1 (frame 0) | ★ H1: IV-AI above Ladakh, "LOG 007" on its screen; a child on a mud-brick rooftop below; a faint smudge in the sky sharpening | c + a | C1 world only: our shader Milky Way + painted house and ridge; stars twinkle, slow tilt; **no child and no satellite in the clip**. On top: the kit's IV-AI layer, a painted child silhouette layer (ours, no face, so no AI ever animates a person), and the smudge as a kit shader sharpening in time with "aankhein" | 3 |
| 2 | ★ H2: "Jaise Ladakh ka Hanle": the Hanle domes under the Milky Way, IV-AI passing above | c + a | C3, moved up from row 9: composed painted generic domes on a ridge (an illustration, not an IIA photo) + the kit's IV-AI layer. **The old (d) "IV-AI hangs above the mountains" is dropped**, because frame 0 shows it | 3 (C3, moved up; the (d) is gone, was 6) |
| 3 | A beam laps Earth; counter "7.5" | a | kit Earth light ray (`props.js`); alt `c10-earthlaps` | 0 |
| 4 | The beam stretches across black space | a | kit | 0 |
| 5 | Sunrise over an Indian city; "8.3 min" | c | C2: composed painted skyline at sunrise | 3 |
| 6 | The sunrise frozen like a photo, a timer running | a | C2's last frame + kit timer | 0 |
| 7 | Pull back past the Milky Way to a soft spiral | a / b | kit sky; optional ESA/Hubble Andromeda (CC BY 4.0) | 0 |
| 8 | A faint smudge in a dark sky | a | shader | 0 |
| 9 | Callback to Hanle: the domes again, closer, as the dark sky fills in | a | the rest of C3 + a kit push | 0 |
| 10 | ★ H3: "2.5 million light-years" lands big; eye-glint | a | kit | 0 |
| 11 | The beam travels as calendars blur past | a | kit | 0 |
| 12 | Ancient hands knapping stone, lit by the galaxy | c | C4: hands only, painted | 3 |
| 13 | The dome opens; the telescope turns | a | C3's last frame + kit layers | 0 |
| 14 | The frame 0 child on the rooftop, now pointing up (the loop back to the opening) | a | the frame 0 layers again, with the silhouette's arm raised | 0 |
| 15 | Montage: GPS, plane, Ooty, the 20th floor, the black hole, the ISS | a | the week's own shots | 0 |
| 16 | ★ H4: IV-AI looks back at the camera; end pill "Full story tonight · YouTube" | a | kit | 0 |
| | **Reel 7:** 4 (c) = 12 · 0 (d) · voice 5 | | | **17** (was 23) |

### Long video: "TIME: Is time travel real?" (about 18 min, 1920×1080)

The Reels are 9:16, the long video 16:9. Plan:
- The kit re-renders every free shot at 1920×1080. `render.mjs` takes any `--w`/`--h`, but each part module needs a 16:9 layout: engineering time, no credits.
- The Reels' paid 9:16 clips sit inside a framed "log window" panel beside the graphics. That is a layout, not a crop, and needs no new credits.
- The Reels' narration is reused per chapter. Cut each chapter's audio at its word timings, dropping the "Main IV-AI hoon" and "Kal:" lines.
- **New narration about 7 min.** It goes in 2 speech calls, because `create_speech` takes at most 5,000 characters a call.

| Time | Chapter | Pictures | Route | Credits |
|---|---|---|---|---|
| 0:00 (frame 0) | Cold open: "28 June 2009. Champagne ready. Balloons ready. Par koi nahi aaya." Frame 0 is an **illustrated** Cambridge room: champagne poured, balloons, an open door, nobody there, a wall clock ticking, and IV-AI's light at the window ("LOG" is not needed here; it isn't a numbered Reel). Hook card: A PARTY FOR TIME TRAVELLERS | a | kit `partyRoom()` (props.js, already an illustration) at 16:9 + kit clock + IV-AI's light. Not `c01-party`: it is photoreal, and frame 0 must be illustrated | 0 |
| 0:15 | Line 2: "Host: Stephen Hawking..." Hawking appears **only now, and only in the official, credited photo** | b + a | NASA Hawking photo ("Photo: NASA/Paul E. Alers", already in `brahmand-kit/assets/photos/`); `c02-envelope` and `c03-empty` are optional inserts, graded, if they pass the preview | 0 |
| 0:50 | ★ IV-AI as host, introducing the season | d: IV-AI ref + our 16:9 orbit still; 6 s, 16:9 | d | 7 |
| 1:00 | Ch 1: Newton → Einstein 1905 | `c07-skyclock`, `c08-desk1905`, Einstein 1921 photo (PD), kit | a, b | 0 |
| 3:00 | Ch 2: the light clock | kit diagram + `c11-train` | a | 0 |
| 5:00 to 14:00 | Ch 3 to 8, from Reels 2, 3, 4, 1, 6 and 5 | 16:9 re-renders + log-window panels | a | 0 |
| 15:45 | Ch 9: wormholes, the grandfather paradox, "time police" | wormhole as a shader (a); 3 new composed scenes (c, no faces) | a, c | 9 |
| 17:15 | Ch 10: Hanle and the handover ("What is light...?") | Reel 7 shots + 1 new (c) of IV-AI turning towards a beam of light | a, c | 3 |
| | New narration, about 420 s (2 calls; 18 to 26 if it runs 6 to 8.5 min) | | voice | 21 |
| | **Long video total** | | | **40** |

## 4. Credit ledger (plan, revision 2 with T1's frame 0)

| Item | Voice | (c) clips | (d) clips | Credits | Change from revision 1 |
|---|---|---|---|---|---|
| Teaser | 1 | 0 | 0 | 1 | −6 (frame 0 mid-boot is a kit shot; the power-on (d) is gone) |
| Trailer | 2 | 0 | 0 | 2 | 0 (the tiles are a kit layout) |
| Reel 1 | 6 | 3 | 2 | 27 | 0 (the frame 0 world is the same C1; IV-AI is the kit layer) |
| Reel 2 | 6 | 3 (+1 optional) | 2 | 27 (30) | 0 (C3 moves to frame 0; row 10 reuses it) |
| Reel 3 | 6 | 3 | 2 | 27 | 0 (frame 0 is a kit shot; C1 moves to about 4 s) |
| Reel 4 | 6 | 3 | 0 | 15 | −6 (IV-AI at the window from frame 0; the "peeks in" (d) is gone) |
| Reel 5 | 6 | 0 | 1 | 12 | −3 (the kit IV-AI layer replaces the (c) composite) |
| Reel 6 | 5 | 1 | 1 | 14 | −6 (frame 0 already paces the ISS; the (d) is gone) |
| Reel 7 | 5 | 4 | 0 | 17 | −6 (frame 0 has IV-AI over Ladakh; the (d) is gone; C3 moves to row 2) |
| Long video | 21 | 4 | 1 × 6 s | 40 | 0 (the cold open is the free kit party room, not `c01`) |
| **Planned (first takes)** | **64** | **21 clips = 63** | **9 clips = 55** | **182** (185 with Reel 2 C4) | **−27** |
| Retake reserve (max 2 takes per shot): about 1 in 3 (c) clips and half the (d) heroes retaken | | 7 × 3 = 21 | 5 × 6 = 30 | 51 | |
| Contingency: re-voiced lines after the pitch check or Ishan's fixes, price surprises | | | | 40 | |
| **Ceiling** | | | | **273 (276 with Reel 2 C4), within 320** | |

The new first lines barely move the voice cost. They change Reels 1, 2, 3, 6 and 7 and the teaser by −1 to +4 words each, under 0.1 credit a Reel, and every Reel stays inside its rounded-up voice figure.

**Worst case:** every paid shot retaken once: 182 + 63 + 55 = 300 (306 with C4). That is **inside 320**, so the frame 0 rule removed the overrun that revision 1 had (354). Stop and ask before the running total passes 320 all the same. **Cuts, if prices come in higher than measured:**
1. Reel 2 C4 → `c04-plane` (−3).
2. The long video's host D → a kit host (−7).
3. Reel 2's D2 loop → the kit (−6).
4. Long-video Ch 9 from 3 (c) to 1 (−6).
5. Reel 3 C3 → the kit (−3).

**Optional upgrade** (only if Ishan wants more IV-AI motion after the Reel 1 preview): the 27 credits that frame 0 freed can buy back up to 4 (d) heroes for the middle of a Reel, never for frame 0. That is +24, for a ceiling of about 297 and a worst case of about 348, so it needs a fresh yes.

**The riskiest calls:**
1. **`reference_to_video` (9 clips)**: the dearest per second (about 1.14), and it redraws IV-AI. QA every take frame by frame against the render (the shape of the gold foil box, the dish, the blue panels, the cable arm). Reject drift; never take a third.
2. **The two long-video speech calls**: the longest calls, and a script past 5,000 characters would fail. Split by chapter. After an error or timeout, *ask* before retrying (the tool rule).
3. **Any setting not yet measured** (5 s duration, 16:9 for `reference_to_video`, `ultraquality`): check the balance before and after the first one, then reprice the ledger.
4. **The frame 0 world clips** (Reel 1 C1, Reel 2 C3, Reel 4 C1, Reel 7 C1): each one is also the cover, so it gets the most retakes. Book the reserve there first. Each prompt has to keep a clear patch of sky for the kit's IV-AI layer and must not add a satellite of its own.

**Ledger rules:** before and after every call, run `get_current_user`, and log one line in `productions/brahmand/production/ledger.md` (date, tool, Reel and shot, video id, seed, credits before → after, result, take 1 or 2). After 2 takes a shot falls back to its route-(a) fallback and is reported. The orchestrator creates the ledger file; it doesn't exist yet.

## 5. Exact call shapes (for when Ishan's go covers them)

The engine and model fields are left **unset** on purpose: the voice keeps its saved ElevenLabs engine, and the video tools use their only default model. No model identifier is written here.

```
create_speech         voiceId "ab2e33a9785247eca6af6b68e9c41251" (Manav), speed 1.1,
                      text = the locked Reel script (lines joined, numbers spelled the way IV-AI says them),
                      brandGlossaryId = the Brahmand glossary (section 6), outputFormat {encoding "wav", sample_rate_hertz 48000}
image_to_video        image {asset_id of our composed frame}, duration 5, resolution "768p", promptEnhancement "quality",
                      seed = fixed per shot (logged, so take 2 changes only the prompt),
                      prompt starts: "Keep the exact painted illustration style of the image: same colours, soft lighting,
                      no photorealism, no new characters or objects, no text, no faces, hands only" + the motion
reference_to_video    referenceImages [IV-AI render asset cdfa9d0ab1904a5292daddc545cde097, our world still asset],
                      aspectRatio "9:16" (long video "16:9"), duration 5, resolution "768p", promptEnhancement "quality", seed fixed,
                      prompt: "the satellite from reference 1, exactly as rendered (gold foil box, round dark screen face,
                      white dish, blue solar panels, cable arm), moving in the world of reference 2, same style; no text; no people"
poll                  get_model_video every 30 s; after 5 min, report the status; downloads need files2.heygen.ai and resource2.heygen.ai
```

## 6. Audio plan

**Voice (one `create_speech` call per Reel; 2 for the long video; 1 each for the teaser and trailer):**
- Manav, speed 1.1, on the voice's saved ElevenLabs engine. Before the first call, read the voice with `get_voice` (free) to confirm the saved engine has not changed since 5 Nov.
- Measured pace: 187 words in 76 s.
- **Pronunciation:** the `create_speech` schema now takes `brandGlossaryId`, and its word timestamps keep the original spelling. So the Roman script goes in unchanged and the captions stay word for word. This is new since the playbook was written: it says `create_speech` takes no glossary.
  - Make one Brahmand glossary (free) that maps the Hindi joins to Devanagari (hai → है, kya → क्या, mein → में, nahi → नहीं, toh → तो), with phrases for words that look like English ("karte the" → करते थे).
  - Science words stay English.
- Numbers go in as spoken (twenty thousand two hundred kilometres; 25 lakh). Captions show digits (bible section 5).
- No `<break/>` tags (they overshoot about 1 s on this engine): use punctuation, then trim long gaps with ffmpeg `silencedetect`.
- **After each take:**
  1. The total has to be ≤ 120 s.
  2. A per-line pitch check: re-voice any line more than 4 semitones off its neighbours. That costs about 0.05 credits a second, and the contingency covers it.
  3. Listen to it alone.
  4. Save the call's settings in the ledger. The 5 Nov v6 settings were never written down.

**Music bed** (HeyGen catalogue via `search_audio_sounds`, which is a free search):
- The base is the existing "Astral Generated Music 2916dfd6" (`shorts/public/brahmand/r1/bed.mp3`), for Reel 1, the trailer and the long video.
- Each world gets its own bed from the catalogue, so the Reels don't sound like one template:
  - Reel 2: light 70s adventure.
  - Reel 3: mystery pulse.
  - Reel 4: warm city.
  - Reel 5: dark low drone.
  - Reel 6: hopeful orchestral.
  - Reel 7: wonder, piano and pads.
- Mix: 0.32 volume, ducked by sidechain (`mix.py`), about −20 dB under the voice.
- **Licence:** HeyGen catalogue audio under HeyGen's terms on our paid Pro plan. The commercial-use wording is **not yet saved in the repo**: read it and save it before the first publish (heygen-playbook: "confirm commercial-use terms for your plan before publishing"). Keep the track id for Content ID disputes.
- **Fallback with no licence risk:** our own ffmpeg-made bed (brown noise, sine chord, tremolo), the way the style frame was made.
- Never trending or copyrighted music.

**SFX:**
- The series motif: the eye-glint **chime** on every key number (the same sound in all 9 posts).
- A whoosh-short on cuts, at most one SFX per cut.
- Room tone (`r1/roomtone.wav`, pink noise) under every beat: never digital silence.

| Post | SFX (h = existing HeyGen set in `shorts/public/brahmand/sfx/`, p = Pixabay set in video-kit, s = synthesised by us, new = a free catalogue search) |
|---|---|
| Teaser | power-on riser (h), sparkle on wake (p), chime (h) |
| Trailer | clock tick under all of it (h), boom on each hook (h), final chime (h) |
| R1 | street hum (new or s), whoosh into orbit (h), ping on each light-line (p), glitch on the jitter (p), chime on +38 (h), three soft clicks as the NavIC lights die (p) |
| R2 | jet cabin hum (new), wind pass-by (h whoosh), counter ticks (h), boom on the result (h), chime (h) |
| R3 | crackle on the shower (s), Geiger-style counter clicks (s), wind on the hills (new), chime on ×7 (h), kettle steam at the chai (new) |
| R4 | city dusk ambience (new), lab hum (s), tick-tock (h), chime on 33 cm (h), toy-train horn, far off (new) |
| R5 | deep drone (s), rumble near the disc (p impact-bass), freeze stinger (h riser cut short), chime on 36 min (h), collapse boom (h) |
| R6 | space hum (s), sunrise sparkle ×3 (p), splash (new), rocket roar (new), chime on 0.44 ms (h) |
| R7 | night crickets (new), beam whoosh (h), stone clicks (new or s), dome motor (s), chime on 2.5 million (h) |
| Long | all of the above per chapter, plus a chapter-card whoosh (h) and a re-hook stinger at 3:00, 8:30 and 14:00 (h riser) |

**Loudness:**
- Target −14 LUFS integrated and ≤ −1.5 dBTP.
- `mix.py` today runs a single `loudnorm` pass. Change it to measure in print mode, then a second pass. If it still falls short, add gain and a limiter (aim −14.8 to −14.3 LUFS at −1.6 dBTP, per gated-production).
- Verify each master with `ffmpeg -i master.mp4 -af loudnorm=I=-14:TP=-1.5:print_format=summary -f null -`.

## 7. Labels that follow from the routes

- **Instagram:** "AI info" on every post (the voice sounds human).
- **YouTube altered or synthetic content:**
  - **Yes** for Reel 1 (reused `c05-lab` is photoreal), Reel 6 (`c09-rocket`) and the long video (`c07`, `c08`, `c11`, plus `c02` and `c03` if used; the cold open is now the illustrated kit party room, not `c01`).
  - Reel 2 is Yes only if `c04-plane` is used.
  - **No** for posts whose paid clips are all painted (c) and (d).
  - This replaces LAUNCH-KIT's "Yes for Reels 1, 2, 4". Reel 4 now uses painted plates. The strategist (T4) has the final word.

## 8. Build order and timeline (9 to 19 Nov), with Ishan's previews

| Day | Us | Ishan |
|---|---|---|
| **Mon 9** | Merge T1 to T6 into the locked scripts (orchestrator; T1's hooks and frame 0 are already in this plan). Set up `production/ledger.md`, `w1-assets/CREDITS.md` and the glossary. Read and save the HeyGen audio terms. Trace the Earth-map licence. Write the tool gaps (below). Remove Ishu from the kit's code path. Compose the Reel 1 frames | **P1: OK on the 9 locked scripts** (words only) |
| **Tue 10** | **Gate 5 test:** Reel 1 voice + C1 + D1 (about 15 credits), balance before and after, prices re-checked. Then voice R2 to R7, the teaser and the trailer (one call each) | **P2: hear Reel 1's voice and see the two test clips** (yes, or fix) |
| Wed 11 | Reel 1 clips, mix, **540×960 preview**. Reel 2 frames | **P3: Reel 1 preview** |
| Thu 12 | Reel 1 fixes. Reel 2 clips and preview. Reel 3 frames | **P4: Reel 2** |
| Fri 13 | Reel 3 clips and preview. Reel 4 frames | **P5: Reel 3**. Also answer R7 (the Shukla photo) |
| Sat 14 | Reel 4 preview. Reel 5 (mostly free shader) | **P6: Reel 4** |
| Sun 15 | Reel 5 preview. Reel 6 | **P7: Reel 5** |
| Mon 16 | Reel 6 preview. Reel 7. Long-video narration (2 calls). Teaser built | **P8: Reel 6** + the long-video words |
| Tue 17 | Reel 7 and teaser previews. Trailer cut. Long video assembled at 16:9 | **P9: Reel 7 + teaser + trailer** |
| Wed 18 | Long video **960×540 preview**. 1080×1920 / 30 fps masters of every approved Reel; QA | **P10: long video** |
| Thu 19 | Long-video fixes and 1920×1080 master. SRTs, loudness report, QA report per post. Buffer | **P11: masters spot-check on the phone** |
| Fri 20 | — | Goes public, 7:30 PM (Ishan presses go) |

**Pipeline per Reel** (PowerShell from the repo root; folder `productions/brahmand/parts/w1-rN/`, copied from the `ep01-reel1-v7` pattern):
1. Locked `script.md` → `tts.txt` (the lines joined, numbers spelled out).
2. `create_speech` (one call) → `work/narration.wav` plus word timestamps → `work/voices.json` (the v7 schema: `total`, `words[w, at, end, key]`). **Tool gap:** a `tools/speech_to_voices.py` converter.
3. Trim silences (ffmpeg `silencedetect`), run the pitch check (**tool gap:** `tools/pitch_check.py`), then make `work/mouth.json` (reuse `letters()` from `templates/brahmand-kit/tools/voices.py`; **gap:** a standalone entry point).
4. Part module `rN.js`, from `reel1-sf.js`: sections anchored on spoken words with `S.at()`, shots drawn per row, `captions()`, `slam()`, `strip()`, `grainVignette()`.
5. Stills at every text beat: `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/w1-rN --still 0,2,10,50`. Review them at 390 px wide. **t = 0 is frame 0 and the cover**: render it again at 1080×1920 with the hook card on → `out/cover-rN.jpg` (for the designer, T6).
6. Clean frames for (c) and (d): the same stills with the overlay off → `create_asset_upload` (free) → the calls in section 5 → `get_model_video`.
7. Each clip: `ffmpeg -i clip.mp4 -vf fps=24 work/clips/<name>/f%05d.jpg` (the v7 frame-sequence pattern). Make a contact sheet (`-vf "fps=2,scale=270:-1,tile=6x2"`) and check it frame by frame: likeness, no text or faces, no smears.
8. Sound: `python3 productions/brahmand/parts/w1-rN/tools/mix.py`. Generalise v7's script so the SFX cue list and bed come from a `cues.json`, and add the two-pass loudness.
9. Preview: `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/w1-rN` (540×960, 24 fps; **measure Reel 1's render time** to size the long video) → Ishan.
10. Master after his OK: `... --w 1080 --h 1920 --fps 30`.
11. QA: render one frame twice and diff the two; watch muted; listen alone; loudness summary.
12. Make the `.srt` from `voices.json` (**tool gap:** the kit writes no SRT).

## 9. Risks

| # | Risk | What we do |
|---|---|---|
| R1 | (d) clips redraw IV-AI off-model | 5 s takes, frame-by-frame QA against the render, max 2 takes, then the kit fallback |
| R2 | The worst case of retakes passes 320 | the cut list in section 4; stop and ask before the running total passes 320 |
| R3 | The long video takes longer than planned: the 16:9 layouts and an 18-minute render (`render.mjs` uses software WebGL in Chromium; the machine has 4 cores) | measure Reel 1's render time on 11 Nov; render chapters in parallel `--from/--to` ranges; the long video's 16:9 layout work starts 16 Nov |
| R4 | The Earth texture licence is not recorded, and Earth is in every Reel | trace it on 9 Nov, or swap in Solar System Scope 2k Earth (CC BY 4.0) with its credit line |
| R5 | The 7 worlds still read as one template (YouTube's "inauthentic content" rule) | a different (c) world plate per Reel, a different bed per Reel, a different story shape (WEEK1 table); shared only by the signature devices |
| R6 | The commercial terms of HeyGen's catalogue music and SFX aren't saved; Content ID could claim a track | read and save the terms before 20 Nov; keep the track ids; the synthesised fallback bed |
| R7 | Real people: the Shukla photo licence is unknown (NASA's guidelines are careful with identifiable people). The Chandrasekhar "illustration" in FACT-CHECK conflicts with the team brief's "only in official credited photos". The Reel 6 splashdown crew would be AI faces | Shukla: only an official photo with its licence read, else a name card. Chandrasekhar: back view, hands and notebook, no face. Splashdown: the capsule only. Needs Ishan |
| R8 | A drawn map of India with wrong borders is a legal and audience risk in India | no drawn borders in Week 1: show India as night lights on the kit Earth |
| R9 | Third-party designs (Interstellar's Endurance, the Nobel medal, airline liveries, a Science page scan, USNO, TIFR and IIA buildings) | generic illustrations only, as in each row |
| R10 | `c04`, `c05`, `c09` and the long video's reused clips are photoreal, the look Ishan rejected on 5 Nov | grade them to the brand and check them in the preview; each has a fallback |
| R11 | The script merge (T1, T2) lands late and squeezes the build days | the routes are chosen by picture type, so this plan survives line edits; the voice waits for P1 |
| R12 | Frame 0 fails as a cover: "LOG 00N" can't be read at phone size, the hook card covers IV-AI, or a (c) world clip draws its own satellite under the kit layer | IV-AI at least 22% of the frame width in the upper middle; the hook card in the middle 3:4 below it; check the t = 0 still at 390 px before any (c) call; a world clip with a stray satellite or figure is a failed take |
| R13 | Reel 1's frame 0 in T1 shows IV-AI "as a moving light", which is too small to read "LOG 001" | build it at cover size (R12) gliding across the upper sky; the hook-writer's intent (IV-AI crossing the sky above the street) is kept. Flagged to the orchestrator |
