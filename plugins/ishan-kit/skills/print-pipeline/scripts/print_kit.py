"""Minimal print kit: one asset definition -> press PDF (bleed + crop marks) + 300 dpi PNG + contact sheet.

Usage: python print_kit.py --out out
Needs: reportlab, pillow
"""
from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.colors import HexColor
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

TOKENS = {"ink": "#16191D", "paper": "#F7F3EA", "accent": "#E8761B"}
BLEED_MM, SAFE_MM, DPI = 3, 5, 300


class PdfSurface:
    def __init__(self, path: Path, w_mm: float, h_mm: float):
        self.w, self.h = w_mm, h_mm
        self.c = canvas.Canvas(str(path), pagesize=((w_mm + 2 * BLEED_MM) * mm, (h_mm + 2 * BLEED_MM) * mm))

    def _xy(self, x, y):  # top-left origin, trim coordinates in mm
        return (x + BLEED_MM) * mm, (self.h - y + BLEED_MM) * mm

    def rect(self, x, y, w, h, color):
        self.c.setFillColor(HexColor(color))
        X, Y = self._xy(x, y + h)
        self.c.rect(X, Y, w * mm, h * mm, stroke=0, fill=1)

    def text(self, x, y, s, size_mm, color):
        self.c.setFillColor(HexColor(color))
        self.c.setFont("Helvetica-Bold", size_mm * mm)
        X, Y = self._xy(x, y + size_mm * 0.8)
        self.c.drawString(X, Y, s)

    def finish(self):
        c, b, W, H = self.c, BLEED_MM * mm, self.w * mm, self.h * mm
        c.setLineWidth(0.25)
        for x in (b, b + W):  # crop marks outside the trim
            c.line(x, 0, x, b * 0.8); c.line(x, H + b * 1.2, x, H + 2 * b)
        for y in (b, b + H):
            c.line(0, y, b * 0.8, y); c.line(W + b * 1.2, y, W + 2 * b, y)
        c.showPage(); c.save()


class PngSurface:
    def __init__(self, path: Path, w_mm: float, h_mm: float):
        self.path, self.k = path, DPI / 25.4
        self.img = Image.new("RGB", (round(w_mm * self.k), round(h_mm * self.k)), TOKENS["paper"])
        self.d = ImageDraw.Draw(self.img)

    def rect(self, x, y, w, h, color):
        k = self.k
        self.d.rectangle([x * k, y * k, (x + w) * k, (y + h) * k], fill=color)

    def text(self, x, y, s, size_mm, color):
        try:
            f = ImageFont.truetype("DejaVuSans-Bold.ttf", round(size_mm * self.k))
        except OSError:
            f = ImageFont.load_default()
        self.d.text((x * self.k, y * self.k), s, font=f, fill=color)

    def finish(self):
        self.img.save(self.path, dpi=(DPI, DPI))


def poster(s, w, h, data):
    """A3 event poster. Coordinates in mm from the trim's top-left."""
    s.rect(-BLEED_MM, -BLEED_MM, w + 2 * BLEED_MM, h + 2 * BLEED_MM, TOKENS["paper"])
    s.rect(-BLEED_MM, h * 0.62, w + 2 * BLEED_MM, h * 0.38 + BLEED_MM, TOKENS["ink"])
    s.text(SAFE_MM + 10, 40, data["event"], 22, TOKENS["ink"])
    s.text(SAFE_MM + 10, 75, data["date"], 12, TOKENS["accent"])
    s.text(SAFE_MM + 10, h * 0.62 + 30, data["venue"], 14, TOKENS["paper"])


ASSETS = [("poster", "A3", 297, 420, poster)]


def contact_sheet(pngs: list[Path], out: Path, thumb=360):
    thumbs = []
    for p in pngs:
        im = Image.open(p); im.thumbnail((thumb, thumb * 2)); thumbs.append((p.name, im))
    W = thumb * min(4, len(thumbs)) + 20
    H = (max(t.height for _, t in thumbs) + 40) * ((len(thumbs) + 3) // 4) + 20
    sheet = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(sheet)
    for i, (name, t) in enumerate(thumbs):
        x, y = 10 + (i % 4) * thumb, 10 + (i // 4) * (t.height + 40)
        sheet.paste(t, (x, y)); d.text((x, y + t.height + 5), name, fill="black")
    sheet.save(out)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--out", default="out"); a = ap.parse_args()
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    data = {"event": "MONSOON PICKLE LEAGUE", "date": "SAT 14 NOV · 8 AM", "venue": "Court 1–6, Your Venue"}
    pngs = []
    for name, variant, w, h, fn in ASSETS:
        stem = out / f"{name}_{variant}_{w}x{h}mm"
        for Surface, ext in ((PdfSurface, ".pdf"), (PngSurface, ".png")):
            s = Surface(stem.with_suffix(ext), w, h); fn(s, w, h, data); s.finish()
        pngs.append(stem.with_suffix(".png"))
    contact_sheet(pngs, out / "contact-sheet.png")
    print("\n".join(str(p) for p in sorted(out.iterdir())))


if __name__ == "__main__":
    main()
