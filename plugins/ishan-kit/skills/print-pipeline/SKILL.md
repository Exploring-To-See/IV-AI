---
name: print-pipeline
description: Ishan's code-first print and social collateral pipeline (used for every Monsoon Pickle League asset) - Python with ReportLab, Pillow, OpenCV, pypdf, pikepdf and fontTools, producing print-ready PDF and PNG from one source at true print size, plus contact sheets for review. Use when producing event posters, sponsor boards, gate arches, backdrops, standees, stickers, scoresheets, ID cards, certificates, matchday decks or any bulk, data-driven print or social asset.
---

# Print pipeline

Code beats a design tool when there are many assets, many sizes or data-driven variants (every team, every sponsor, every court). For a single one-off design that will be edited by hand, use the Adobe for creativity connector instead.

Install: `pip install reportlab pillow opencv-python pypdf pikepdf fonttools` (Windows: same in PowerShell).

## Rules

1. **True print size.** Work in millimetres at the final trim size. Raster at 300 dpi (150 dpi is acceptable for large-format boards over 1 m viewed from a distance; say so).
2. **Bleed and safe area.** Add 3 mm bleed on every side (10 mm for flex and large-format), keep text and logos 5 mm inside trim (25 mm on flex). Draw crop marks on the press PDF only.
3. **One source, two outputs.** Each asset is one Python function that draws onto a canvas abstraction; render it to a vector PDF (ReportLab) for press and a PNG (Pillow) for social and review. Never hand-edit an output.
4. **Fonts are embedded.** Register TTFs with ReportLab; check glyph coverage with fontTools before use (₹ needs the font's devanagari subset in many Google fonts; see `heygen-playbook` learnings). Subset and embed; never rely on system fonts.
5. **Colour.** Keep brand colours as hex tokens in one file. Note that ReportLab writes RGB; if the printer needs CMYK, convert with the printer's profile and get a proof. Never promise exact colour without a physical proof.
6. **Real logos.** Sponsor and brand logos are placed as supplied files (vector PDF/SVG→PDF or high-res PNG), never redrawn. Check each logo's minimum size and clear space.
7. **Data in, assets out.** Teams, sponsors, fixtures and players come from a CSV/JSON. One run produces every variant with predictable file names: `<asset>_<variant>_<WxH>mm.pdf|png`.
8. **Review with contact sheets.** After every run build a contact sheet (all PNGs tiled with file names) and review it at phone width before sending anything to print.
9. **Preflight before print:** page size = trim + bleed, fonts embedded (`pdffonts` or pypdf), images ≥ the target dpi at placed size, no RGB-only effects the printer can't reproduce, file names match the order sheet. Use pikepdf to linearise/compress large files.

## Starter

`scripts/print_kit.py` is a working minimal example: an asset defined once (`poster`), rendered to `out/poster_A3_297x420mm.pdf` (303 × 426 mm: trim plus 3 mm bleed, with crop marks) and `out/poster_A3_297x420mm.png` (300 dpi), plus `out/contact-sheet.png`. Copy it into the project and add one function per asset.

Run: `python scripts/print_kit.py --out out` (needs only reportlab and pillow).

## Common sizes (trim)

| Asset | Size |
|---|---|
| A3 poster | 297 × 420 mm |
| A4 scoresheet | 210 × 297 mm |
| Standee | 800 × 2000 mm (flex, 10 mm bleed) |
| Backdrop | 8 × 6 ft, 10 × 8 ft (flex) |
| Gate arch | per fabricator drawing |
| Sticker | 75 × 75 mm die-cut (add the cut path as a separate spot layer) |
| Instagram post / story | 1080 × 1350 px / 1080 × 1920 px |
