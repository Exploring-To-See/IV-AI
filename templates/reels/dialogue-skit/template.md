# Dialogue skit (reel template)

A 30–50 s deadpan two-character comedy skit in shot/reverse-shot with top-centre captions. Built from **instagram.com/reel/DePGWqgThxq** (Can We Build This?, @canwebuildthis, 2026-10-08, 48.7 s, 1080×1920, 30 fps), whose content template you asked to learn.

- Composition: `index.html` (HyperFrames, 1080×1920, 30 fps, 35.3 s with the default script)
- Preview: `preview-540x960.mp4` (placeholder characters, no audio)
- Reference: `reference/contact-sheet-1fps.jpg`, `reference/transcript-timed.txt`
- Default script is an original skit about making BitSense with Claude (it uses real house rules: no Bitcoin before Ep 71, the ₹ glyph needing the right font subset).

## Analysis of the creator's template

**Format.** A recurring series: a human developer (stylised 3D character with glasses and a yellow hoodie) and "Claude" (a small orange blobby 3D mascot) talk at a desk at night. The joke is the reversal of who did the work: the human only said "no" 61 times, and that is the job. Caption on the post: a one-line moral plus a question to drive comments ("what's the pettiest thing you've made your AI redo?").

**Cut list** (19 cuts, average shot 2.4 s): `3.30 5.00 7.33 11.53 12.87 15.07 16.97 18.77 20.00 21.83 23.70 27.63 28.90 32.00 33.90 38.47 40.33 41.73 43.93`. Almost every cut is on a change of speaker (close-up A ↔ close-up B). A wide two-shot appears 4 times (12.9, 14, 28, 44–48 s) as a reaction beat or the punchline setting.

**Beat structure.**

| Part | Time | What happens |
|---|---|---|
| Setup | 0–4 | A reports good news ("the client said it's great"); B is delighted |
| Reversal | 5–14 | A: "I didn't build it, you did." B lists what A actually did, each line shorter |
| Escalation | 15–27 | Specific numbers ("61 times"), B admits its own flaw ("I say 'you're absolutely right'") |
| Moral | 28–37 | A tiny absurd example ("you said no at 1 AM to a blue") → the thesis line "Knowing that is the job." |
| Button | 38–48 | False ending ("Okay, it's good." "It's great!") then the snap-back: A finds a new 2-pixel flaw at 1 AM; wide shot, silence, end |

**Hook formula.** *Familiar situation + role reversal in the first 6 s*: the first line is something every viewer has heard ("the client said it's great"), the second line flips who gets credit. The niche identity (Claude / vibe coding) is in the first word. The ending is a callback ("1 AM") that also loops into the opening's mood.

**Text and caption style.** One caption per spoken line, shown whole (not word by word) at the top centre (about 12% from the top), Inter-like sans semibold about 40 px at 1080 wide, white, max 2 lines, no box, a soft shadow. A leading "…" marks hesitation. Captions sit over the dark background above the characters' heads, never over faces.

**Motion.** Mostly locked-off shots with subtle camera drift; characters do the acting (blinks, head tilts, the blob's eyes squash). Hard cuts. A slow push-in on the "knowing that is the job" line. No graphics, no transitions, no zooms or SFX hits: it plays like a short film.

**Audio structure.** Two character voices, dry and close, alternating with 0.4–0.8 s gaps; no music bed, or one far below the voices (integrated −14.7 LUFS, LRA 5.9 LU). The last 1.1 s is silence on the wide shot: the deadpan beat.

## How to fill it in

1. **Write the script** in the `script` variable, one line per `|`, each starting with `A:` or `B:`. Tags: `[wide]` for the two-shot, `[push]` for the punch-in, `[2.5s]` to force a line's length. Shape: setup (1–2 lines), reversal, 3–5 escalating short lines with a number, a thesis line, a false ending, and a snap-back button.
2. **Set the timing.** Lines are timed from word count (`wordsPerSecond`, default 2.6) plus `gap`. Once voiced, use `[x.xs]` tags to match the real takes, then set the root `data-duration` to the total. The composition writes its computed total to `#root[data-computed-duration]`, so check it in the preview.
3. **Characters.** Supply `closeA`, `closeB` and `wide` (stills or short clips rendered from your character, an avatar, or real footage). For HeyGen avatars follow `heygen-playbook`: one transparent render of all the presenter's lines serves every beat. Never generate or render paid assets without approval (`gated-production`).
4. **Voices.** Two distinct voices, dry and close. Add them as `<audio id="voA">`/`<audio id="voB">` (or one mixed `vo.mp3`), and keep the final 1–1.5 s silent.
5. **Preview and render**: `npx hyperframes@0.8.150 snapshot --at 1,5,15,30`, then `render` (set `DO_NOT_TRACK=1`).

## Variables

`script`, `nameA`, `nameB`, `closeA`, `closeB`, `wide`, `wordsPerSecond`, `gap`, `endHold`, `captionColor`, `night`, `accentA`, `accentB`.
