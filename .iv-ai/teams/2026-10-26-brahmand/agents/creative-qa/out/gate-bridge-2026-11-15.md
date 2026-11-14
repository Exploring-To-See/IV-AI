# Gate: Bhaag "Poori kahani" bridge to the long video, 15 Nov 2026 (IST): PASS WITH NOTES

Creative QA, nightly IV-AI Brahmand run (Sunday). Upgrade by the copywriter desk, uncommitted: `scripts/ep01-parts/src/posting.tmpl.md`, `POSTING.md` (generated), `launch/week-01/pack.json`, `check-pack.mjs`, `PACK.md` (generated). Nothing committed, posted or paid by this desk.

## Evidence
| Check | Command | Result |
|---|---|---|
| (a) Generator drift | Full repo copied to scratch; `python3 productions/brahmand/scripts/ep01-parts/src/gen_parts.py`; `diff -rq` of `productions/brahmand` against the repo | Exit 0 (Shorts 107.0 to 117.6 s, long 13:41, same 15 caption chunk mismatches and unused `speed-bar` as 8 Nov). `diff -rq` prints nothing: POSTING.md and every generated file are current |
| (b) Pack checker, clean | `node productions/brahmand/launch/week-01/check-pack.mjs` | `PASS: 0 failures, 2 warning(s)` (the known 90 s IG and long-video hashtag warnings), `OK PACK.md is current`. IG tags 5/5 on every Part, YT Short tags 3/3 |
| (c) Broken inputs, 20 scratch packs via `--pack` | see table below | 19 of 20 fail on their own rule; the 20th (bridge moved to the first line) fails only on drift. Two gaps found and fixed (below) |
| (d) Truth at the posting hour | pack.json days and slots | Parts 1 to 6 post Sunday to Friday 19:00 and say "Saturday, 7 pm IST": true. Part 7 posts Saturday 09:00 and says "tonight at 7 pm IST" in the YouTube description, IG and FB captions, and "aaj shaam 7 baje" in the pinned comments: true. The switch reply ("ab ek video mein hai") is only for after 19:00 |
| (d) Devanagari | Python scan of every added diff line | 263 added lines, 0 Devanagari |
| (d) "...more" cut | First IG caption line and first 60 chars of every YT description | Unchanged on all 7 Parts. The bridge is line 5 of the IG caption (line 4 on Part 7) and after the body in YT, so it never displaces the hook, and is below the fold by design |
| (d) Facts unchanged | `git diff -U0` removed lines in the template and POSTING.md | 8 removed lines, each replaced by itself plus the bridge, or only the CTA sentence changed (Part 1 "Full story as one video on Saturday", Part 7 "is on the channel today"). Template and POSTING.md change sets are identical. No number, source or claim touched |
| (e) Stale copies | `grep -rn -iE "on the channel today|Poora episode channel par hai"` (whole repo, no node_modules or .git) and `pdftotext` on both PDFs | Only in `productions/brahmand/plan-pdf/plan.html` (lines 256 and 266) and both PDFs (1 hit each), plus QA reports and IMPROVE/IMPROVEMENTS history (quotes, correct) |

### Broken-input runs (`check-pack.mjs --pack <scratch>.json`)
| Case | Fails on its own rule? |
|---|---|
| Bridge removed: Part 3 YT description, Part 4 IG caption, Part 6 FB caption | Yes: "no bridge to the long video" (FB case has no drift check, so this rule is the only catch) |
| Part 7 YT back to "is on the channel today" | Yes: no bridge + "says the long video is already up" |
| Part 7 "on the channel today" added next to a valid bridge | Yes: already up |
| Wrong day: Part 2 all three surfaces "Friday"; Part 5 IG "Sunday"; Part 1 no day | Yes: "must name the day (Saturday)" on each surface |
| Wrong hour: Part 3 IG "8 pm" | Yes: no bridge |
| Part 7 says "Saturday, 7 pm" instead of "tonight" | Yes: "must say tonight" |
| "Poora episode channel par hai" in Part 2 YT pinned comment | Yes: already up |
| Part 7 IG pinned "Poora episode ab YouTube par" (no drift check on IG pinned) | Yes: already up |
| Switch reply with a URL; switch reply in Devanagari | Yes: link rule; Devanagari rule |
| Devanagari in Part 1 bridge | Yes: Devanagari + no bridge |
| Sixth IG hashtag | Yes: 6 > 5 |
| **Long video moved to 20:00, bridges still say 7 pm** | **No: PASS before my fix** (BRIDGE regex hard-coded "7"). Now fails 21 surfaces |
| **Switch reply pasted early into Part 6's YT pinned comment** | **Only on drift before my fix** (ALREADY_UP did not know "ab ek video mein hai"). Now fails on "already up" |
| "is now on YouTube" in Part 7 IG | Yes (no bridge); "now on YouTube" now also hits "already up" |
| Bridge moved to the first IG line (pushes the hook below the fold) | Drift only; no first-line rule. Note, not a block |

## Fixes I made (in scope: `check-pack.mjs`, a changed file)
1. The bridge hour is derived from `pack.long.slot` (19:00 gives "7 pm" / "7 baje"); the two fail messages use it. Moving the long video now fails every stale bridge.
2. `ALREADY_UP` also matches `now on (youtube|the channel|this channel)` and `ab ek video mein hai` (the switch reply), so the reply pasted before 19:00 fails on its own rule.
After the fix: `node --check` OK; clean run `PASS: 0 failures, 2 warning(s)`, `PACK.md is current` (the generated text is unchanged); all 20 broken packs re-run as above.

## Notes (do not block)
1. **plan-pdf is stale, does not block.** `plan.html` and both PDFs label themselves "v2, 27 Oct 2026... nothing is published until you say go"; they are an approval snapshot, not a paste source (PACK.md is, and check-pack never reads plan-pdf). Its Part 7 pinned comment is even older than the 7 Nov fix. But `productions/README.md` points Ishan at the plan PDF, so he could paste from it. `python3 productions/brahmand/plan-pdf/build.py` rebuilds it with no cost: on a scratch copy it ran (exit 0), 0 stale lines left, 18 bridge lines in. Not applied here (6 MB binary churn outside my files; orchestrator's call).
2. Pinned comments carry the bridge on every Part 1 to 6 surface, but the checker enforces the bridge only on YT descriptions and IG/FB captions (pinned comments are checked for "already up" only).
3. "Saturday" on Part 1 (posted Sunday) means 6 days later; true, but a date ("Saturday 21 Nov") would be clearer once the week's dates are fixed.
4. The switch relies on hand edits after posting ("check in app"); no checker can see it. Put it in the Saturday run's checklist.
5. No first-line rule: a later edit that puts the bridge first would only be caught by drift.

## Score: Bhaag bridge line, per Part
| Part | 8 Nov | Now | Why |
|---|---|---|---|
| 1 | 1 | 1 | Now on YT description, YT/IG/FB pinned, IG and FB captions (was YT description only) |
| 2 to 6 | 0 | 1 | Bridge on every copy surface, true at the posting hour |
| 7 | 1 | 1 | The 10-hour false line is fixed on all surfaces; nothing in the video |

**Copy alone does not earn 2.** The line is "'Poori kahani' bridge to the long video" for the Part itself (the Short and Reel). Most Shorts and Reels viewers never open the description, and the IG bridge sits on line 5, below "...more". On 8 Nov I scored 1 for copy on one surface and named the video as missing; holding the same bar, 2 needs the bridge in the Part (a spoken line or an end-card line in the last seconds, which needs voice or render), or a tappable link (YouTube Related video, set Saturday evening only). Parts 2 to 7 are unvoiced, so the in-video bridge can ride the voicing (a paid call for Ishan); Part 7's variant B tease ("Poori kahani, ek saath, lambe video mein") is that line and waits on the 8 Nov question in IMPROVE section 6.

Verdict: **PASS WITH NOTES.**
