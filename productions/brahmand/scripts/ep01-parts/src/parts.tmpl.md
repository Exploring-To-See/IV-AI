# Brahmand Ep 01 "Time Travel" as 7 daily parts (Bhaag): the re-cut

| | |
|---|---|
| Status | Week-1 storyboard draft, 27 Oct 2026, for Ishan. Not voiced, not animated, nothing public. **Gate (Ishan, 27 Oct): no videos until he approves the character designs and the Brahmand page design.** |
| From | The Gate A script `../ep01-time-travel.md` (17:54, approved 26 Oct) and its source `ep01.src` |
| Cast | **Ishu** (the curious one, an adult man; design to be rebuilt from Ishan's photo) and **IV-AI** (the gold-foil space probe from the style frame, the one who knows). Tara and Pathik are retired. |
| Text rule | Everything on screen is English or Roman script: titles, hook text, labels, chips, chapter titles, captions (the spoken Hinglish in Roman letters). Devanagari exists only as the line Kokoro reads. |
| Shorts | 7 parts, **{{SHORT_RANGE}}** each (sum {{SHORTS_SUM}}) |
| Long video | **{{TOTAL_L}}** = cold open {{COLD}} + 7 chapters (1.5 s chapter card + the part, re-timed) + outro {{OUTRO}} |
| Files | `STORYBOARD.md` (every shot) · `storyboard-sheet.png` (key frames) · `KIT-NEEDS.md` · `FACT-CHECK.md` · `POSTING.md` · `timings.json` · `voice/*.json` · `src/` |

**How the times are computed.** Each line takes Devanagari words ÷ 2.45 words per second, plus 0.3 s after it, plus the shot's hold (reaction beats, payoffs, end pills); the long cut adds a 1.5 s chapter card before each part. `src/gen_parts.py` does it (the Gate A `gen.py` method, extended to two cuts per part). These are estimates until Kokoro voices the lines; then use the measured timeline. Rebuild everything after an edit (PowerShell or bash, repo root):

```powershell
python productions/brahmand/scripts/ep01-parts/src/gen_parts.py
node productions/brahmand/scripts/ep01-parts/src/storyboard-sheet.mjs
```

The generator refuses to write if: a line without a flag is not word for word in the Gate A script (or a line marked edited is); any caption, title, hook or label contains Devanagari; a Short is outside 90 to 120 s; the long video is outside 12 to 14 min; a part has fewer than 3 key frames.

## 1. The week at a glance

{{OVERVIEW}}

Each Short stands alone: frame 0 is already moving, the hook text (English) and the first line land inside 2 s, there is one payoff, and the last line tees up tomorrow ("Kal, Part N"). The Gate A arc is kept in order: Hawking's party and the rule (Part 1), time is not the same for everyone (2), the proof (3), gravity (4), the phone (5), the ticket to the future (6), and "can we go back" merged with "you see the past every day" (7).

**Suggested calendar (a proposal, not decided):** Part 1 on Sunday through Part 7 on Saturday morning, the long video on Saturday evening, so Part 7's "kal" points at Episode 2 Part 1 on Sunday (variant A). If Episode 2 is not in the buffer yet, use variant B ("poori kahani, ek saath, lambe video mein") and pin the long video. The one-week buffer in the decision log means Ep 2's parts should exist before Ep 1 Part 7 goes out.

## 2. The Saturday long video

{{LONG}}

Chapters for the YouTube description:

```
{{CHAPTERS_YT}}
```

What changes between a part and its chapter (re-timed, not concatenated):
- The hook text and the "Part N · tomorrow" pill exist only in the Short; the long cut has the chapter card instead.
- Short-only lines (`S`): each Short's standalone hook where it would repeat the chapter before (Part 1 opener, Parts 2, 6 and 7 hooks, Ishu's Part 7 opener), the 2 s Short openers of Parts 3 and 5 and the Short version of 3.02 (with the spoken year), and every "kal, Part N" tease.
- Long-only lines (`L`): the cold open; Part 1's Gate A opening line; the Gate A lines of 3.01, 3.02 and 5.01 (the Shorts open on shorter lines); the bridges at the end of Parts 1 and 4; the soft CTA inside the open loop at the end of Part 2 at **{{SOFT_CTA}}** (Gate A put it at about 22%; the memory rule says about 25%); Part 3's "jiski baat abhi aage karenge" (the Short says "kal"); Part 6's "sabse ajeeb kamra" re-hook; the return to Hawking's room after Part 7 (the loop to frame 0); the outro.
- Part 5's hook ("without Einstein your map would drift 10 km a day") is the re-hook at **{{REHOOK}}** of the long video.
- If the voiced long cut runs over 14:00, cut in this order: the 7.09 loop (keep the quote card silent under music), Ishu's "anti-ageing cream" joke (6.03), Ishu's "kitni tez?" + the staircase line (4.05 to 4.06, keep the counter on screen), the Newton clock line (1.07).

## 3. Lines: what is Gate A, what is new

{{N_LINES}} line entries in `src/parts.src`: **{{N_VERB}}** word for word from Gate A, **{{N_EDIT}}** edited (trimmed, merged, "Ishu" or his catchphrase "ruko, ruko" added), **{{N_NEW}}** new. {{N_S}} are Short-only and {{N_L}} long-only. Every edited and new line is marked in `STORYBOARD.md` so Ishan can read just those. New lines and what they are for:

| Shot | New line (caption) | Why |
|---|---|---|
| C.01 to C.03 | Future mein time travel saabit ho chuka hai. / Sach mein? Ya filmi baat? / Filmi nahi, naapi hui... / Aur peeche jaana? / Uska imaandaar jawaab, aakhir mein. Pehle, ek party... | the long-video cold open (1 Dec 2026: the title's result first, the sci-fi objection answered, plane and phone proof, sources line, an honest loop about the past, into the party) |
| 1.01 | Stephen Hawking ne ek party rakhi. Aur ek bhi mehmaan nahi aaya. | Part 1 hook inside 2 s (Gate A opened on the date) |
| 3.01 (Short) | Ghadiyan udin. Time badal gaya. | Part 3 hook inside 2 s; the Gate A line stays in the long cut (`L`), and the Short's 3.02 now speaks the year ("1971 mein...") |
| 5.01 (Short) | Map roz 10 km bhatakta, bina Einstein. | Part 5 hook: the number by about 1.6 s, the condition in the same sentence and on the frame-0 "EINSTEIN: OFF" chip; the Gate A line stays in the long cut (`L`) |
| 1.11, 2.09, 3.09, 4.08, 5.08, 6.07, 7.08 | "Kal, Part N: ..." | the daily tease (the decision's cliffhanger rule) |
| 2.01 | Chalti hui ghadi dheemi chalti hai... bas ek train chahiye. | Part 2 hook |
| 4.01 | (Ruko.) Mera sir, mere pairon se zyada boodha hai? / ...wajah hai gravity. | Part 4 hook, from Gate A's Shorts table #2 |
| 4.07 | 1 mm! Toh mere sir aur pairon mein kitna farq? | sets up the head-vs-feet payoff now that the hook asked it first |
| 6.01 | Rocket mein 1 saal, aur dharti pe 10 saal. Ye kahani nahi, Einstein ka hisaab hai. | Part 6 hook |
| 7.01, 7.02 | Tum har raat ateet dekhte ho. / (Ishu, Short) Ateet? Matlab main sach mein peeche ja sakta hoon? Sau saal pehle? / Einstein ki theory kaagaz pe kuch ajeeb raaste deti hai... ek bahut bade agar pe tiki hai. | Part 7 hook and the compressed Godel + wormhole beat; Ishu mishears the hook as going back, so the going-back section is the detour into the one payoff (24 Nov) |
| 7.04, 7.05 (Short) | Ise grandfather paradox kehte hain... Par ye andaaza hai, saboot nahi. / Toh peeche jaane ka koi raasta nahi? Phir main har raat ateet kaise dekhta hoon? / Jaane ka? Science ko abhi pata nahi. Par dekhne ka raasta pakka hai. Suraj se shuru karte hain... | Part 7's one payoff (24 Nov): the Short drops the repeated "science nahi jaanti", Ishu returns to the hook's open loop mid-Part, and "Suraj se shuru" promises more past before the Sun lands; the Gate A lines stay in the long cut (`L`) |

Edits that change meaning are flagged in `FACT-CHECK.md` (none changes a claim; three need care on screen: F10, F18, F37).

## 4. What was cut, and where it can go

| Cut from Gate A | Gate A length | Where it goes |
|---|---|---|
| 6.6 Interstellar (23 years on the Endurance, Kip Thorne's Nobel) | 24.8 s | **Bonus Short B1** "Interstellar's 23 Years: The Drama Is Hollywood's, the Idea Is Einstein's" (~35 s with a hook; black-hole plate exists). F41, F42 |
| 7.1 Godel's looping universe + 7.2 the Morris–Thorne–Yurtsever details ("toh bana lo!") | 30.6 + 38.7 s | **Bonus Short B2** "Einstein's Maths Allows Time Loops, on Paper" (~60 s). F43, F44 |
| 7.4 Hawking's "time police" (chronology protection, "safe for historians") | 37.6 s | **Bonus Short B3** "Hawking Bet That Nature Forbids Time Machines" (~40 s). F46 |
| 3.4 Rossi and Hall counting muons on Echo Lake and in Denver (spoken line) | about 10 s of 48.3 | on-screen chip in 3.08; **Bonus Short B4** "Particles That Should Never Reach the Ground Do" (~45 s, from 3.06 to 3.08 + the count). F16 to F18 |
| 6.3 Parker Solar Probe, ~7 lakh km/h (cut to bring Part 6 under 120 s) | 24.3 s | **Bonus Short B5** "The Fastest Machine Ever Is Still Over 1,500 Times Slower Than Light" (~30 s). F35, F36: re-check "fastest" first |
| 8.3 Hawking's 2012 quote in the Shorts (kept in the long cut) | 19.6 s | **Bonus Short B6** "Hawking's Party for Time Travellers: What He Said Later" (~40 s, Gate A Shorts table #3) |
| 1.2's last line (the honest "science abhi nahi jaanti" promise) | 10 s | moved: Ishu's question in the cold open; the answer lands in 7.04 (long cut) and 7.05 (Short) |
| 2.6 soft CTA in the Shorts | 13.4 s | long cut only (the tease line is the Short's CTA) |
| Smaller: "Theek hai. Upar, neeche, tick." (2.4); "Nanosecond matlab kitna?" exchange (3.2, now a chip); the US Naval Observatory line (3.1, now a label); "16 chakkar" (6.2, now a chip); "philosopher aur physicist aaj bhi bahas karte hain" (7.3); "Kaise?" and "Toh uski roshni..." (8.1, 8.2); "25 lakh prakash-varsh door" (8.2); "Ho sakta hai!" (8.4) | | cut |

## 5. Platform notes (read 27 Oct 2026)

- **YouTube Shorts can run up to 3 minutes** for uploads on or after 15 Oct 2024 (YouTube Help, "Understand three-minute YouTube Shorts", support.google.com/youtube/answer/15424877). The same page: **any Short over 1 minute with an active copyright claim is blocked globally.** Every part is over 1 minute, so the sound bed, effects and music must be our own or licensed for this use; no trending audio, no film clips.
- **Instagram Reels can run up to 3 minutes** (announced by Adam Mosseri in January 2025; Social Media Today, 18 Jan 2025, secondary). The same article reports Instagram's advice that Reels over 90 seconds may not perform as well. Our parts are {{SHORT_RANGE}}: post them as they are and watch completion; if Reels lag, a 60 to 90 s Reel cut per part (drop one example beat) is the fallback, decided after week 1 numbers.

## 6. Voices (provisional, Ishan picks)

`voice/*.json` follow the talking-characters `script.json` format (one entry per line, `tts` and `caption` chunks, plus `hold_after`). Provisional settings: **Ishu** = Kokoro `hm_psi` 1.04 then +2 semitones (his existing voice, `productions/ivai-cast/cast/ishu/CHARACTER.md`); **IV-AI** = `hm_omega` 0.92, the probe's voice in the style frame ("Namaste"). The channel-2 IV-AI was a woman's voice (`hf_beta` + chorus); IV-AI's lines here use no first-person gendered verbs, so either voice works without rewriting. Two male Kokoro voices separate only modestly: a human listen is needed, and the Sarvam test (when the key exists) may settle it for the long cut. TTS lines are split at sentence ends; the caption is split to match (by its own punctuation where it lines up, otherwise by word share, {{CHUNK_MISMATCH}} lines). Check those caption breaks in the animatic; BRAND.md wants 2 lines of 3 to 5 words, so the renderer may break a chunk further.

## 7. What to watch

- IV-AI speaks {{IVAI_SHARE}} of the Shorts' words (Gate A: 79% for "B"). The longest single line is {{LONGEST}}; split it across two shots if it drags in the animatic.
- Ishu is now a man; his lines use masculine forms (as Gate A's "A" did), so most of them are word for word from Gate A again.
- The brand wordmark and the logo tagline are Devanagari (BRAND.md section 3); under the text rule the title card and end screen need a Roman lockup (`BRAHMAND`). This is part of the page-design gate.
- The stencil "पथिक-१" on the probe must become "IV-AI".
