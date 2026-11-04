# C1 AI Crossword #1: 5 AI words sabko pata hone chahiye

| Field | Value |
|---|---|
| Series | C1 AI Crossword / Quiz carousel |
| Slug | `c1-ai-crossword` |
| Format | Instagram carousel, 8 slides, 1080x1350 (layouts: `productions/chai-pe-ai/brand/carousel/`), + YouTube Community post (slide 1 image + the 5 clues as text, answers in a reply the next day) |
| Style | S10 resource carousel (one clear thing per slide, save CTA) in the CHANNEL.md look |
| Hook formula | H10 (the visible complete set: the empty grid shows exactly what you will solve) + a "kitne aate hain?" challenge |
| CTA | "Comment ANSWERS" (the @ai.veerse comment-to-get mechanic): Botu DMs the printable sheet |
| Status | ready to design (text final; grid verified) |

## The grid (verified)

9 rows x 8 columns. `#` = black/empty square. Numbers mark where each word starts.

```
     c0 c1 c2 c3 c4 c5 c6 c7
r0    #  #  #  1  #  #  #  2
r1    #  #  #  .  #  #  #  .
r2    #  #  #  .  #  3  #  .
r3    #  #  #  .  #  .  #  .
r4    4  .  .  .  .  .  .  .
r5    #  #  #  .  #  .  #  #
r6    #  #  #  #  #  .  #  #
r7    #  #  #  5  .  .  .  .
r8    #  #  #  #  #  .  #  #
```

Solved:

```
     c0 c1 c2 c3 c4 c5 c6 c7
r0    #  #  #  P  #  #  #  I
r1    #  #  #  R  #  #  #  M
r2    #  #  #  O  #  C  #  A
r3    #  #  #  M  #  H  #  G
r4    D  E  E  P  F  A  K  E
r5    #  #  #  T  #  T  #  #
r6    #  #  #  #  #  B  #  #
r7    #  #  #  C  L  O  N  E
r8    #  #  #  #  #  T  #  #
```

| # | Direction | Answer | Start (row, col) | Crosses |
|---|---|---|---|---|
| 1 | Down | PROMPT (6) | r0 c3 | 4 Across at P (r4 c3) |
| 2 | Down | IMAGE (5) | r0 c7 | 4 Across at E (r4 c7) |
| 3 | Down | CHATBOT (7) | r2 c5 | 4 Across at A (r4 c5), 5 Across at O (r7 c5) |
| 4 | Across | DEEPFAKE (8) | r4 c0 | 1, 3, 2 Down |
| 5 | Across | CLONE (5) | r7 c3 | 3 Down |

Check done with a script: every run of 2+ white squares in every row and column is exactly one of the five answers, all crossings share the same letter, and standard numbering (left to right, top to bottom) gives 1 to 5 in the order above. The grid is fully connected. For the designer, the cells as data:

```json
{"rows":9,"cols":8,"entries":[
 {"n":1,"dir":"down","answer":"PROMPT","row":0,"col":3},
 {"n":2,"dir":"down","answer":"IMAGE","row":0,"col":7},
 {"n":3,"dir":"down","answer":"CHATBOT","row":2,"col":5},
 {"n":4,"dir":"across","answer":"DEEPFAKE","row":4,"col":0},
 {"n":5,"dir":"across","answer":"CLONE","row":7,"col":3}]}
```

## Slides (exact text)

Type: headlines Baloo 2 ExtraBold in Ink, body Inter, key word in Masala. Each clue slide shows the small grid in a corner with that entry's squares lit in Masala.

### Slide 1: Cover (layout: cover)
- Top chip: **AI Crossword #1**
- Headline: **5 AI words. Kitne aate hain?**
- The full empty grid, large, centred, numbers 1 to 5 visible
- Botu (pose: thinking) at the bottom left
- Bottom right: **Swipe karo →**

### Slide 2: Clue 1 Down (layout: content)
- Label: **1 DOWN · 6 letters**
- Clue: **AI ko jo sawaal ya instruction type karte ho, ya bolte ho.**
- Hint boxes: `P _ _ _ _ T`
- Small line: Achha ___ = achha jawab.
- Botu: pointing

### Slide 3: Clue 2 Down (layout: content)
- Label: **2 DOWN · 5 letters**
- Clue: **AI ___ : aisi photo jo camera ne nahi, AI ne banayi.**
- Hint boxes: `I _ _ _ E`
- Small line: Forward karne se pehle zoom karke dekho.
- Botu: surprised

### Slide 4: Clue 3 Down (layout: content)
- Label: **3 DOWN · 7 letters**
- Clue: **Aisa app jisse tum chat karke sawaal poochte ho, aur woh likh ke ya bol ke jawab deta hai.**
- Hint boxes: `C _ _ _ B _ T`
- Small line: Isme ek "bot" chhupa hai.
- Botu: wave

### Slide 5: Clue 4 Across (layout: content)
- Label: **4 ACROSS · 8 letters**
- Clue: **AI se bana ya badla hua nakli video, photo ya audio, jisme lagta hai kisi ne woh kaha ya kiya jo usne kabhi nahi kiya.**
- Hint boxes: `D _ _ P _ _ K E`
- Small line: Shock wala video? Pehle source check karo.
- Botu: surprised

### Slide 6: Clue 5 Across (layout: content)
- Label: **5 ACROSS · 5 letters**
- Clue: **Voice ___ : kisi ki awaaz ki AI copy.**
- Hint boxes: `C _ _ N E`
- Small line: Bachne ka rule: family ka code word.
- Botu: thinking

### Slide 7: Answers (layout: answer)
- Headline: **Answers**
- The solved grid (letters in Ink, crossings in Masala)
- Under it, one line each:
  - **1 PROMPT:** AI ko diya gaya sawaal ya instruction
  - **2 IMAGE:** AI image, AI ki banayi photo
  - **3 CHATBOT:** baat karke jawab dene wala app
  - **4 DEEPFAKE:** AI se bana nakli video, photo ya audio
  - **5 CLONE:** voice clone, awaaz ki AI copy
- Botu: wave

### Slide 8: CTA (layout: CTA)
- Headline: **Kitne sahi the? 5 mein se ___**
- Big button-style card: **Comment ANSWERS**
- Line under it: Botu tumhe printable sheet DM karega (crossword + meanings), bachchon aur family ke saath khelo.
- Footer: **Save karo · Family group mein bhejo** · @chaipe.ai
- Botu: pointing (at the comment card)

## Alt text (paste into each slide's accessibility field)

1. "AI Crossword number 1 by Chai Pe AI: an empty crossword grid with 5 numbered words and the question, how many do you know?"
2. "Clue 1 down, 6 letters: what you type or say to an AI. Starts with P, ends with T."
3. "Clue 2 down, 5 letters: AI blank, a photo made by AI, not a camera. Starts with I, ends with E."
4. "Clue 3 down, 7 letters: an app you chat with to ask questions. C, blank, blank, blank, B, blank, T."
5. "Clue 4 across, 8 letters: a fake AI-made video, photo or audio of someone. D, blank, blank, P, blank, blank, K, E."
6. "Clue 5 across, 5 letters: voice blank, an AI copy of someone's voice. C, blank, blank, N, E."
7. "Answers: 1 prompt, 2 image, 3 chatbot, 4 deepfake, 5 clone, shown in the solved grid."
8. "How many did you get? Comment ANSWERS and Chai Pe AI will DM you the printable sheet."

## The DM sheet (what "ANSWERS" sends)

One 1080x1350 PNG (and an A4 PDF if T3's template can export it): the empty grid with the five clues on top half, the five words with meanings at the bottom, upside down (a puzzle-book touch), footer "Chai Pe AI · AI seekho, chai ke time mein". DM text: "Yeh lo sheet! Bachchon ke saath try karo. Agla crossword next Saturday. - Botu"

## Instagram caption

```
Chai ke saath ek chhota crossword ☕ 5 AI words jo aajkal har jagah sunte ho. Kitne aate hain?

Swipe karo, solve karo, answers slide 7 pe.

Printable sheet chahiye? Comment karo ANSWERS, Botu DM karega 👇

Save karo aur family group mein bhejo.

#ChaiPeAI #AICrossword #AIHindi #AIWords #LearnAI
```

## YouTube Community post

- Image: slide 1.
- Text: "AI Crossword #1! 1 Down (6): AI ko diya gaya sawaal. 2 Down (5): AI ___, AI ki banayi photo. 3 Down (7): chat karke jawab dene wala app. 4 Across (8): AI se bana nakli video ya audio. 5 Across (5): Voice ___, awaaz ki AI copy. Answers kal reply mein!"
- Next day, reply in the thread with the answers and pin it.

## What needs designing or sourcing

1. 8 slides from T3's carousel layouts (cover, content x5, answer, CTA).
2. The grid as a reusable component (from the JSON above), in empty, single-entry-highlighted and solved states.
3. Botu poses: thinking, pointing, surprised, wave (`brand/botu/`).
4. The DM sheet PNG.

## FACT CHECK

| # | Claim | How to verify | Status |
|---|---|---|---|
| 1 | Prompt = the instruction or question you give an AI | Standard meaning; matches how ChatGPT and Gemini help pages use "prompt" | checked, plain definition |
| 2 | AI image = an image made by an AI from a description, not by a camera | Standard meaning | checked, plain definition |
| 3 | Chatbot = an app you chat with that answers in text or voice | Standard meaning; voice answers exist in several apps (verify on phone before saying any one app has it) | checked, plain definition |
| 4 | Deepfake = AI-made or AI-altered video, photo or audio that makes someone appear to say or do something they did not | Standard meaning (as used by the FBI IC3 PSA of December 2024 and news coverage) | checked, plain definition |
| 5 | Voice clone = an AI copy of someone's voice | Standard meaning; see the FTC voice-cloning consumer alert (2023) | checked, plain definition |
| 6 | "Bachne ka rule: family ka code word" | FBI IC3 PSA (December 2024) recommends a secret word or phrase with family; same source as `s4-scam-voice-clone` | verify source page before posting |
| 7 | The grid is valid | Script check (see "The grid"); re-check after design by solving the exported slide once | checked |
