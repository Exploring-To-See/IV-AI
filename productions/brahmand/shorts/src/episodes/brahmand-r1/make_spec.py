"""IV-AI Brahmand Reel 1 (v5 script) on the BitSense template: writes episode.json next to this file.
Every beat is anchored to a spoken word (words.json: Manav, eleven_v4, 1.1x). Run: python3 make_spec.py
Scenes = 12 HeyGen heygen-video-1 clips (6 s, 9:16, 768p) + NASA's Hawking photo (drawn scene "hawking").
IV-AI is the sticker host: ivai-host.webm (its screen-face talks with the narration), in a different frame each beat.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
W = json.loads((HERE / "words.json").read_text(encoding="utf-8"))["words"]

def wi(text, n=0):
    """index of the n-th word whose caption text (punctuation stripped) is `text`"""
    hits = [i for i, x in enumerate(W) if x["w"].strip(",.:?").lower() == text.lower()]
    return hits[n]
def s(text, n=0, d=0.0): return round(W[wi(text, n)]["s"] + d, 3)
def w(text, n=0, d=0.0): r = {"w": wi(text, n)}; r.update({"d": d} if d else {}); return r

END = 76.3
scenes = [
    # id, from, to, clip/art, look, extra
    ("open", 0.0, s("Stephen", d=-0.05), {"clip": "c01-party", "fit": False}, "stroke"),
    ("hawking", s("Stephen", d=-0.05), s("champagne", d=-0.12), {"art": "hawking", "tin": "zoom"}, "stroke"),
    ("party", s("champagne", d=-0.12), s("Invitation", d=-0.1), {"clip": "c01-party", "fromS": 3.0, "tin": "whip"}, "stroke"),
    ("invite", s("Invitation", d=-0.1), s("Koi", d=-0.15), {"clip": "c02-envelope", "fit": True, "tin": "zoom"}, "box"),
    ("empty", s("Koi", d=-0.15), s("Par", d=-0.12), {"clip": "c03-empty", "fit": True, "tin": "spin"}, "box"),
    ("plane", s("Par", d=-0.12), s("labs", d=-0.1), {"clip": "c04-plane", "fit": True, "tin": "whip"}, "condensed"),
    ("lab", s("labs", d=-0.1), s("phone", d=-0.25), {"clip": "c05-lab", "tin": "zoom"}, "condensed"),
    ("phone", s("phone", d=-0.25), s("Pehla", d=-0.1), {"clip": "c06-phone", "tin": "whip"}, "condensed"),
    ("skyclock", s("Pehla", d=-0.1), s("1905", d=-0.12), {"clip": "c07-skyclock", "fit": True, "tin": "zoom"}, "stroke"),
    ("desk1905", s("1905", d=-0.12), s("light", 0, -0.1), {"clip": "c08-desk1905", "tin": "spin"}, "box"),
    ("rocket", s("light", 0, -0.1), s("lagbhag", 0, -0.1), {"clip": "c09-rocket", "fit": True, "tin": "whip"}, "stroke"),
    ("earth", s("lagbhag", 0, -0.1), s("Ab", d=-0.12), {"clip": "c10-earthlaps", "fit": True, "tin": "zoom"}, "condensed"),
    ("train", s("Ab", d=-0.12), s("Speed", 3, -0.12), {"clip": "c11-train", "fit": True, "tin": "whip"}, "box"),
    ("watch", s("Speed", 3, -0.12), END, {"clip": "c12-watch", "fit": True, "tin": "zoom"}, "stroke"),
]
sc = []
for sid, a, b, ex, look in scenes:
    d = {"id": sid, "from": a, "to": b, "volume": 0, "look": look}
    d.update({k: v for k, v in ex.items() if v is not False})
    sc.append(d)

def beat(frame, a, b, x, y, sc_, rot=0, label=None, glow=None):
    c = {"from": a, "to": b, "frame": frame,
         "keys": [{"t": a, "x": x - 300, "y": y, "s": sc_, "rot": rot + 8, "o": 0}, {"t": round(a + 0.35, 3), "x": x, "y": y, "s": sc_, "rot": rot}, {"t": b, "x": x, "y": y, "s": sc_, "rot": rot}]}
    if label: c["label"] = label
    if glow: c["glowAt"] = glow
    return c
# IV-AI host beats: about half the runtime, never the same frame twice in a row; face centre y + 360*s <= 1190
cuts = [
    beat("bust", s("Invitation"), s("Koi", d=-0.2), 760, 860, 0.5, -4),
    beat("news", s("Par"), s("hawai", d=-0.15), 300, 880, 0.5, -2, "PROVEN", w("roz")),
    beat("lens", s("Pehla"), s("Newton", d=1.6), 760, 900, 0.5, 3),
    beat("facecam", s("light", 0), s("Tum", d=-0.1), 270, 880, 0.48, -2, "THE RULE"),
    beat("circle", s("gadbad"), s("light", 2, -0.1), 790, 900, 0.48, 4),
    beat("coin", s("Kal"), END, 540, 900, 0.55, 0),
]
impacts = [
    {"at": w("Koi"), "to": w("aaya", 0, 0.6), "text": "NOBODY CAME", "style": "stamp", "x": 540, "y": 640, "size": 150, "rot": -8, "color": "#D64545"},
    {"at": w("roz"), "to": w("hai", 1, 0.3), "text": "EVERY DAY", "style": "slam", "x": 600, "y": 420, "size": 170, "rot": -4, "color": "#FFB547"},
    {"at": w("1905"), "to": w("Einstein", 0, 0.5), "text": "1905", "style": "slam", "x": 540, "y": 600, "size": 230, "rot": -3, "color": "#FFB547"},
    {"at": w("lagbhag", 0), "to": w("second", 0, 0.5), "text": "3 LAKH KM/S", "style": "slam", "x": 540, "y": 600, "size": 150, "rot": -3, "color": "#F5EFE6"},
    {"at": w("7.5"), "to": w("chakkar", 0, 0.5), "text": "7.5 LAPS", "style": "scramble", "x": 540, "y": 560, "size": 180, "rot": -3, "color": "#FFB547"},
]
chips = [
    {"at": s("Cambridge", d=0.9), "to": s("champagne", d=-0.15), "text": "28 JUNE 2009"},
    {"at": s("Cambridge", d=1.1), "to": s("champagne", d=-0.15), "text": "CAMBRIDGE", "row": 1},
    {"at": s("Newton"), "to": s("1905", d=-0.15), "text": "NEWTON: ONE CLOCK FOR ALL"},
    {"at": s("1905"), "to": s("light", 0, -0.15), "text": "EINSTEIN"},
    {"at": s("Einstein", d=0.3), "to": s("light", 0, -0.15), "text": "SPECIAL RELATIVITY", "row": 1},
    {"at": s("second", 0, 0.3), "to": s("Itni", d=-0.1), "text": "c = 299,792,458 m/s (exact)"},
]
accents = [
    {"kind": "listCard", "at": s("hawai", d=-0.1), "to": s("Agle", d=-0.15), "x": 470, "y": 400, "mark": "check", "size": 72, "w": 520, "items": [
        {"text": "PLANES", "at": w("hawai")}, {"text": "LABS", "at": w("labs")}, {"text": "YOUR PHONE", "at": w("phone")}]},
    {"kind": "chipRow", "at": s("Agle"), "to": s("Pehla", d=-0.1), "y": 520, "items": [{"text": "7 DAYS", "at": w("din")}, {"text": "7 QUESTIONS", "at": w("sawaal")}]},
    {"kind": "sticker", "at": s("future", d=-0.05), "to": s("aaye", d=0.5), "text": "FROM THE FUTURE?", "x": 560, "y": 470, "rot": -6, "shape": "bubble", "bg": "#F5EFE6"},
    {"kind": "sticker", "at": s("gadbad"), "to": s("train", 0, 0.6), "text": "PLOT TWIST", "x": 300, "y": 470, "rot": 6, "shape": "tag"},
    {"kind": "listCard", "at": s("gend", d=-0.1), "to": s("Speed", 3, -0.15), "x": 80, "y": 400, "size": 64, "w": 640, "items": [
        {"text": "BALL: SPEEDS ADD", "at": w("gend")}, {"text": "LIGHT: ALWAYS c", "at": w("Light", 2)}]},
    {"kind": "bos", "at": s("Speed", 3, -0.05), "to": s("Kal", d=-0.15), "label": "THE BIG IDEA", "title": "LIGHT'S SPEED IS FIXED, SO", "box": {"x": 110, "y": 380, "w": 860}, "titleSize": 66,
     "strike": {"text": "SPEED", "at": w("Speed", 3), "strikeAt": w("badal")}, "answer": {"text": "TIME", "at": w("time", 5), "note": "time has to stretch", "noteAt": w("time", 5, 0.4)}},
]
sfx = []
for x in sc[1:]:
    sfx.append({"at": x["from"], "sfx": "whoosh-short", "v": 0.35})
sfx += [
    {"at": s("future"), "sfx": "chime", "v": 0.35},
    {"at": s("Koi"), "sfx": "thud", "v": 0.6},
    {"at": s("Koi", d=0.4), "sfx": "tick", "v": 0.25},
    {"at": s("Par", d=-0.05), "sfx": "riser", "v": 0.3},
    {"at": s("roz"), "sfx": "boom", "v": 0.5},
    {"at": s("hawai"), "sfx": "pop", "v": 0.45}, {"at": s("labs"), "sfx": "pop", "v": 0.45}, {"at": s("phone"), "sfx": "pop", "v": 0.45},
    {"at": s("din"), "sfx": "pop", "v": 0.4}, {"at": s("sawaal"), "sfx": "pop", "v": 0.4},
    {"at": s("1905"), "sfx": "boom", "v": 0.45},
    {"at": s("lagbhag", 0), "sfx": "whoosh", "v": 0.4},
    {"at": s("7.5"), "sfx": "chime", "v": 0.3},
    {"at": s("gadbad"), "sfx": "pop", "v": 0.4},
    {"at": s("badal"), "sfx": "thud", "v": 0.5},
    {"at": s("time", 5), "sfx": "boom", "v": 0.5},
]
spec = {
    "episode": 1, "of": 7, "hook": "Nobody came to this party",
    "next": {"n": 2, "title": "A moving clock runs slow"},
    "intro": {"morphAt": s("Cambridge", d=0.5), "accent": "party", "fit": 0.6},
    "bosAt": w("Speed", 3),
    "hud": {"title": "lift"},
    "pillHide": [],
    "media": {"dir": "brahmand/r1", "narration": "narration.wav", "roomtone": "roomtone.wav", "cutout": "ivai-host.webm", "nextStill": "", "presenterStill": "",
              "sfxDir": "/brahmand/sfx", "bed": "bed.mp3", "endBg": {"clip": "c12-watch.mp4", "fromS": 3.5}},
    "endAt": END, "endS": 3.0,
    "frame0": {"clip": "c01-party", "t": 0},
    "end": {"tagline": "The universe, explained in Hindi", "cta": "FOLLOW", "save": "Part 2 tomorrow. Save this one.", "disclaimer": "Sources in the caption",
            "presenter": {"from": {"x": 540, "y": 900, "s": 0.55}, "to": {"x": 820, "y": 1000, "s": 0.5}}},
    "scenes": sc,
    "cutoutSegments": [{"id": "full", "narrFrom": 0, "narrTo": END, "cutFrom": 0}],
    "cuts": cuts, "stills": [], "impacts": impacts, "chips": chips, "accents": accents, "sfx": sfx,
    "clipEvents": [{"at": s("aaye"), "what": "envelope sealed"}, {"at": s("tez"), "what": "light rings the Earth"}],
    "clipDurS": {f"c{n:02d}-{k}": 6 for n, k in enumerate(["party", "envelope", "empty", "plane", "lab", "phone", "skyclock", "desk1905", "rocket", "earthlaps", "train", "watch"], 1)},
}
(HERE / "episode.json").write_text(json.dumps(spec, indent=1), encoding="utf-8")
print(len(sc), "scenes;", len(cuts), "host beats;", len(sfx), "sfx")
for x in sc: print(f'{x["id"]:10s} {x["from"]:6.2f} {x["to"]:6.2f} {x.get("clip", x.get("art"))}')
