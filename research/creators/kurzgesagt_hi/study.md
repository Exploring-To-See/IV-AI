# आसान शब्दों में — Kurzgesagt (@kurzgesagt_hi)

Creator-study for Brahmand (T12, 26 Oct 2026). Channel: youtube.com/channel/UCIR1LQvYrHOWBpOGq5nFo0Q, Kurzgesagt's official Hindi channel (found by a YouTube channel search; it is the only result whose name matches the one Wikipedia gives, and the channel description is Kurzgesagt's own "12,013" and "optimistic nihilism" text in Hindi).

**What this study is based on:** the full `/videos` listing (53 videos, titles, durations, views on 26 Oct), the channel description, a sheet of 15 thumbnails (`thumbnails.jpg`: the 4 newest, then the 11 most viewed), and Kurzgesagt's own published account of how it makes a video. **Not yet seen:** the videos themselves. The first per-video download hit YouTube's bot check ("Sign in to confirm you're not a bot", after an HTTP 429), so per the house rule all downloads stopped. Cuts per minute, the first 30 s, narration pace, per-sentence visual changes and music are therefore **not measured**; the four videos picked for that are marked in `index.tsv`.

## The channel in numbers (26 Oct 2026)

| Measure | Value |
|---|---|
| Subscribers | 56.2K |
| Videos | 53 long; no Shorts tab |
| Median views | 11K (mean 15.2K); newest 30: 9.45K |
| Median length | 9.3 min |
| Length vs views | under 10 min: 10K median (n=32); 10 to 20 min: 14K (n=21) |
| Title language | 40 English titles, median 11K; 13 Devanagari titles, median 10K |
| Top videos | Human Origins 57K, Dyson Sphere 54K, climate change 35K, The Egg 34K (mostly the oldest in the list, so they have had the longest to collect views) |
| Time topics | "टाइम: द हिस्ट्री एंड फ्यूचर ऑफ एवरीथिंग" 14K; "जब समय बना इतिहास – मानव युग" 16K; wormholes 11K |

For scale: the English channel had a 5.05M median over its newest videos (science-tech.md). The same studio's craft, dubbed into Hindi, gets about 1/450th of that.

## Thumbnails (from `thumbnails.jpg`)
- Every thumbnail has 1 to 3 Devanagari words in a heavy white face, top centre ("मानव उत्पत्ति", "डायसन क्षेत्र", "ब्लैक होल बम"), **even when the video title is in English**.
- The image is the English video's flat-vector key art: one central object, saturated purple, blue and magenta bases with hot accent colours, glow.
- One text-only thumbnail ("नहीं*" on grey, climate video, 35K) shows they will drop the art when the word is the hook.
- No faces of real people, no arrows except one pointer on a virus.

## How Kurzgesagt says it makes a video
From Kurzgesagt's own video "How to Make a Kurzgesagt Video in 1,200 Hours or More" (read through a transcript copy on lingq.com, 26 Oct 2026) and Wikipedia (read 26 Oct 2026):
- Research starts from books and papers and talks with experts; "We asked experts to fact-check and correct us."
- A script is rewritten "over and over"; it takes "between a few weeks and literally years".
- About 200 panels per video, drawn in Adobe Illustrator by 2 to 3 illustrators over 8 to 12 weeks; 2 to 3 animators for 8 to 10 weeks; characters are rigged; "every single thing that's moving on-screen has been moved manually"; at least 1,200 hours per video; 2 to 4 videos in production at once.
- Narration is recorded after the illustrations, in a small studio.
- Wikipedia: about 70 people; Hindi is one of six languages with "some videos"; a 2022 €2.97M Open Philanthropy grant was used for translations; in 2019 they published "Can You Trust Kurzgesagt Videos?" and removed two videos; a 2024 exercise video was remade after more experts were consulted.

## What it teaches (techniques)

| Name | Looks like | Their method | Our rebuild | Use when | Difficulty |
|---|---|---|---|---|---|
| Devanagari word over the English key art | `thumbnails.jpg` row 2 | Localise only the thumbnail word; keep the art | Brahmand thumbnail template (T9): one flat-vector scene, 1 to 3 Devanagari words, white, heavy face, top centre; style S11 | Every Brahmand long video | Easy |
| One word as the whole thumbnail | "नहीं*" (QAySCW6Mi28) | Text-only card | Same template with the art turned off | When the answer is the hook ("नहीं", "हाँ*") | Easy |
| Correction culture | "Can You Trust Kurzgesagt Videos?" | Public correction video, re-made video, expert checks | FACT CHECK table per script (already in ep01) plus a pinned correction when a fact is wrong | Every episode | Easy (process) |

## Lessons for Brahmand
1. **World-class craft, dubbed, does not win in Hindi.** 56.2K subscribers and an 11K median are what translated English scripts with English titles get. The audience the niche research found (Getsetfly's 2.05M median) wants Hindi-first writing, Indian examples and titles in the words people search.
2. Copy the thumbnail system: one object, a dark saturated base, 1 to 3 Devanagari words. It is clean, readable on a phone and unlike the black-space thumbnails the small faceless channels share.
3. Copy the correction culture: experts read the script, sources are listed, mistakes are fixed in public.
4. Do not copy the production budget. 1,200 hours and 200 hand-drawn panels per video is a 70-person studio; Brahmand's equivalent is a reusable motion library (HyperFrames scenes, a rigged two-character cast, one diagram kit) that gets faster each episode.

## To finish when the videos can be read
Videos picked (see `index.tsv`): OIympYgnCSQ (top), 4-6UBTZCxVA (Dyson sphere), xizAEnraaTs (time, Hindi title), sj9eng4UjDI (wormholes). Measure: hard cuts and camera moves per minute, the first 30 s (2 fps sheet), Hindi narration words per second against the English original's length, whether English science words stay English in the Hindi voice-over, and whether on-screen labels are re-drawn in Devanagari.
