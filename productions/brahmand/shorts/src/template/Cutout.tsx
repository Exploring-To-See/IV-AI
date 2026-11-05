import React from "react";
import { Img, OffthreadVideo, Sequence, interpolate, random, spring, useCurrentFrame } from "remotion";
import { BARLOW } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { clamp, useEpisode } from "./context";
import { CutSpec, FPS, f } from "./spec";

// The presenter: a HeyGen Avatar V transparent webm, lip-synced to the narration it covers. Every beat picks
// a different FRAME so the presence never repeats (template rule): a die-cut sticker bust, a circle bubble,
// a gold coin, a magnifier lens, a facecam box, a BREAKING news box, a phone screen. Optional `point`
// draws an arrow from the presenter to a target; `shake` rattles the frame.
// Source framing: face centre ≈ (520, 640), head top ≈ 240, chin ≈ 1000, KENDU ≈ y 1430–1580.
// Rule (T1): screen chin = y + 360·s stays at or above ~1190 so the caption band never crosses the face.
export const ANCHOR: [number, number] = [520, 640];
/** A cutout framed differently from Ep 1's is moved onto Ep 1's framing (spec.media.cutoutFit). */
export const fitStyle = (fit?: { x: number; y: number; s: number }): React.CSSProperties =>
  fit ? { transformOrigin: "0 0", transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.s})` } : {};

type Frame = NonNullable<CutSpec["frame"]>;
const SHAPE: Record<Frame, string> = {
  bust: "ellipse(600px 990px at 520px 700px)",
  circle: "circle(320px at 520px 650px)",
  coin: "circle(320px at 520px 650px)",
  lens: "circle(300px at 520px 640px)",
  facecam: "inset(250px 150px 640px 150px round 70px)",
  news: "inset(230px 110px 720px 110px round 28px)",
  phone: "inset(170px 230px 520px 230px round 96px)",
};
/** Head box in the source (alpha-measured): hair top ≈ 240, chin ≈ 930, hair x 256–842, so its centre is
 * about (549, 620) and its radius about 400 px. Framed shapes are smaller than that, so inside each frame
 * the picture zooms out by `z` around the head and lands at `c`: the whole head (plus the neck) always
 * fits with a margin. Never crop the crown or the chin (user, 2026-10-09). */
const HEAD: [number, number] = [549, 620];
const INNER: Partial<Record<Frame, { z: number; c: [number, number] }>> = {
  circle: { z: 0.77, c: [520, 650] },
  coin: { z: 0.7, c: [520, 662] },
  lens: { z: 0.68, c: [520, 655] },
  facecam: { z: 0.86, c: [540, 660] },
  news: { z: 0.86, c: [540, 650] },
  phone: { z: 0.8, c: [540, 640] },
};
const FILL: Partial<Record<Frame, string>> = {
  circle: V4.saffron,
  coin: `radial-gradient(circle at 45% 40%, #F5D77A, ${V4.gold} 60%, #8A6A14)`,
  lens: "radial-gradient(circle at 45% 40%, #F7F4EC, #DCE6EE)",
  facecam: "#16223A",
  news: "#16223A",
  phone: "radial-gradient(circle at 50% 30%, #1E3A5F, #0B1426)",
};

const stickerFilter = (glow: number) =>
  [
    `drop-shadow(8px 0 0 ${V4.cream})`, `drop-shadow(-8px 0 0 ${V4.cream})`, `drop-shadow(0 8px 0 ${V4.cream})`, `drop-shadow(0 -8px 0 ${V4.cream})`,
    `drop-shadow(14px 16px 0 ${V4.navy})`,
    glow > 0.01 ? `drop-shadow(0 0 ${60 * glow}px rgba(255,181,71,${0.85 * glow}))` : "",
  ].join(" ");

/** Frame chrome drawn in SOURCE pixels (it scales and rotates with the presenter). */
const Chrome: React.FC<{ frame: Frame; label?: string; fr: number }> = ({ frame, label, fr }) => {
  if (frame === "coin")
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={520} cy={650} r={330} fill="none" stroke="#8A6A14" strokeWidth={34} />
        <circle cx={520} cy={650} r={330} fill="none" stroke="#F5D77A" strokeWidth={14} strokeDasharray="10 14" />
        <circle cx={520} cy={650} r={296} fill="none" stroke="rgba(255,240,200,0.55)" strokeWidth={6} />
      </svg>
    );
  if (frame === "lens")
    // a real magnifying glass: bevelled brass rim, glass tint and glint, brass ferrule and a turned wooden
    // handle held at 45° down-right (all in source px around the glass centre 520, 640)
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="lensBrass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FBE7A1" />
            <stop offset="0.45" stopColor="#D4A93A" />
            <stop offset="1" stopColor="#7A5714" />
          </linearGradient>
          <linearGradient id="lensWood" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#C78A4E" />
            <stop offset="0.45" stopColor="#8E5428" />
            <stop offset="1" stopColor="#552E12" />
          </linearGradient>
          <radialGradient id="lensGlass" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.72" stopColor="rgba(255,255,255,0)" />
            <stop offset="1" stopColor="rgba(30,52,88,0.32)" />
          </radialGradient>
        </defs>
        <g transform="translate(520 640) rotate(-45)">
          <rect x={-30} y={312} width={60} height={64} rx={8} fill="url(#lensBrass)" />
          <rect x={-40} y={370} width={80} height={22} rx={10} fill="#8A6418" />
          <rect x={-42} y={388} width={84} height={300} rx={42} fill="url(#lensWood)" stroke="#F3D58A" strokeWidth={4} />
          <rect x={-24} y={404} width={11} height={262} rx={6} fill="rgba(255,236,200,0.22)" />
          <rect x={-40} y={672} width={80} height={22} rx={10} fill="url(#lensBrass)" />
          <circle cx={0} cy={700} r={22} fill="url(#lensBrass)" />
        </g>
        <circle cx={520} cy={640} r={300} fill="url(#lensGlass)" />
        <path d="M 312 512 A 250 250 0 0 1 470 392" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={16} strokeLinecap="round" />
        <circle cx={352} cy={470} r={10} fill="rgba(255,255,255,0.75)" />
        <circle cx={520} cy={640} r={318} fill="none" stroke="url(#lensBrass)" strokeWidth={36} />
        <circle cx={520} cy={640} r={301} fill="none" stroke="#5C430E" strokeWidth={5} />
        <circle cx={520} cy={640} r={335} fill="none" stroke="rgba(255,241,184,0.7)" strokeWidth={3} />
      </svg>
    );
  if (frame === "circle")
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={520} cy={650} r={328} fill="none" stroke={V4.cream} strokeWidth={18} />
      </svg>
    );
  if (frame === "facecam")
    return (
      <div style={{ position: "absolute", left: 150, top: 250, width: 780, height: 1030, borderRadius: 70, border: `18px solid ${V4.saffron}`, boxSizing: "border-box" }}>
        {label && (
          <div style={{ position: "absolute", left: 40, bottom: -40, background: V4.saffron, color: V4.navy, borderRadius: 16, padding: "6px 26px 2px", fontFamily: BARLOW, fontWeight: 800, fontSize: 76, letterSpacing: 4 }}>
            {label}
          </div>
        )}
      </div>
    );
  if (frame === "news") {
    const dot = Math.floor(fr / 12) % 2 === 0 ? 1 : 0.35;
    return (
      <div style={{ position: "absolute", left: 110, top: 230, width: 860, height: 970, borderRadius: 28, border: `14px solid ${V4.cream}`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: -14, top: -96, display: "flex", alignItems: "center", gap: 16, background: V4.brick, color: V4.cream, borderRadius: 14, padding: "8px 28px 4px", fontFamily: BARLOW, fontWeight: 800, fontSize: 84, letterSpacing: 5 }}>
          <span style={{ width: 26, height: 26, borderRadius: 13, background: V4.cream, opacity: dot, display: "inline-block" }} />
          {label ?? "BREAKING"}
        </div>
      </div>
    );
  }
  if (frame === "phone")
    return (
      <div style={{ position: "absolute", left: 230, top: 170, width: 620, height: 1230, borderRadius: 96, border: `30px solid #0E0E12`, boxSizing: "border-box", boxShadow: "0 0 0 8px #3A3A44, 0 0 90px rgba(46,196,182,0.45)" }}>
        <div style={{ position: "absolute", left: "50%", top: 24, width: 170, height: 44, marginLeft: -85, borderRadius: 22, background: "#0E0E12" }} />
      </div>
    );
  return null;
};

type P = { t: number; x: number; y: number; s: number; rot: number; o: number };
/** Spring from key to key, so moves feel physical rather than linear. */
const poseAt = (keys: P[], tS: number, fr: number): P => {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1].t <= tS) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const span = Math.max(1, f(b.t) - f(a.t));
  const k = b === a ? 1 : spring({ frame: fr - f(a.t), fps: FPS, durationInFrames: span, config: { damping: 14, stiffness: 160, mass: 0.7 } });
  const m = (p: number, q: number) => p + (q - p) * k;
  return { t: tS, x: m(a.x, b.x), y: m(a.y, b.y), s: m(a.s, b.s), rot: m(a.rot, b.rot), o: Math.min(1, Math.max(0, m(a.o, b.o))) };
};

/** A drawn-on curved arrow from just above the presenter's head to a target (the "pointing" beat). */
const Pointer: React.FC<{ from: [number, number]; to: [number, number]; k: number; out: number }> = ({ from, to, k, out }) => {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const cx = (x1 + x2) / 2 + (y1 - y2) * 0.35;
  const cy = (y1 + y2) / 2 - Math.abs(x1 - x2) * 0.15;
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const hx = (a: number) => x2 - 46 * Math.cos(ang + a);
  const hy = (a: number) => y2 - 46 * Math.sin(ang + a);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: out }}>
      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={V4.saffron} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k}
        style={{ filter: "drop-shadow(5px 6px 0 rgba(11,20,38,0.85))" }} />
      {k > 0.97 && (
        <path d={`M ${hx(0.5)} ${hy(0.5)} L ${x2} ${y2} L ${hx(-0.5)} ${hy(-0.5)}`} fill="none" stroke={V4.saffron} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round"
          style={{ filter: "drop-shadow(5px 6px 0 rgba(11,20,38,0.85))" }} />
      )}
    </svg>
  );
};

const OneCut: React.FC<{ c: CutSpec; from: number; to: number }> = ({ c, from, to }) => {
  const { r, spec, media } = useEpisode();
  const fr = useCurrentFrame() + f(from);
  const tS = fr / FPS;
  const keys = c.keys.map((k) => ({ t: r(k.t), x: k.x, y: k.y, s: k.s, rot: k.rot ?? 0, o: k.o ?? 1 }));
  const p = poseAt(keys, tS, fr);
  const frame: Frame = c.frame ?? "bust";
  const bob = Math.sin(fr / 11) * 4;
  const shake = c.shake && tS >= r(c.shake.at) && tS < r(c.shake.to) ? 1 : 0;
  const jx = shake * (random(`cx${fr}`) - 0.5) * 26;
  const jy = shake * (random(`cy${fr}`) - 0.5) * 18;
  const jr = shake * (random(`cr${fr}`) - 0.5) * 5;
  const g = c.glowAt === undefined ? 0 : interpolate(tS, [r(c.glowAt), r(c.glowAt) + 0.15, r(c.glowAt) + 0.9], [0, 1, 0.35], clamp);
  const seg = spec.cutoutSegments.find((s) => s.id === (c.seg ?? "full"));
  if (!seg) throw new Error(`no cutout segment ${c.seg}`);
  if (p.o <= 0.001 || p.s <= 0.01) return null;
  const isBust = frame === "bust";
  const inner = INNER[frame];
  const pk = c.point ? interpolate(tS, [r(c.point.at), r(c.point.at) + 0.35], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) }) : 0;
  const pOut = c.point ? interpolate(tS, [r(c.point.to) - 0.15, r(c.point.to)], [1, 0], clamp) : 0;
  const head: [number, number] = [p.x + 40 * p.s, p.y - 380 * p.s];
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: p.o, filter: isBust ? stickerFilter(g) : `drop-shadow(14px 16px 0 ${V4.navy})${g > 0.01 ? ` drop-shadow(0 0 ${50 * g}px rgba(247,147,26,${0.8 * g}))` : ""}` }}>
        <div
          style={{
            position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0",
            transform: `translate(${p.x + jx}px, ${p.y + bob + jy}px) rotate(${p.rot + jr}deg) scale(${p.s}) translate(${-ANCHOR[0]}px, ${-ANCHOR[1]}px)`,
          }}
        >
          {FILL[frame] && <div style={{ position: "absolute", inset: 0, clipPath: SHAPE[frame], background: FILL[frame] }} />}
          <div style={{ position: "absolute", inset: 0, clipPath: SHAPE[frame] }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: inner ? `translate(${inner.c[0]}px, ${inner.c[1]}px) scale(${inner.z}) translate(${-HEAD[0]}px, ${-HEAD[1]}px)` : undefined }}>
              {/\.(png|webp|jpe?g)$/i.test(spec.media.cutout) ? (
                // a still stand-in in the cutout's source framing (storyboards, before the talking cutout exists)
                <Img src={media(spec.media.cutout)} style={{ width: 1080, height: 1920 }} />
              ) : (
                <OffthreadVideo
                  src={media(spec.media.cutout)}
                  trimBefore={Math.round((seg.cutFrom + (from - seg.narrFrom)) * FPS)}
                  muted
                  transparent
                  style={{ width: 1080, height: 1920, ...fitStyle(spec.media.cutoutFit) }}
                />
              )}
            </div>
          </div>
          <Chrome frame={frame} label={c.label} fr={fr} />
        </div>
      </div>
      {c.point && pk > 0 && tS < r(c.point.to) && <Pointer from={head} to={[c.point.x, c.point.y]} k={pk} out={pOut} />}
    </>
  );
};

export const CutoutLayer: React.FC = () => {
  const { spec, r } = useEpisode();
  return (
    <>
      {spec.cuts.map((c, i) => {
        const from = r(c.from);
        const to = r(c.to);
        return (
          <Sequence key={i} name={`cutout ${c.frame ?? "bust"} ${i}`} from={f(from)} durationInFrames={f(to) - f(from)}>
            <OneCut c={c} from={from} to={to} />
          </Sequence>
        );
      })}
    </>
  );
};
