# IV-AI Bharat: the repeating week

Written 27 Oct 2026 by the social strategist (team `2026-10-26-channel2`). It turns `PLAN-90.md` (what goes out each day) into who does what on which day. Pipeline basis: `research/niche/channel2-2026-10/compute-and-cadence.md` sections C and D.3 (the weekly schedule there is the model; the hours below are re-estimated for the Saturday long video). Hours are **estimates, not measurements**: no episode of this channel has been built yet. Platform behaviour marked **(check in app)** may have changed.

Words used here: **week W** is the week we are in; **long W** is the long video that goes out on Saturday of week W; **Shorts W** are the seven Shorts of Mon to Sun of week W. The pipeline runs **one week ahead**: while long W goes out, long W+1 is finished and approved, and Shorts W+1 are being made.

---

## 1. The week at a glance

| Day | Goes out today (YouTube / Instagram) | Claude makes (mostly unattended) | Ishan |
|---|---|---|---|
| **Mon** | Short + Reel: Is zila ka ek product | Researches and fact-checks long W+1 (source ledger, FACT-CHECK table); picks the seven Short topics of W+1 each with its own fact row; checks the fact rows of any dated Ek number | **20 min:** approve the topics and the fact rows (a list, yes or change) |
| **Tue** | Short + Reel: Aaj ka Zila | Script and narration for long W+1 (Kokoro, or Sarvam if chosen), caption file from Whisper | **50 min:** read and approve the script (40); listen to the voice sample (10) |
| **Wed** | Short + Reel: Ek number | Renders the lit plates and map cards for long W+1 (parallel jobs), builds the Short templates for W+1 | **5 min:** first-hour replies |
| **Thu** | Short + Reel: Nadi / Shehar / Monument | Assembles long W+1 from plates and template segments; 540 x 960 previews | **35 min:** watch the preview (30); pick the week's "Mera zila" winner (5) |
| **Fri** | Short + Reel: Kal ka episode; YouTube poll "Kal ka topic" | Final render of long W+1, thumbnail, description, chapters, sources; uploads it **Private with a publish time**; builds Sunday's Mera zila Short from Thursday's pick | **20 min: the weekly go** (15: spot-check the final, check the thumbnail for any outline of India, approve the flag; 5: Sunday's Short) |
| **Sat** | **LONG W (11:00 IST placeholder)**; Short + Reel: Episode ka scene (Reel is the 2:30 to 3:00 long cut if the account allows) | Batch-renders Shorts W+1 (Mon to Sat, six Shorts) and the Reels W+1 files and captions; arms the Shorts' publish times after the go flag | **45 min:** review six Shorts (30); first-hour replies (15) |
| **Sun** | Short + Reel: Mera zila; YouTube post "Agle zile"; Zila card (from Week 3) | Prepares the scorecard sheet; stages the seven Reels W+1 in one folder with captions; fixes whatever Ishan flagged | **50 min:** schedule the week's Reels in the app (15, check in app); scorecard numbers (15); replies (10); fixes (10) |

**Dated exceptions** (the three Hisaab weeks, Wk 2, 5 and 11, and any week with a data release inside it): the long video needs the release, so its **go moves from the Friday of week W-1 to the Friday of week W**. Long W is built to a finished frame with the chart slot empty; the release arrives; the chart card is filled in about an hour; Ishan approves on Friday afternoon; it publishes on Saturday. That adds about **30 minutes** to Ishan's week (re-reading the numbers against the release page). Ep 02: release Thu 12 Nov, go Fri 13 Nov. Ep 05: RBI decision Fri 4 Dec, go Fri 4 Dec afternoon. Ep 11 has no release; it follows the normal rhythm.

---

## 2. Ishan's hours

| | Minutes | Notes |
|---|---|---|
| Mon topics | 20 | |
| Tue script and voice | 50 | |
| Wed replies | 5 | |
| Thu preview and pick | 35 | |
| Fri go | 20 | |
| Sat Shorts review and replies | 45 | |
| Sun scheduling, scorecard, replies, fixes | 50 | |
| **A normal week** | **225 (3.75 hours)** | inside the 3.5 to 4 hour target |
| Hisaab week | +30 | about 4.25 hours |
| Day 0 setup (`SETUP.md`) | 90 to 120, once | |
| Weeks 1 and 2 | +60 to +120 each | two long videos in flight and the first Shorts, before the rhythm settles |

**Is it holdable?** Averaged over 13 weeks (three Hisaab weeks, two heavy weeks) this is about 4.0 hours, at the top of the target. If two weeks in a row run over 4.5 hours, cut in this order, without asking: the **Zila card**, then the **Saturday long cut on Instagram**, then the **Monday and Wednesday Shorts** (they repeat a strong earlier one with a new hook, `PLAN-90.md` section 9). What is never cut: the Friday go and the fact rows, because a wrong number costs more than a missing Short.

Where the time could shrink: previews (Thursday) fall to 25 minutes once the template segments are trusted; the Sunday scheduling falls away if an app-side scheduler or a free comment tool is approved (`ENGAGEMENT.md` 1.3); the Tuesday script read falls once three scripts in a row came back with no changes. None of this is assumed in the numbers above.

---

## 3. What is automated, what is not

| Step | Who | Notes |
|---|---|---|
| Research, source ledger, FACT-CHECK tables, script, captions, thumbnails, descriptions, chapters | Claude | every number carries source and date; Ishan approves the list, not the process |
| Narration | Claude with Kokoro (free); Sarvam Bulbul for long videos **only if Ishan picks it after the approved test** | no cloning of any real person; the Sarvam key is `SARVAM_API_KEY` in the environment, never in chat |
| Lit plates, map cards, chart cards, Short templates | Claude on the cloud box or in parallel CPU jobs | pinned HyperFrames CLI with telemetry off; render speeds and the plate approach are in `compute-and-cadence.md` D.1; the Aaj ka Zila template is being built by T20 (`templates/shorts/aaj-ka-zila/`) |
| Seven Shorts a week from templates | Claude | the highest-risk step for the "template" rule (`GROWTH.md` section 1): each Short has its own fact row and hook shape, formats differ by day |
| YouTube upload as Private with a publish time | Claude through the Data API, **after the go flag** | the official pages disagree on whether unverified API projects are forced to Private: test one upload first (`SETUP.md` section 3). Fallback: Ishan schedules in Studio by hand (about 10 extra minutes) |
| Instagram posting | **Ishan, in the app** | the Graph API publishes but has no scheduling parameter and its Reel length and review rules were unreadable (`compute-and-cadence.md` C), so v1 is manual. Ishan schedules the week's Reels in one 15-minute pass on Sunday, if his account's scheduler allows (check in app); otherwise he posts them daily (about 2 minutes each) |
| Replies, DMs for comment-to-get | **Ishan** (a free comment-to-DM tool is his call to approve) | `ENGAGEMENT.md` |
| The go (launch, weekly), pause | **Ishan** | `SETUP.md` section 3 |
| Scorecard numbers | Ishan reads them from Studio and the Instagram dashboard; Claude writes the one-page sheet | `GROWTH.md` |

Everything in the left column that can run without Ishan stops at "uploaded Private". Nothing in this table makes anything public by itself before the go flag.

---

## 4. The seven formats, and why they rotate this way

One format per day, fixed weekday, so the audience learns the week and no two neighbouring days look alike. The rule, checked over all 91 days of `PLAN-90.md`: **no two consecutive days use the same format** (zero repeats, including across weeks and around the one override).

| Day | Format | Structure (so it is a different Short, not a recolour) | Data and visual |
|---|---|---|---|
| Mon | **Is zila ka ek product** | hook on the product, the one step that makes it, where it is from, a question | GI register row; Wikimedia or government photo with its licence line on screen, or a lit diagram |
| Tue | **Aaj ka Zila** | place first: the district, one number, one question (T20's template) | Census 2011 or LGD number with year on screen; district map |
| Wed | **Ek number** | the number is the hook; one chart; one line on what it does and does not say | the official release, with its date |
| Thu | **Nadi / Shehar / Monument** | a thing that lasts: one fact that changes how you see it | UNESCO, ASI or CWC pages; river and city maps only |
| Fri | **Kal ka episode** | three lines and a question; the only Short that sells | the long video's own shots |
| Sat | **Episode ka scene** | 20 to 45 seconds cut from the long video with a new first line | the long video's shots |
| Sun | **Mera zila** | a viewer's place, the loop's proof; names the request, never the requester without OK | request log; district map |

**Override:** on the day after a data release the Ek number may take the Friday slot because the number is the teaser (only Fri 13 Nov so far). Re-run the no-consecutive check after any override.

**Defence against the "template" rule** (YouTube Help 1311392, as recorded in `monetisation.md` and `endless-engine.md` section 5): the frame may repeat (intro, card style, source tag); the substance must be materially varied. So: (1) seven different structures, not one; (2) five hook shapes rotated across them (number first, question, "do sources disagree", maker first, proposed vs built); (3) each Short's own fact row; (4) the long video of each week has its own thesis; (5) a **monthly variety audit** on the last Sunday (`GROWTH.md` section 3): open the month's 28 Shorts and 4 long videos side by side and ask, would a stranger say these were stamped from one template? If yes for any format, replace that format for a month.

---

## 5. How one long video moves through the pipeline (one week ahead)

| When | What | Gate |
|---|---|---|
| Mon, week W-1 | research, source ledger, FACT-CHECK table, cut points | Ishan approves topics (20 min) |
| Tue | script and narration | Ishan approves script, listens to the voice (50 min) |
| Wed | plates and map cards rendered | |
| Thu | assembled, previews at 540 x 960 | Ishan watches (30 min) |
| Fri | final render, thumbnail, upload Private with publish time Sat of week W | **Ishan's go** |
| Sat, week W | the long video goes out; the Sat scene Short; the long cut Reel | first-hour replies |
| Sun, week W | scorecard row; corrections if a viewer found an error | pinned correction within 24 hours |

Hisaab weeks swap the go to Friday of week W (section 1). A **data-release Short** (Ek number) has its fact row approved on Monday and its chart card filled the day after the release.

**Sarvam and Kokoro.** Kokoro is free but graded C in Hindi in R11; Sarvam Bulbul costs about ₹10 to ₹25 per episode per language at R11's prices (`compute-and-cadence.md`, `endless-engine.md` 2.5). The approved test decides which voice does long videos; Shorts may stay on Kokoro. Regional-language dubs are **not** part of these 90 days: they wait for a hit and a human check of place and product names in each script.

---

## 6. If the week goes wrong

The bad-week floor and the cut order are in `PLAN-90.md` section 9: the long video, the Saturday scene, Tuesday, Thursday and Sunday Shorts. If long W+1 is not ready by Friday, **do not release it rushed**: the Shorts of W+1 still go out, the Saturday slot gets a reserve long video from `PLAN-90.md` section 9 if one is final, otherwise a recap post of the month's best Short, and every later long video moves a week; say so in a community post. YouTube's own activity rule from February 2027 is far below this floor (`monetisation.md` 1.1).
