---
name: heygen-playbook
description: Ishan's HeyGen playbook - Claude writes, HeyGen produces - with the cost traps, voice and pronunciation fixes, Studio quirks and BitSense learnings. Use before ANY paid HeyGen call (avatar video, Video Agent, cinematic avatar, text/image-to-video, create_speech, lip-sync), when planning a HeyGen episode or reel, choosing a HeyGen model, fixing a bad voiceover or Hinglish pronunciation, or compositing a HeyGen avatar cutout.
---

# HeyGen playbook

Sources (copied into `references/` unchanged): `HEYGEN-PLAYBOOK.md`, `BITSENSE-LEARNINGS.md`, `MOTION-SYSTEM.md` from Exploring-To-See/Bitsense (branch claude/content-creation-skills-1txz28). Read the playbook in full before planning; read the learnings before building.

**This skill never authorises spending.** Paid calls follow `gated-production`: approval first, balance check before and after, one ledger line per call.

## Cost traps (read first)

| Trap | Rule |
|---|---|
| `create_video_from_cinematic_avatar` (Seedance) cost **177 premium credits for one 7 s 1080p clip** | Avoid. The user rejected it ("looks very fake"). If ever used: 720p, 15 s (flat 60/150 per clip per the help centre) |
| A new model's price is unknown | `get_current_user` before and after the first call; never submit a new model blind on a budget |
| Full re-renders to fix one scene | Fix scenes with `send_video_agent_message` + `editPlan` after `get_video_scenes` |
| Many separate avatar renders | Join only the presenter lines (0.5 s pads) into one audio file; one transparent render serves every beat via offsets (27 s cost 10 credits) |
| Studio `video` scene with no voiceover | Lasts exactly 2.0 s whatever the clip length; always give it narration (`fit_to_scene`, `mute: true`) |
| Rendering before hearing the voice | Always `create_speech` on the full script first (~4 credits per 80 s): duration and word timestamps before any video credits |

Measured prices (Pro plan, 2026-10-06): `create_speech` ~4 per 80 s · Avatar V ~20/min (~30 per 100 s) · heygen-video-1 ~0.33/s at 768p (2k bills 3×) · Video Agent ~40/min (120/min Seedance mode) · Studio stitch ~1 per 84 s.

## Voice and pronunciation

- Instant clones on the default Orca engine sound bad and read ~190 wpm. Switch the voice's default engine to ElevenLabs (multilingual v2 / v3 / v4) in the HeyGen app; Video Agent has no engine parameter.
- Speed 0.85–0.9× for clones; preset Aaditya K on eleven_v4 at 1.2× ran 82.7 s for 224 words.
- **Brand glossary** maps Hindi words in Roman script to Devanagari (hai → है, kya → क्या, mein → में). Use phrases for words that are also English ("karte the" → करते थे). "ki" is both की and कि: use a phrase for the conjunction. `create_speech` now takes a glossary: pass `brandGlossaryId`. Its word timestamps keep the original Roman spelling, so captions stay as written while the pronunciation is fixed. The producer saw this schema on 9 Nov 2026 (Brahmand team); confirm it on the first call. Its text is capped at **5,000 characters**, so long narration needs several calls.
- Pauses: only `<break time="0.5s"/>` (seconds). On eleven_v4 they overshoot (0.4 s → ~1.4 s); prefer punctuation, or trim silences found with ffmpeg `silencedetect`.
- After any TTS: per-line pitch check; re-voice lines more than 4 semitones off their neighbours. Keep ambience or room tone under every beat (never digital silence).

## Video Agent

- `mode: "chat"` (storyboard first, approve before render), `orientation: "portrait"`, ask for 1080×1920 and check the file.
- Video Agent **rejects audio attachments** (400). Name music and SFX by catalog name from `search_audio_sounds`; images (sticker PNGs) attach fine.
- Put the target duration in the prompt and "do not cut or rewrite script lines; do not speed up the voice". The agent adds ~1.2 s between scenes: budget narration ~8% short.
- Its `video_url` has no burned captions; the SRT is in `subtitle_url` (phrase-level; spread cues over words by character count).

## Avatars and cutouts

- Transparent talking presenter: `create_video_from_avatar` with `outputFormat: "webm"` (VP9 alpha), driven by the exact narration audio. To grab a frame keep alpha: `-c:v libvpx-vp9` before `-i`.
- Photo avatars reject `motionPrompt` unless the group has a digital twin.
- Never mirror a cutout (flips wardrobe lettering). Never crop the head inside a framed shape; zoom the picture out inside the frame.
- Look Packs give new outfits of the same avatar.
- Clips: "only hands, no faces" for AI people; "no text" is not enough, name plain surfaces instead.

## Connectors

- **HeyGen MCP** (`https://mcp.heygen.com/mcp/v1/`, custom connector): your avatars, voices, Video Agent, catalog. The only one that can put your face in.
- **HyperFrames by HeyGen**: hosted motion-graphics projects. `compose`/`render_video` are rejected from Claude Code; use the local HyperFrames skills (video-kit) instead.
- Downloads from the cloud sandbox need `files2.heygen.ai` and `resource2.heygen.ai` on the network allowlist.

## Per-episode deliverables (Claude writes, HeyGen produces)

1. Script with `<break/>` tags · 2. Hook batch (6, three layers each) · 3. Storyboard table (scene, visual, on-screen text, SFX, presenter mode [AVATAR]/[CUTOUT]/[GRAPHICS]) · 4. Glossary additions · 5. Music and SFX picks from the catalog · 6. The Video Agent prompt.
Then gates: voice test → generate (chat mode) → review → QA (duration, captions match script, pauses, −14 LUFS, 1080×1920, no real banknotes or third-party logos, disclaimer) → owner publishes. Claude never uploads.
