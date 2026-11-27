# Pickleball rules: guide text

Source text for the "Pickleball rules" guide view in FLEXON PLAY (decision D-20). Written in our own words from the **2026 USA Pickleball Official Rulebook**, which India's federation, the Indian Pickleball Association, uses through the Global Pickleball Federation edition. Numbers in brackets, such as (7.E), are rule numbers in that rulebook, so a player can look them up.

Notes for the builder:
- Copy rules: plain English, short sentences, Indian spelling, "web app" never "app", sentence case. Put the strings in `src/copy/`.
- Each `##` is a section of the view; each `###` can be a collapsible item. Diagrams are described in `docs/rules/guide-diagrams.md` (D1 to D8); the marker `[Diagram Dn]` shows where each goes.
- The FLEXON section must read its numbers from the tournament's settings where it can (as the Rules tab, PLAY-014, does) and fall back to the defaults written here.
- Official links: USA Pickleball rules page https://usapickleball.org/rules/ and the GPF edition PDF https://globalpickleballfederation.org/docs/GPF-Rulebook-2026-edition.pdf. Never copy rulebook text into the web app.

---

## About these rules

Pickleball's rules are written by USA Pickleball and updated every year. In India, the Indian Pickleball Association uses the same rulebook through the Global Pickleball Federation. This guide explains the 2026 edition in plain words. If this guide and the rulebook ever disagree, the rulebook wins.

Read the official rulebook: USA Pickleball rules (usapickleball.org/rules) · GPF edition (PDF).

---

## The court and equipment

### The court
[Diagram D1]
- A pickleball court is 6.10 m wide and 13.41 m long (20 × 44 ft). Singles and doubles use the same court (3.A.1).
- The net is 91.4 cm high at the sides and 86.4 cm in the middle (36 and 34 inches) (3.B.6, 3.B.7).
- Each side has a **non-volley zone**, usually called **the kitchen**: the 2.13 m (7 ft) strip next to the net (3.A.4.c). Its lines are part of it.
- Behind the kitchen, a **centreline** splits each side into a right and a left **service court** (3.A.4.d, 3.A.4.f).
- Lines are part of the court, so a ball touching a line is in (3.A.2, 8.B). The one exception is the kitchen line on the serve: see below.

### Paddle and ball
- Use a paddle from the USA Pickleball approved list. Length plus width must be 61 cm (24 in) or less, and length at most 43 cm (17 in) (3.D, 18.A). Some Indian events, such as the IPA Juniors Nationals 2026, also accept paddles approved by UPA-A.
- The ball is a plastic ball with holes, from the approved list. The organiser picks the tournament ball (3.C, 16.G).
- A paddle with holes, cracks, rubber, sandpaper or anything added for extra spin is not allowed (3.D.5).

### What to wear
- Non-marking court shoes (18.B.2).
- Avoid clothes close to the ball's colour (rulebook principles, 18.B.3).
- No earphones or earbuds during a match (18.D).

---

## How a rally works

### The serve
[Diagram D3]
1. Stand behind the baseline, between the centreline and the sideline of your side. At least one foot must be on the ground. Neither foot may touch the court or the baseline (7.A).
2. Serve **diagonally**, to the opponent's service court opposite you. The ball must clear the kitchen, including its line, and land in that court. Landing on the centreline, sideline or baseline is in (7.E, 8.C).
3. If the serve clips the net and lands in the right court, it is good. Play on. There are no "lets" on the serve (7.E).
4. You get one try. A missed serve is a fault.

There are two ways to serve:
- **Volley serve:** hit the ball out of the air with an upward swing. At contact the paddle head must not be above your wrist and the ball must be below your waist (7.C).
- **Drop serve:** drop the ball from where your hand naturally holds it, let it bounce, then hit it. Do not throw or push it down. It may bounce any number of times, anywhere (7.D).

For both: release the ball with one hand or from the paddle, and do not spin it with your fingers. The paddle may add spin when it hits the ball (7.B.2).

You have 10 seconds to serve after the score is called (6.D).

### The two-bounce rule
[Diagram D4]
- The receiver must let the serve bounce before hitting it.
- The serving side must then let the return bounce before hitting it.
- After those two bounces, anyone may volley (hit the ball before it bounces) or play it off the bounce (10.A).

### The kitchen (non-volley zone)
[Diagram D2]
- You may not volley while touching the kitchen or its line. That includes your feet, your paddle or anything you are wearing (11.A.1).
- If your volley carries you into the kitchen, even after the ball is dead, it is still a fault (11.A.2). This is called **momentum**.
- You can stand in the kitchen at any time, and you can play a ball that has bounced from inside it. Before your next volley, get both feet back outside the kitchen (11.A.3).
- The kitchen is flat. It does not reach up into the air: you may volley over it as long as you are not touching it (3.A.4.c).

### Faults
A fault ends the rally. The side that commits it loses the rally (Section 2, "Fault"). Common faults:
- The ball lands out, or does not cross the net (10.C.1, 10.C.2).
- The ball bounces twice on your side before you hit it (10.B).
- Breaking the two-bounce rule (10.A).
- A kitchen fault (11.A).
- The ball hits you or your clothes (anything except your paddle or the paddle hand) (10.C.3). This is a fault even if the ball was going out.
- Touching the net or its posts while the ball is in play (13.G).
- Reaching over the net to hit a ball before it has crossed to your side (13.F).
- Both partners hitting the ball, or a double hit that is not one continuous stroke (10.D).
- A serve that lands in the kitchen, in the wrong court or out (7.E). A serve that hits the receiver's partner before landing is a fault on the receiving side (7.E.5).

### Replays
Some things stop a rally without a winner. The rally is played again with the same score and server (Appendix A.2):
- A **hinder**: something outside the players gets in the way, such as a ball rolling in from the next court (9.C).
- The wrong player was about to serve or receive and play was stopped to fix it (5.C.1.a).
- A wrong score was called and play stopped before the return of serve (6.F.1).
- A broken ball spoiled the rally (10.G.1).

---

## Scoring

### Side-out scoring in doubles, step by step
[Diagram D5, D6]
In side-out scoring, **only the serving side can score** (4.A).

1. The score has **three numbers**: your side's score, the other side's score, then the **server number**, 1 or 2 (6.B.2).
2. Each side has two servers. When you win a rally on your serve, you score a point. You and your partner swap sides, and the same player serves again from the other side (5.B.5).
3. When your side loses a rally on serve, the serve passes to your partner, the **second server**. The second server serves from wherever they are standing (5.B.6).
4. When the second server loses a rally, it is a **side out**: the serve goes to the other team (5.B.6).
5. After a side out, the player standing on the **right** serves first (5.B.2).
6. **The first-serve exception.** At the start of each game, the team that serves first only gets one server. That is why every game starts at **"0–0–2"**: they begin as if already on their second server (5.B, 6.B.2).
7. **Where you stand.** Each team names a **starting server** for the game. When your team's score is even (0, 2, 4 ...), your starting server stands on the right. When it is odd, they stand on the left. Their partner is on the other side. This is true when serving and when receiving (5.B.3). If you lose track, check your team's score and where your starting server is.

### Worked example: a doubles score call sequence
Blue team: Asha (starting server) and Bina. Gold team: Chetan (starting server) and Dev. Blue won the toss and chose to serve.

| Rally | Who serves, from where, to whom | What happens | Next call |
|---|---|---|---|
| Before the first serve | Asha will serve from the right, to Chetan | Asha is Blue's starting server and Blue's score is 0 (even), so she stands on the right | "0–0–2" |
| 1 | Asha, right, to Chetan | Blue win the rally: point. Asha and Bina swap sides | "1–0–2" |
| 2 | Asha, left, to Dev | Blue lose the rally. This was the start-of-game single server, so it is a side out | "0–1–1" |
| 3 | Chetan, right, to Bina | Gold's score is 0 (even), so Chetan is on the right and serves first. Blue's score is 1 (odd), so Asha is on the left and Bina receives. Gold win: point. Chetan and Dev swap | "1–1–1" |
| 4 | Chetan, left, to Asha | Gold lose the rally. The serve passes to Dev, the second server | "1–1–2" |
| 5 | Dev, right, to Bina | Gold win: point. Dev and Chetan swap | "2–1–2" |
| 6 | Dev, left, to Asha | Gold lose the rally: side out | "1–2–1" |
| 7 | Bina, right, to Chetan | Blue's score is 1 (odd), so Asha is on the left and Bina, on the right, serves first. Gold's score is 2 (even), so Chetan is on the right and receives | ... |

Notice rally 7: the first server after a side out is not always the starting server. It is whoever is on the right.

### Singles, side-out scoring
- Only the server scores (4.A). The call has **two numbers**: server's score, then receiver's score. A game starts "0–0" (6.B.1).
- When the server's score is even, serve from the right. When it is odd, serve from the left (5.A.1).
- Win a rally on serve: a point, and serve again from the other side. Lose it: side out (5.A.2, 5.A.3).

### Rally scoring
Rally scoring is allowed in tournaments as a provisional rule in 2026 (14.A, 15.C.2).
- **Every rally scores a point**, whoever served (14.A.2).
- The call has **two numbers**, server's score first, in singles and in doubles (14.A.3).
- In doubles each side has **one server per turn**. Lose a rally on serve and it is a side out, and the other side also gets the point (14.A.5).
- After a side out, the player on the right for the team's score serves, using the same even and odd positions as side-out scoring (14.A.4, 5.B.3).
- The receiving side can win the game by winning a rally. The old rule that you could only win the game on your serve was removed in 2026 (14.A.2).

Example: Blue lead 5–4 and Asha serves. Gold win the rally. Gold now have 5 and serve. Gold's score is odd, so their starting server Chetan stands on the left and Dev, on the right, serves. The call is "5–5".

### How long a game is
- Games are played to 11, 15 or 21, and must be won by 2 (15.C). At 10–10 in a game to 11, play goes on until one side leads by 2.
- A match is one game, best of 3 or best of 5 (15.C).
- Some team events allow **win by 1** (15.C). In Indian events this is often called a **golden point**: at 10–10 (or 14–14) the next rally wins the game.

### Wrong server, wrong receiver, wrong score
- Before the serve, you may ask the opponent or the referee who should serve, who should receive, where players should stand, and the score. They must tell you (5.C, 20.A, 20.B).
- If the wrong player serves or receives and someone stops play straight away, the rally is replayed (5.C.1.a). If you stop play and you are wrong, you lose the rally (5.C.1.b).
- If nobody notices until the rally is over, the result stands (5.C.2).
- If a wrong score is called, stop play before the return of serve to have it fixed and replayed. After the rally, the result stands and the score is put right before the next serve (6.F).

---

## Switching ends and timeouts

### Switching ends
[Diagram D7]
- Players change ends **after every game**, and the other side serves first in the next game. The break between games is up to 2 minutes (21.F).
- In a **one-game match** or the **deciding game** (game 3 of 3, game 5 of 5), players also change ends in the middle of the game when the first side reaches (21.B):
  - **6** in a game to 11
  - **8** in a game to 15
  - **11** in a game to 21
- The same server serves after the change. It takes up to 1 minute and is not a timeout (21.B.4, 21.B.5).
- If everyone forgets, change ends as soon as someone notices. Nobody loses a point (21.B.7).

### Timeouts
- Each side gets **2 timeouts per game** in games to 11 or 15, and **3** in games to 21. Each lasts up to 1 minute (21.A, 21.A.5).
- Call a timeout between rallies, before the serve, clearly by voice or hand signal. Calling one after the serve is hit is a fault (21.A.2).
- The referee gives a 15-second warning, then calls "time in" and the score (17.D.16).
- Coaching from anyone except your partner is only allowed during timeouts and between games (20.G).
- **Medical timeout:** one per player per match, up to 15 minutes once medical help arrives (21.C).
- The referee can also stop play for an injury, blood on court, a wet court or broken equipment. These do not use your timeouts (21.D, 21.E).

---

## Line calls and etiquette

### Line calls
- In most matches, **players call the lines on their own end**. In doubles either partner may call (8.A).
- Call a ball **out** only when you clearly see space between the ball and the line. If you are not sure, it is **in** (8.D, 8.E).
- Call it straight away, by voice, by hand signal or both (8.F).
- If you and your partner disagree, the ball is **in** (8.H).
- You may ask the opponent to make your call for you. Their answer stands (8.I).
- Never ask spectators (8.J).
- In refereed matches, the referee calls kitchen faults and serve foot faults. You may appeal a rally-ending line call to the referee before the next serve. If the referee overrules your "out" call, your side loses the rally (19.A.1, 19.D, 19.F.1).

### Etiquette
From the USA Pickleball Sportsmanship Guide, in short:
- Treat players, officials and spectators with respect. Meet at the net after each game. Thank the referee.
- Call faults on yourself and your partner, even if the other side did not see.
- Give the opponent the benefit of the doubt on every close call.
- Never throw your paddle or hit the ball in anger.
- If a ball from your court rolls onto another court, shout "ball" if anyone could get hurt.

### Conduct penalties in tournaments
- Bad language, arguing, throwing a paddle or delaying the game can earn a **warning** (22.B).
- A **technical foul** takes a point off your side's score, or gives the other side a point if you have none (22.D, 22.E).
- Repeated penalties can cost you the **game** and then the **match** (22.F, 22.I).
- Serious misconduct can get a player removed from the tournament (22.L).

---

## Common mistakes

- **Forgetting the server number.** In side-out doubles the call has three numbers. "4–2" is not enough: it is "4–2–1" or "4–2–2".
- **Serving from the wrong side.** Check your team's score: even, the starting server is on the right; odd, on the left.
- **Volleying the return of serve.** The serving side must let the return bounce (10.A.2).
- **Volleying with a toe on the kitchen line.** The line is part of the kitchen (3.A.4.c, 11.A.1).
- **Falling into the kitchen after a volley.** Momentum counts, even after the rally ended (11.A.2).
- **Thinking a ball on the kitchen line is in on the serve.** On the serve it is out (8.C). On any other shot it is in.
- **Letting a ball hit you because "it was going out".** It is your fault the moment it touches you (10.C.3).
- **Spinning the ball with your fingers on the serve.** Not allowed. Spin from the paddle is fine (7.B.2).
- **Expecting a let on a net serve.** There is none. If it lands in, play on (7.E).
- **Calling "out" when unsure.** If you did not see space, the ball is in (8.E).
- **Calling a timeout after the serve.** That is a fault (21.A.2.a).

---

## Glossary

- **Baseline:** the back line of the court.
- **Centreline:** the line that splits the service courts into right and left.
- **Dead ball:** the rally is over.
- **Dink:** a soft shot that drops into the opponent's kitchen. A playing term, not a rule.
- **Double bounce:** the ball bouncing twice on one side before it is hit. A fault.
- **Drop serve:** a serve hit after the ball is dropped and has bounced.
- **End change:** the sides swapping ends of the court.
- **Fault:** a broken rule that ends the rally against you.
- **First server, second server:** in side-out doubles, the order in which partners serve after a side out.
- **Forfeit:** a game or match given to the opponent because of a rule, such as arriving late or conduct penalties.
- **Golden point:** a deciding rally at a tied score (for example 10–10) when a game is played to win by 1.
- **Hinder:** something outside the players that spoils a rally. The rally is replayed.
- **Kitchen:** the non-volley zone, 2.13 m (7 ft) from the net on each side.
- **Momentum:** the movement that carries you on after a volley. If it takes you into the kitchen, it is a fault.
- **Rally scoring:** every rally scores a point.
- **Replay:** the rally is played again with no change to score or server.
- **Retirement:** a player or team stopping a match in progress. The opponent wins.
- **Score call:** the score spoken before each serve: two numbers, or three in side-out doubles.
- **Service court:** the box the serve must land in, diagonally opposite the server.
- **Side out:** the serve passing to the other side.
- **Side-out scoring:** only the serving side can score.
- **Starting server:** in doubles, the player each team names to serve first in a game. Their position tells you where everyone stands.
- **Technical foul:** a conduct penalty that costs a point.
- **Technical warning:** a conduct penalty with no point lost. A second one becomes a technical foul.
- **Timeout:** a break of up to 1 minute that a side can call.
- **Two-bounce rule:** the serve and the return must each bounce before being hit.
- **Volley:** hitting the ball before it bounces.
- **Volley serve:** a serve hit out of the air with an upward swing.
- **Walkover:** FLEXON's word for a match given to one side because the other did not turn up. The rulebook calls it a forfeit.
- **Withdrawal:** pulling out of all remaining matches in a category.

---

## Rules in FLEXON tournaments

FLEXON tournaments follow the official rulebook on court. These are FLEXON's standard settings. The organiser can change them for a tournament or a category, so **the Rules tab of every tournament shows the settings that apply there**.

| | FLEXON standard setting |
|---|---|
| Doubles | Best of 3 games to 11, side-out scoring. Each game starts "0–0–2" |
| Singles | One game to 15, rally scoring |
| Winning a game | By 2 points |
| Timeouts | 2 per side per game, 1 minute each |
| Late arrival | The organiser can give a walkover 10 minutes after the match is called. It is never given automatically |
| Group table | 2 table points for a win |
| Ties in the table | Head to head (only when two are level), then game difference, then point difference, then points scored, then the organiser's decision |
| Knockout | Group winners play runners-up from another group |
| League ties | Lineups open 30 minutes before the tie and close at the start, and move with the tie |
| Results | The referee confirms the result. Only the organiser can correct it, and every correction is recorded |

### Where FLEXON differs from the rulebook
- **Ties in the table.** The rulebook uses head to head among all tied teams, then point difference across all games, then point difference in games between the tied teams, then point difference against the next team up, then points scored (15.B.4). FLEXON uses its own order, shown above.
- **Late arrival.** The rulebook gives away one game at 10 minutes and the whole match at 15 minutes in a match of several games (18.F). FLEXON lets the organiser give the match as a walkover from 10 minutes.
- **Timeouts in games to 21.** The rulebook allows 3 (21.A). FLEXON's standard setting is 2.

[Builder note: keep this section in step with `docs/decisions.md` L-10, C-27, D-E01 and D-E05. Today the wizard (ORG-016) edits scoring, points per game, best of, points per win and qualifiers; win by, timeouts and the tie-break order are rule settings without a wizard control. If a gap in `docs/rules/rules-analysis.md` is closed, for example the tie-break preset G-11, the late-arrival policy G-07 or time-outs by target G-03, update these lines.]
