# Determinism, Ep 01 Part 1: before vs after (2026-11-18)

Tool: `node templates/brahmand-kit/tools/determinism.mjs productions/brahmand/parts/ep01-part1` (540x960, md5 of each JPEG, first 10 hex characters).
Orders: forward and reverse each in one session, each still alone in a fresh page, each still rendered twice in a row (second render hashed).

## Root cause
`partyRoom()` in `templates/brahmand-kit/kit/props.js` bobbed the balloons with `b.position.y += 0.0005 * Math.sin(t * 0.8 + i * 2)` on every call to `update(t)`. Each party or envelope render moved the balloons a bit more, so a still depended on every party frame rendered before it in that session. Rendering the same frame twice also gave a different result. The balloons sit at the frame's left edge, which explains the ~52 px strip there. The small bloom and JPEG ripple across the frame comes from that change too. Roof and space shots never call `update`, so t 19 and t 91.5 were always stable.

Experiment: the only change was to make that one line a pure function of t. Before it, 2 of 5 stills matched in every order; after it, 5 of 5 did, and a wider sweep of 19 stills (t 0.5 to 100, covering every shot) matched 19 of 19. The other suspects (the 0.3 s pose blend, the Ishu cache, bloom targets, camera, clocks, lazy texture upload) needed no change.

## Before (old props.js), exit 1
| t | forward | reverse | alone | twice | same |
|---|---|---|---|---|---|
| 1 | e90ad67984 | 0b52009fc3 | e90ad67984 | ff19957ba2 | NO |
| 2.733 | 40b8ff112f | 976eda19be | efdffcdce7 | 72b9a1891b | NO |
| 4 | 68137eeac5 | f08036d545 | 4596019699 | dfed8dfba6 | NO |
| 19 | e8d39ba553 | e8d39ba553 | e8d39ba553 | e8d39ba553 | yes |
| 91.5 | 551190a574 | 551190a574 | 551190a574 | 551190a574 | yes |

## After (fixed props.js), exit 0
| t | forward | reverse | alone | twice | same |
|---|---|---|---|---|---|
| 1 | 188bd80cec | 188bd80cec | 188bd80cec | 188bd80cec | yes |
| 2.733 | 8624763785 | 8624763785 | 8624763785 | 8624763785 | yes |
| 4 | f938043526 | f938043526 | f938043526 | f938043526 | yes |
| 19 | e8d39ba553 | e8d39ba553 | e8d39ba553 | e8d39ba553 | yes |
| 91.5 | 551190a574 | 551190a574 | 551190a574 | 551190a574 | yes |

## Sequential renders stay byte-identical (24 fps, one session, frames 0..420 like render.mjs)
The fix replaces the running sum with its closed form for a 24 fps render that starts at t = 0. Old and new frames have the same md5:
| frame (t) | old | new |
|---|---|---|
| 0 (0.0) | 04aacccf30 | 04aacccf30 |
| 24 (1.0) | 188bd80cec | 188bd80cec |
| 48 (2.0) | f9365d4bab | f9365d4bab |
| 66 (2.75) | 829e743250 | 829e743250 |
| 96 (4.0) | f938043526 | f938043526 |
| 290 (12.08, last party frames) | 33ea33bf1c | 33ea33bf1c |
| 380, 408, 420 (15.8 to 17.5, envelope) | 1ad8cc3583, e9c2bc0a06, b1281606e2 | same |

So a still now equals the matching frame of the 24 fps preview: t 1 = frame 24 and t 4 = frame 96. My first attempt used the continuous integral, which was 58 to 70 dB PSNR off the old frames; I replaced it with the exact sum. At 30 fps (the final render) the old bob was 1.25 times bigger, because it grew with the frame count. It is now the 24 fps size at every frame rate, a change of under 1 cm in the balloons' height.

Files: `t4-contact-before-after-540x960-2026-11-18.jpg` (before alone, before after t 1 and 2.733, the x16 diff, after), `t4-diff-before-x16-2026-11-18.png`.
