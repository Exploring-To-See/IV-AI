# Nightwatch brand

Picked by Ishan on 5 Dec 2026 (options: `research/nightwatch/brand/`).

- **Logo:** L1 "Beams". The Watcher (an eye whose iris is a vinyl record) under five stage beams, then NIGHTWATCH in Unbounded ExtraBold, converted to outlines.
- **Colours:** Midnight `#0E1430` (page), Paper `#F4F0E7` (text), Signal `#FF5938` (brand, Book, Follow), Gold `#FFC387` (tonight / live). Tokens in `app/globals.css`.
- **Buttons:** B1 ticket stub. Book is a ticket with notches and a perforation before the price (`.ticket`). Follow is an outline pill that fills Paper when on. Tags are dashed (`.tag`).
- **Live eye:** `components/logo.tsx`. It blinks, follows the pointer, winks on Follow, spins and flashes on Book, and goes sleepy on sold-out nights. Fire a mood from anywhere with `eye("wink" | "book" | "sleepy")` from `lib/eye.ts`. Motion stops under reduced motion.

## Files

| File | Use |
|---|---|
| `public/brand/nightwatch-logo.svg` | Main logo on dark |
| `public/brand/nightwatch-logo-on-light.svg` | On Paper or white |
| `public/brand/nightwatch-logo-stacked.svg` | Square spaces: posters, wristbands, social tiles |
| `public/brand/nightwatch-mark.svg` | The eye alone |
| `public/brand/nightwatch-icon.svg` | App icon, 512 |
| `app/icon.svg`, `app/apple-icon.png` | Browser tab and home-screen icons |

All of them come from one source: edit `brand/logo.cjs`, then run `node brand/build.cjs`. The wordmark outlines are in `brand/wordmark.json` (Unbounded by the Unbounded Project Authors, SIL Open Font License 1.1, `brand/OFL-Unbounded.txt`).
