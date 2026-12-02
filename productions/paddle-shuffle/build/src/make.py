#!/usr/bin/env python3
"""Build the Paddle Shuffle explainer (Mix A + C) as one HyperFrames composition.

Inputs: vo/vo.json (word timings per voice clip), clips/*.mp4 (HeyGen image-to-video shots),
assets/img/* (painted plates, avatars, poster logos), src/template.html. Output: index.html and timing.json.
Run from build/: python3 src/make.py   (then: npx hyperframes@0.8.150 check / snapshot / render)

Polish pass (2 Dec 2026) applies the art-direction and motion reviews: one transition system, no overshoot on
text/logo/UI, sunset board backdrop, poster box system, type roles, queue strip, recomposed streak and seed.
"""
import json, re, subprocess, html, os

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VO = {c["id"]: c for c in json.load(open(f"{HERE}/vo/vo.json"))["clips"]}

def dur(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                                capture_output=True, text=True).stdout)

LEAD, TAIL = 0.25, 0.3
# scene id, kind, voice clip, captions on?, extra hold
SCENES = [
    ("hook",    "film",  "v01", True,  0.2),
    ("date",    "board", "v02", False, 0.1),
    ("route",   "board", "v03", True,  0.2),
    ("draw",    "board", "v04", True,  0.3),
    ("walkon",  "film",  "v05", True,  0.0),
    ("toss",    "film",  "v06", True,  0.0),
    ("example", "board", "v07", True,  0.5),
    ("streak",  "board", "v08", True,  0.4),
    ("score",   "board", "v09", True,  0.3),
    ("rank",    "board", "v10", True,  0.4),
    ("seed",    "board", "v11", True,  0.3),
    ("prize",   "film",  "v12", True,  0.4),
    ("end",     "board", "v13", False, 1.3),
]
FILM = {"hook": "c-establish.mp4", "walkon": "c-walkon.mp4", "toss": "c-coin.mp4", "prize": "c-prize.mp4"}
# transition INTO each scene (motion review fix 1)
TR = {"date": "swipe", "route": "push", "draw": "push", "walkon": "swipe", "toss": "cut", "example": "swipe",
      "streak": "pushdown", "score": "push", "rank": "push", "seed": "push", "prize": "swipe", "end": "blur"}
PUSH, XF, FR = 0.45, 0.6, 0.034

t = 0.0
timing = []
for sid, kind, v, caps, hold in SCENES:
    vd = dur(f"{HERE}/vo/{v}.wav")
    d = round(LEAD + vd + TAIL + hold, 3)
    if kind == "film":
        d = min(d, dur(f"{HERE}/clips/{FILM[sid]}") - 0.05 - (XF + FR if sid == "prize" else 0))
    timing.append({"id": sid, "kind": kind, "vo": v, "start": round(t, 3), "dur": round(d, 3), "voStart": round(t + LEAD, 3), "caps": caps})
    t += d
TOTAL = round(t, 3)
json.dump({"total": TOTAL, "scenes": timing}, open(f"{HERE}/timing.json", "w"), indent=1)
ids = [s["id"] for s in timing]
S = {x["id"]: x for x in timing}

def tail(sid):
    i = ids.index(sid); nxt = ids[i + 1] if i + 1 < len(ids) else None
    if nxt and TR[nxt].startswith("push"): return PUSH + FR
    if nxt == "end": return XF + FR
    return 0.0

# ---- captions: 1-3 word chunks, break after punctuation; numbers and the scene's key words in yellow ----
KEY = {"alone", "partner", "queue", "back", "walk", "toss", "picks", "straight", "win", "rally", "counts",
       "seeded", "final", "prize", "zero", "18", "12"}
def chunks(words):
    out, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.,:?!]$", w[0]) or len(cur) == 3:
            out.append(cur); cur = []
    if cur: out.append(cur)
    return out

caps = []
for s in timing:
    if not s["caps"]: continue
    ch = chunks(VO[s["vo"]]["words"])
    for i, c in enumerate(ch):
        a = s["voStart"] + c[0][1]
        b = s["voStart"] + (ch[i + 1][0][1] if i + 1 < len(ch) else c[-1][2] + 0.35)
        b = min(b, s["start"] + s["dur"] - 0.02)
        caps.append({"a": round(a, 3), "b": round(b, 3), "t": " ".join(w[0] for w in c), "film": s["kind"] == "film"})

def cap_html(txt):
    parts = []
    for w in txt.split(" "):
        e = html.escape(w)
        k = re.sub(r"[^\w]", "", w).lower()
        parts.append(f'<span class="y">{e}</span>' if (re.search(r"\d", w) or k in KEY) else e)
    return " ".join(parts)

def wt(sid, word, n=1):
    s = S[sid]; k = 0
    for w in VO[s["vo"]]["words"]:
        if re.sub(r"[^\w₹,]", "", w[0]).lower().rstrip(",") == word.lower():
            k += 1
            if k == n: return round(s["voStart"] + w[1], 3)
    raise KeyError(f"{sid}:{word}")

AV = ["pa-m-cap", "pa-w-pony", "pa-m-beard", "pa-w-cap", "pb-m-cap", "pb-w-pony", "pb-m-beard", "pb-w-cap"]
def av(n): return f"assets/img/{AV[(n * 5 + 3) % 8]}.png"
def chip(cid, n, x, y, cls="", size=100):
    return (f'<div id="{cid}" class="chip {cls}" style="left:{x - size / 2:.0f}px;top:{y - size / 2:.0f}px;width:{size}px;height:{size}px;'
            f'background-image:url({av(n)})"><b>{n}</b></div>')
def mapper(bx, by, s, px, py):
    return lambda X, Y: (bx + (X - px) * s, by + (Y - py) * s)
SPOTS = [[(300, 430), (300, 590), (780, 430), (780, 590)],
         [(290, 890), (290, 1075), (790, 890), (790, 1075)],
         [(260, 1440), (260, 1620), (820, 1440), (820, 1620)]]
BG = '<div class="bgsun"></div><div class="scrim"></div>'   # shared board backdrop (design fix 3)

scenes_html = []
def scene(sid, inner, cls=""):
    s = S[sid]
    scenes_html.append(f'<section id="sc-{sid}" class="clip scene {cls}" data-start="{s["start"]}" '
                       f'data-duration="{round(s["dur"] + tail(sid), 3)}" data-track-index="1"><div class="sw">{inner}</div></section>')

# 1 hook (film): logo from frame 0 (thumbnail), partners above
scene("hook", '''<div class="shade-b"></div>
  <div class="partners" id="hk-partners"><img src="assets/img/breathe-logo-poster.png"><img src="assets/img/kendu-logo-poster.png"></div>
  <img id="hk-logo" class="logo" src="assets/img/paddle-shuffle-logo-poster.png">''')

# 2 date: the poster with a gentle push; rings on date/venue, then on the entry fee
scene("date", '''<div class="plate" style="background-image:url(assets/img/poster-blur-1080x1920.jpg)"></div>
  <div class="kb" id="dt-kb"><img src="assets/img/poster-1080x1920.jpg"><div id="dt-ring" class="ring"></div><div id="dt-ring2" class="ring"></div></div>''')

# 3 route
grid = "".join(f'<div class="dot" id="rt-d{i}" style="background-image:url({av(i + 1)})"></div>' for i in range(54))
scene("route", f'''{BG}
  <div class="counter ps" id="rt-count"><span id="rt-n54">54</span><span id="rt-n36" class="y">36</span><span id="rt-n18" class="y">18</span></div>
  <div class="sub lab" id="rt-sub">players</div>
  <div class="grid" id="rt-grid">{grid}</div>
  <div class="rows" id="rt-rows">
    <div class="row pbox" id="rt-r1"><span><em>Round 1</em><i>3 groups of 18</i></span><b>12 each</b></div>
    <div class="row pbox" id="rt-r2"><span><em>Round 2</em><i>2 groups of 18</i></span><b>9 each</b></div>
    <div class="row pbox yb" id="rt-r3"><span><em>Final</em><i>18 players</i></span><b>1 winner</b></div>
  </div>''')

# 4 draw: board + queue rail (court chips larger than queue chips)
m = mapper(40, 330, .74, 0, 300)
chips4 = "".join(chip(f"dr-c{ci * 4 + j + 1}", ci * 4 + j + 1, *m(*xy), "s", 96) for ci, c in enumerate(SPOTS) for j, xy in enumerate(c))
tags4 = "".join(f'<div class="ctag" style="left:{m(X, Y)[0] + 16:.0f}px;top:{m(X, Y)[1] - 54:.0f}px">{tx}</div>'
                for X, Y, tx in [(190, 380, "Court 1"), (160, 825, "Court 2"), (120, 1350, "Court 3")])
rail4 = "".join(chip(f"dr-q{n}", n, 950, 500 + i * 136, "", 88) for i, n in enumerate(range(13, 19)))
scene("draw", f'''{BG}
  <div class="ps head" id="dr-h1">Draw <span class="y">1</span> to <span class="y">18</span></div><div class="ps head" id="dr-h2">12 play. <span class="y">6 wait.</span></div>
  <div class="board" id="dr-board" style="left:40px;top:330px;width:790px;height:1030px"><img src="assets/img/three-courts.jpg" style="position:absolute;left:0;top:{-300 * .74:.0f}px;width:{1080 * .74:.0f}px"></div>
  {tags4}{chips4}
  <div class="panel" id="dr-rail" style="left:860px;top:330px;width:180px;height:1030px"><div class="lbl lab">Paddle queue</div></div>{rail4}''')

# 5 walk-on and 6 toss (film)
scene("walkon", '<div class="shade-t"></div><div class="capglow"></div><div class="ps head" id="wo-l">When a game <span class="y">ends</span></div>')
scene("toss", '<div class="shade-t"></div><div class="capglow"></div><div class="ps head" id="ts-l">The <span class="y">toss</span></div>')

# 7 example: court 2, queue strip in the lower band (design fix 6)
s7, px7, py7 = 1.42, 160, 403
m7 = mapper(0, 0, s7, px7, py7)
P = {k: m7(*xy) for k, xy in zip(["w1", "w2", "l1", "l2"], SPOTS[1])}
SLOT = [130 + k * 117 for k in range(8)]; QY = 1290
strip = "".join(chip(f"ex-{n}", n, SLOT[i], QY, "new" if n in (13, 14) else "", 92) for i, n in enumerate([13, 14, 15, 16, 17, 18]))
scene("example", f'''<div class="world" id="ex-world">
  <div class="plate" style="background-image:url(assets/img/three-courts.jpg);background-size:{1080 * s7:.0f}px auto;background-position:{-px7 * s7:.0f}px {-py7 * s7:.0f}px"></div>
  <div class="panel" id="ex-strip" style="left:50px;top:{QY - 78}px;width:980px;height:156px"><div class="lbl lab strip">Paddle queue · front → back</div></div>
  {chip("ex-5", 5, *P["w1"], "win")}{chip("ex-6", 6, *P["w2"], "win")}{chip("ex-7", 7, *P["l1"], "")}{chip("ex-8", 8, *P["l2"], "")}
  {strip}
  <img id="ex-coin" class="coin" src="assets/img/prop-coin.png" style="left:{P["w1"][0] + 60:.0f}px;top:{P["w1"][1] - 120:.0f}px">
  </div><div class="shade-top"></div>
  <div class="ps head" id="ex-h1">Court <span class="y">2</span></div><div class="ps head" id="ex-h2"><span class="y">5 + 14</span> vs 6 + 13</div>''')

# 8 streak: the chip earns three wins, turns yellow, badge confirms (design fix 2)
scene("streak", f'''<div class="world" id="sk-world"><div class="plate" style="background-image:url(assets/img/three-courts.jpg);background-size:{1080 * 1.6:.0f}px auto;background-position:{-140 * 1.6:.0f}px {-250 * 1.6:.0f}px"></div></div>
  <div class="scrim"></div><div class="ps head" id="sk-h">3 in a <span class="y">row</span></div>
  {chip("sk-c", 3, 540, 650, "big", 240)}
  <div class="pips" id="sk-pips"><i id="sk-p1"></i><i id="sk-p2"></i><i id="sk-p3"></i></div>
  <div class="pbox badge" id="sk-badge">Straight to Round 2</div>''')

# 9 score
scene("score", f'''{BG}
  <div class="ps head">Rally scoring<br>to <span class="y">11</span></div>
  <div class="cards" id="sc-cards">
    <div class="card pbox yb" id="sc-w"><span>Win</span><div><b>3</b><i>points</i></div></div>
    <div class="card pbox" id="sc-m"><span>Lose by 1–2</span><div><b>1</b><i>point</i></div></div>
    <div class="card pbox" id="sc-l"><span>Lose by 3+</span><div><b>0</b><i>points</i></div></div>
  </div>''')

# 10 rank
scene("rank", f'''{BG}
  <div class="ps head">How you <span class="y">rank</span></div>
  <div class="panel tbl" id="rk-t">
    <div class="who"><div class="chip" style="position:relative;width:96px;height:96px;flex:none;background-image:url(assets/img/pa-w-pony.png)"></div><span>One player, two games</span></div>
    <div class="tr h"><span>Result</span><span>For</span><span>Against</span><span>Points</span></div>
    <div class="tr"><span>Win 11–6</span><span>11</span><span>6</span><span class="y">3</span></div>
    <div class="tr"><span>Lose 5–11</span><span>5</span><span>11</span><span>0</span></div>
    <div class="tr tot"><span>Total</span><span>16</span><span>17</span><span>3</span></div>
  </div>
  <div class="lt pbox" id="rk-a"><span class="num">1.50</span><span>points per game</span></div>
  <div class="lt pbox" id="rk-b"><span class="num pk">−1</span><span>tiebreak: point difference</span></div>''')

# 11 seed: seeded openers, then the final 18 with the trophy (design fix 12)
pairs = [((1, 18), (6, 13)), ((2, 17), (5, 14)), ((3, 16), (4, 15))]
rows11 = "".join(
    f'<div class="seedrow panel" id="sd-r{i}"><span class="ctag2 lab">Court {i + 1}</span><div class="pair">'
    + "".join(f'<div class="chip sm" style="background-image:url({av(n)})"><b>{n}</b></div>' for n in a)
    + '</div><em>vs</em><div class="pair">' + "".join(f'<div class="chip sm" style="background-image:url({av(n)})"><b>{n}</b></div>' for n in b) + '</div></div>'
    for i, (a, b) in enumerate(pairs))
fin = "".join(f'<div class="fdot" style="background-image:url({av(n)})"></div>' for n in range(1, 19))
scene("seed", f'''{BG}
  <div class="ps head" id="sd-h1">Round 2 is <span class="y">seeded</span></div><div class="ps head" id="sd-h2">The final <span class="y">18</span></div>
  <div class="seeds" id="sd-rows">{rows11}</div>
  <img id="sd-trophy" class="trophy" src="assets/img/prop-trophy.png">
  <div class="finals" id="sd-fin">{fin}</div>''')

# 12 prize (film)
scene("prize", '<div class="shade-t"></div><div class="capglow"></div><div class="ps big" id="pz-n">₹15,000</div><div class="ps head" id="pz-l" style="top:470px"><span class="y">Prize pool</span></div>')

# 13 end: poster on its own blurred bed, ring on REGISTER NOW
scene("end", '''<div class="plate" style="background-image:url(assets/img/poster-blur-1080x1920.jpg)"></div>
  <div class="kb" id="en-kb" style="top:-150px"><img src="assets/img/poster-1080x1920.jpg"><div id="en-ring" class="ring reg"></div></div>''')

videos = "".join(
    f'<video id="v-{sid}" class="clip film" src="clips/{FILM[sid]}" muted playsinline data-start="{S[sid]["start"]}" '
    f'data-duration="{round(S[sid]["dur"] + tail(sid), 3)}" data-track-index="0"></video>' for sid in FILM)
audios = "".join(
    f'<audio id="a-{s["vo"]}" src="vo/{s["vo"]}.wav" data-start="{s["voStart"]}" data-duration="{dur(f"{HERE}/vo/{s["vo"]}.wav"):.3f}" data-track-index="5"></audio>'
    for s in timing)
capdivs = "".join(f'<div class="pcap cap" id="cap{i}">{cap_html(c["t"])}</div>' for i, c in enumerate(caps))

CUES = {
    "hookLogo": wt("hook", "paddle"), "dtEntry": wt("date", "₹1,200"),
    "routeR1": wt("route", "round", 1), "routeR2": wt("route", "round", 2), "routeR3": wt("route", "then"),
    "drawCourts": wt("draw", "12"), "drawQueue": wt("draw", "six"),
    "exBeat": wt("example", "beat"), "exIn": wt("example", "13"), "exToss": wt("example", "wins"), "exPick": wt("example", "picks"), "exNext": wt("example", "next"),
    "skThree": wt("streak", "three"), "skStraight": wt("streak", "straight"),
    "scWin": wt("score", "win"), "scMid": wt("score", "lose", 1), "scLow": wt("score", "lose", 2),
    "rkA": wt("rank", "points"), "rkB": wt("rank", "difference"),
    "sdPair": wt("seed", "top"), "sdFinal": wt("seed", "final"),
    "pzN": wt("prize", "₹15,000"), "enReg": wt("end", "register"),
}
DATA = {"scenes": S, "caps": caps, "cues": CUES, "total": TOTAL, "tr": TR, "push": PUSH,
        "ex": {k: [round(v[0]), round(v[1])] for k, v in P.items()}, "slot": SLOT, "qy": QY}

page = open(f"{HERE}/src/template.html").read()
page = (page.replace("{{TOTAL}}", str(TOTAL)).replace("{{VIDEOS}}", videos).replace("{{SCENES}}", "\n".join(scenes_html))
        .replace("{{AUDIOS}}", audios).replace("{{CAPS}}", capdivs).replace("{{DATA}}", json.dumps(DATA)))
open(f"{HERE}/index.html", "w").write(page)
print("total", TOTAL, "s;", len(caps), "caption chunks")
