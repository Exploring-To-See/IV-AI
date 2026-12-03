# Ep 01 Part 4: title and cover research

Researcher desk, Monday 30 Nov 2026 (nightly run). Target: Part 4 (Wednesday Short and Reel, "Gravity slows time too"), scorecard lines "Title and thumbnail". Evidence read tonight, 30 Nov 2026, with yt-dlp 2026.11.23 (pip), no login, no cookies, no media downloaded. View counts are as YouTube's search listing showed them tonight; a 0 or blank means the listing hid the count, not that the video has no views (researcher memory, 22 Nov).

## 1. Video lesson (STEP 2b)

- Chosen: Aprilynne Alter, "give me 8 minutes, I'll make your titles 81% better" (https://www.youtube.com/watch?v=cF0wTWOQE1s, 421,855 views in tonight's listing). The 6 Nov attempt on the same video stopped at the bot check and nothing was extracted, so no technique from it is in LEARNINGS.md.
- **Blocked:** `yt-dlp --skip-download --write-auto-subs -J` on cF0wTWOQE1s returned "Sign in to confirm you're not a bot" on the first try (also "No supported JavaScript runtime"). Stopped, no retry, no cookies. Search listings kept working all night (12 queries, 9 s apart, no 429).
- Fallback, as on 24, 27 and 29 Nov: a written lesson on Shorts titles. vidIQ, Uttaran Samaddar, "How to Write the Best Titles for YouTube Shorts" (https://vidiq.com/blog/post/youtube-shorts-titles/, published 2 Oct 2023, updated and reviewed by Darryl Rentz 5 Jun 2026), read 30 Nov 2026 with WebFetch. What it states:
  1. "YouTube truncates Shorts titles with an ellipsis at around 40 characters in the mobile feed" (desktop about 55 to 70). Keep the main keyword or hook inside that range.
  2. "Include the main topic naturally near the beginning of the title"; research the terms the audience searches; clarity over keyword repetition.
  3. From its FAQ: an analysis of more than 10,000 trending Shorts gave an average title of about 51 characters; the best band, hashtags excluded, was 4 to 6 words or 20 to 40 characters. vidIQ does not name the data or the method: per vidIQ, not verified.
  4. A Shorts title shows in the Shorts player, the home Shorts shelf, YouTube and Google search, Google video carousels, the related-links rail and the channel's Shorts tab; "Your title should give viewers a snapshot of what to expect", since misleading titles win clicks but not loyalty.
- Also read and not used: youtubescriptwriter.substack.com, "6 Simple Tips To Write The Perfect YouTube Title" (undated, author not named): nothing on length, truncation, keywords or Shorts.

## 2. Search listings (titles and view counts)

Commands: `yt-dlp --flat-playlist -J "ytsearch20:<q>"` and results URLs `https://www.youtube.com/results?search_query=<q>&sp=CAM%253D` (sorted by views; the order came back loosely sorted) or `&sp=EgIYAQ%253D%253D` (under 4 minutes, the closest filter to Shorts), `--print "%(view_count)s | %(duration)s | %(channel)s | %(title)s | %(id)s"`.

### English, "gravitational time dilation" / "gravity slows time" (ytsearch20, top by views)

| Views | Length | Channel | Title | id |
|---|---|---|---|---|
| 15,708,265 | 17:34 | Veritasium | What Everyone Gets Wrong About Gravity | XRr1kaXKBsU |
| 9,697,920 | 8:06 | Science ABC | Time Dilation - Einstein's Theory Of Relativity Explained! | yuD34tEpRFw |
| 3,522,013 | 10:41 | StarTalk | Neil deGrasse Tyson Explains Time Dilation | 1BCkSYQ0NRQ |
| 3,027,584 | 11:51 | PBS Space Time | Does Time Cause Gravity? | UKxQTvqcpSg |
| 1,955,346 | 8:52 | The Action Lab | How Does Bent Time Make Gravity? | U_sI9agWmEw |
| 1,698,196 | 11:05 | ScienceClic English | Visualizing Time Dilation | 5qQheJn-FHc |
| 1,604,523 | 19:18 | FloatHeadPhysics | I never understood why black holes slow down time...until now! | k5H7UwSjdek |
| 1,457,103 | 12:44 | PBS Space Time | How Does Gravity Warp the Flow of Time? | GKD1vDAPkFQ |
| 994,109 | 19:52 | FloatHeadPhysics | I never understood why masses bend time...until now! | OpOER8Eec2A |
| 211,378 | 17:26 | Dialect | What Causes Gravitational Time Dilation? A Physical Explanation. | DjwQsKMh2v8 |
| 45,897 | 2:54 | drdwittman | General Relativity: Gravity makes time run slowly | kgt2z7o5tvs |
| 13,393 | 2:18 | NASASpaceNews | Does Gravity Really Affect The Time? | YjIqNyVKcEA |

Under 4 minutes, "gravitational time dilation": drdwittman 45,897 (above); Kristian Lygre "Gravitational time dilation on planet Mikal" 802,600 (88 s, a fiction short); NASASpaceNews 13,393; Las Cumbres Observatory "Gravitational Time Dilation" 5,278 (21 s); the rest under 4,000.

### Hindi, "time dilation gravity hindi" / "time dilation hindi" (ytsearch20, top by views)

| Views | Length | Channel | Title | id |
|---|---|---|---|---|
| 3,667,066 | 14:28 | Shyam Tomar | Theory of Relativity in Hindi \| Albert Einstein \| Time Travel \| Length Contraction and Time Dilation | WqwogwEQT6k |
| 1,621,117 | 13:08 | SciMyth | क्या लाइट की स्पीड से ब्रह्मांड को 60 सालो में पार किया जा सकता है? Speed Of Light and Time Dilation | G40q2nP0DPk |
| 1,596,799 | 14:10 | Vigyan Tv India | Time Dilation explained in hindi - Time Dilation क्या होता है? Time Dilation क्यों होता है? | _Jmza52-OIE |
| 1,156,758 | 10:57 | GetsetflySCIENCE by Gaurav Thakur | Why Moving Faster Than The Speed of Light Causes TIME PARADOX | JIKGOsPbC6A |
| 1,092,491 | 38:43 | Vigyan Recharge | Easiest explanation of Relativity in Hindi \| complete relativity | 2W-v9l008O8 |
| 702,852 | 12:16 | अंतरिक्ष TV by Kaushik Bhattacharjee | आखिर क्यों Light की स्पीड समय को धीमा कर देती है ? What is Time Dilation ? | PsO5eKDaSxQ |
| 567,119 | 14:31 | अंतरिक्ष TV | BIG BREAKING! A Planet Where 1 Hour is Equals to 7 Years of Earth \| Time Dilation क्यों होता है? | lufclYIWpHY |
| 506,185 | 12:16 | GetsetflySCIENCE | Time Dilation, Lorentz Tranformation & Simultaneity \| Einstein's Theory of Relativity (Part 3) | x7EMlLC8lwo |
| 490,644 | 10:18 | H C VERMA | Time dilation explained to school students | YjMjeur-UWE |
| 366,679 | 57:44 | Shyam Tomar | Gravity Is Not What You Think | 9uLmBaj3DoM |
| 223,683 | 12:25 | SciMyth | बस 1 घंटा और 1 हजार साल खत्म, The Insane Time Dilation By Gravity and Speed | hFnnWarJujw |
| 147,831 | 11:08 | Arpit Explains | How Gravity and Speed Slow Down Time \| How Time Dilation works? | xm8HlZUAaIk |
| 107,320 | 13:18 | Vigyan Recharge | गुरुत्वाकर्षण और समय की नौटंकी \| How time is related to gravity | hW8Mkql41OY |
| 83,063 | 10:31 | अंतरिक्ष TV | How Does Time Creates Gravity? आखिर कैसे समय गुरुत्वाकर्षण बल को बनाता है? Time Dilation | 8Dv6AJSWZ7I |

Under 4 minutes, "time dilation hindi": the top is MKS Tutorials 68,044 (a lecture); every other short Hindi time-dilation video is under 7,000 (The undiscovered fact 6,476; most under 2,500). No Hindi short on gravity and time stands out: the field is open but small.

### The Part's own phrase, "head ages faster than feet"

- ytsearch20 returned **20 of 20 titles containing "head" and "feet"**, almost all the same words ("Your Head Ages Faster Than Your Feet", "Your Head Is Aging Faster Than Your Feet", "... — Here's Why"); the flat listing hid every count and channel.
- Results URL sorted by views (counts shown):

| Views | Length | Channel | Title | id |
|---|---|---|---|---|
| 16,928 | 1:26 | Science Channel | How Does Your Head Age Faster Than Your Feet? | kDdrhJgtvhc |
| 9,179 | 1:41 | Aniket Warty | Your Head is Older Than Your Feet. Really! | iBhalz7Le2U |
| 1,789 | 2:59 | Brain Wave Learning Hub | Your Head Is Aging Faster Than Your Feet ! | k7ule2oWIls |
| 1,505 | 7:18 | ABC News (Australia) | Did you know your head ages more quickly than your feet? | F5WnUVWc3mE |
| 695 | 18:13 | Grandpa Walter | Why Your Head Ages Faster Than Your Feet | ij1frwyXqOM |
| 416 | 10:24 | A Logic | Why Your Head Ages Faster Than Your Feet | TGZQC5-nUqo |
| 368 | 9:54 | Legends of Physics | Your Head Ages Faster Than Your Feet (It's Not What You Think) | kvErn4mPmVU |
| 151 / 142 / 136 | 10 to 19 min | Science Odyssey, Proof & Motion, Bent Clock | (same title, three ways) | qOXLsRyJrlk, cX4dgygidLg, 3lQoIp8YLzM |

- Under 4 minutes: three rows, counts 0, 3 and 0 (Next Question, FactQuvik, Atlas of Why).
- "atomic clock 33 cm height time" and "time runs faster upstairs": all under 1,100 views (the best is Quiet Science 1,073; "33 cm height CHANGES TIME!" 2; "Time Runs Faster Upstairs" 4).

### What this says

1. **The current title is a crowded, low-ceiling phrase.** "Your Head Ages Faster Than Your Feet" or a near copy is the title of all 20 search results; the 10 with counts shown have 136 to 16,928 views, and only two (Science Channel 16.9K, Aniket Warty 9.2K, both under 2 minutes) pass 2,000. Dates were not read (flat listing). Leading with it makes Part 4 look like the copies.
2. **The searched, winning words are "gravity" + "time"** (and "time dilation"). In English, "gravity ... time" titles reach 1.0M to 3.0M (PBS Space Time, The Action Lab, FloatHeadPhysics); in Hindi, Arpit Explains' "How Gravity and Speed Slow Down Time" 148K and SciMyth's "Time Dilation By Gravity and Speed" 224K. Hindi creators write the term in English ("Time Dilation", "Gravity"), which matches the house "| Hindi" English-title rule.
3. "Time Dilation" leads Part 2's title already, and Part 4 never says "time dilation" aloud (27 Nov lesson: lead with the term the Part says). Part 4 says "gravity" in 4.01 (IV-AI's line, "Aur iski wajah hai gravity", shot 0 to 7.84 s, near its end; estimated, no per-line times) and "time dheema" in 4.03 (22.21 to 30.76 s). The chapter is literally "Gravity slows time too" and the description already opens "Gravity slows time."

## 3. Recommendation

### Short title

**Gravity Slows Time: Your Head Ages Faster Than Your Feet | Hindi** (64 characters)

- First 40 characters: "Gravity Slows Time: Your Head Ages Faste". The searched term "Gravity ... Time" is characters 1 to 18, inside vidIQ's 40-character mobile cut, and the lead clause alone (18 characters, 3 words) is a complete claim.
- Confident statement in English, ends " | Hindi", under 100.
- Fact rows: "Gravity slows time" = F19 (gravity as curvature of space-time) + F20 (clocks run faster higher up, so slower nearer Earth) and the voiced 4.03 line "Dharti ke jitna paas, ghadi utni dheemi". "Your head ages faster than your feet" = F23 (our arithmetic, a few hundred ns over a lifetime, about 476 ns at 1.75 m), voiced in 4.01 and 4.07. No proof, NASA, Einstein or scientists words.
- **For the fact-checker:** F20's claim says "clocks run faster higher up"; "gravity slows time" is the same fact said from below. Add "lower = slower (gravity slows time)" to F20 or confirm the 4.03 line covers it before the title ships.
- Dropped "(by Nanoseconds)": the honest scale is kept in the description ("a few hundred nanoseconds in a lifetime (our arithmetic)") and the 4.07 chip. If the copywriter wants the scale in the title, "Gravity Slows Time: Your Head Ages Faster Than Your Feet (by Nanoseconds) | Hindi" is 81 characters and still true; the extra words sit past the desktop cut.
- Not chosen: "Time Runs Faster Upstairs..." (F20 word for word, but that search is under 1,100 views and "upstairs" is not said); "Gravitational Time Dilation..." (not said aloud, repeats Part 2's lead).
- Series fit: Part 2 "Time Dilation: ...", Part 3 "Time Runs Differently on a Plane: ...", Part 4 "Gravity Slows Time: ...".

### Cover A/B (Instagram Trial Reels), one idea apart

| | Cover lines (caps) | Longest line | Idea | Fact rows | Said on screen |
|---|---|---|---|---|---|
| **A, hook words** | YOUR HEAD / **AGES FASTER** | AGES FASTER (11) | the surprise about you | F23 | 4.01 "Mera sir ... zyada boodha hai?" at frame 0; label HEAD +ns · FEET |
| **B, the rule** | GRAVITY / **SLOWS TIME** | SLOWS TIME (10) | the rule behind it | F19, F20 | 4.01 "wajah hai gravity", 4.03 "time dheema" |

Both are 2 lines of at most 11 characters (under the 12-character cap from 29 Nov, so the shared size should not shrink as Part 3's did). Accent words in bold: the stake.

### Last-frame cover pick: **A**

- A repeats the frame-0 hook ("Mera sir, mere pairon se zyada boodha hai?" and the HEAD · FEET label), so the burned-in last second loops into the opening words (vidIQ looping lesson, LEARNINGS 29 Nov), the same choice as Part 3.
- With the recommended title, B would repeat the title's first clause on the Shorts shelf; A adds the hook beside a title that carries the rule, so the shelf shows both ideas once.
- Run B as the Instagram trial variant; decision rule as Part 3 (1.2x 24 h views, inside that keep A).

## Sources read tonight (30 Nov 2026)

- yt-dlp listings above (12 queries).
- https://vidiq.com/blog/post/youtube-shorts-titles/ (updated 5 Jun 2026).
- https://youtubescriptwriter.substack.com/p/writing-the-perfect-youtube-title (undated).
- Blocked: https://www.youtube.com/watch?v=cF0wTWOQE1s (bot check).
