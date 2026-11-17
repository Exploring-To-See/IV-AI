# IV-AI Brahmand: why our script and voice are flat, and what to change (voice study, 17 Nov 2026)

Researcher, team Brahmand. For Ishan, who said after the first previews (Reels 1 to 3, teaser, trailer): "Everything is good. But the script looks average, and hardly normal people are able to watch it with interest. It sounds boring and practically flat. Let's take a step back, analyse Instagram channels that are doing good, learn from them. Universe as a channel should sound interesting." The visuals are approved; this study is only about the **writing** and the **delivery**.

Builds on `../../social/brahmand-instagram-2026-11/COMPETITORS.md` (who is big), `../../social/brahmand-style-study-2026-11/STYLE-STUDY.md` (10 illustrated pages) and `../brahmand-copy-and-avoid.md` (Hindi leaders). Those are not repeated here.

## 0. How this was gathered, and the gap (read first)

| What | Result |
|---|---|
| YouTube Shorts-tab listings (`yt-dlp --flat-playlist`, no login, no cookies, 12 s apart, 17 Nov 2026) | **Worked** for 9 channels: newest 27 to 60 Shorts each, with title and YouTube's rounded lifetime view count. Saved in `data/`. The listing gives **no upload dates or lengths** (`approximate_date` did not fill them on Shorts tabs). |
| Per-Short pulls (auto-subs + audio, one call) | **Blocked on the first try**: "Sign in to confirm you're not a bot" on Zack D. Films' `ob4_mDwWkM0`. Per the house rule I **stopped all YouTube pulls** (no cookies, no retries, no mirrors, no transcript sites). This is the fourth time the cloud box hit the bot check (26 Oct, 4 Nov, 8 Nov, 17 Nov). |
| Instagram | Not opened (it refuses automated readers). Follower counts come from third-party trackers, each with its date. |
| So what is measured | (1) **Our** Reel 1 script and Manav take, fully (text, word timings, pauses, pitch). (2) **Two gripping short-form narrations we already hold** as Ishan's uploads, with local transcripts: Hex Creatives' Elisha Otis mini-doc (`templates/reels/history-mini-doc/reference/transcript-timed.txt`, 67 s) and asylum_decoded's "Seven companies" Reel (`research/reels/DeG7Hy4sKVi/transcript.txt`, about 42 s). They are not science creators, but they are exactly the "normal people keep watching" craft. (3) The **titles and views** of the 6 studied creators' Shorts (338 Shorts). (4) What the creators **say** about their own method, from interviews and channel text. |
| Not measured (needs Ishan's PC, section 7) | The studied creators' **own transcripts and audio**: their hooks word for word, their words per minute, pauses and pitch. Every technique below says where its evidence comes from: **[T]** a transcript we hold, **[Ti]** a title with its views, **[M]** the creator's own method statement, **[R]** our earlier research. Nothing is quoted from a Short we did not hear. |

Method notes: views are lifetime counts on 17 Nov 2026; since 31 Mar 2025 YouTube counts a Shorts view on every start or replay (see COMPETITORS.md). "x median" compares a Short with the median of its own channel's listed Shorts, so channels of different sizes compare fairly. "Position" is the Short's place in the newest-first list (0 = newest), the only recency signal available.

## a. The creators and the Shorts used

**Picked on evidence (6):**

| Creator | Instagram (tracker, date) | YouTube Shorts median, listed Shorts (17 Nov) | Why in |
|---|---|---|---|
| **Zack D. Films** | @zackdfilms **11,474,920** (Instastatistics, data 30 Oct 2026, via COMPETITORS.md); IQFluence about 3.8M plays per Reel (29 Oct 2026) | **7.55M** (60) | Biggest science-oddity account on both platforms |
| **Cleo Abram** | @cleoabram **3,270,410** (Instastatistics, 6 Oct 2026, via COMPETITORS.md) | **1.5M** (60) | Wonder-and-stakes science host |
| **Kurzgesagt** | @kurzgesagt **1,608,767** (Instastatistics, 27 Oct 2026, via COMPETITORS.md) | **1.4M** (60) | Animated narrated explainer, closest format to ours |
| **GetsetflySCIENCE** (Gaurav Thakur) | @gauravzthakur: **not confirmed**. Instastatistics did not load on 17 Nov; a CreatorDB search snippet (29 Sep 2026) suggested about 631K, but the CreatorDB page itself shows only a combined 8M, so treat it as unknown | **2.75M** (60) | Biggest Hindi/Hinglish science Shorts channel |
| **Dhruv Rathee** | @dhruvrathee **20,207,871** (Instastatistics, "as of November 14, 2026", read 17 Nov: https://instastatistics.com/dhruvrathee) | **11M** (38) | The Hinglish storyteller with the largest Indian reach on both platforms |
| **Abhi and Niyu** | @abhiandniyu **2,600,833** (Instastatistics, 27 Oct 2026, read 17 Nov: https://instastatistics.com/abhiandniyu) | **230.5K** (60) | Conversational Hinglish duo for ordinary Indian viewers. Note: much bigger on Instagram than in YouTube Shorts |

**Considered and dropped, with the reason:**
- **Veritasium**: Shorts median 3.4M, but Instagram is only about **362K** (IQFluence, Oct 2026, via a search summary; CreatorDB 350,462, May 2026). Not a "does well on Instagram" creator.
- **Nitish Rajput**: YouTube says "This channel does not have a shorts tab" (17 Nov).
- **anxexplain**: @anxexplain is 612.7K on Instagram (Modash, 27 Oct 2026, via COMPETITORS.md), but no matching YouTube channel exists (the closest have 14 to 962 subscribers, channel search, 17 Nov), so there is nothing to study by our allowed route.
- **FactTechz**: Shorts median 2.25M, but the Instagram count could not be found (Qoruz shows an unclear "10.2k").

**The Shorts chosen for transcripts** (top performers among each channel's newest 60; titles verbatim). Upload dates are **not measured** (see section 0):

| Creator | Short | id | Views (17 Nov) | x median | Position |
|---|---|---|---|---|---|
| Zack D. Films | What If Humans Had Hummingbird Hearts 🤔 | `ob4_mDwWkM0` | 28,000,000 | 3.7x | 46 |
| Zack D. Films | The Tires That Won't Crush You 🤯 | `Myjedyp5Iwo` | 18,000,000 | 2.4x | 25 |
| Zack D. Films | How To Build A Matchbox Camera 🤔 | `BmVz7QMOg3c` | 16,000,000 | 2.1x | 43 |
| Zack D. Films | His Tattoo Turned Ironic After Amputation 😬 | `HoXWgtsx5T8` | 15,000,000 | 2.0x | 52 |
| Cleo Abram | New Alien Host Planet Just Dropped | `Wrps-lZQME8` | 10,000,000 | 6.7x | 34 |
| Cleo Abram | Why Do All The Planes Fly This Line? | `8zegi6-ZyiM` | 5,500,000 | 3.7x | 31 |
| Cleo Abram | Astronauts Are Seeing Weird Things In Space | `AqMyu50R25Q` | 4,900,000 | 3.3x | 43 |
| Cleo Abram | Clouds Are Way Heavier Than You Think | `poXYqJ5cb4Q` | 4,600,000 | 3.1x | 18 |
| Kurzgesagt | The Moon's Invisible Threat | `UC5Mpc-GQCg` | 5,300,000 | 3.8x | 52 |
| Kurzgesagt | The Deadliest Thing in Your Kitchen | `2cK8l5Yg5w8` | 5,300,000 | 3.8x | 17 |
| Kurzgesagt | Can Earth Run Out of Water? | `tZ8i1RxGSYM` | 4,100,000 | 2.9x | 9 |
| GetsetflySCIENCE | Why Airplanes Fly in CURVED Routes? Why not straight paths? | `Jl5-4CLDSNo` | 42,000,000 | 15.3x | 59 |
| GetsetflySCIENCE | Shaving makes you HAIRIER? | `TYqSFSV4pu8` | 37,000,000 | 13.5x | 25 |
| GetsetflySCIENCE | ⚠️Most DANGEROUS Blood Group on Earth | `l3ESi-lJuPY` | 29,000,000 | 10.5x | 39 |
| GetsetflySCIENCE | ⚠️The INVISIBLE LINE that No one can cross! | `XCCIIyQXNzs` | 21,000,000 | 7.6x | 51 |
| Dhruv Rathee | Don't Buy the New iPhone Duo! ⚠️ | `Q3FcCNXUoU8` | 23,000,000 | 2.1x | 3 |
| Dhruv Rathee | 🚨Cancerous Chemical in Indian Food! | `c6Zo1Fvkpg4` | 22,000,000 | 2.0x | 36 |
| Dhruv Rathee | FlyDubai Hijacking Incident 3D \| Capt Smit Machchhar | `aZJVNgtUK_8` | 10,000,000 | 0.9x | 1 |
| Abhi and Niyu | Most expensive cities to live (Part 2) | `tKAw9RVZyvc` | 1,300,000 | 5.6x | 42 |
| Abhi and Niyu | Longest ruling empires of India | `7Dq8UWiP0eA` | 1,100,000 | 4.8x | 40 |
| Abhi and Niyu | Most profitable Indian companies 🤑 | `3R2371kNe0o` | 765,000 | 3.3x | 33 |

Dhruv Rathee's biggest Shorts are political news; I chose his non-political ones, and the FlyDubai hijacking because it is a told story (it sits at his median, so it is a craft sample, not a hit). Getsetfly's ⚠️ health titles are in `brahmand-copy-and-avoid.md`'s "avoid" list for tone; they are here for how the voice holds people, not to copy the alarm.

**What the titles alone say (338 Shorts, 6 channels, `data/`):** surface tricks barely move views. Titles with "you/your" sit at 1.13x their channel median (55 titles), against 1.00x without. A question mark gives 0.99x (76), "Why/How/What if" openers 0.93x (80), an emoji 1.00x (101), a CAPS word 1.18x (69). The hits are carried by the **topic and the story** (an everyday thing with a surprise: planes, shaving, your kitchen, clouds), not by wording tricks. The same is true of a script: the fix is structural.

## b. The 15 techniques that make them gripping

Our Reel 1 numbers are from `scripts/ep01-parts/v6-ivai-log/REEL1.md` (278 caption words, 37 sentences) voiced at 105.7 s. Otis = the Hex Creatives mini-doc (211 words, 26 sentences, 67 s); asylum = asylum_decoded (114 words, 12 sentences, about 42 s).

1. **Open on an event, not an explanation.** [T] Otis: "He climbed onto a platform, had a man cut the only cable holding him up and waited." Three physical actions, no number, no technical word. [Ti] Zack D. Films: "His Tattoo Turned Ironic After Amputation" (15M). *Ours:* "Tum roz thoda sa future mein jaate ho" is a claim, a good one, but the next sentence turns it into a conditional sum ("Ye fark ignore karo, toh...").
2. **Put the stake in line 1, inside the viewer's own life.** [T] asylum: "Seven companies are holding up your entire retirement." [Ti] Kurzgesagt "The Deadliest Thing in Your Kitchen" (3.8x), Cleo Abram "Clouds Are Way Heavier Than You Think" (3.1x). It is the stake, not the pronoun: "you" in a title is worth only 1.13x on its own (above).
3. **An everyday object with a hidden surprise.** [Ti] Getsetfly "Why Airplanes Fly in CURVED Routes?" (42M, **15.3x**, his biggest listed Short) and Cleo Abram "Why Do All The Planes Fly This Line?" (5.5M, 3.7x): the same everyday thing tops a Hindi channel and an American one. Our blue dot on the phone is exactly this kind of object; we leave it at 7 s and do not return to it until 68 s.
4. **A named character with a problem by about 8 s.** [T] Otis at 8 s: "It's 1854. Elisha Otis has a problem nobody wants to solve." [Ti] Dhruv Rathee tells events as stories ("FlyDubai Hijacking Incident 3D"); [R] Primal Space's "The Silk Heist" ran 21x its median. *Ours:* nobody in Reel 1 wants anything. IV-AI narrates, the engineers appear in one passive line at 71 s, and NavIC's loss (77 s) has no one reacting to it.
5. **Each "but" is an obstacle for someone; each "so" is what they do about it.** [T] Otis: "So nobody rides them. And because nobody rides them, no building on Earth goes higher than six floors." Then: "But nobody believes him. So he writes to P.T. Barnum". This is Parker and Stone's "but / therefore, never *and then*" rule (https://nofilmschool.com/2015/04/tony-zhou-storytelling-video-essay-f-fake-therefore-but-and-then). *Measured:* Otis uses 6 but/so/because/then and we use 10 joins (par, bas, isliye, toh, phir), so the count is not the gap. The gap is what they join. Otis's joins move a person; ours correct a formula ("Isliye hamare clocks 20 se 30 nanoseconds tak accurate chahiye").
6. **Keep the first loop open for most of the Reel.** [T] Otis opens with the cut cable at 0 s and pays it off at 49 s, then adds "But nobody believes him" at 29 s. *Ours:* the hook's 10 km stays open until 68 s (good), but between 6.8 s and 32.4 s (about 26 s, the Reel's worst drop-off window) no new question is asked: it is the GPS lesson.
7. **Tell the key moment in present tense, in short physical beats.** [T] Otis: "His assistant raises an axe and cuts the cable. The crowd screams. The platform drops a few inches." That is three sentences, 15 words and four actions. *Ours:* the one real event is reported at arm's length: "2017 mein khabar aayi".
8. **Use punch pairs.** [T] asylum: "The bubble talk is loud. The buying is louder." Two short lines in parallel, the second one flips the first.
9. **Vary sentence length (rhythm).** *Measured,* words per sentence: Otis mean 8.1, **SD 5.1**, range 2 to 20, with 35% of sentences at 4 words or fewer. asylum: mean 9.5, SD 3.8. **Ours: mean 7.5, SD 2.9, range 3 to 14.** Every sentence is the same middle length, partly because the series bible caps sentences at 14 words. There are no long builds for a punch to land against.
10. **Ration numbers, and make each one physical.** *Measured:* Otis has about 5 quantities in 67 s (**4.5 a minute**), each one a picture ("six floors", "a few inches", "three-second moment"). asylum has 14 a minute, but every number serves one tension (money piling in) and lands as its own jolt ("Up 77% in one year."). **Ours: 23 spoken quantities in 106 s (13.1 a minute), in 6 units (km, km/h, cm, m, ns, µs) and three scales.** Lines 8 to 10 are bookkeeping: +45, 14,000 km/h, −7, "Net" +38.
11. **Explain the hard part with one picture, in one clause.** [T] Otis explains a safety brake in 12 words: "a safety brake that catches the elevator if the cable breaks." [M] Cleo Abram: "The thing I'm always looking for in a story, and I learned this from Vox, is the visual that helps viewers understand it" (2022 interview, quoted in a search result excerpt; the page was not opened). *Ours:* "Time ko speed of light se multiply karo, distance mil gaya" asks the viewer to do maths.
12. **Give it one human moment.** [T] Otis: "Otis takes off his hat. All safe, gentlemen. All safe." *Ours:* the script has **no line in which anyone feels anything**. Apart from "problem" and "fail", there is no emotion word in 278.
13. **Let the narrator have a personality, and a joke.** [M] Kurzgesagt's own channel text says humour and a good story are as important as the facts (via search summary of the channel description). [Ti] Zack D. Films' emoji titles (🤔 😬 😢) set a tone of curious mischief. *Ours:* Reel 1 has **zero** jokes. IV-AI is called "a little cheeky" in the bible, but the line that proves it lives in Reel 2 ("bina ticket ke").
14. **End by zooming out to the viewer's world, through the hook's image.** [T] Otis: "Every skyline you've ever seen traces back to one man on a platform and one axe." *Ours:* "Toh mere comparison mein, tum roz 38 microseconds kam age karte ho." It is a number nobody can feel, wrapped in "comparison", and the blue dot is never brought back.
15. **End on a tension that is still open.** [T] asylum: "When they disagree this hard, one side is about to be very wrong." *Ours:* the "Tomorrow" line is already strong ("Wapas aaye, toh time match nahi hua"). Keep it.

## c. Our Reel 1 against them: the 8 worst lines, rewritten

Timings come from Manav's take (`transcripts/reel1-manav-timed.txt`). Every rewrite uses only facts already in REEL1.md (ids in brackets) and follows the bible's language rule (English-led, none of *doori, ghadi, boodha*).

| # | Now (time) | Why it is flat | Rewrite (English-led Hinglish) |
|---|---|---|---|
| 1 | Line 1b (0:02): "Ye fark ignore karo, toh tumhara map roz lagbhag 10 km galat." | An instruction plus a condition about an unnamed "fark". The stake is map arithmetic, not a picture. | "Aur agar koi ye ignore kare? Tumhare phone ka blue dot, roz lagbhag 10 km door khisak jaaye." (F29) |
| 2 | Line 2 (0:07): "Main IV-AI hoon, ek satellite. Aur ye meri family ki kahani hai." | A self-introduction at 7 s, and a promise ("family ki kahani") the Reel never pays. Read at 4.6 and 4.2 words a second, running straight into line 3 with no pause. | "Ye main jaanta hoon, kyunki mera clock bhi upar hai. Aur wo tumse aage chalta hai. Main IV-AI." (F28; IV-AI at GPS height is canon) |
| 3 | Line 5 (0:26): "Time ko speed of light se multiply karo, distance mil gaya. Chaar distances, ek point. Wo point ho tum." | A maths instruction: the viewer is told to compute. "Wo point ho tum" makes you an object in the sum. | "Signal jitna late aaya, satellite utna door. Chaar satellites, chaar distances, aur sirf ek jagah jahan sab milte hain. Wahan khade ho tum." (F8, F25) |
| 4 | Line 7 (0:40): "Isliye hamare clocks 20 se 30 nanoseconds tak accurate chahiye. Yahin aate hain Einstein." | A spec sheet, then a stage direction. | "Toh hamare clocks ko galat hone ki permission bas 20 se 30 nanoseconds tak. Aur upar, ek 1915 ki theory hamare clocks ke saath kuch ajeeb karti hai. Einstein ki." (F26, F19) |
| 5 | Lines 8 to 10 (0:45 to 1:04): "+45 µs ... 14,000 km/h ... 7 microseconds peeche. Net: hamara clock roz 38 microseconds aage." | A ledger: four numbers in 19 s, ending on an accountant's word. Nobody fights, so nobody wins. | "Upar gravity kam hai, toh mera clock tez bhaagta hai: plus 45 microseconds, roz. Par main 14,000 km/h pe ud raha hoon, aur speed clock ko slow karti hai: minus 7. Tug of war. Aur jeetti hai gravity. [pause] Roz 38 microseconds aage." (F19, F20, F28, F10) |
| 6 | Line 13 (1:11): "Isliye engineers launch se pehle hamare clocks thode slow set karte hain. Baaki phone sambhal leta hai." | The clever fix is told as routine, then deflated ("baaki phone sambhal leta hai"). | "Toh engineers ne ek chaal chali. Launch se pehle, hamare clocks jaan-boojh ke thode slow set kar diye. Neeche galat, taaki upar ekdum sahi." (F31) |
| 7 | Lines 14 and 15 (1:17 to 1:28): "Clock kitna zaroori hai, India ne bhi dekha. ISRO ka apna system hai: NavIC. 2017 mein khabar aayi: ..." | The moral comes before the story, and "khabar aayi" keeps the one real event at arm's length. | "Aur jab clock sach mein fail ho jaaye? India ne ye jhela hai. ISRO ka NavIC, satellite IRNSS-1A. Andar teen atomic clocks. January 2017 ki report: teeno fail." (I1; the report is dated, not the failure) |
| 8 | Line 17 (1:33): "Toh mere comparison mein, tum roz 38 microseconds kam age karte ho. Thoda sa future mein." | "Comparison" and "age karte ho" hold a number nobody can feel. The hook's picture (the blue dot) never comes back. | "Toh agli baar blue dot tumhe ghar ka raasta dikhaye, yaad rakhna: upar Einstein kaam pe hai. Aur mere hisaab se, tum roz thoda sa future mein jaa rahe ho." (F29, F31, canon) |

Near-miss, keep and sharpen: line 16, "Satellite zinda tha. Par clock gaya..." has the right contrast. Give it IV-AI's feeling after it, for example "Ek satellite ke liye, isse bura sapna nahi." (an IV-AI reaction, not a fact claim).

**The root cause sits upstream of the lines.** The series bible's blueprint puts "Set-up: how it works, in 3 or 4 plain steps" at 5 to 30 s, so every Reel spends its riskiest 25 seconds on a lesson. Its "no reaction lines" and "sentences of 14 words or fewer" rules take out exactly the feeling and rhythm that the benchmarks run on. The rulebook in section e changes those three rules.

## d. Delivery: what Manav's take does, and a TTS recipe to test

**Measured on `reel1-manav.mp3`** (105.7 s; `tools/delivery.py`, `punct.py` and `sent.py` over HeyGen's word timings; ffmpeg silencedetect; Praat pitch via praat-parselmouth, which installed cleanly):

| Measure | Reel 1 | Reading |
|---|---|---|
| Pace | 158 caption words a minute (278 words); 172 tokens a minute by TTS token | **Not the problem.** It sits by the often-quoted ACX audiobook norm of about 155 wpm (an industry figure from a search summary; the source pages were not opened) and between our two benchmarks (asylum 161, Otis 189, words over duration) |
| Pauses (silencedetect, −35 dB, ≥0.25 s) | 45 pauses, mean 0.39 s, **longest 0.60 s**; only 5 of them ≥0.5 s | Every pause is the same short breath. **No beat anywhere in 106 s**: not before the key number, not after the callback question |
| Sentence ends read straight through (gap <0.25 s) | **11 of 36** | 10 of the 11 are at the Devanagari danda "।". After "।" the mean gap is 0.30 s (10 of 27 under 0.25 s); after a Roman "." it is **0.58 s (0 of 7 under)**. Same pattern in Reels 2 and 3: "।" 0.33 and 0.30 s, "." 0.50 and 0.50 s. (Our sentences ending in "." are mostly English-final, so the word may matter as well as the mark: test it.) |
| Punch lines | Sentences of ≤5 words: **4.06 words a second**; longer ones 3.33 | Backwards: the TTS rushes the short lines that should land. "Yaad hai wo 10 km?" is the fastest line in the Reel (5.32 w/s); "Wo point ho tum" 5.21; "Yahin se aata hai" 5.06 |
| Sentence melody | **35 of 37 sentences end on a falling pitch** (>1 semitone); the mean pairwise contour correlation is 0.36 | One closing cadence for every line, so nothing sounds unfinished. The callback question "Yaad hai wo 10 km?" falls like a statement; only "Chhota lagta hai na?" rises |
| Pitch spread | F0 median 153 Hz, SD 4.9 semitones, 5 to 95% range 16.4 st; sentence-level median pitch SD 2.0 st; loudness LRA 3.1 LU, −14.4 LUFS | Hincks (Interspeech 2005) found listener "liveliness" ratings track normalized F0 variation, and for women also run length between pauses over 250 ms (https://www.isca-archive.org/interspeech_2005/hincks05_interspeech.html). We have **no like-for-like creator measurement yet**, so I do not call 4.9 st high or low. The flatness we *can* show is in the timing and the endings, above |
| Same pattern elsewhere | Reel 2 175, Reel 3 181, teaser 180, trailer 184 tokens a minute; longest pause 0.55 to 0.73 s in every take | The whole series has one read |

**Two facts about the voice settings** (HeyGen `get_voice`, a free read on 17 Nov, and HeyGen's docs at https://developers.heygen.com/docs/voices/heygen-voice-speech):
- **Manav is an *instant* voice** (`ab2e33a9785247eca6af6b68e9c41251`, mode "instant", language hi).
- **"Instant voices, including Turbo, accept and ignore valid `seed`, `speed`, `pitch_shift`, and `pitch_variance` values."** So the series' "speed 1.1" has most likely never been applied on the MCP takes. A pace change has to come from the text or the `[slowly]` and `[quickly]` tags.
- Instant voices **perform audio tags** in square brackets, written in English even when the text is Hindi. They **reject `<break time>`**: that tag returns 400 on instant voices (it is for professional voices only). `[pause]` and `[after a long pause]` exist. A tag affects about the next 233 characters; put one tag at a position and never two side by side; `slightly` and `extremely` set the intensity (https://developers.heygen.com/docs/voices/heygen-voice-audio-tags.md). Useful ones for us: `[curious]`, `[mischievous]`, `[playful]`, `[awestruck]`, `[suddenly serious]`, `[with a knowing smile]`, `[genuinely impressed]`, `[worried]`, `[softly]`, `[voice dropping to a whisper]`, `[as if sharing a secret]`, `[leaning in conspiratorially]`, `[like a late-night radio host]`, `[chuckles]`, `[sighs]`, `[gasps]`.
- **`expressivenessBoost`** (0 to 1) applies to instant voices. It defaults to 1.0 (0.5 when a pronunciation dictionary applies), and it is **switched off when the text contains any tag other than `[pause]`**. Our take most likely already ran at 1.0, so "more boost" is not the lever. Tags are. An earlier ElevenLabs test logged that tags added 1 to 1.7 s of pause each (`plugins/ishan-kit/skills/heygen-playbook/references/BITSENSE-LEARNINGS.md`, eleven_v3): measure again on this engine.

**Verdict.** Manav's voice is not the main problem. It reads a flat script exactly as written: as a list, with every line closed the same way. Fix the text first. The TTS text then needs three cheap changes: "." instead of "।", a `[pause]` at the four reveals, and short lines split out so they are not rushed. Only after that, tags. If two fixed takes still sound flat to Ishan's ear, a human read (Ishan on his phone, free) is the honest control. Every big Hindi science channel we know of is human-voiced (`research/voices/brahmand-voices-2026-11/REPORT.md`).

**The TTS recipe to test** (needs Ishan's yes: each `create_speech` take costs about 1 credit, per `production/voice/README.md`; one call per take, no batch). Test text: Reel 1 lines 1, 2 and 8 to 11 in the section c rewrite, about 35 s.

| Take | Text | Settings |
|---|---|---|
| T0 control | Today's TTS text, same lines | as now |
| T1 punctuation | Every "।" becomes "."; `[pause]` after the hook, before "Roz 38 microseconds aage", after "Yaad hai wo 10 km?" and before the NavIC turn; sentences over 12 words split; "…" before a reveal word | no tags, so the boost stays at its 1.0 default |
| T2 tags | T1 plus at most one tag per beat (about every 200 characters): `[curious]` on the hook, `[mischievous]` on IV-AI's line, `[suddenly serious]` on "Bas ek problem hai", `[awestruck]` on the key number, `[with a knowing smile]` on the callback | boost off (tags) |
| T3 scenario | T2 with `[leaning in conspiratorially]` at the top instead of `[curious]` (the style A read), or the same text in a second voice from the shortlist (Sunny Sahil `84c48528...`, the most youthful male we hold) | |
| T4 human | Ishan reads the T1 text on his phone, no retakes | free |

**Pass marks, measured with `tools/`:** no sentence end under 0.25 s; 3 or more silences of at least 0.7 s, each at a reveal; lines of ≤5 words no faster than the median line; at least 1 sentence in 4 ending level or rising (questions, cliffhangers); the take stays within 105 to 120 s for the full Reel. Then the real test, because Ishan's complaint was about "normal people": play T0, the best TTS take and T4 blind to 3 people outside the team, and ask "which one would you keep watching?"

## e. Draft IV-AI voice rulebook (for the scriptwriter)

1. **Line 1 is an event or a stake inside the viewer's life, said as a picture.** No condition ("agar", "ignore karo") and no explanation in sentence 1. (Techniques 1 and 2)
2. **No "Main IV-AI hoon" before 15 s.** IV-AI introduces itself through what it does or feels ("mera clock tumse aage chalta hai").
3. **Every Reel has a character who wants something, and something goes wrong for them:** a machine, a person, or IV-AI itself. Write that beat sheet first (who, wants, obstacle, turn, cost), then fill it with facts. (Technique 4)
4. **Replace the bible's "Set-up: how it works, 5 to 30 s".** The first "but" comes by 15 s. The mechanism is told *inside* the conflict, never as a standalone lesson. (Section c, root cause)
5. **"But / so" between beats, never "and then",** and every "but" is an obstacle to the character, not a correction to a formula. A new question or turn at least every 10 s in the first 30 s. (Techniques 5 and 6)
6. **No maths instructions and no spec language.** Banned: "multiply karo", "Net:", "comparison mein", "accurate chahiye", "khabar aayi", "baaki ... sambhal leta hai". Say what happens, not what to compute. (Technique 11)
7. **Ration numbers: at most 8 spoken numbers a minute, one hero number, never three in a row.** Every number gets a picture or a felt comparison (30 cm, 300 metre, 10 km off your road). (Technique 10)
8. **Rhythm: lift the 14-word cap.** Mix 2-to-4-word punches with one 15-to-20-word build per beat; aim at a sentence-length SD of 4 or more (ours 2.9, Otis 5.1). Use one punch pair per Reel. (Techniques 8 and 9)
9. **Tell the key moment in present tense, in short physical beats,** using only what the fact says: if the source gives no order of events (NavIC's three clocks), do not invent one. (Technique 7)
10. **Allow two IV-AI reaction lines per Reel** (an exception to the bible's "no reaction lines"), each carrying a stake or a feeling: worry, pride, jealousy, relief. Never invent a feeling for a real person. (Technique 12)
11. **One cheeky line per Reel from IV-AI's point of view** (machine family banter, its own clock, its job), never at the expense of the science. (Technique 13)
12. **Questions voice the viewer's doubt** ("Chhota lagta hai na?") and are answered at once; at most one every 30 s. They are written to rise: give them `[curious]` or a following `[pause]`.
13. **The ending brings back the hook's picture and the viewer's world,** then the "Tomorrow" line as an open conflict. (Techniques 14 and 15)
14. **Write the TTS text for the ear:** "." not "।" at sentence ends; `[pause]` at every reveal; short punch lines on their own; at most one tag per beat. Then measure with `tools/punct.py` and `sent.py` before showing Ishan.
15. **The read-aloud test, sharpened:** read the script to someone outside the team at 1x. Wherever they look away, that line has no question, stake or picture: rewrite it.

## f. Three voice-style options for the series (30-second openings of Reel 1)

All three are fact-safe (ids in brackets), English-led Hinglish, about 75 to 90 words, which is about 30 s at Manav's measured pace. Tags are shown as they would go in the TTS text. In the real TTS file, Hindi words go in Devanagari, the tags stay in English, and sentences end with ".".

**A. The story-thriller narrator.** IV-AI tells true cases like a late-night thriller: a cold open on the event, present tense, then the mechanism as the clue. *Draws on:* Hex Creatives' Otis mini-doc [T], Zack D. Films' one-event titles [Ti], Dhruv Rathee's told-event Shorts ("FlyDubai Hijacking Incident 3D") [Ti].

> [leaning in conspiratorially] January 2017. Ek report aati hai. ISRO ka satellite, IRNSS-1A. Orbit mein zinda. Signals bhej raha hai. [pause] Par andar, teen atomic clocks. Teeno fail. Aur bas, location ke liye wo satellite kisi kaam ka nahi raha. [pause] Kyunki tumhara phone tumhe time se dhoondhta hai. Signal jitna late, satellite utna door. Ek nanosecond ki galti, aur tum 30 centimetre idhar-udhar. Aur upar ke clocks? Unke saath Einstein ki theory kuch ajeeb karti hai. Main IV-AI. Aur ye case meri family ka hai.

Facts: I1 (report dated Jan 2017; signals still carried messages; timing no longer used for position), F25, F8, F27, F19, F24.

**B. The wonder-and-you-stakes explainer.** Optimistic amazement about the thing in your pocket, with the stake made personal and visual. *Draws on:* Cleo Abram ("Clouds Are Way Heavier Than You Think", and her stated rule that the visual that helps you understand comes first) [Ti][M], Kurzgesagt ("The Deadliest Thing in Your Kitchen") [Ti], Getsetfly's everyday-object hits ("Why Airplanes Fly in CURVED Routes?", 15.3x) [Ti].

> [curious] Tumhari jeb mein jo phone hai na, wo Einstein ke bina tumhe dhoondh hi nahi sakta. Seriously. [pause] 20,200 km upar se signals aa rahe hain, speed of light pe. Phone bas check karta hai, kaun sa kitna late aaya. Jitna late, utna door. Simple. Par light itni fast hai ki ek nanosecond ki galti, aur tum 30 centimetre idhar-udhar. [pause] Ab twist. Upar ke clocks, neeche ke clocks jaise nahi chalte. [awestruck] Roz 38 microseconds aage. Aur koi ye ignore kare, toh tumhara map roz lagbhag 10 km galat.

Facts: F31 and F29 (without the correction the error grows about 10 km a day), F24, F8, F25, F27, F28.

**C. The cheeky desi-dost IV-AI.** IV-AI as your friend in orbit: confessional, teasing, with a running joke about its own fast clock. *Draws on:* Dhruv Rathee's direct address to the viewer ("Friends.. ..." titles) [Ti], Abhi and Niyu's chatty Hinglish for ordinary viewers (2.6M on Instagram) [Ti], and Kurzgesagt's humour-is-as-important-as-facts line [M].

> [mischievous] Ek confession karna hai. Main tumse aage chalta hoon. Roz. Main IV-AI, ek satellite, aur mera clock tumhare clock se roz 38 microseconds aage nikal jaata hai. Nahi, main gym nahi jaata. [chuckles] Einstein ki wajah se. Upar gravity kam, toh clock fast. Ab tum bologe, 38 microseconds, toh? [pause] Toh ye. Light ek microsecond mein 300 metre chalti hai. Mere cousins, GPS satellites, agar ye ignore karein, toh tum chai dhoondhoge aur map tumhe 10 km door bhej dega. Har roz.

Facts: F28 and canon (IV-AI at GPS height), F19, F20, F27, F29. "Gym" and "chai" are IV-AI's jokes, not claims.

**My pick for the test:** **C for the series voice, with A's structure for event Reels.** IV-AI is the asset no Hindi channel has (COMPETITORS.md, STYLE-STUDY.md). C gives it the personality the bible promises but the scripts never deliver, and A's cold open fits the Reels that have a real event (NavIC, the 1971 flights, Shubhanshu Shukla). B is the safest and closest to Cleo and Kurzgesagt, but it is also the closest to what we already have. Ishan decides by ear: voice each opening once (3 takes, about 3 credits) after the T0 to T4 test.

## 7. To finish the creator side (needs Ishan)

Options, recommended first:
- **(a) Ishan runs the pulls at home** (home connections rarely get the bot check; no cookies, no login), then uploads the `.vtt` and `.m4a` files, or runs the tools himself. PowerShell:

```powershell
$ids = 'ob4_mDwWkM0','Myjedyp5Iwo','BmVz7QMOg3c','HoXWgtsx5T8','Wrps-lZQME8','8zegi6-ZyiM','AqMyu50R25Q','poXYqJ5cb4Q','UC5Mpc-GQCg','2cK8l5Yg5w8','tZ8i1RxGSYM','Jl5-4CLDSNo','TYqSFSV4pu8','l3ESi-lJuPY','XCCIIyQXNzs','Q3FcCNXUoU8','c6Zo1Fvkpg4','aZJVNgtUK_8','tKAw9RVZyvc','7Dq8UWiP0eA','3R2371kNe0o'
New-Item -ItemType Directory -Force "$HOME/brahmand-voice-study" | Out-Null
foreach ($id in $ids) {
  yt-dlp -f "ba[ext=m4a]/ba" --write-info-json --write-subs --write-auto-subs --sub-langs "en,en-orig,hi" --sub-format vtt -o "$HOME/brahmand-voice-study/%(id)s.%(ext)s" -- $id
  Start-Sleep -Seconds 30
}
```

  Then, for each Short: `python -I tools/whisper_words.py <id>.m4a <id>-words.json en` (or `hi`), and `python -I tools/delivery.py <id>.m4a <id>-words.json`. **Compare like with like:** run `whisper_words.py` on `reel1-manav.mp3` as well (the whisper baseline for Reel 1 is 164 wpm, 17 gaps of at least 0.25 s, mean run 16.0 words; HeyGen's own timings give different gap counts, so never mix the two methods).
- (b) Retry from the cloud on a later day. The bot check has fired on all four tries since 26 Oct, so this is unlikely to work.
- (c) Skip the creators' audio and go with section d's measurements of our own take plus the two benchmarks.

## Files
- `transcripts/reel1-manav-timed.txt`: our take, one sentence per line, with rate, pauses and read-through ends (text only). The two benchmark transcripts already live in the repo (paths in section 0); no creator transcript could be pulled (section 0).
- `data/shorts-<channel>-2026-11-17.tsv`: the Shorts listings (id, title, views), including Veritasium for reference.
- `tools/`: `delivery.py` (pace, pauses, pitch, loudness), `punct.py` (pause after each punctuation mark), `sent.py` (per-sentence rate, pitch and endings), `whisper_words.py` (local word timings for any audio).
- No audio or video files are in this folder; the scratch copies stay out of git.

## Sources
- YouTube Shorts listings via yt-dlp, 17 Nov 2026 (`data/`).
- Instagram counts: https://instastatistics.com/dhruvrathee (as of 14 Nov 2026), https://instastatistics.com/abhiandniyu (27 Oct 2026); Zack D. Films, Cleo Abram and Kurzgesagt via `COMPETITORS.md` (Instastatistics, 6 to 30 Oct 2026); Veritasium via search summaries of https://iqfluence.io/public/free-influencer-reports/veritasium and https://creatordb.app/creatorstats/veritasium/; Getsetfly unconfirmed (https://creatordb.app/creatorstats/gaurav-thakur/, data 29 Sep 2026).
- Cleo Abram's method, 2022 interview (via search summary): https://videoconsortium.org/mag/episode-8-cleo-abram
- Kurzgesagt on humour and story (channel text, via a search summary; page not opened): https://www.Wikipedia.org/wiki/Kurzgesagt ; Dettmer's AMA: https://pol1.lr.ggtyler.dev/r/IAmA/comments/ql88mw/hi_im_philipp_dettmer_founder_and_head_writer_of/hj17vom
- But / therefore: https://nofilmschool.com/2015/04/tony-zhou-storytelling-video-essay-f-fake-therefore-but-and-then
- Liveliness and F0 variation: Hincks, Interspeech 2005, https://www.isca-archive.org/interspeech_2005/hincks05_interspeech.html
- Narration pace norm (ACX about 155 wpm, industry figure via search summary): https://www.mentalfloss.com/language/how-many-words-per-minute-do-people-speak
- HeyGen voice docs: https://developers.heygen.com/docs/voices/heygen-voice-speech and https://developers.heygen.com/docs/voices/heygen-voice-audio-tags.md ; `get_voice` on Manav, 17 Nov 2026.
