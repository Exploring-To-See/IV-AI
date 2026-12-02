#!/usr/bin/env python3
"""Build the Paddle Shuffle explainer (Mix A + C) as one HyperFrames composition.

Inputs: vo/vo.json (word timings per voice clip), clips/*.mp4 (HeyGen image-to-video shots),
assets/img/* (painted plates, avatars, poster logos). Output: index.html and timing.json.
Run: python3 make.py   (then: npx hyperframes@0.8.150 check / snapshot / render)
"""
import json, re, subprocess, html

import os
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
    ("streak",  "board", "v08", True,  0.3),
    ("score",   "board", "v09", True,  0.3),
    ("rank",    "board", "v10", True,  0.4),
    ("seed",    "board", "v11", True,  0.3),
    ("prize",   "film",  "v12", True,  0.4),
    ("end",     "board", "v13", False, 1.3),
]
FILM = {"hook": "c-establish.mp4", "walkon": "c-walkon.mp4", "toss": "c-coin.mp4", "prize": "c-prize.mp4"}

t = 0.0
timing = []
for sid, kind, v, caps, hold in SCENES:
    vd = dur(f"{HERE}/vo/{v}.wav")
    d = round(LEAD + vd + TAIL + hold, 3)
    if kind == "film":
        d = min(d, dur(f"{HERE}/clips/{FILM[sid]}") - 0.05)
    timing.append({"id": sid, "kind": kind, "vo": v, "start": round(t, 3), "dur": d, "voStart": round(t + LEAD, 3), "caps": caps})
    t += d
TOTAL = round(t, 3)
json.dump({"total": TOTAL, "scenes": timing}, open(f"{HERE}/timing.json", "w"), indent=1)

# ---- captions: 1-3 word chunks, break after punctuation, numbers highlighted ----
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
        txt = " ".join(w[0] for w in c)
        caps.append({"a": round(a, 3), "b": round(b, 3), "t": txt})

def cap_html(txt):
    parts = []
    for w in txt.split(" "):
        e = html.escape(w)
        parts.append(f'<span class="y">{e}</span>' if re.search(r"\d", w) else e)
    return " ".join(parts)

# word time helper for animation cues: global time of the n-th occurrence of a word in a scene's voice clip
def wt(sid, word, n=1):
    s = next(x for x in timing if x["id"] == sid)
    k = 0
    for w in VO[s["vo"]]["words"]:
        if re.sub(r"[^\w₹,]", "", w[0]).lower().rstrip(",") == word.lower():
            k += 1
            if k == n: return round(s["voStart"] + w[1], 3)
    raise KeyError(f"{sid}:{word}")

S = {x["id"]: x for x in timing}
AV = ["pa-m-cap", "pa-w-pony", "pa-m-beard", "pa-w-cap", "pb-m-cap", "pb-w-pony", "pb-m-beard", "pb-w-cap"]
def av(n): return f"assets/img/{AV[(n * 5 + 3) % 8]}.png"
def chip(cid, n, x, y, cls="", size=104):
    return (f'<div id="{cid}" class="chip {cls}" style="left:{x - size / 2:.0f}px;top:{y - size / 2:.0f}px;width:{size}px;height:{size}px;'
            f'background-image:url({av(n)})"><b>{n}</b></div>')

# plate maths for the three-court aerial: board window at (bx,by) scale s over plate point (px,py)
def mapper(bx, by, s, px, py):
    return lambda X, Y: (bx + (X - px) * s, by + (Y - py) * s)
SPOTS = [[(300, 430), (300, 590), (780, 430), (780, 590)],
         [(290, 890), (290, 1075), (790, 890), (790, 1075)],
         [(260, 1440), (260, 1620), (820, 1440), (820, 1620)]]

scenes_html = []
def scene(sid, inner, cls=""):
    s = S[sid]
    scenes_html.append(f'<section id="sc-{sid}" class="clip scene {cls}" data-start="{s["start"]}" data-duration="{s["dur"]}" data-track-index="1">{inner}</section>')

# 1 hook (film) — overlays only; the video is its own clip
scene("hook", '''<div class="shade-b"></div>
  <div class="partners" id="hk-partners"><img src="assets/img/breathe-logo-poster.png"><img src="assets/img/kendu-logo-poster.png"></div>
  <img id="hk-logo" class="logo" src="assets/img/paddle-shuffle-logo-poster.png">''')

# 2 date: the poster, slow push toward date and venue
scene("date", '<div class="kb" id="dt-kb"><img src="assets/img/poster-1080x1920.jpg"><div id="dt-ring" class="ring"></div></div>')

# 3 route: counter, 54 faces, three stage rows
grid = "".join(f'<div class="dot" id="rt-d{i}" style="background-image:url({av(i + 1)})"></div>' for i in range(54))
scene("route", f'''<div class="bgblur" style="background-image:url(assets/img/three-courts.jpg)"></div><div class="dim"></div>
  <div class="counter ps" id="rt-count"><span id="rt-n54">54</span><span id="rt-n36" class="y">36</span><span id="rt-n18" class="y">18</span></div>
  <div class="ps sub" id="rt-sub">players</div>
  <div class="grid" id="rt-grid">{grid}</div>
  <div class="rows">
    <div class="row pbox" id="rt-r1"><span>Round 1 · 3 groups of 18</span><b>12 each</b></div>
    <div class="row pbox" id="rt-r2"><span>Round 2 · 2 groups of 18</span><b>9 each</b></div>
    <div class="row pbox yb" id="rt-r3"><span>Final · 18 players</span><b>1 winner</b></div>
  </div>''')

# 4 draw: board + queue rail
m = mapper(40, 330, .74, 0, 300)
chips4 = "".join(chip(f"dr-c{ci * 4 + j + 1}", ci * 4 + j + 1, *m(*xy), "s", 84) for ci, c in enumerate(SPOTS) for j, xy in enumerate(c))
tags4 = "".join(f'<div class="ctag" style="left:{m(X, Y)[0] + 6:.0f}px;top:{m(X, Y)[1] - 46:.0f}px">{tx}</div>'
                for X, Y, tx in [(190, 355, "Court 1"), (160, 800, "Court 2"), (120, 1325, "Court 3")])
rail4 = "".join(chip(f"dr-q{n}", n, 950, 510 + i * 148, "", 104) for i, n in enumerate(range(13, 19)))
scene("draw", f'''<div class="bgblur" style="background-image:url(assets/img/three-courts.jpg)"></div><div class="dim"></div>
  <div class="ps head" id="dr-h1">Draw 1 to 18</div><div class="ps head" id="dr-h2">12 play. <span class="y">6 wait.</span></div>
  <div class="board" id="dr-board" style="left:40px;top:330px;width:790px;height:1080px"><img src="assets/img/three-courts.jpg" style="position:absolute;left:0;top:{-300 * .74:.0f}px;width:{1080 * .74:.0f}px"></div>
  {tags4}{chips4}
  <div class="rail" id="dr-rail" style="left:852px;top:330px;width:196px;height:1080px"><div class="lbl">Paddle<br>queue</div></div>{rail4}''')

# 5 walk-on and 6 toss (film): small top label only
scene("walkon", '<div class="shade-t"></div><div class="ps toplabel" id="wo-l">When a game <span class="y">ends</span></div>')
scene("toss", '<div class="shade-t"></div><div class="ps toplabel" id="ts-l">The <span class="y">toss</span></div>')

# 7 example: court 2 zoom
s7, px7, py7 = 1.42, 160, 403
m7 = mapper(0, 0, s7, px7, py7)
P = {k: m7(*xy) for k, xy in zip(["w1", "w2", "l1", "l2"], SPOTS[1])}
rail7 = "".join(f'<div class="mini" id="ex-q{n}" style="left:{670 + i * 64}px;top:368px;background-image:url({av(n)})"></div>' for i, n in enumerate([15, 16, 17, 18]))
scene("example", f'''<div class="plate" style="background-image:url(assets/img/three-courts.jpg);background-size:{1080 * s7:.0f}px auto;background-position:{-px7 * s7:.0f}px {-py7 * s7:.0f}px"></div>
  <div class="shade-tb"></div>
  <div class="ps head" id="ex-h1">Court <span class="y">2</span></div><div class="ps head" id="ex-h2"><span class="y">5 + 14</span> vs 6 + 13</div>
  {chip("ex-5", 5, *P["w1"], "win")}{chip("ex-6", 6, *P["w2"], "win")}{chip("ex-7", 7, *P["l1"], "")}{chip("ex-8", 8, *P["l2"], "")}
  <div class="rail" style="left:640px;top:340px;width:410px;height:112px"></div><div class="ctag" style="left:530px;top:374px">Queue</div>{rail7}
  {chip("ex-13", 13, 300, 1270, "new", 96)}{chip("ex-14", 14, 470, 1270, "new", 96)}
  <img id="ex-coin" class="coin" src="assets/img/prop-coin.png" style="left:{P["w1"][0] + 40:.0f}px;top:{P["w1"][1] - 190:.0f}px">''')

# 8 streak
m8 = mapper(0, 0, 1.6, 140, 250)
c8 = m8(300, 430)
scene("streak", f'''<div class="plate" style="background-image:url(assets/img/three-courts.jpg);background-size:{1080 * 1.6:.0f}px auto;background-position:{-140 * 1.6:.0f}px {-250 * 1.6:.0f}px"></div>
  <div class="shade-tb"></div><div class="ps head" id="sk-h">3 in a <span class="y">row</span></div>
  {chip("sk-c", 3, c8[0], c8[1] + 120, "win", 150)}
  <div class="pips" id="sk-pips" style="left:{c8[0] - 120:.0f}px;top:{c8[1] + 230:.0f}px"><i id="sk-p1"></i><i id="sk-p2"></i><i id="sk-p3"></i></div>
  <div class="pbox badge" id="sk-badge">Straight to Round 2</div>''')

# 9 score
scene("score", '''<div class="bgblur" style="background-image:url(assets/img/court-empty.jpg)"></div><div class="dim"></div>
  <div class="ps head">Rally scoring to <span class="y">11</span></div>
  <div class="cards">
    <div class="card pbox yb" id="sc-w"><span>Win</span><b>3</b><i>points</i></div>
    <div class="card pbox" id="sc-m"><span>Lose by 1–2</span><b>1</b><i>point</i></div>
    <div class="card pbox" id="sc-l"><span>Lose by 3+</span><b>0</b><i>points</i></div>
  </div>''')

# 10 rank
scene("rank", '''<div class="bgblur" style="background-image:url(assets/img/three-courts.jpg)"></div><div class="dim"></div>
  <div class="ps head">How you <span class="y">rank</span></div>
  <div class="rail tbl" id="rk-t">
    <div class="who"><div class="chip" style="position:relative;width:96px;height:96px;background-image:url(assets/img/pa-w-pony.png)"></div><span>One player, two games</span></div>
    <div class="tr h"><span>Result</span><span>For</span><span>Against</span><span>Points</span></div>
    <div class="tr"><span>Win 11–6</span><span>11</span><span>6</span><span class="y">3</span></div>
    <div class="tr"><span>Lose 5–11</span><span>5</span><span>11</span><span>0</span></div>
    <div class="tr"><span>Total</span><span>16</span><span>17</span><span>3</span></div>
  </div>
  <div class="lt pbox" id="rk-a"><span class="num">1.50</span><span>points per game</span></div>
  <div class="lt pbox" id="rk-b"><span class="num pk">−1</span><span>then point difference</span></div>''')

# 11 seed
pairs = [((1, 18), (6, 13)), ((2, 17), (5, 14)), ((3, 16), (4, 15))]
rows11 = "".join(
    f'<div class="seedrow" id="sd-r{i}"><span class="ctag2">Court {i + 1}</span>'
    + "".join(f'<div class="chip sm" style="background-image:url({av(n)})"><b>{n}</b></div>' for n in a)
    + '<em>vs</em>' + "".join(f'<div class="chip sm" style="background-image:url({av(n)})"><b>{n}</b></div>' for n in b) + '</div>'
    for i, (a, b) in enumerate(pairs))
scene("seed", f'''<div class="bgblur" style="background-image:url(assets/img/three-courts.jpg)"></div><div class="dim"></div>
  <div class="ps head" id="sd-h1">Round 2 is <span class="y">seeded</span></div><div class="ps head" id="sd-h2">Final <span class="y">18</span></div>
  <div class="seeds" id="sd-rows">{rows11}</div>
  <img id="sd-trophy" class="trophy" src="assets/img/prop-trophy.png">''')

# 12 prize (film)
scene("prize", '<div class="shade-t"></div><div class="ps big" id="pz-n">₹15,000</div><div class="ps toplabel" id="pz-l" style="top:450px"><span class="y">Prize pool</span></div>')

# 13 end: poster
scene("end", '''<div class="kb" id="en-kb" style="top:-150px"><img src="assets/img/poster-1080x1920.jpg"><div id="en-ring" class="ring reg"></div></div>''')

videos = "".join(
    f'<video id="v-{sid}" class="clip film" src="clips/{FILM[sid]}" muted playsinline data-start="{S[sid]["start"]}" data-duration="{S[sid]["dur"]}" data-track-index="0"></video>'
    for sid in FILM)
audios = "".join(
    f'<audio id="a-{s["vo"]}" src="vo/{s["vo"]}.wav" data-start="{s["voStart"]}" data-duration="{dur(f"{HERE}/vo/{s["vo"]}.wav"):.3f}" data-track-index="5"></audio>'
    for s in timing)
capdivs = "".join(f'<div class="pcap cap" id="cap{i}">{cap_html(c["t"])}</div>' for i, c in enumerate(caps))

CUES = {
    "hookLogo": wt("hook", "paddle"), "routeR1": wt("route", "round", 1), "routeR2": wt("route", "round", 2), "routeR3": wt("route", "then"),
    "drawCourts": wt("draw", "12"), "drawQueue": wt("draw", "six"),
    "exBeat": wt("example", "beat"), "exIn": wt("example", "13"), "exToss": wt("example", "wins"), "exPick": wt("example", "picks"), "exNext": wt("example", "next"),
    "skThree": wt("streak", "three"), "skStraight": wt("streak", "straight"),
    "scWin": wt("score", "win"), "scMid": wt("score", "lose", 1), "scLow": wt("score", "lose", 2),
    "rkA": wt("rank", "points"), "rkB": wt("rank", "difference"),
    "sdPair": wt("seed", "top"), "sdFinal": wt("seed", "final"),
    "pzN": wt("prize", "₹15,000"), "enReg": wt("end", "register"),
}
DATA = {"scenes": S, "caps": caps, "cues": CUES, "total": TOTAL,
        "ex": {k: [round(v[0]), round(v[1])] for k, v in P.items()}}

page = open(f"{HERE}/src/template.html").read()
page = (page.replace("{{TOTAL}}", str(TOTAL)).replace("{{VIDEOS}}", videos).replace("{{SCENES}}", "\n".join(scenes_html))
        .replace("{{AUDIOS}}", audios).replace("{{CAPS}}", capdivs).replace("{{DATA}}", json.dumps(DATA)))
open(f"{HERE}/index.html", "w").write(page)
print("total", TOTAL, "s;", len(caps), "caption chunks")
for s in timing: print(f'{s["id"]:8} {s["start"]:6.2f} +{s["dur"]:.2f}')
