# Paddle Shuffle explainer: three directions (Gate 3 + 4)

Source: `brief-rulebook-review-edition.pdf` (Player rulebook, organiser review edition, event Sunday 20 Dec 2026). Every on-screen fact and voiceover line below is taken from pages 1 to 4. Page 5 is the organiser's "house rulings to confirm" list, so nothing from it is in the scripts (for example "11–10 counts" and what happens at the horn).

Format for all three: 9:16 reel, 1080×1920, about 75 s, burned-in captions, `.srt`, -14 LUFS. The rulebook supplies the text only; the look follows the tournament poster (`references/poster-design-source.png`): sunset sky, palms, navy court with a lime kitchen, cream heavy italic type with an ink outline, yellow highlights, the poster's logos (real pixels). Directions now: A Court Map (diagrams in the poster palette), B Poster Comes Alive (camera moves across the Adobe-expanded poster with rule cards), C 3D Sunset Court (the poster's court in three.js). The options page holds the current beat tables. Prize line on hold: poster ₹15,000 pool vs rulebook ₹13,200 cash. CTA: REGISTER NOW 7439010356 • 7003268862 (poster).

## Shared voiceover (English, ~190 words, ~75 s)

| # | Beat | Voiceover | Rulebook |
|---|---|---|---|
| 1 | Hook | No team? No problem. At Paddle Shuffle you enter alone, and your partner changes every game. | p.1 |
| 2 | What | Sunday 20 December, Breathe Pickleball, Kolkata. ₹1,200 per player. | p.1 |
| 3 | The route | 54 players start. Round 1: three groups of 18, twelve from each go through. Round 2: two groups, nine from each. Then 18 play the final. | p.1 |
| 4 | The draw | Each group draws numbers 1 to 18. Twelve start on three courts. Six wait in the paddle queue. | p.2 |
| 5 | The shuffle | When a game ends, both losers go to the back of the queue. The front two walk on. The winners split up and toss. The toss winner picks a new partner. | p.2 |
| 6 | Example | Court 2: 5 and 6 beat 7 and 8. 13 and 14 come in. 5 wins the toss and picks 14. Next game: 5 and 14 against 6 and 13. | p.2 |
| 7 | Hot streak | Win three in a row on the same court and you go straight to Round 2. | p.2 |
| 8 | Scoring | Games are rally scoring to 11. A win gets each player 3 points. Lose by 1 or 2, you still get 1. Lose by 3 or more, zero. | p.3 |
| 9 | Ranking | You're ranked on points per game, then point difference. So every rally counts. | p.3 |
| 10 | Round 2 and final | Round 2 is seeded: top seeds pair with lower seeds. The final 18 play for the top spot. | p.4 |
| 11 | Prize | ₹13,200 in cash: ₹4,800 for first, ₹3,600 second, ₹2,400 third, ₹1,200 each for fourth and fifth. | p.1 |
| 12 | CTA | Enter solo. Play everyone. Paddle Shuffle, Sunday 20 December. | p.1 |

---

## A. Court Map (recommended)

Flat, top-down court diagrams in brand colours. Every player is a numbered disc, so the viewer literally watches 13 and 14 walk on and 7 and 8 drop to the back of the queue. Built from reference 1 (rallysesh flat court with pill labels, Dinks & Drinks top-down court) and turned into the Paddle Shuffle palette. Engine: HyperFrames (GSAP, seek-safe), no paid calls except the voice.

| # | Time | Picture | On screen | Motion |
|---|---|---|---|---|
| 1 | 0–4 s | One court, disc 7 tagged YOU; a dashed line jumps between three partner discs | ENTER ALONE. / NEW PARTNER EVERY GAME | Partner disc swaps 3 times on the beat |
| 2 | 4–9 | Logo card, date chip, venue chip | SUN 20 DEC · BREATHE PICKLEBALL · ₹1,200 | Chips slide in, ease-out |
| 3 | 9–19 | 54 discs collapse into 3 groups, then 36, then 18 | 54 → 36 → 18 | Discs fly and fade; counter ticks |
| 4 | 19–26 | Three courts stacked + queue column 13–18 | COURT 1 / 2 / 3 · PADDLE QUEUE | Discs drop into starting places |
| 5 | 26–38 | Court 2 glows, losers dash red to the back, front two walk on, winners split, coin toss | WHEN A GAME ENDS · 1 RECORD · 2 CALL NEXT TWO · 3 TOSS | Path animations, coin flip |
| 6 | 38–45 | Court 2 close-up: 5 + 14 vs 6 + 13; queue reads 15 16 17 18 7 8 | 5 PICKS 14 | Discs swap sides |
| 7 | 45–49 | One disc wins 3 games, flame ring, leaves for "ROUND 2" | 3 IN A ROW = STRAIGHT THROUGH | Win counter 1, 2, 3 |
| 8 | 49–57 | Scoreboard 11–9 above the court; result chips 3 / 1 / 0 | WIN 3 · LOSE BY 1–2: 1 · LOSE BY 3+: 0 | Chips stack in |
| 9 | 57–62 | Two-game example card | 3 ÷ 2 = 1.50 PTS/GAME · DIFF −1 | Numbers count |
| 10 | 62–66 | Seeded court: 1+18 vs 6+13 | ROUND 2 IS SEEDED | Seed numbers pop |
| 11 | 66–72 | Prize ladder | ₹13,200 · 4,800 / 3,600 / 2,400 / 1,200 ×2 | Bars grow |
| 12 | 72–76 | Logo + Breathe × Kendu lockup | ENTER SOLO. PLAY EVERYONE. | Hold 2 s |

Why pick it: the shuffle is a moving-pieces idea, and numbered discs explain it with no guesswork. Cheapest to change if the organisers change a ruling. Risk: least "cinematic".

## B. Rule Cards

Chapter cards with a lime tag ("THE ROUTE", "THE SHUFFLE", "THE SCORE", "THE PRIZE"), a big lime headline, tick-off rows and a "RULEBOOK P.2" chip, over a tilted 3D court with toy players. Built from reference 2 (Dinks & Drinks rally-scoring explainer). Works with the sound off; punchy and brand-heavy. Engine: HyperFrames with CSS 3D.

| # | Time | Chapter tag | Headline | Rows / chip | Court |
|---|---|---|---|---|---|
| 1 | 0–4 s | THE GAME | ENTER ALONE | NEW PARTNER EVERY GAME ✓ | Toy players swap partners |
| 2 | 4–9 | THE DATE | SUN 20 DEC | BREATHE PICKLEBALL · KOLKATA · ₹1,200 | Court spins in |
| 3 | 9–19 | THE ROUTE | 54 → 36 → 18 | R1 3×18 → 12 each ✓ · R2 2×18 → 9 each ✓ · Final 18 · P.1 | 4 players |
| 4 | 19–26 | THE DRAW | 12 PLAY · 6 WAIT | Numbers 1–18 drawn · courts 1–3 · paddle queue · P.2 | Queue line at the baseline |
| 5 | 26–38 | THE SHUFFLE | WINNERS SPLIT | Losers → back ✓ · Front two come in ✓ · Toss: winner picks ✓ | Players swap |
| 6 | 38–45 | THE SHUFFLE | 5 PICKS 14 | 5 + 14 vs 6 + 13 · queue 15 16 17 18 7 8 | Court 2 example |
| 7 | 45–49 | HOT STREAK | 3 IN A ROW | Straight to Round 2 ✓ | Player exits |
| 8 | 49–57 | THE SCORE | 3 · 1 · 0 | Rally scoring to 11 · Win 3 · Lose by 1–2: 1 · Lose by 3+: 0 · P.3 | Scoreboard |
| 9 | 57–62 | THE RANK | POINTS PER GAME | Then point difference ✓ | — |
| 10 | 62–66 | ROUND 2 | SEEDED | 1 + 18 vs 6 + 13 · P.4 | Seeds on bibs |
| 11 | 66–72 | THE PRIZE | ₹13,200 | 1st ₹4,800 · 2nd ₹3,600 · 3rd ₹2,400 · 4th & 5th ₹1,200 each | — |
| 12 | 72–76 | — | ENTER SOLO. PLAY EVERYONE. | Logo card | — |

Why pick it: strongest brand recall and fastest to read muted; chapter tags make it easy to cut into four short reels later. Risk: text-heavy, so the voice must lead.

## C. 3D Arena

A three.js hall styled as a pickleball centre: three purple courts on wood, low-poly players with numbered bibs, floor arrows in lime, big outlined captions, camera pushes and orbits, blurred end card. Built from reference 3 (EngineeringBit3s 3D explainers). Engine: the IV-AI three.js stage from the Brahmand kit, rendered frame by frame.

| # | Time | Camera | Picture | On screen |
|---|---|---|---|---|
| 1 | 0–4 s | Low push-in behind the baseline | YOU (lime bib) with a "?" partner; queue in the corner | ENTER ALONE. / NEW PARTNER EVERY GAME |
| 2 | 4–9 | Rise to the back-wall banner | Paddle Shuffle banner on the wall | SUN 20 DEC · BREATHE · KOLKATA |
| 3 | 9–19 | Top-down crane over 3 courts | Players fill courts, then thin out | 54 → 36 → 18 |
| 4 | 19–26 | High wide | 12 on court, 6 in the queue line | THE PADDLE QUEUE |
| 5 | 26–38 | Orbit around court 2 | Losers walk to the back (red arrow); front two walk on (lime arrows); coin toss | FRONT TWO COME IN · TOSS |
| 6 | 38–45 | Push in | 5 + 14 vs 6 + 13 | 5 PICKS 14 |
| 7 | 45–49 | Follow shot | Streak player jogs off to a "ROUND 2" door | 3 IN A ROW |
| 8 | 49–57 | Scoreboard on the wall | 11–9; chips 3 / 1 / 0 | EVERY RALLY COUNTS |
| 9 | 57–66 | Slow dolly | Seeded bibs | ROUND 2 IS SEEDED · FINAL 18 |
| 10 | 66–72 | Rise | Prize ladder floats over the net | ₹13,200 |
| 11 | 72–76 | Blur | End card | ENTER SOLO |

Why pick it: most eye-catching, feels like a broadcast. Risk: longest build and render (frame-by-frame WebGL), players are stylised mannequins, and changes cost more time.

## Voice options (decide with the style)

1. HeyGen voice (`create_speech`, credits approved 2 Dec): English Indian voice, test one line first.
2. Ishan records the VO on a phone; IV-AI cleans it and times captions to it.
3. Hinglish version of the same script (Sarvam, about ₹1 per 1,000 characters).
