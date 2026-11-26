# Gate: Ep 01 Part 2 title and cover A/B, 27 Nov 2026 (IST): PASS WITH NOTES

Creative QA, nightly IV-AI Brahmand run (designer + copywriter night). What tonight's upgrade added:
- New: `parts/ep01-part2/cover/` with build.mjs, README.md, TITLES.md, six PNGs and build-report.json.
- Part 1's `cover.html` gained the optional `tagx`/`tagy` params.
- New Part 2 Short title, description first line and Instagram caption first line in `posting.tmpl.md`, POSTING.md, pack.json and PACK.md.
- `check-pack.mjs` gained 2 lines: it skips a Part folder whose only entry is `cover/`.

Nothing was committed, posted or paid for.

## Evidence (my own runs)
| Check | Command | Result |
|---|---|---|
| Determinism, Part 2 | Hashed all 6 PNGs, then ran `node productions/brahmand/parts/ep01-part2/cover/build.mjs` twice, hashing after each run | All 6 sha256 equal across the 3 states (desk's files, run 1, run 2). A 1080 `f1f04d5c`, A 540 `7d277d36`, guide `9b8d38c6`, B 1080 `b074a34c`, B 540 `efd21b9c`, surfaces `fd132707`. Each run takes about 3.4 s. build-report.json differs only in `built` (a timestamp) |
| Safe box x 60-960, y 600-1320 | build-report.json, cross-checked by eye on the guide PNG | Title A x 72-746, y 614-914. Title B x 72-946, y 614-914. HINDI x 425-651, y 1210-1292. Ishu face x 72-360, y 1034-1306. IV-AI face x 737-887, y 1151-1301. All inside the box. Tag clear of title lines and faces: true (A and B) |
| A/B pixel diff | My own numpy diff of the two 1080x1920 PNGs | 154,729 px differ, all in x 60-949, y 599-892 (the title block). 70 px sit on row 599, 1 px above the safe box. They are the title's glow (max delta 20/255), not readable content |
| Part 1 unchanged by `tagx`/`tagy` | `node productions/brahmand/parts/ep01-part1/cover/build.mjs`, then hashed each PNG against `git show HEAD:` | 6/6 identical. Only build-report.json's `built` changed, so I ran `git checkout --` on that file |
| gen_parts.py | Scratch tree with the Gate A inputs, `diff -rq` against the repo. Then ran it in place and compared hashes of the whole folder plus `git status` | `caption chunk mismatches 15` (the known count). Scratch equals the repo. In place, nothing changed |
| Pack checker | `node productions/brahmand/launch/week-01/check-pack.mjs` | `PASS: 0 failures, 2 warning(s)` (the known 90 s IG and long-video hashtag warnings). Part 2: YT title 77/100, desc 1079/5000, IG 367/2200. `PACK.md is current` |
| Old checker on today's tree | HEAD's check-pack.mjs in a scratch copy | FAIL: `Part 2 end card (parts/ep01-part2/?): no part module`. So the 2 new lines are needed |
| Em dashes, Devanagari, model ids in new text | Python scan of the `git diff` additions plus every .md/.mjs/.json in the cover folder | 0 em dashes, 0 en dashes, 0 Devanagari, 0 model ids |

### check-pack mutations (scratch copy; restored and `diff -rq` clean)
| Mutation in `parts/ep01-part2/` | Result |
|---|---|
| M0 clean (`cover/` only) | PASS (skipped) |
| M1 stray `notes.txt` at the top level | FAIL: no part module |
| M2 `part2.js` stub without a card | FAIL: no on-screen bridge + does not read this week's pack |
| M3 empty folder (no `cover/`) | PASS (skipped; HEAD failed this). Harmless: an empty folder is not a built Part |
| M4 `work/` only, no module | FAIL: no part module |
| M5 `cover` is a file, not a folder | PASS (skipped). Harmless |
| M6 `part2.js` = part1.js with part1 replaced by part2 (has the card) | OK, end card reads "Full story: Saturday, 7 pm IST" |
| M7 `.DS_Store` at the top level | FAIL: no part module (strict, loud) |
| M8 Part 1 with part1.js removed (`work/` still there, as in the repo) | FAIL: no part module |
| M8b Part 1 reduced to `cover/` only | PASS (skipped silently). This only happens if `work/`, part.json and part1.js all go, so it is a note, not a block (note 6) |

## Look (I opened cover-a/b-540x960.png, surfaces-check.png, a 390 px resize of B and crops at 1080)
- **On-model cast:** `ishu-think` is not mirrored. `cover.html` has no transform or scaleX. At 1080 the raised hand on Ishu's right arm (the viewer's left) wears the silver kada. His left wrist, crossing the body, wears the black watch. Matches LIKENESS. `ivai-present` is the approved probe, smiling. Approved assets only (`cast-v3/page/assets/`).
- **English only:** TIME TRAVEL, PART 2 / 7, the title and HINDI, all in Roman letters. No Devanagari.
- **Readable at 390 px:** both titles read cleanly in the player and at 390 px. On the 200 px shelf and the 128 px grid, B's three lines still read. Title cap height is 13.1 / 8.4 / 25.6 px on the shelf / grid / player, smaller than Part 1's 15.4 / 9.8 / 30 because B's longest line sets the shared size. HINDI reads on the shelf.
- **Eye-line:** the build-report check is geometric only (the accent sits up and to the right of the face centre). In the pixels, Ishu glances right and a little up, toward the title side and IV-AI. It reads as thinking about the line, but it does not look straight at SLOW. Acceptable.
- **The HINDI pill covers IV-AI's left solar panel and boom** (x 555-651, y about 1205-1292). The safe-box check tests faces only, so it does not see this. It reads as IV-AI presenting the tag, and it is legible. But it hides part of the approved logo model (note 2).
- **Waist crop:** Ishu's cast PNG ends at y 1665. That is 15 px inside the Instagram 3:4 grid's bottom edge (1680), about 1.8 px on the 128 px tile. Part 1's cover has the same value (1665), so this is pre-existing and not visible at grid size.

## Truth
- **"Time Dilation: A Moving Clock Runs Slow. A Train and a Torch Show Why | Hindi"**
  - "Time dilation" is spoken in the Short: shot 2.06 (no `only=` flag, so it is in both cuts) ends "Ise kehte hain *time dilation*". The 2.06 visual spec labels it TIME DILATION.
  - "A moving clock runs slow" is the 2.01 hook, spoken and shown as hook text. F10's flag already accepts this textbook wording without "for an outside observer". The Part states that qualifier at 2.06 and 2.08.
  - "A train and a torch show why": the torch shows that light's speed doesn't add (2.03, F7), and the light clock on the train shows the longer path and the slower tick (2.05, 2.06, F10). The light clock is a bouncing light beam, not a torch, so "torch shows why" is a fair compression. The description says "A light clock shows why" precisely.
  - No new claim. Dropping "Einstein's Torch" removes an attribution no FACT-CHECK row supports. Good.
- **Cover B "TIME IS NOT THE SAME FOR EVERYONE":** F10 supports it, read against F7. It is not said word for word. In substance it is said at 2.06 ("bahar waale ke hisaab se chalti hui ghadi dheemi tick karti hai") and 2.07 ("chalti cheez ka poora time dheema chalta hai"). It also answers Part 1's own question at 1.06 ("time toh time hai na? meri ghadi aur tumhari ghadi ek hi raftaar se"). Part 1 TITLES section 3's rule bans a chip about something the video never says (the black-hole chip). B is a summary of what Part 2 does say, so it **passes** as a summary line. No physics overreach: it doesn't say whose time is "right".
- **Cover A, the description's first line and both caption first lines:** each is said or shown in the Part. "You'll see why with just a train and a torch" is the 2.01 promise ("Samajhne ke liye bas ek train chahiye").
- **Timing caveat:** by the word-rate estimate, the term "time dilation" lands near the end of 2.06, about 70 to 75 s into the 116 s Short. timings.json is an estimate (2.45 words/s), not measured. Someone who searched "time dilation" gets the mechanism from about 44 s and the term late (note 3).
- **One new platform claim, verified tonight:** README says desktop Studio offers 3 suggested Shorts frames and mobile can pick any frame (blog.youtube, 24 Jul 2026). I opened blog.youtube/news-and-events/youtube-studio-custom-thumbnail-updates/ (dated 24 Jul 2026). It says: "choose from three suggested thumbnail frames for Shorts on desktop"; "You can still pick any frame from the video through the YouTube app on mobile"; custom thumbnails go to YPP creators first. I added the URL to the README.

## Edit I made (in scope: README.md, a new file of this upgrade)
- `parts/ep01-part2/cover/README.md`: the blog.youtube citation now carries its URL. Nothing else changed. pack.json, PACK.md and POSTING.md are untouched, so `PACK.md is current` still holds.

## Score: Part 2, "Title and thumbnail" (IMPROVE.md section 3)
| Line | Before | After | Why |
|---|---|---|---|
| L1 Confident English statement, searchable words in the first ~40 | 1 | **2** | The first 40 characters are exactly "Time Dilation: A Moving Clock Runs Slow." It is a statement, and the search term is said in the Part |
| L2 What wins in the niche (time first; NASA/ISRO inside the story) | 1 | **2** | "Time" is character 1. No NASA, ISRO or Einstein in the title |
| Readable at phone size (shelf 3:2, IG grid 3:4, Shorts player) | 0 | **2** | The cover exists and reads on all three surfaces at their real sizes (surfaces-check.png, my 390 px look). Slightly smaller than Part 1 (note 4) |
| HINDI tag in Roman letters | 0 | **2** | Roman HINDI, inside the safe box, clear of title and faces. Covering the probe's panel is a note, not a cap |
| A and B differ in one idea | 0 | **2** | Same art, pose, size and tag. The pixel diff is confined to the title block. A names the mechanism; B states the time claim |
| **Total** | **2/10** | **10/10** | |

## Notes and questions for Ishan (multiple choice, recommended first)
1. **Which cover is burned in as the Short's last 1 s.** That frame is YouTube's thumbnail until YPP, and the master is shared with IG and FB. Part 1's pack names a default; Part 2's says only "This Part's cover". (a) B, because the new title already says "A Moving Clock Runs Slow", so B adds the time claim instead of repeating it; IG and FB still upload their own cover image (recommended) · (b) A, the same words as the frame-0 hook · (c) render two masters
2. **HINDI pill over IV-AI's left solar panel.** (a) Leave it: it reads as IV-AI presenting the tag, and it is inside the safe box and legible (recommended for now; revisit at the cover-template pass for Parts 3 to 7) · (b) the designer moves it up (e.g. `tagy` about 510) and re-checks the dish and the band
3. **"Time dilation" comes late.** By estimate the spoken term is at about 70 to 75 s. (a) When Part 2 is built, the motion designer shows the TIME DILATION label as the zig-zag starts (about 53 s est.) and keeps it through the spoken term; free, no revoicing (recommended) · (b) leave the spec as is
4. Title size is 111 px, so shelf and grid text are about 15% smaller than Part 1. Fine at every surface tonight. For Parts 3 to 7, keep the longest line at most about 12 characters so the shared size stays at 120 px or more. No action needed.
5. The working title in parts.src (and so PARTS.md, STORYBOARD.md, storyboard-sheet.html, storyboard-data.json) still says "Einstein's Torch on a Train". This follows Part 1's precedent: the posting copy ships, not the working title. plan-pdf/plan.html is the dated 27 Oct plan. No action needed.
6. check-pack skips a Part whose folder holds only `cover/`. A built Part that ever lost `work/`, part.json and its module together would go quiet (M8b). (a) A later dev-desk run keys "built" on `part.json` or a pack flag instead of the folder listing (recommended; free) · (b) leave as is
7. build-report.json stores a `built` timestamp. Once committed, every rebuild shows a diff, as with Part 1. Cosmetic.

## Lessons
- A safe-box check on faces does not see a pill covering the rest of a character; look at the logo model's parts (panels, dish) too.
- A geometric eye-line check (accent up and right of the face) is not a gaze check; look at the pupils.
- When a skip rule is added to a checker, test the skip with a stray file, an empty folder and a built Part stripped down to the skipped shape.
- When a title leads with a search term, find the second it is first said and shown, not only whether it is said.
- A new platform claim in a README needs its URL; open it before passing.

skills_used: gated-production (render twice, 390 px review), impeccable (thumbnail critique), verification-before-completion; creative-qa memory (mirroring, waist crop, scratch gen_parts, untracked hashes, skip probes, chip-said rule)
