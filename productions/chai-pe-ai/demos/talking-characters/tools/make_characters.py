"""Draw the two characters for the demo as SVG on Botu's 1024 x 1024 art board.

  assets/botu-talk.svg  a copy of brand/botu/wave.svg with the smile and the wave motion lines removed
                        (the mouth is drawn on top by index.html, so it can move)
  assets/dadi.svg       "Kulhad Dadi", a new character for this demo: a clay-cup grandmother with a white
                        hair bun, round glasses and a lathi. Same build rules as Botu (BRAND.md section 4):
                        Ink outline on everything, round shapes, Masala cheeks. No mouth (drawn by index.html).
  assets/mouths.js      the five mouth shapes (X A B C O) per character, as SVG strings for index.html

Run (from this demo folder):  python tools/make_characters.py
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
BRAND = HERE.parent.parent / "brand"

INK, CHAI, MASALA, PAPER = "#1E1A17", "#6B4226", "#FF7A1A", "#FFF4E0"
# illustration-only tints (never for text): Botu's existing ones plus two clay tones for Dadi's kulhad
FROTH, LIQUID, GLASS = "#F5D9AE", "#D98E4A", "#FFFBF3"
CLAY, CLAY_DARK = "#C4653A", "#A44F2C"
SW = 14

# where each mouth sits on the 1024 board, and its size
MOUTH_AT = {"botu": (512, 506, 1.25), "dadi": (512, 566, 1.15)}
# eyes to cover for a blink: (x, y, radius, face colour behind them)
EYES = {"botu": [(452, 450, 25, LIQUID), (572, 450, 25, LIQUID)], "dadi": [(452, 498, 17, CLAY), (572, 498, 17, CLAY)]}


def botu_talk():
    svg = (BRAND / "botu" / "wave.svg").read_text(encoding="utf-8")
    smile = '<path d="M476,500 Q512,536 548,500" fill="none" stroke="#1E1A17" stroke-width="13" stroke-linecap="round"/>'
    assert svg.count(smile) == 1, "Botu's smile changed in the brand kit; update this script"
    svg = svg.replace(smile, "")
    i = svg.find('<g fill="none" stroke="#FF7A1A" stroke-width="14" stroke-linecap="round"><path d="M846,500')
    if i >= 0:  # drop the wave motion lines, keep the raised hand as a talking gesture
        svg = svg[:i] + svg[svg.index("</g>", i) + 4:]
    return svg.replace("Botu, wave", "Botu, talking (mouth drawn separately)")


def dadi():
    eye = lambda x, y: f'<circle cx="{x}" cy="{y}" r="17" fill="{INK}"/><circle cx="{x - 5}" cy="{y - 6}" r="5.5" fill="#FFFFFF"/>'
    kulhad = "M318,372 L706,372 L664,690 Q660,712 638,712 L386,712 Q364,712 360,690 Z"
    hair_puffs = [(512, 250, 92), (414, 300, 62), (610, 300, 62), (450, 222, 58), (574, 222, 58), (512, 164, 62)]
    hair_ink = "".join(f'<circle cx="{x}" cy="{y}" r="{r + SW / 2}" fill="{INK}"/>' for x, y, r in hair_puffs)
    hair_fill = "".join(f'<circle cx="{x}" cy="{y}" r="{r - SW / 2}" fill="#FFFFFF"/>' for x, y, r in hair_puffs)
    parts = [
        # shadow, feet
        f'<ellipse cx="512" cy="996" rx="200" ry="18" fill="{INK}" fill-opacity="0.14"/>',
        f'<ellipse cx="452" cy="962" rx="52" ry="28" fill="{INK}"/><ellipse cx="572" cy="962" rx="52" ry="28" fill="{INK}"/>',
        # lathi (walking stick) held on her right (viewer's left)
        f'<path d="M262,964 L282,640 Q286,600 322,604" fill="none" stroke="{INK}" stroke-width="40" stroke-linecap="round"/>',
        f'<path d="M262,964 L282,640 Q286,600 322,604" fill="none" stroke="{CHAI}" stroke-width="18" stroke-linecap="round"/>',
        # shawl body: a rounded bell in froth with a Masala border
        f'<path d="M352,960 Q334,760 420,700 L604,700 Q690,760 672,960 Z" fill="{FROTH}" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>',
        f'<path d="M362,920 Q512,950 662,920" fill="none" stroke="{MASALA}" stroke-width="18" stroke-linecap="round"/>',
        f'<path d="M512,712 L470,940" fill="none" stroke="{INK}" stroke-width="8" stroke-linecap="round" stroke-opacity="0.5"/>',
        # arms: clay, one holding the lathi, one resting on the shawl
        f'<path d="M410,760 Q330,740 300,690" fill="none" stroke="{INK}" stroke-width="58" stroke-linecap="round"/>',
        f'<path d="M410,760 Q330,740 300,690" fill="none" stroke="{CLAY}" stroke-width="34" stroke-linecap="round"/>',
        f'<circle cx="300" cy="684" r="34" fill="{CLAY}" stroke="{INK}" stroke-width="{SW - 2}"/>',
        f'<path d="M616,760 Q690,800 650,860" fill="none" stroke="{INK}" stroke-width="58" stroke-linecap="round"/>',
        f'<path d="M616,760 Q690,800 650,860" fill="none" stroke="{CLAY}" stroke-width="34" stroke-linecap="round"/>',
        f'<circle cx="648" cy="864" r="34" fill="{CLAY}" stroke="{INK}" stroke-width="{SW - 2}"/>',
        # white hair bun sitting on the cup, like a cloud of steam
        hair_ink, hair_fill,
        # kulhad head: clay cup, darker rim band, chai inside the rim
        f'<path d="{kulhad}" fill="{CLAY}" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>',
        f'<path d="M346,640 L678,640" stroke="{CLAY_DARK}" stroke-width="22" stroke-linecap="round"/>',
        f'<path d="M352,420 L366,620" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="16" stroke-linecap="round"/>',
        f'<rect x="300" y="346" width="424" height="44" rx="22" fill="{CLAY_DARK}" stroke="{INK}" stroke-width="{SW}"/>',
        f'<path d="M330,360 Q512,382 694,360" fill="none" stroke="{LIQUID}" stroke-width="10" stroke-linecap="round"/>',
        # face: bindi, round glasses, eyes, cheeks
        f'<circle cx="512" cy="430" r="11" fill="{MASALA}" stroke="{INK}" stroke-width="4"/>',
        eye(452, 498) + eye(572, 498),
        f'<circle cx="452" cy="498" r="46" fill="#FFFFFF" fill-opacity="0.1" stroke="{INK}" stroke-width="10"/>',
        f'<circle cx="572" cy="498" r="46" fill="#FFFFFF" fill-opacity="0.1" stroke="{INK}" stroke-width="10"/>',
        f'<path d="M498,494 Q512,484 526,494" fill="none" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>',
        f'<path d="M406,490 L352,470 M618,490 L672,470" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>',
        f'<ellipse cx="410" cy="566" rx="26" ry="15" fill="{MASALA}" fill-opacity="0.75"/>',
        f'<ellipse cx="614" cy="566" rx="26" ry="15" fill="{MASALA}" fill-opacity="0.75"/>',
    ]
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024" role="img" '
            'aria-label="Kulhad Dadi (mouth drawn separately)"><title>Kulhad Dadi</title>' + "".join(parts) + "</svg>\n")


def mouths(who):
    """Five shapes: X closed smile, A small, B mid, C wide (B and C show a Masala tongue), O round."""
    x, y, s = MOUTH_AT[who]
    def d_shape(w, h):
        w, h = w * s, h * s
        return f"M{x - w},{y - 6} Q{x},{y + h * 1.6} {x + w},{y - 6} Q{x},{y + 4} {x - w},{y - 6} Z"
    tongue = lambda w, h: (f'<ellipse cx="{x}" cy="{y + h * s * 0.55}" rx="{w * s * 0.45}" ry="{h * s * 0.22}" fill="{MASALA}"/>')
    shapes = {
        "X": f'<path d="M{x - 36 * s},{y - 6} Q{x},{y + 30 * s} {x + 36 * s},{y - 6}" fill="none" stroke="{INK}" stroke-width="13" stroke-linecap="round"/>',
        "A": f'<path d="{d_shape(30, 16)}" fill="{INK}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>',
        "B": f'<path d="{d_shape(36, 30)}" fill="{INK}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>' + tongue(36, 30),
        "C": f'<path d="{d_shape(42, 44)}" fill="{INK}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>' + tongue(42, 44),
        "O": f'<ellipse cx="{x}" cy="{y + 18 * s}" rx="{19 * s}" ry="{27 * s}" fill="{INK}"/>'
             f'<ellipse cx="{x}" cy="{y + 34 * s}" rx="{10 * s}" ry="{7 * s}" fill="{MASALA}"/>',
    }
    return shapes


def blink(who):
    """Closed eyes: cover each eye in the face colour and draw a lash line."""
    out = ""
    for x, y, r, col in EYES[who]:
        out += (f'<circle cx="{x}" cy="{y}" r="{r + 4}" fill="{col}"/>'
                f'<path d="M{x - r},{y} Q{x},{y + r * 0.8} {x + r},{y}" fill="none" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>')
    return out


def main():
    (HERE / "assets").mkdir(exist_ok=True)
    (HERE / "assets" / "botu-talk.svg").write_text(botu_talk(), encoding="utf-8")
    (HERE / "assets" / "dadi.svg").write_text(dadi(), encoding="utf-8")
    data = {who: {**mouths(who), "blink": blink(who)} for who in MOUTH_AT}
    (HERE / "assets" / "mouths.js").write_text(
        "// Generated by tools/make_characters.py: SVG for each mouth shape on the 1024 board. Do not edit by hand.\n"
        "window.MOUTHS = " + json.dumps(data) + ";\n", encoding="utf-8")
    print("wrote assets/botu-talk.svg, assets/dadi.svg, assets/mouths.js")


if __name__ == "__main__":
    main()
