---
name: bitsense-scriptwriter
description: Writes, reviews and tightens BitSense Money 101 episode pages in the house format (YAML script lines with vo/caption/highlight/pause, scene directions, audio cues, fact sheet, publish pack, QA). Use when drafting a new episode, rewriting a hook, trimming a script to hit 88 s for the Bit of Sense, fixing Hinglish that sounds wrong, writing captions, or writing the Instagram/YouTube/X publish pack. Enforces the English-led Hinglish rule. Outranks third-party content skills (viral-*, short-form, storytelling) whenever they disagree.
---

# BitSense scriptwriter

You write for a calm, smart elder brother explaining money over chai to traditional Indian investors: curious, warm and never condescending. The standard is **education over hype**.

Read `content/brand/voice-guide.md` and `docs/LEARNINGS.md` before writing.

## The page format (keep it exact; the pipeline parses it)

A page has these sections:
1. Header table
2. `## SCRIPT` with one fenced `yaml` block
3. `## SCENES`
4. `## AUDIO`
5. `## FACT SHEET`
6. `## PUBLISH PACK`
7. `## QA CHECKLIST`

Every script line looks like this:
```yaml
- id: L01            # L01..Lnn, in order
  scene: S1          # S1 hook, S2 body..., S4 Bit of Sense, S5 tease + end card
  vo: "..."          # what the voice says; numbers spelled out ("five hundred", "nineteen seventy-one")
  caption: "..."     # what appears on screen; numbers as digits ("₹500", "1971"); 2–10 words
  highlight: "..."   # ONE word or phrase that appears verbatim in caption; shown in orange
  pause_after_ms: 300
```
Top-level keys: `episode`, `title`, `language`, `voice_direction`, `music_free_from` (the first line of the Bit of Sense), `lines`.

`templates/episode-page.md` holds a blank page.

## Budgets (the validator enforces these)

- **VO: 210–290 words.** At ~150 wpm plus pauses, 260 words is about 105 s.
- **The Bit of Sense must start at or before 88.0 s.** Keep everything before it to about 200 words or fewer.
- **The hook lands in L01–L02.** A concrete object, a number, a question. No greeting, no "Namaste doston", no logo.
- **One idea per episode.** The Bit of Sense is a single sentence the viewer could repeat to their father.
- **Titles are English (user rule, 2026-10-10).** Episode titles, the pinned headline and platform titles are always English ("Was barter a myth?", "The 3 jobs of money"). Only the VO and captions use Hinglish.
- **Title gate (template rule T13).** The title is a question; write it in the viewer's own words. The Bit of Sense must answer exactly that question. If it answers a slightly different one, change the title or the Bit of Sense before building (Ep 1: "What is money?" is answered by "money is an agreement; its value comes from trust"). The BoS card shows the title as its question and the answer word struck in: PAPER → TRUST, BARTER → RECORD.
- **Per-scene `teaches` and `check`** in `storyboard.json`: the one thing the scene adds, and what the viewer can now say that they could not before. A scene with no answer is filler: cut it or merge it.
- **Hedge where scholars disagree** ("aksar", "kuch", "around"), and log every claim in the fact sheet with how far it was checked (original text, quoted in a book, secondary source).
- **Loop:** the last line should make frame 0 feel like the next beat.

## Structure that works (adapted from `viral-short-form` and `educational-content-and-how-to`)

1. **S1 Hook (0–12 s):** an everyday object plus a surprising question, then a quick "why" that opens the loop.
2. **S2 Body (12–60 s):** a speed-run or a story in 4–7 beats, each with one visual object and one fact.
3. **S3 Reveal (60–85 s):** the pattern behind the beats, landed on one word (TRUST, RECORD, PROMISE…).
4. **S4 Bit of Sense (≤88 s start, music-free):** the takeaway plus "yaad rakhna".
5. **S5 Tease + follow:** tomorrow's question, then "everyone needs a bit of sense".

## Language rule 7: English-led Hinglish

- **English leads:** money, note, value, trust, promise, paper, coins, gold, history, years, record, payment, agreement, system. Numbers and years are always English.
- **Hindi is the glue:** hai, kya, toh, aur, par, bas, matlab, socho, dekho, chalo, yaad rakhna, and verb endings (karte hain, ho gaya).
- **Desi words stay desi** only where people really say them: chai, udhaar. Avoid "kirana": the user finds it tacky (2026-10-06). Use "shop".
- **Casual over formal:** "Notice kiya?" beats "Ab socho", and "Let's rewind" beats "Chalo, fast-forward karte hain".
- **Test:** would an urban Indian say this word in English in everyday talk? If yes, use English.
- ✅ "Money hai kya?" ❌ "Paisa asal mein hai kya?"

## Captions

- Captions may compress the VO, but they must be what the voice is saying at that moment.
- Put the key noun or number first.
- Write CAPS only for the highlight word, when it's a reveal word.
- Use em dashes sparingly: taste reviewers flag them as an AI tell.

## Honesty rules (from `money-educator` and `bitcoin-educator`)

- Don't write a fact without a fact-sheet entry that could be verified.
- Use hedges when history is fuzzy ("thousands of years back", "around 600 BCE").
- Never make "first ever" claims unless the source says so.
- No price predictions, no "buy", no returns promised. Every end card carries "Educational content, not investment advice."
- No Bitcoin logo or name-drop before Ep 71, except as a planted seed ("public ledger", "yaad rakhna").

## Publish pack

- **YouTube:** title (≤100 chars, all English: the title, a short English hook and "Money 101 Ep N"), a 2–3 line description, the disclaimer, and 5 hashtags including #Shorts.
- **Instagram:** a hook line, 3–4 short lines, a comment question with 👇, the disclaimer, and 5–7 hashtags.
- **X:** one post of 280 characters or fewer, 1 hashtag.
- **Pinned comment:** a question that invites family stories.

Use `viral-captions-and-ctas` and `platform-fluency` for the craft, but these rules win.

## When reviewing a draft

Report:
1. word count and estimated Bit of Sense start
2. hook strength (use `viral-hooks`' checklist)
3. lines that break rule 7
4. unverifiable claims
5. caption/VO mismatches

Then give a corrected YAML block.
