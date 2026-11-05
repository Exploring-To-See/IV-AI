import React from "react";
import { AbsoluteFill, Freeze, Img, OffthreadVideo, Sequence, interpolate, spring } from "remotion";
import { BARLOW, INTER, POPPINS } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { At, clamp, easeOut, useEpisode } from "./context";
import { HookTitle } from "./Hud";
import { FPS, f } from "./spec";
import { StillAt } from "./Stills";
import { fitStyle } from "./Cutout";

// End screen, in the episode's own visual language (user, 2026-10-10: "the vibe and style should match the
// video"). The last shot keeps running: `media.endBg` is a HeyGen continuation of the tease's footage. It folds
// into a tilted photo card (the same move as the ₹500 card at the start) over a blurred copy of itself:
// - TOMORROW · EP chips top-left (the era-chip style);
// - tomorrow's title in the frame-0 headline treatment (Barlow Condensed italic, cream and saffron, hard navy
//   shadow, saffron underline);
// - the presenter as the cream-outlined sticker, carried straight on from the tease beat, saying the follow line;
// - + FOLLOW, the save line, the wordmark (its only appearance), the tagline and the disclaimer down the left.
// The last LOOP frames punch back into the frame-0 shot with the title headline, so the replay is seamless.
export const LOOP = 10;

const FOLD = 10; // frames for the card fold
const CROP_Y = 250, CROP_H = 560; // the chalk drawing band of the shot (1080-wide frame coords)
const CARD = { x: 150, y: 632, rot: -4, s: 0.76 };

const BgFold: React.FC<{ fr: number }> = ({ fr }) => {
  const { spec, media } = useEpisode();
  const { art } = useEpisode();
  const bg = spec.media.endBg;
  const k = interpolate(fr, [0, FOLD], [0, 1], { ...clamp, easing: easeOut });
  const m = (a: number, b: number) => a + (b - a) * k;
  const Drawn = spec.end.art ? art[spec.end.art] : undefined;
  if (!bg && !Drawn) return <AbsoluteFill style={{ background: V4.navy }} />;
  // the folded background: the HeyGen continuation clip, or (stills-driven episodes) the last drawn scene
  const shot = (style?: React.CSSProperties) =>
    bg ? (
      <OffthreadVideo src={media(bg.clip)} trimBefore={bg.fromS ? f(bg.fromS) : undefined} muted style={{ width: 1080, height: 1920, objectFit: "cover", ...style }} />
    ) : (
      <div style={{ width: 1080, height: 1920, overflow: "hidden", ...style }}>{Drawn && <Drawn />}</div>
    );
  return (
    <AbsoluteFill>
      {shot({ position: "absolute", transform: `scale(${m(1, 1.25)})`, filter: `blur(${24 * k}px) brightness(${1 - 0.5 * k})` })}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(11,20,38,${0.55 * k}) 0%, rgba(11,20,38,${0.15 * k}) 30%, rgba(11,20,38,${0.25 * k}) 55%, rgba(11,20,38,${0.8 * k}) 100%)` }} />
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: 1080, height: CROP_H, overflow: "hidden", transformOrigin: "0 0",
          transform: `translate(${m(0, CARD.x)}px, ${m(CROP_Y, CARD.y)}px) rotate(${m(0, CARD.rot)}deg) scale(${m(1, CARD.s)})`,
          outline: `${14 * k}px solid ${V4.cream}`, boxShadow: `${18 * k}px ${22 * k}px 0 ${V4.navy}`, borderRadius: 6 * k,
        }}
      >
        <div style={{ position: "absolute", left: 0, top: -CROP_Y }}>{shot({ filter: `brightness(${1 + 0.25 * k}) contrast(${1 + 0.12 * k})` })}</div>
      </div>
    </AbsoluteFill>
  );
};

const Chip: React.FC<{ text: string; k: number; saffron?: boolean }> = ({ text, k, saffron }) => (
  <div
    style={{
      clipPath: `inset(0 ${100 - k * 100}% 0 0)`, background: saffron ? V4.saffron : V4.cream, color: V4.navy, borderRadius: 8,
      padding: "4px 20px 2px 14px", fontFamily: BARLOW, fontWeight: 800, fontSize: 50, letterSpacing: 5, boxShadow: `6px 7px 0 ${V4.navy}`,
      display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap",
    }}
  >
    <span style={{ width: 14, height: 14, borderRadius: 7, background: saffron ? V4.navy : V4.saffron, display: "inline-block" }} />
    {text}
  </div>
);

const Chips: React.FC<{ fr: number }> = ({ fr }) => {
  const { spec } = useEpisode();
  const k1 = interpolate(fr, [4, 12], [0, 1], { ...clamp, easing: easeOut });
  const k2 = interpolate(fr, [8, 16], [0, 1], { ...clamp, easing: easeOut });
  return (
    <div style={{ position: "absolute", left: 60, top: 274, display: "flex", gap: 16 }}>
      <Chip text="TOMORROW" k={k1} saffron />
      <Chip text={`PART ${spec.next.n}/${spec.of}`} k={k2} />
    </div>
  );
};

/** Tomorrow's title, in the frame-0 headline treatment, slammed in like the episode's impact words. */
const Title: React.FC<{ fr: number }> = ({ fr }) => {
  const { spec } = useEpisode();
  const words = spec.next.title.toUpperCase().split(" ");
  const cut = Math.max(1, Math.round(words.length * 0.5));
  const lines = [words.slice(0, cut), words.slice(cut)];
  const at = 8;
  const s = interpolate(fr, [at, at + 6], [1.7, 1], { ...clamp, easing: easeOut });
  const blur = interpolate(fr, [at, at + 6], [8, 0], clamp);
  const o = interpolate(fr, [at, at + 2], [0, 1], clamp);
  const bar = interpolate(fr, [at + 6, at + 14], [0, 1], { ...clamp, easing: easeOut });
  return (
    <div
      style={{
        position: "absolute", left: 60, top: 340, transformOrigin: "0 0", transform: `rotate(-3deg) scale(${s})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined, opacity: o,
        fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic", fontSize: 138, lineHeight: 0.92, letterSpacing: 1, whiteSpace: "nowrap",
        textShadow: `9px 11px 0 ${V4.navy}, 0 0 40px rgba(11,20,38,0.55)`,
      }}
    >
      {lines.map((ln, li) => (
        <div key={li}>
          {ln.map((w, wi) => (
            <span key={wi} style={{ color: li === 1 && wi === ln.length - 1 ? V4.saffron : V4.cream, marginRight: wi < ln.length - 1 ? "0.22em" : 0 }}>
              {w}
            </span>
          ))}
        </div>
      ))}
      <div style={{ height: 14, width: 420, marginTop: 10, borderRadius: 7, background: V4.saffron, transform: `scaleX(${bar})`, transformOrigin: "0 50%", boxShadow: `6px 7px 0 ${V4.navy}` }} />
    </div>
  );
};

const stickerFilter = `drop-shadow(8px 0 0 ${V4.cream}) drop-shadow(-8px 0 0 ${V4.cream}) drop-shadow(0 8px 0 ${V4.cream}) drop-shadow(0 -8px 0 ${V4.cream}) drop-shadow(14px 16px 0 ${V4.navy})`;

/** The presenter sticker, talking (the lip-synced cutout of the whole narration), carried on from the tease beat. */
const Presenter: React.FC<{ fr: number }> = ({ fr }) => {
  const { spec, media } = useEpisode();
  const st = spec.end.still;
  if (st) {
    // stills-driven episodes: the presenter still, springing in with a gentle bob
    const k = spring({ frame: fr - 2, fps: FPS, config: { damping: 13, stiffness: 190, mass: 0.7 } });
    return (
      <Img
        src={media(`${spec.media.stillsDir ?? "avatars"}/${st.id}.png`)}
        style={{ position: "absolute", left: st.x, top: st.y + (1 - k) * 120 + Math.sin(fr / 11) * 4, width: st.w, transformOrigin: "50% 90%", transform: `rotate(${(st.rot ?? 0) + (1 - k) * 6}deg) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.8) }}
      />
    );
  }
  const p = spec.end.presenter ?? { from: { x: 845, y: 1150, s: 0.52 }, to: { x: 845, y: 1150, s: 0.52 } };
  const k = spring({ frame: fr - 2, fps: FPS, config: { damping: 14, stiffness: 150, mass: 0.8 } });
  const x = p.from.x + (p.to.x - p.from.x) * k;
  const y = p.from.y + (p.to.y - p.from.y) * k + Math.sin(fr / 11) * 4;
  const s = p.from.s + (p.to.s - p.from.s) * k;
  return (
    <div style={{ position: "absolute", inset: 0, filter: stickerFilter }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) scale(${s}) translate(-520px, -640px)` }}>
        <div style={{ position: "absolute", inset: 0, clipPath: "ellipse(600px 990px at 520px 700px)" }}>
          <OffthreadVideo src={media(spec.media.cutout)} trimBefore={f(spec.endAt)} muted transparent style={{ width: 1080, height: 1920, ...fitStyle(spec.media.cutoutFit) }} />
        </div>
      </div>
    </div>
  );
};

/** + FOLLOW (the episode's follow pill), the save line, then the wordmark lockup and the disclaimer. */
const Stack: React.FC<{ fr: number }> = ({ fr }) => {
  const { spec, r, words } = useEpisode();
  const fw = words.findIndex((w) => /^follow/i.test(w.w));
  const rel = (t: number) => f(t) - f(spec.endAt);
  const pressAt = fw >= 0 ? rel(r({ we: fw + 2 })) : 14;
  const markAt = fw >= 0 ? rel(r({ w: Math.min(words.length - 1, fw + 4) })) : 36; // "everyone"
  const fk = spring({ frame: fr - 6, fps: FPS, config: { damping: 9, stiffness: 300, mass: 0.55 } });
  const press = interpolate(fr, [pressAt, pressAt + 3, pressAt + 7], [1, 0.9, 1], clamp);
  const sv = interpolate(fr, [pressAt + 4, pressAt + 12], [0, 1], clamp);
  const mk = spring({ frame: fr - markAt, fps: FPS, config: { damping: 12, stiffness: 240, mass: 0.6 } });
  const dz = interpolate(fr, [12, 22], [0, 0.72], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 1112, transformOrigin: "0 50%", transform: `scale(${(0.5 + 0.5 * fk) * press}) rotate(${(1 - fk) * -10}deg)`, opacity: Math.min(1, fk * 1.8) }}>
        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: 14, background: V4.saffron, color: V4.navy, borderRadius: 60, padding: "14px 40px 10px 30px",
            fontFamily: BARLOW, fontWeight: 800, fontSize: 80, letterSpacing: 3, boxShadow: `10px 12px 0 ${V4.navy}`, border: `6px solid ${V4.cream}`, whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontSize: 86, lineHeight: 0.8 }}>+</span> {spec.end.cta}
        </div>
      </div>
      <div style={{ position: "absolute", left: 66, top: 1240, fontFamily: BARLOW, fontWeight: 700, fontSize: 34, letterSpacing: 0.5, color: V4.cream, opacity: sv, textShadow: `3px 4px 0 ${V4.navy}`, whiteSpace: "nowrap" }}>
        {spec.end.save}
      </div>
      <div style={{ position: "absolute", left: 60, top: 1304, opacity: Math.min(1, mk * 1.6), transform: `translateY(${(1 - mk) * 24}px)` }}>
        <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 84, letterSpacing: -3, lineHeight: 1, color: V4.cream, textShadow: `7px 8px 0 ${V4.navy}`, whiteSpace: "nowrap" }}>
          <span style={{ color: V4.saffron }}>IV-AI</span> BRAHMAND
        </div>
        <div style={{ marginTop: 6, fontFamily: INTER, fontWeight: 600, fontSize: 28, color: V4.cream, textShadow: `2px 3px 0 ${V4.navy}`, whiteSpace: "nowrap" }}>{spec.end.tagline}</div>
      </div>
      <div style={{ position: "absolute", left: 64, top: 1444, fontFamily: INTER, fontWeight: 500, fontSize: spec.end.still ? 28 : 22 /* textcheck-ok: Ep 1 keeps its shipped 22 px; stills-driven end cards (Ep 2 on) use 28 */, color: V4.cream, opacity: dz, whiteSpace: "nowrap" }}>{spec.end.disclaimer}</div>
    </>
  );
};

export const EndScreen: React.FC = () => {
  const { spec, media, art } = useEpisode();
  const Frame0 = spec.frame0.art ? art[spec.frame0.art] : undefined;
  return (
    <At from={spec.endAt} to={spec.endAt + spec.endS} name="end screen">
      {(fr, len) => {
        const loopAt = len - LOOP;
        const lk = interpolate(fr, [loopAt, len], [0, 1], { ...clamp, easing: (x) => x * x });
        const shot = interpolate(fr, [loopAt, len - 2], [0, 1], clamp);
        return (
          <AbsoluteFill>
            {/* no fade-in: frame 0 of the end card is the tease shot's last frame, so the hand-off is seamless */}
            <AbsoluteFill style={{ transform: `scale(${1 + 0.35 * lk})`, filter: lk > 0.02 ? `blur(${16 * lk}px)` : undefined }}>
              <BgFold fr={fr} />
              <Chips fr={fr} />
              <Title fr={fr} />
              <Presenter fr={fr} />
              <Stack fr={fr} />
            </AbsoluteFill>
            <AbsoluteFill style={{ opacity: shot, transform: `scale(${1.22 - 0.2 * shot})`, filter: `blur(${10 * (1 - shot)}px)` }}>
              {/* plays into the exact source frame that frame 0 shows */}
              <Sequence from={loopAt} name="loop into frame 0">
                {Frame0 ? (
                  <Freeze frame={f(spec.frame0.t)}>
                    <Frame0 />
                    <StillAt t={spec.frame0.t} />
                  </Freeze>
                ) : (
                  <OffthreadVideo src={media(`${spec.frame0.clip}.mp4`)} trimBefore={Math.max(0, f(spec.frame0.t) - LOOP)} muted style={{ width: 1080, height: 1920, objectFit: "cover" }} />
                )}
              </Sequence>
            </AbsoluteFill>
            {fr >= len - 5 && <HookTitle k={0} enter={interpolate(fr, [len - 5, len - 1], [0, 1], { ...clamp, easing: easeOut })} />}
          </AbsoluteFill>
        );
      }}
    </At>
  );
};
