# Ep 01 Part 1: titles and packaging

Copywriter desk, Friday 5 Nov 2026 (designer + copywriter night). The posting copy itself is generated: edit `../../../scripts/ep01-parts/src/posting.tmpl.md`, then run `python productions/brahmand/scripts/ep01-parts/src/gen_parts.py` from the repo root. This file explains the choices. Nothing here is posted; Ishan says go first.

Scorecard lines used (IMPROVE.md section 3, "Title and thumbnail"), 0 to 2 each:
- **L1** Confident statement in English, searchable words in the first ~40 characters.
- **L2** What wins in the niche: time first (CHANNEL.md section 4: time topics 1.31× the channel median on Hindi space channels; NASA and ISRO in the title 0.79× and 0.68×, so they stay inside the story).

## 1. Part 1 YouTube Shorts title

YouTube's Test & Compare does not run on Shorts, so the Short gets one title. The other one goes to the Instagram test in section 2.

| | Title | Length | "time travel" starts at | L1 | L2 |
|---|---|---|---|---|---|
| Before | Hawking Threw a Party for Time Travellers. Nobody Came. \| Hindi | 63 | character 27, as "Time Travellers" (ends at 41) | 1 | 1 |
| **After** | **One Kind of Time Travel Is Already Proven. Nobody Came to Hawking's Party \| Hindi** | 81 | character 13, the exact phrase | 2 | 2 |

Why:
- **Before, L1 = 1:** it is a confident English statement, but the searchable phrase is the inflected "Travellers", sits right at the 40 character edge and comes after a person's name.
- **Before, L2 = 1:** it leads with Hawking, a person. The time topic is only the guest list.
- **After, L1 = 2:** it is a statement, not a question, and it stays literally true because "one kind" carries the honesty the script itself uses ("ek tarah ka time travel saabit ho chuka hai"). The fact behind it is F32 in FACT-CHECK.md: going to the future by moving fast or staying near mass is established physics, backed by F12 to F22. The first 40 characters, "One Kind of Time Travel Is Already Prove", hold the exact search phrase.
- **After, L2 = 2:** the time claim leads, and Hawking's party (F1, F4) becomes the second-sentence hook. No NASA or ISRO in the title.
- The description now opens with the same keyword ("One kind of time travel is already proven: in planes, in labs and in your phone."). Every sentence in it was already in the old description, so no new claim is added.
- **Shorts thumbnail:** custom Shorts thumbnails exist since 25 Jul 2026 but start with Partner Program channels (PPC Land, 26 Jul 2026). This new channel's Short will show a frame picked from the video, so pick the title card frame. The grid and search show Shorts at roughly 3:2, so the words have to sit in the middle band.

**Alternate, kept for Instagram:** "Hawking Threw a Party for Time Travellers. Nobody Came." It becomes cover B and caption B in section 2.

## 2. Instagram A/B for Part 1 with Trial Reels

How trial Reels work (Instagram, creators.instagram.com/blog/instagram-trial-reels, 10 Dec 2024):
- A trial is shown to non-followers first.
- Metrics arrive after about 24 h.
- It can auto-share to followers if it performs well in the first 72 h (optional).
- Trials do not appear on the profile grid unless shared.

**Before anything, two conditions:** Ishan's yes (a trial is public to non-followers) and an Instagram professional account. The handle `@ivai.brahmand` is still unchecked (CHANNEL.md section 2).

**Not verified:** whether Instagram allows two trials of the same Reel (same video, different cover and first line), and whether it reduces reach for one. Check in the app before step 3. If it is refused, use the fallback at the end of this section.

The two versions differ in one idea only: is the topic hidden (mystery) or named? The video, the rest of the caption, the hashtags and the posting hour all stay the same.

| | Cover (designer builds it in this folder) | Caption first line | Lines 2 to 5 |
|---|---|---|---|
| A, mystery | THE PARTY NOBODY CAME TO | Stephen Hawking threw a party in 2009. Nobody came, and that was the point. | identical (POSTING.md, Part 1 Instagram caption) |
| B, topic named | A PARTY FOR TIME TRAVELLERS | Hawking threw a party for time travellers. Nobody came. | identical |

Facts: F1 (the party, 28 June 2009, invitations after it), F3 (it was an experiment), F4 ("no one came"). Caption A keeps "time travel" in line 3, so both versions still carry the search phrase.

**Steps**
1. Ishan says yes, and the account is professional.
2. Export the Part 1 Reel once. Make cover A and cover B from the designer's files in this folder.
3. Upload version A: cover A, caption A, Trial on, auto-share off.
4. Within the same hour, upload version B: cover B, caption B, Trial on, auto-share off.
5. For 24 h, don't share either one to Stories, don't link it and don't boost it, so the only traffic is Instagram's trial audience.
6. At 24 h, note for each version: views, and reach among non-followers (trials go to non-followers first, so the two numbers should be close). If the insights also show watch time, shares or saves, write them down as tie-breakers.
7. **Decision rule:**
   - The winner needs at least 1.2× the other version's 24 h views. The 1.2× is our own rule of thumb for a small sample, not a platform figure.
   - Inside 1.2×, call it a tie and keep B: it names the topic, and Instagram search reads the caption.
8. Share the winner to followers inside the 72 h window. The loser stays a trial and never reaches the grid.
9. Write the result in this file and in `productions/brahmand/LEARNINGS.md`. The winning style (mystery or topic named) becomes the default cover style for Parts 2 to 7.

**Fallback if two trials of one Reel are refused:** post B as the Reel, since it is the tie winner anyway. Then test mystery against topic across Part 2 and Part 3 covers. That is weaker evidence, because the topic changes as well, so treat it as directional.

## 3. Saturday long video (Ep 01, 13:41): YouTube Test & Compare

**Test & Compare (YouTube Help, support.google.com/youtube/answer/16391400):**
- It tests up to 3 titles and/or thumbnails.
- The winner is picked by watch time share.
- It runs from desktop YouTube Studio only, and the channel needs advanced features (`launch/youtube-kit/YOUTUBE-SETUP.md` step 4 starts the verification).
- It is not available for Shorts or for made-for-kids videos. Every upload is set "not made for kids" (CHANNEL.md section 3).
- A test should complete within two weeks.

| | Title | L1 | L2 |
|---|---|---|---|
| Before | Travel to the Future Has Already Happened. The Past? \| Time Travel Explained in Hindi | 1 ("Time Travel" starts at character 56) | 2 |

The three titles share one opening, "Time Travel to the Future Is Already Proven." (F32), so each differs in one idea: the ending.

| # | Title | The one idea | Facts | Pairs with |
|---|---|---|---|---|
| 1 (publish with this) | Time Travel to the Future Is Already Proven. The Past? \| Hindi | open loop: the question the video answers honestly at the end | F32, F45, F46 | thumbnail A in the title test; thumbnail B in the second test |
| 2 | Time Travel to the Future Is Already Proven. Your Phone Depends on It \| Hindi | everyday stake | F32, F25 to F31 | thumbnail A |
| 3 | Time Travel to the Future Is Already Proven. Hawking's Party Had No Guests \| Hindi | the story | F32, F1, F4 | thumbnail A |

All three score L1 = 2 ("Time Travel" at character 1, a literally true statement) and L2 = 2 (time first, no NASA or ISRO). Question titles are left out on purpose: the creator study already found that statement titles beat questions on the small channels (`research/creators/brahmand-copy-and-avoid.md`, finding 3).

Thumbnails (`productions/brahmand/cast-v3/page/thumbnail/`):
- **A:** "TIME TRAVEL: REAL?" with the chip "EINSTEIN SAYS YES".
- **B:** "TIME RUNS SLOWER HERE" with the chip "NEAR A BLACK HOLE".

**Plan:** run one variable per test so the result reads cleanly.
- **Test 1:** titles 1, 2 and 3, all with thumbnail A. A is the lane the creator study recommends. Its question ("REAL?") sits next to a title that answers it, and the chip and the title don't repeat each other.
- **Test 2:** after test 1 ends, the winning title with thumbnail A against thumbnail B.
- **Natural pairs, if Ishan wants a single combined run instead:**
  - title 1 with B: the mechanism on the thumbnail and the claim in the title, with no repeated words;
  - titles 2 and 3 with A.

**Before B is tested:** the episode doesn't cover black holes. The Interstellar line, F42, was cut to bonus Short B1. A thumbnail chip about something the video never says risks the misleading-packaging line, so the designer should swap the chip for a line the video does say. The background is the black-hole plate (`cast-v3/page/assets/black-hole-plate.png`) and makes the same promise, so it goes too. Thumbnail B also draws Ishu mirrored (`mirror: 1` in `cast-v3/src/page.mjs`), which puts the kada on his left wrist and the watch on his right, the reverse of `cast-v3/LIKENESS.md`; rebuild B unmirrored. Gravity slowing time is in Part 4 (F19 to F23, NIST's clocks 33 cm apart).

## Sources
- YouTube Help, Test & Compare: support.google.com/youtube/answer/16391400 (read 5 Nov 2026 by the main session).
- PPC Land, 26 Jul 2026: custom Shorts thumbnails from 25 Jul 2026, starting with Partner Program channels.
- Instagram, "Instagram Trial Reels", 10 Dec 2024: creators.instagram.com/blog/instagram-trial-reels.
- Niche data and rules: `productions/brahmand/CHANNEL.md` sections 4 and 9, and the 27 Oct rules (titles English, on-screen text English).
- Creator study: `research/creators/brahmand-copy-and-avoid.md`.
- Facts: `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md` (F1, F3, F4, F25 to F32, F42, F45, F46).
- Skills read: copywriter role file; `viral-captions-and-ctas` (one change per test, the first line carries the search words); `youtube` seo-playbook (front-load the keyword in the first 40 to 50 characters; mobile cuts titles at about 40 to 50) and thumbnail-ctr-guide (thumbnail and title don't repeat each other).
