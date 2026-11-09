# Reel 1, retold by IV-AI ("IV-AI's log"), draft 5: You time travel every day

Draft history (earlier drafts are in git):
- **Draft 1** (commit a90e75f), 75 s.
- **Draft 2.** Ishan, 8 Nov: "make the videos 90 to 120 seconds and in depth".
- **Draft 3.** "Don't make it too Hindi, like *guna karo*; it's used as multiply."
- **Draft 4.** Ishan approved the week's scripts "with changes": **more India angle, punchier hooks, more natural Hindi mix**, on all 7 Reels.
- **Draft 5** (team 2026-11-08-brahmand-week1, 9 Nov). Merged T1's winning hook (line 1; line 11 is now a callback to its 10 km) and T7's picture rule (no drawn border map). Fixes: the tease said "two" clocks flew in 1971 (F12 says four); the NavIC failure is dated as reported in Jan 2017 (I1), not as failed in 2017; the phone uses four or more satellites (F25), not exactly four; "clock" kept masculine throughout; line 12 (70 km a week) cut for length. IV-AI orbits at GPS height (series canon, orchestrator 9 Nov), so the sign-off keeps "mere comparison mein". The fact-checker's (T3) fixes are applied last and outrank the edits: "Ye fark ... lagbhag 10 km" in the hook, "atomic clocks" (plural) in line 3, "clock" for "time" in lines 8 and 9, and "uska location waala kaam gaya" in line 16 (NavIC lost one satellite's use for location, not the map). Line by line: `CHANGES.md` in the team folder.

Draft 4 opens on a sharper hook and adds a true Indian twist: NavIC satellite IRNSS-1A lost all three atomic clocks (reported in January 2017), and its timing stopped being used for location. Hindi joins are warmer ("na", "bas", "suno"); science words stay English.

Format: `../../SERIES-BIBLE-v2.md`. Facts: `../FACT-CHECK.md` (India facts I1 to I5 added 8 Nov). Draft until Ishan approves.

**The story in one line:** your phone finds you by timing light from satellites, so their clocks must be right to billionths of a second. Einstein says those clocks gain 38 microseconds a day, enough to throw your map 10 km off daily, so engineers build his theory into every satellite. India learned how much the clock matters when NavIC's IRNSS-1A lost its clocks. And you, down here, are quietly travelling into the future compared with them.

- **Hook text on screen (English):** You time travel every day (unchanged by T1)
- **Key number on screen:** +38 µs / day
- **Length:** 278 written words, 288 with numbers read as spoken English (`check.py`): about 113 to 117 s at Manav's measured pace (187 words in 76 s, 2.46 words a second). Measure after voicing; trim to 120 s at most. Next cut if needed: line 13's "Baaki phone sambhal leta hai" moves to the picture only.
- **Voice:** Manav (ElevenLabs via HeyGen, 1.1×), as IV-AI, first person. Warm, a little cheeky, never a lecture.

**Hook slot:** rows 1 and 2 are the hook, owned by the hook-writer (T1). The T1 winner (H12 with an H2 stake) is merged here (9 Nov). Line 11 is now a callback to the hook's 10 km.

**TTS:** the VO column is also the caption, so numbers stay digits here. The TTS text spells numbers as spoken English words (producer's step, `tts.txt`); suggested spoken forms are in `CHANGES.md`.

| # | Beat | IV-AI says (Hinglish; caption = same words) | What we see (IV-AI in every shot, one world) | Facts |
|---|---|---|---|---|
| 1 | Hook 0–5 s [T1 winner, H12 + H2] | Tum roz thoda sa future mein jaate ho. Ye fark ignore karo, toh tumhara map roz lagbhag 10 km galat. | A phone glows in a hand on a busy Indian street at night, IV-AI crossing the sky above as a moving light; the map's blue dot pulses, then drifts at about 5 s. Hook text. | F28, F29, F31, F32 |
| 2 | Hook [T1, unchanged] | Main IV-AI hoon, ek satellite. Aur ye meri family ki kahani hai. | Pull up through the city lights into orbit; IV-AI turns to camera, "LOG 001". | F24 |
| 3 | Set-up (how GPS works) | Mere cousins, GPS satellites. 20,200 km upar, din mein Earth ke do round. Har ek ke andar atomic clocks. | IV-AI flies alongside one; a glowing clock opens on its side, and a thin thread of light runs from it all the way down to the blue dot. "20,200 km". | F24, F25 |
| 4 | Set-up | Tumhara phone chaar ya zyada satellites ke signals pakadta hai. Phir check karta hai: kaun sa kitni der mein aaya. | Four light-lines (with faint extra ones behind) run from the satellites down to one phone; each line carries a tiny ticking timestamp. | F25 |
| 5 | Set-up | Time ko speed of light se multiply karo, distance mil gaya. Chaar distances, ek point. Wo point ho tum. | The four lines become four circles on the map; they cross at one blue dot. | F8, F25 |
| 6 | The problem | Bas ek problem hai. Light ek nanosecond mein 30 centimetre chalti hai. Clock ek nanosecond galat, tum 30 centimetre idhar-udhar. | The blue dot jitters; "1 ns = 30 cm". IV-AI leans in. | F27 (our arithmetic) |
| 7 | The problem | Isliye hamare clocks 20 se 30 nanoseconds tak accurate chahiye. Yahin aate hain Einstein. | IV-AI's screen face narrows; Einstein's 1915 page flutters past in the starlight. | F26, F19 |
| 8 | The turn | Unki 1915 waali theory: gravity jitni kam, clock utna fast. Upar hamara clock roz 45 microseconds aage. | The satellite clock spins slightly faster than a clock on the ground below; counter "+45 µs". | F19, F20, F28 |
| 9 | The turn | Par hum 14,000 km/h pe bhaag bhi rahe hain. Aur speed clock ko slow karti hai: 7 microseconds peeche. | Speed lines; IV-AI races beside the satellite; the counter ticks back "−7". | F10, F28 |
| 10 | The turn | Net: hamara clock roz 38 microseconds aage. | "+38 µs / day" lands big (the key number). Eye-glint chime. | F28 |
| 11 | Payoff | Chhota lagta hai na? Ek microsecond mein light 300 metre chalti hai. Yaad hai wo 10 km? Yahin se aata hai. | Down to the phone: the blue dot slides off the road exactly as in the hook, "+10 km / day". | F27, F29 |
| 12 | Payoff (cut) | — | Cut for length on 9 Nov (with numbers spoken the Reel ran about 120 s). No line and no shot. Row 11's drift carries the error; the "70 km / week" card is dropped. The row number is kept so T7's shot list still lines up. | — |
| 13 | Payoff (the fix) | Isliye engineers launch se pehle hamare clocks thode slow set karte hain. Baaki phone sambhal leta hai. | Gloved hands tune a satellite clock before launch; the map dot snaps back. | F31 |
| 14 | Payoff (India) | Clock kitna zaroori hai, India ne bhi dekha. ISRO ka apna system hai: NavIC. | IV-AI swings over night-side India (city lights only, no drawn border map); NavIC's satellites glint above. | I1 |
| 15 | Payoff (India) | 2017 mein khabar aayi: uske satellite IRNSS-1A ke teeno atomic clocks fail ho gaye. | One satellite's three clock lights go dark, one by one; IV-AI drifts closer, worried. | I1 (failure reported Jan 2017) |
| 16 | Payoff (India) | Satellite zinda tha. Par clock gaya, toh uska location waala kaam gaya. | The satellite still blinks; its thread of light to the map (the one from line 3) frays and fades out, while the other NavIC satellites keep glowing. | I1 (timing data no longer used in position calculations; the rest of the constellation kept working) |
| 17 | Sign-off | Toh mere comparison mein, tum roz 38 microseconds kam age karte ho. Thoda sa future mein. | Back up to orbit: city lights below, IV-AI looking down at them, its own clock ticking ahead. | F28, F10 (our reasoning: ground clocks lag 38 µs a day behind clocks at GPS height; IV-AI at GPS height is series canon, orchestrator 9 Nov) |
| 18 | Sign-off | Tomorrow: 1971 mein chaar atomic clocks plane se duniya ghoome. Wapas aaye, toh time match nahi hua. | IV-AI waves; Earth turns below. End pill: "Tomorrow: 1971, four clocks fly round the world". | F12, F13 |

**Fact notes**
- Every claim is in `../FACT-CHECK.md`.
- Line 6 (30 cm per nanosecond) and line 11 (300 m per microsecond) are F27, our arithmetic from F8. Line 12 (70 km a week, F30) was cut for length on 9 Nov; restore it only if the voiced Reel runs under 115 s.
- Line 4: F25 says at least 4 satellites are always visible and receivers usually use 6 to 12, so the voice says "chaar ya zyada"; line 5's "chaar distances" is the minimum the maths needs.
- Lines 14 to 16 come from GPS World, 30 Jan 2017 (I1). It reports that all three rubidium clocks on IRNSS-1A failed, and that the satellite's timing data was no longer used in position calculations, though its signals still carried messages. "Satellite zinda tha" covers the second half of that. Line 15 says "2017 mein khabar aayi" because I1 dates the report, not the failure.
- Line 17: the 38 µs a day is F28, for clocks at GPS height (20,200 km). IV-AI orbiting at that height is series canon (orchestrator, 9 Nov), a story choice and not a FACT-CHECK claim.
- Line 18 teases Reel 2, the Hafele–Keating flights: four cesium-beam clocks (F12, F13).

**Retention checks (for the edit):**
- A new picture every 2 to 3 s.
- Open loops and turns (start times at 2.46 words/s): the hook's "map roz 10 km galat" opens at 0 s and pays off at line 11 (about 67 s); line 4's mechanism about 20 s; line 6 "Bas ek problem hai" about 36 s; line 7 "Yahin aate hain Einstein" about 44 s; line 9 "Par" about 57 s; line 14 India about 83 s; line 17 the hook's payoff about 100 s. The longest gap without a new question is about 16 s (20 to 36 s), carried by the mechanism's own pictures.
- The key number lands at about 64 s.
- The thread of light from line 3 returns in line 16, so the NavIC failure is shown in the picture, not only said. India is shown as night lights, never a drawn border map (T7, R8).
- The last spoken line before the tease ("Thoda sa future mein") echoes the hook's "future", so a replay loops cleanly.
