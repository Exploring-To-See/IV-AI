# HeyGen playbook: Claude writes, HeyGen produces

**Decision (user, 2026-10-06).** HeyGen's own Prompt-to-Video (Video Agent) gave better results than the Remotion build. From now on:
- **Claude** writes the script, storyboard, hook options, pronunciation list, sound cue sheet and the HeyGen prompt.
- **HeyGen** produces the video.
- The Remotion studio stays in the repo as a fallback.

## 1. What went wrong in the first Video Agent cut

Session `53140f47…` ("Money: Trust & Evolution"):

| Issue | Cause | Fix (section) |
|---|---|---|
| Voiceover sounds bad | "Ishan - Voice" is an **instant** clone running on HeyGen's default **Orca** engine. The clone also reads at about 190 wpm | 2.1 |
| Hindi words in Roman script are mispronounced | The voice reads "hai", "kya", "mein" with English phonetics | 2.2 |
| No hook, sound effects or retention devices | The prompt only described style and story | 2.4, 2.5 |
| Weak background music | The agent picked its own bed | 2.4 |
| Pauses in the wrong places | The script had no pause markup | 2.3 |
| Came out 88 s against a 120 s target | Fast voice plus no pauses | 2.3, 2.6 |
| Rendered at 864×1536, not 1080×1920 | Export setting | 2.6 |

The agent itself said the "poster peel" transitions were approximated. It also used real artefact photos (clay tablet, Lydian coin, punch-marked coin), which is fine as licensed stock, but **never a real banknote** (series rule).

## 2. Fixes, using HeyGen itself

### 2.1 Voice (pick one; test before a full render)

| Option | How | Cost and effort | When |
|---|---|---|---|
| **A. Switch your clone's engine to ElevenLabs** (`eleven_v3` or `eleven_v4`) | Your clone supports `starfish`, `orca`, `elevenlabs` and `elevenlabs_v3`. Set the engine as the voice's default in the HeyGen app, so Video Agent uses it. Test first with `create_speech` | Seconds of TTS per test | **Try first** |
| B. Re-clone from a clean sample | 2–3 min, quiet room, phone close, natural Hinglish delivery. `clone_voice` removes background noise | Free to clone | If A still sounds off (a noisy or flat source sample makes a bad clone) |
| C. Professional voice clone | `create_model_audio_voice` needs **at least 20 min** of clean recordings and a professional-voice slot. It supports pauses, speed, pitch and seed | Plan-dependent | Long-term, for all 101 episodes |
| D. Your own recorded voiceover | Record the narration yourself, then drive the avatar with it (`create_video_from_avatar` with your audio, or `create_lipsync` to replace audio) | Your time | Most authentic, but Video Agent's B-roll is timed to its own TTS, so use it for avatar scenes |
| E. A stock Hindi narrator | e.g. "Storyteller Satya", "Arjun", "Ranbir M" (all have ElevenLabs engines) | Free to test | Faceless episodes only (voice must match the face) |

Keep the voice **speed at 0.85–0.9×**. The clone runs fast at 1.0×; the A-roll test was 81.7 s at 1.0× and 96.2 s at 0.85×.

### 2.2 Pronunciation: brand glossary

A **brand glossary** maps a written term to how it's spoken. It changes the **audio only**: captions keep your Roman Hinglish spelling.
- Pass `brandGlossaryId` to Video Agent or to an avatar video.
- Map each Hindi word to Devanagari ("hai" → है, "kya" → क्या, "mein" → में). The Hindi voice then says Hindi words in Hindi and English words in English.
- Use **phrases** for words that are also English ("karte the" → करते थे, so "pay the bearer" is untouched; "Note do" → नोट दो).
- Keep one glossary per arc or episode, so a word like "log" (Hindi "people") never hits an English "log".
- Edit it in the app: double-click a word → Pronunciation. Changes save to the glossary.

**Test before trusting it:** run `create_speech` on 3–4 lines with the glossary and listen.

### 2.3 Pauses and pacing

- The **only** supported inline tag is `<break time="0.5s"/>`. Use seconds, never milliseconds; at most 5 s per pause on professional clones. Your clone has `support_pause: true`.
- Punctuation does the rest: commas give short breaks, full stops longer ones with a falling tone, "…" a hesitation.
- Put pauses where the meaning turns: after the hook question, before the reveal word ("Trust."), before the Bit of Sense, before the tease.
- Put the **target duration in the prompt** (e.g. "about 105 s; do not cut or rewrite script lines; do not speed up the voice").

### 2.4 Music and sound effects, chosen by us

- **Pick the exact tracks:** `search_audio_sounds` searches HeyGen's catalog for music and for sound effects (each SFX has a `peak_offset` for timing hits).
- **Name them by catalog name in the prompt** ("at 'accept' play \"Metallic clink\""). Video Agent **rejects audio attachments**: `files` takes images and video, and audio returns a 400, "does not support asset type 'audio'" (tested 2026-10-06). The catalog is the agent's own library.
- **Fallback:** if the agent places them badly, download the picks and mix them locally after export, timed to the exported captions.
- **Music:** one bed, low under the voice (about -20 dB under speech), ducked on every line, and silent from the Bit of Sense onwards (series rule).
- **Sound effects:** about one every 3–5 s on a visual change, never over a key word.
- **Licensing:** catalog items come from HeyGen's library. Confirm commercial-use terms for your plan before publishing. Never use trending songs in the master.

### 2.5 Hook and retention (pattern-based, no guarantees)

- **Frame 0 is the hook.** Strong visual, on-screen text of 3–7 words, and the voice starting within 0.3 s. No logo or greeting first.
- **Resolve the hook by second 3.** Today's line takes 5 s to reach "actually hai kya?". See the hook batch in each episode's `agent-vN/hooks.md`.
- **Pattern interrupt every 2–4 s:** a cut, a punch-in, a new graphic, or an SFX hit.
- **Re-hook around 40%**, e.g. before 1971. Optional script line, needs your OK.
- **Captions burned in:** word-by-word, highlight words in saffron, at most 2 lines, inside the safe area.
- **Payoff, then loop:** the last frame should flow into frame 0.
- **CTA:** a send or follow line, never "like and subscribe" up front.

### 2.6 Format and review

- `orientation: "portrait"`; ask for and export **1080×1920**, then check the file.
- Use **`mode: "chat"`**: the agent shows its storyboard and choices first, and we approve before it renders.
- Fix single scenes with `send_video_agent_message` + `editPlan` (after `get_video_scenes`), not a full re-render.
- Consistency across 101 episodes:
  - a **brand kit**: colours, fonts, logo; `create_brand_kit` imports from a website, otherwise set it up in the app;
  - one saved **style** (`styleId`) or our style paragraph;
  - the same avatar, voice and glossary.

### 2.7 Style and presenter

- **Play to HeyGen's strength:** loud poster collage with real photos (artefacts and everyday objects) as cream-bordered cutouts, sunbursts, halftone and radial pops.
  - The series default is that collage in BitSense colours. See the option C style block in each episode's prompt.
  - Precise vector choreography is a Remotion job; the agent only approximates it.
- **Mix three presenter modes** and tag every storyboard scene with one:
  - **[AVATAR]:** talking to camera, for direct address;
  - **[CUTOUT]:** a sticker of the presenter that moves inside the collage, with the voice continuing as voiceover;
  - **[GRAPHICS]:** collage only.
- **Pacing the modes:** open on the avatar and change mode at least every ~10 s, roughly 30/50/20.
- **Cutouts:**
  - Attach sticker PNGs (`pipeline/heygen/stickers.py`) as `files`.
  - Also ask the agent to use the background-removed avatar where it can, and to say so at the storyboard step if it can't.
- **Wardrobe:** the KENDU T-shirt is the user's own brand and stays visible. Never mirror a cutout, because that flips the lettering. Third-party logos are still out.

### 2.8 Talking cutouts (researched 2026-10-06)

The options board is `out/ep001/heygen/cutouts/talking-cutout-options.jpg` (gitignored). The eight options:
1. Talking sticker
2. Bobblehead time-traveller
3. Talk through the poster
4. Inside the object (phone, coin, TV)
5. Mirror chorus
6. Poster-print you
7. Two of you
8. Reaction bubble

**What HeyGen gives us (from the tool schemas):**
- **Transparent talking you:** `create_video_from_avatar` with `outputFormat: "webm"`. It can be driven by `audioUrl` or `audioAssetId`, so the lips follow an exact narration. This is proven here (A-roll v2: 33 credits for 96 s). One render feeds options 1, 3, 4, 5, 7 and 8. The shapes, borders, tints and motion are compositing.
- **Any image made to talk:** `create_video_from_image` lip-syncs any picture, which covers option 6 (a halftone poster of you) and a coin-portrait variant. `expressiveness: "high"` makes a photo avatar livelier (Avatar IV).
- **New outfits without a reshoot:** Look Packs (`list_look_templates` → `create_look_pack_looks`, 5 looks each).
  - Examples: "Studio Streamer", "Professor", "Sharp Black & White", "Stylish Business-Casual".
  - This fixes the KENDU T-shirt.
  - The catalog has no historical costumes, so option 2's bodies are collage art under the talking head.
- **Video Agent can't guarantee a moving, lip-synced cutout** (it said so on 2026-10-06). The reliable pipeline:
  1. Video Agent renders the video, with [CUTOUT] beats left as collage space or still stickers.
  2. Take its audio track.
  3. `create_video_from_avatar` (webm) from that audio, so the lips match the agent's narration exactly. About 30 credits per 100 s.
  4. Overlay the talking cutout in those beats in our studio (the V4 avatar compositing code).

### 2.9 Per-scene models and what they cost (measured 2026-10-06, Pro plan)

| Tool | What it's for | Credits |
|---|---|---|
| `create_speech` | Narration master (word timestamps give the scene cuts) | about 4 per 80 s |
| `create_video_from_avatar` / Studio `avatar_video` (Avatar V) | Lip-synced direct address, exact audio | about 20 per minute |
| `create_video_from_cinematic_avatar` (Seedance) | You inside a cinematic world, 4–15 s | **177 for one 7 s 1080p clip.** The help centre says a flat 60 (720p) or 150 (1080p) per clip. Use only for a hero shot: 720p, 15 s. |
| `text_to_video` / `image_to_video` / `reference_to_video` (heygen-video-1) | Real-photo and motion-graphic B-roll, 5–15 s | **2 for a 6 s 768p clip** (about 0.33 per second; 2k bills 3×, so about 1 per second) |
| Video Agent | All-in-one | about 40 per minute standard, 120 per minute Seedance mode |

**Pilot result (01-hook, video `653c8b35`):**
- About 8 minutes to render; 1080×1920, 24 fps, 7.04 s, with AAC audio.
- **With an audio reference, Seedance lip-syncs and speaks in that voice.** The clip's speech timing tracks the reference chunk (envelope correlation 0.47, same speech/silence pattern) and the voice matches it (F0 176 vs 174 Hz).
- Like the avatar look, KENDU is legible. The illustrative note was followed from the image reference: rosette, no portrait.
- The props carry invented Devanagari snack brands, which are fictional, not real logos.
- In Studio, mute the clip and lay the exact narration chunk on it.

**Studio stitch quirks (measured 2026-10-06):**
- **A `video` scene with no voiceover lasts exactly 2.0 s, whatever the clip's length.** This happened even with HeyGen's own avatar MP4s. Always give a scene its narration (`audio_asset_id`). For a pre-rendered talking clip, use the same narration chunk with `playback: {mode: "fit_to_scene", mute: true}`, so the length and lip-sync both hold.
- **Scene audio:**
  - `fit_to_scene` re-times the clip to the narration.
  - `freeze` on a clip *longer* than its narration plays only the clip's first N seconds.
  - Clip audio stays in the mix at `playback.volume`. heygen-video-1 clips carry generated ambience at -35 to -10 LUFS; set each one about 16 dB under the voice.
- **Captions (`style: "default"`) are speech recognition:**
  - tiny bottom-edge text;
  - Hindi words come out in **Devanagari** ("ये ₹500 का note?");
  - nothing for a scene whose speech lives only in the clip.
  - For series captions use `pipeline/heygen/stitch-captions.py`: Roman-Hinglish SRT from the create_speech word timings, re-anchored per scene by audio correlation.
- **Cost:** 1 credit for an 18-scene, 84 s stitch; the clips and avatars are paid separately.
- **The avatar look `e8aa0e64` rejects `motion_prompt`** ("needs a digital twin in the group"). The 400 comes at validation, with no charge.
- **Avatar V with a background image and `removeBackground`** crops the 3:4 photo to cover 9:16, so the face and KENDU fill the frame and the background shows only at the edges.

**Rule: check the cost of a model before its first call.** `get_current_user` before and after gives the exact charge.

## 3. Per-episode workflow

**Claude** (from the episode page, house rules apply, facts checked):
1. Script, with `<break/>` tags.
2. Hook batch (6, three layers each).
3. Storyboard table (scene, visual, on-screen text, SFX).
4. Glossary additions.
5. Music and SFX picks from HeyGen's catalog.
6. The Video Agent prompt.

Then the approvals, in order:
1. **Voice test (approval):** Claude runs `create_speech` (one call) on the full script, and you listen.
   - `create_speech` has no glossary parameter, so Claude applies the glossary respellings to the text first. That's exactly what the glossary does.
   - Video Agent has no engine parameter: it uses the voice's **saved default engine**. If the ElevenLabs test sounds better, set it as the default for your voice in the HeyGen app before approving the render.
2. **Generate (approval):** Claude starts a Video Agent session (chat mode) with avatar, voice, glossary, brand kit, style and files, and shares the link. Claude brings you the agent's storyboard questions.
3. **Review:** you watch the draft in HeyGen. Claude applies scene edits.
4. **QA (Claude, after you export):**
   - duration;
   - Bit of Sense ≤ 88 s;
   - captions match the script;
   - pauses where marked;
   - loudness (-14 LUFS target);
   - 1080×1920;
   - no real banknote, no brand logos, disclaimer on the end card.
5. **You approve and publish.** Claude never uploads.

Credits: an avatar render cost about 30 credits per 100 s on Pro. Claude checks the balance before and after every paid call and logs it in `logs/costs.csv`.
