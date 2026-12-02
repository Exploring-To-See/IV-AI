#!/usr/bin/env python3
"""Paddle Shuffle explainer, drone version (Ishan, 2 Dec 2026: "drone top view of players moving in and out and
different rounds to final"). One continuous overhead world: the painted three-court aerial (HeyGen 4x upscale) with
18 painted top-down players who walk between courts and the paddle queue, a drone camera rig, a round tracker HUD.
Reuses the approved voice clips (vo/) and the prize film shot; opens on a HeyGen drone-descent shot.
Run from build-drone/: python3 src/make.py, then npx hyperframes@0.8.150 lint / snapshot / render.
"""
import json, re, subprocess, html, os, math

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VO = {c["id"]: c for c in json.load(open(f"{HERE}/vo/vo.json"))["clips"]}
def dur(p): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)

LEAD, TAIL = 0.25, 0.3
BEATS = [("hook", "v01", .3), ("date", "v02", .2), ("route", "v03", .3), ("draw", "v04", 1.0), ("ends", "v05", .9),
         ("toss", "v06", .9), ("example", "v07", .8), ("streak", "v08", 1.0), ("score", "v09", .4), ("rank", "v10", .4),
         ("seed", "v11", 1.2), ("prize", "v12", .5), ("end", "v13", 1.3)]
t = 0.0; B = {}
for bid, v, hold in BEATS:
    d = round(LEAD + dur(f"{HERE}/vo/{v}.wav") + TAIL + hold, 3)
    if bid == "hook": d = max(d, 6.6)
    if bid == "prize": d = min(d, dur(f"{HERE}/clips/c-prize.mp4") - .7)
    B[bid] = {"id": bid, "vo": v, "start": round(t, 3), "dur": d, "voStart": round(t + LEAD, 3)}
    t += d
TOTAL = round(t, 3)

def wt(bid, word, n=1):
    s = B[bid]; k = 0
    for w in VO[s["vo"]]["words"]:
        if re.sub(r"[^\w₹,]", "", w[0]).lower().rstrip(",") == word.lower():
            k += 1
            if k == n: return round(s["voStart"] + w[1], 3)
    raise KeyError(f"{bid}:{word}")

# ---------------- world geometry (plate units 1080 x 1920) ----------------
COURTS = [(190, 890, 355, 665), (160, 920, 800, 1165), (120, 960, 1325, 1735)]
def spots(c):
    x0, x1, y0, y1 = COURTS[c]; w, h = x1 - x0, y1 - y0
    return {"LT": (x0 + .24 * w, y0 + .3 * h), "LB": (x0 + .24 * w, y0 + .72 * h), "RT": (x1 - .24 * w, y0 + .3 * h), "RB": (x1 - .24 * w, y0 + .72 * h)}
SP = [spots(i) for i in range(3)]
QY = 732
def qslot(k): return (250 + k * 92, QY)
FACE = {"L": 0, "R": 180, "Q": 180, "UP": 270, "DOWN": 90}   # heading in degrees, screen coords (0 = +x)

# player n -> sprite (12 face-down sprites)
def sprite(n): return f"assets/img/td{(n * 7 + 2) % 12:02d}.png"

# choreography: per player a list of moves (time, to_xy, face_at_end, walk_dur)
P = {n: {"start": None, "moves": []} for n in range(1, 19)}
GATHER = {n: (130 + ((n - 1) % 9) * 102, 1205 if n <= 9 else 1288) for n in range(1, 19)}
for n in P: P[n]["start"] = (GATHER[n][0], 2050)   # off-frame below
def move(n, at, to, face, d=1.1): P[n]["moves"].append([round(at, 3), [round(to[0], 1), round(to[1], 1)], face, d])

# route: the group of 18 walks in and gathers on the bottom apron
for n in range(1, 19): move(n, B["route"]["start"] + .6 + (n % 9) * .07 + (0 if n <= 9 else .25), GATHER[n], "UP", 1.4)
# draw: 1-12 to courts, 13-18 to the queue
order = [("LT", "L"), ("LB", "L"), ("RT", "R"), ("RB", "R")]
tc = wt("draw", "12") - .3
for n in range(1, 13):
    c = (n - 1) // 4; key, f = order[(n - 1) % 4]
    move(n, tc + c * .25 + ((n - 1) % 4) * .08, SP[c][key], f, 1.5)
tq = wt("draw", "six") - .4
for k, n in enumerate(range(13, 19)): move(n, tq + k * .08, qslot(k), "Q", 1.4)
# ends (generic, court 2): 7, 8 lose -> back of queue; 13, 14 walk on
c2 = SP[1]
tl_ = wt("ends", "losers"); move(7, tl_, qslot(6), "Q", 1.5); move(8, tl_ + .15, qslot(7), "Q", 1.5)
tf = wt("ends", "front"); move(13, tf - .1, c2["RT"], "R", 1.2); move(14, tf, c2["RB"], "R", 1.2)
for k, n in enumerate([15, 16, 17, 18, 7, 8]): move(n, tf + .6 + k * .05, qslot(k), "Q", .7)
# toss: 14 picked by 5 -> 6 and 14 swap
tp = wt("toss", "picks"); move(6, tp, c2["RB"], "R", 1.0); move(14, tp, c2["LB"], "L", 1.0)
# example = replay: rewind to before, then play the steps on the words
tr0 = B["example"]["start"] + .1
pre = {5: (c2["LT"], "L"), 6: (c2["LB"], "L"), 7: (c2["RT"], "R"), 8: (c2["RB"], "R")}
for k, n in enumerate([13, 14, 15, 16, 17, 18]): pre[n] = (qslot(k), "Q")
for n, (xy, f) in pre.items(): move(n, tr0, xy, f, .55)
te = wt("example", "13"); move(7, te - .5, qslot(6), "Q", 1.2); move(8, te - .4, qslot(7), "Q", 1.2)
move(13, te, c2["RT"], "R", 1.1); move(14, te + .1, c2["RB"], "R", 1.1)
for k, n in enumerate([15, 16, 17, 18, 7, 8]): move(n, te + .8 + k * .05, qslot(k), "Q", .6)
tk = wt("example", "picks"); move(6, tk, c2["RB"], "R", .9); move(14, tk, c2["LB"], "L", .9)
# streak: player 1 on court 1 wins three in a row and walks out to Round 2 (top exit)
ts = wt("streak", "straight"); move(1, ts - .1, (540, 300), "UP", 1.2); move(1, ts + 1.15, (540, 150), "UP", .6)
# seed (Round 2): everyone walks to seeded openers; 1 comes back in from the top
SEED = {1: (0, "LT"), 18: (0, "LB"), 6: (0, "RT"), 13: (0, "RB"), 2: (1, "LT"), 17: (1, "LB"), 5: (1, "RT"), 14: (1, "RB"),
        3: (2, "LT"), 16: (2, "LB"), 4: (2, "RT"), 15: (2, "RB")}
tse = wt("seed", "seeded") - .2
for n in range(1, 19):
    if n in SEED:
        c, key = SEED[n]; move(n, tse + (n % 6) * .06, SP[c][key], "L" if key[0] == "L" else "R", 1.5)
    else:
        move(n, tse + (n % 6) * .06, qslot(n - 7), "Q", 1.5)

# ---------------- camera keyframes: (time, cx, cy, scale, rot) ----------------
CAM = [
    (B["date"]["start"], 540, 980, 1.14, 7.0),
    (B["date"]["start"] + 2.4, 540, 960, 1.0, 0.0),
    (B["draw"]["start"] + .2, 540, 1000, 1.02, 0.0),
    (B["ends"]["start"] + .1, 540, 975, 1.4, -1.5),
    (B["toss"]["start"] + .4, 540, 990, 1.5, 0.0),
    (B["example"]["start"] + .3, 540, 975, 1.4, 1.0),
    (B["streak"]["start"] + .1, 540, 520, 1.7, 0.0),
    (B["score"]["start"] + .2, 540, 960, 1.15, -1.5),
    (B["rank"]["start"] + .2, 540, 960, 1.08, 0.0),
    (B["seed"]["start"] + .2, 540, 1010, 1.0, 1.0),
    (wt("seed", "final") - .1, 540, 1020, 0.94, 0.0),
]

# ---------------- captions ----------------
KEY = {"alone", "partner", "queue", "back", "walk", "toss", "picks", "straight", "win", "rally", "counts", "seeded", "final", "prize", "zero"}
def chunks(words):
    out, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.,:?!]$", w[0]) or len(cur) == 3: out.append(cur); cur = []
    if cur: out.append(cur)
    return out
caps = []
for bid, s in B.items():
    if bid in ("date", "end"): continue
    ch = chunks(VO[s["vo"]]["words"])
    for i, c in enumerate(ch):
        a = s["voStart"] + c[0][1]; b = s["voStart"] + (ch[i + 1][0][1] if i + 1 < len(ch) else c[-1][2] + .35)
        caps.append({"a": round(a, 3), "b": round(min(b, s["start"] + s["dur"] - .02), 3), "t": " ".join(w[0] for w in c)})
def cap_html(txt):
    return " ".join(f'<span class="y">{html.escape(w)}</span>' if (re.search(r"\d", w) or re.sub(r"[^\w]", "", w).lower() in KEY) else html.escape(w) for w in txt.split(" "))

# ---------------- markup ----------------
WORLD_START = B["date"]["start"] - .6
WORLD_END = B["prize"]["start"]
players = "".join(f'<div class="pl" id="p{n}"><div class="sh"></div><img id="pi{n}" src="{sprite(n)}"><b id="pt{n}">{n}</b></div>' for n in P)
pips = f'<div class="pipwrap" style="left:{SP[0]["LT"][0] - 55:.0f}px;top:{SP[0]["LT"][1] - 100:.0f}px"><div class="pips" id="pips"><i id="pp1"></i><i id="pp2"></i><i id="pp3"></i></div></div>'
world = f'''<section id="sc-world" class="clip scene" data-start="{round(WORLD_START, 3)}" data-duration="{round(WORLD_END - WORLD_START, 3)}" data-track-index="1"><div class="sw" id="world-wrap">
  <div id="cam"><div id="drift"><div id="world">
    <img class="aerial" src="assets/img/aerial-2x.jpg">
    <div class="lane" id="lane"><span>Paddle queue</span><em>front</em><em class="bk">back</em></div>
    <div class="gate" id="gate">Round 2 →</div>
    <div class="flag" id="flag2">Game over</div>
    <img id="coin" class="coin" src="assets/img/prop-coin.png">
    <i id="ball" class="ball"></i>
    {players}{pips}
  </div></div></div>
  <div class="vig"></div>
  <div class="hud" id="hud"><div class="st" id="st1"><b>Round 1</b><i id="n1">54</i></div><div class="st" id="st2"><b>Round 2</b><i>36</i></div><div class="st" id="st3"><b>Final</b><i>18</i></div></div>
  <div class="card pbox" id="date-card"><div class="d1">Sun / <span class="y2">20 Dec</span> 2026</div><div class="d2">Breathe Pickleball, Kolkata</div><div class="d3"><b>₹1,200</b> per player · enter solo</div></div>
  <div class="ps head" id="h-draw">Draw <span class="y">1</span>–<span class="y">18</span></div>
  <div class="ps head" id="h-ends">Court <span class="y">2</span>: game over</div>
  <div class="ps head" id="h-toss">The <span class="y">toss</span></div>
  <div class="ps head" id="h-replay"><span class="y">Replay</span> · court 2</div>
  <div class="ps head" id="h-next"><span class="y">5 + 14</span> vs 6 + 13</div>
  <div class="ps head" id="h-streak">3 in a <span class="y">row</span></div>
  <div class="ps head" id="h-seed">Round 2: <span class="y">seeded</span></div>
  <div class="ps head" id="h-final">The final <span class="y">18</span></div>
  <div class="scores" id="scores"><div class="pbox yb"><span>Win</span><b>3</b></div><div class="pbox"><span>Lose by 1–2</span><b>1</b></div><div class="pbox"><span>Lose by 3+</span><b>0</b></div></div>
  <div class="panel rank" id="rank"><div class="tr h"><span>One player</span><span>For</span><span>Agst</span><span>Pts</span></div>
    <div class="tr"><span>Win 11–6</span><span>11</span><span>6</span><span class="y">3</span></div><div class="tr"><span>Lose 5–11</span><span>5</span><span>11</span><span>0</span></div>
    <div class="tr tot"><span>Total</span><span>16</span><span>17</span><span>3</span></div>
    <div class="rk"><span class="num">1.50</span>per game<span class="num pk">−1</span>difference</div></div>
</div></section>'''
hook = f'''<video id="v-drone" class="clip film" src="clips/c-drone.mp4" muted playsinline data-start="0" data-duration="{B['hook']['dur']}" data-track-index="0"></video>
<section id="sc-hook" class="clip scene" data-start="0" data-duration="{B['hook']['dur']}" data-track-index="2"><div class="sw">
  <div class="shade-b"></div><div class="partners" id="hk-partners"><img src="assets/img/breathe-logo-poster.png"><img src="assets/img/kendu-logo-poster.png"></div>
  <img id="hk-logo" class="logo" src="assets/img/paddle-shuffle-logo-poster.png"></div></section>'''
prize = f'''<video id="v-prize" class="clip film" src="clips/c-prize.mp4" muted playsinline data-start="{B['prize']['start']}" data-duration="{round(B['prize']['dur'] + .634, 3)}" data-track-index="0"></video>
<section id="sc-prize" class="clip scene" data-start="{B['prize']['start']}" data-duration="{round(B['prize']['dur'] + .634, 3)}" data-track-index="2"><div class="sw">
  <div class="shade-t"></div><div class="ps big" id="pz-n">₹15,000</div><div class="ps head" id="pz-l" style="top:470px"><span class="y">Prize pool</span></div></div></section>'''
end = f'''<section id="sc-end" class="clip scene" data-start="{B['end']['start']}" data-duration="{B['end']['dur']}" data-track-index="3"><div class="sw" id="end-sw">
  <div class="plate" style="background-image:url(assets/img/poster-blur-1080x1920.jpg)"></div>
  <div class="kb" id="en-kb" style="top:-150px"><img src="assets/img/poster-1080x1920.jpg"><div id="en-ring" class="ring"></div></div></div></section>'''
audios = "".join(f'<audio id="a-{s["vo"]}" src="vo/{s["vo"]}.wav" data-start="{s["voStart"]}" data-duration="{dur(f"{HERE}/vo/{s["vo"]}.wav"):.3f}" data-track-index="5"></audio>' for s in B.values())
capdivs = "".join(f'<div class="pcap cap" id="cap{i}">{cap_html(c["t"])}</div>' for i, c in enumerate(caps))

CUES = {k: wt(*v) for k, v in {
    "logo": ("hook", "paddle"), "r2": ("route", "round", 2), "r3": ("route", "then"), "nums": ("draw", "numbers"), "twelve": ("draw", "12"),
    "ends": ("ends", "when"), "losers": ("ends", "losers"), "winners": ("toss", "winners"), "tossw": ("toss", "toss", 1), "picks": ("toss", "picks"),
    "exBeat": ("example", "beat"), "exWins": ("example", "wins"), "exNext": ("example", "next"),
    "skThree": ("streak", "three"), "skStraight": ("streak", "straight"),
    "scRally": ("score", "rally"), "scWin": ("score", "win"), "scMid": ("score", "lose", 1), "scLow": ("score", "lose", 2),
    "rkA": ("rank", "points"), "seeded": ("seed", "seeded"), "final": ("seed", "final"), "pz": ("prize", "₹15,000"), "reg": ("end", "register")}.items()}
DATA = {"B": B, "P": P, "CAM": CAM, "caps": caps, "cues": CUES, "total": TOTAL, "c2": {k: list(v) for k, v in SP[1].items()},
        "c1": {k: list(v) for k, v in SP[0].items()}, "face": FACE, "world": [WORLD_START, WORLD_END]}
page = open(f"{HERE}/src/template.html").read()
for k, v in {"{{TOTAL}}": str(TOTAL), "{{HOOK}}": hook, "{{WORLD}}": world, "{{PRIZE}}": prize, "{{END}}": end,
             "{{CAPS}}": capdivs, "{{AUDIOS}}": audios, "{{DATA}}": json.dumps(DATA)}.items():
    page = page.replace(k, v)
open(f"{HERE}/index.html", "w").write(page)
json.dump({"total": TOTAL, "beats": B}, open(f"{HERE}/timing.json", "w"), indent=1)
print("total", TOTAL, "s; beats:", ", ".join(f"{k} {v['start']:.1f}" for k, v in B.items()))
