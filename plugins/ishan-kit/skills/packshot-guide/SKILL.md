---
name: packshot-guide
description: Plan and check a phone packshot or product B-roll shoot so the real pack is what the audience sees. Use when a production (Unravel, Kendu tees, client builds) needs product stills or product footage, when a shot list asks for the jar, bottle or pack, when an AI take shows the label, or at the gate where product shots are approved.
---

# Packshot guide

The house rule set for product pictures. It turns the brief into a phone shot list, sets up the light, and checks every product frame against the real pack. It does not generate pack pixels: an AI-drawn label is the failure this skill exists to prevent (Unravel Gate 7 QA failed the lid-off shot for garbled AI lettering).

## Hard rules
1. **Real pack pixels.** Wherever the label is readable, the pixels come from a real photo or the brand's own render (Unravel: `assets/brand/product.png`), never from an image or video model. AI takes keep the pack angled or small; where the label reads, track the real image over it (Unravel brief rules 5 and the AI-take checklist).
2. **Current pack only.** Confirm which pack is current before shooting, with evidence, and log it in the decision log (Unravel: "Brighten & Renew" is current, confirmed on the store shelf in Aug 2026; the amber jar is old).
3. **Reproducible.** Any composite or tracked label is rebuilt by a committed script from the source image (Unravel: `tools/jar_seq.py`, added after the 12 Oct jar sequence was lost).
4. No paid generation, reshoot service or retouching tool without Ishan's yes (CLAUDE.md standing rule).
5. Claims seen in the picture (before and after, results) go through `cosmetics-claims-check` Part C.

## Shot list (one set per SKU)
From the Acquire Convert skincare guide (2026), adjusted to the reel:

| Shot | Angle | Use in a reel |
|---|---|---|
| Front label packshot | Straight on, label plane flat to the camera | End card, cover frame, any readable-label moment |
| Hero | About 45 degrees, for depth | Reveal or push-in |
| Top-down | Overhead | Routine or flat lay |
| Back label | Straight on | Ingredient or INCI proof for the fact-checker |
| Texture | Macro of the product itself | Cream swipe, fingertip |
| Group | All SKUs together | Range posts |

Map each line of the brief's shot table (Unravel S1 to S7) to one of these before the shoot, and mark which frames show a readable label.

## Light and set (phone)
- One large, diffused key light; white cards to bounce fill into the dark side; add fill gradually so shadows lift without losing shape.
- Soft side light shows shape and keeps the label readable. Front light flattens; hard overhead light puts shine on lids and caps.
- One colour temperature for the whole shoot: no window light mixed with warm bulbs.
- Glossy jars and metallic lids: make the light large relative to the product, decide where the highlight falls (an outline along the edge, never across the brand name), rotate the jar a few degrees to move glare off the label before moving lights, and place black cards just outside frame for edge definition.
- Clear packs: a slight gradient or contrast behind so the edges separate.
- Props minimal; pick one direction (clinical clean, ingredient-led, luxury editorial, routine, texture-first) and keep it across the range.
- Phone on a tripod; lock exposure and white balance and do not let auto modes change between products. The guide's point: the light matters more than the camera.

## Gate check (product frames)
- [ ] Every readable-label frame uses real pack pixels; the label matches the source image (lettering, colours, emblem), and jar shape, bands and lid are unchanged.
- [ ] Current pack, per the decision log.
- [ ] No lens flare or glare across the label.
- [ ] White balance consistent across shots and SKUs.
- [ ] Composite or tracking script committed and re-runs.
- [ ] Visual claims cleared by `cosmetics-claims-check`.

Anything that fails goes to Ishan as one multiple-choice question with the free fix first (Unravel Gate 7: track the real label, reframe tighter, or replace with a real-jar composite).

## Sources and related entries
- `skincare-photo-guide-2026` (Acquire Convert, Giles Thomas, updated 14 Apr 2026): light, reflections, angles, shot list.
- Unravel `UNRAVEL_BRIEF.md` (real product pixels, AI-take checklist, QA line), `production/decisions.md` (current pack, `jar_seq.py`), `production/qa/gate7/README.md` (the label fail and its three fixes).
- Queued for the deep read, method only: `product-photography-101`, `picsart-product-photo-studio` (both lean on AI generation, which rule 1 rules out for the pack).

## Who runs it
Producer (shot list, pack evidence, spend questions), designer (light, set, composites), creative QA (the gate check).
