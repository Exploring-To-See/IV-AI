import React from "react";
import { interpolate, spring } from "remotion";
import { BARLOW, POPPINS } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { At, clamp, fadeOut, pop, useEpisode } from "./context";
import { AccentSpec, FPS, TITLE_PIN, f } from "./spec";

// Generic motion-graphic accents. Each one carries words the narration is saying at that moment (no new
// facts), so the eye gets the idea while the ear gets the line. Episodes pick kinds in their JSON.

const Chip: React.FC<{ text: string; bg: string; color: string; k: number; x: number; y: number }> = ({ text, bg, color, k, x, y }) => (
  <div
    style={{
      position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.6),
      background: bg, color, borderRadius: 16, padding: "10px 30px 6px", fontFamily: BARLOW, fontWeight: 800, fontSize: 104,
      letterSpacing: 4, boxShadow: `10px 12px 0 ${V4.navy}`, border: `6px solid ${V4.cream}`, whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

const Accent: React.FC<{ a: AccentSpec }> = ({ a }) => {
  const { r } = useEpisode();
  const from = r(a.at);
  const rel = (t: Parameters<typeof r>[0]) => f(r(t)) - f(from);
  switch (a.kind) {
    case "ring":
      return (
        <At from={from} to={r(a.to)} name="ring">
          {(fr, len) => {
            const d = interpolate(fr, [0, 16], [1, 0], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
            const { cx, cy, rx, ry } = a;
            // a hand-drawn loop: an ellipse that overshoots its start
            const path = `M ${cx - rx * 0.88} ${cy - ry * 0.55} C ${cx - rx * 0.35} ${cy - ry * 1.25}, ${cx + rx * 1.05} ${cy - ry * 1.15}, ${cx + rx} ${cy}` +
              ` C ${cx + rx * 1.02} ${cy + ry * 1.05}, ${cx - rx * 0.2} ${cy + ry * 1.2}, ${cx - rx * 0.85} ${cy + ry * 0.75}` +
              ` C ${cx - rx * 1.2} ${cy + ry * 0.35}, ${cx - rx * 1.05} ${cy - ry * 0.75}, ${cx - rx * 0.3} ${cy - ry * 1.02}`;
            return (
              <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: fadeOut(fr, len) }}>
                <path d={path} fill="none" stroke={V4.saffron} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={d}
                  style={{ filter: "drop-shadow(4px 5px 0 rgba(11,20,38,0.8))" }} />
              </svg>
            );
          }}
        </At>
      );
    case "listCard":
      return (
        <At from={from} to={r(a.to)} name="list card">
          {(fr, len) => {
            const card = pop(fr);
            return (
              <div
                style={{
                  position: "absolute", left: a.x, top: a.y, width: a.w ?? 470, padding: "26px 34px", opacity: fadeOut(fr, len),
                  transform: `rotate(-3deg) scale(${0.8 + 0.2 * card})`, transformOrigin: "0 0",
                  background: a.color ?? "#C9A27A", borderRadius: 14, boxShadow: `12px 14px 0 ${V4.navy}`, border: `6px solid ${V4.cream}`,
                }}
              >
                {a.items.map((it) => {
                  const k = pop(fr, rel(it.at));
                  return (
                    <div key={it.text} style={{ display: "flex", alignItems: "center", gap: 18, height: 104, opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * -40}px)` }}>
                      <span style={{ fontFamily: BARLOW, fontWeight: 800, fontSize: a.size ?? 92, color: "#3B2414", letterSpacing: 3, whiteSpace: "nowrap" }}>{it.text}</span>
                      <span style={{ flex: 1, height: 6, background: "#3B2414", opacity: 0.35, borderRadius: 3, transform: `scaleX(${k})`, transformOrigin: "0 50%" }} />
                      {a.mark === "check" ? (
                        <svg width={54} height={54} viewBox="0 0 54 54" style={{ transform: `scale(${k})` }}><path d="M8 28 L22 42 L46 12" fill="none" stroke={V4.navy} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>
                      ) : (
                        <span style={{ fontFamily: BARLOW, fontWeight: 800, fontSize: 64, color: V4.navy }}>?</span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          }}
        </At>
      );
    case "exchange":
      return (
        <At from={from} to={r(a.to)} name={`${a.a} → ${a.b}`}>
          {(fr, len) => {
            const k1 = pop(fr);
            const bAt = rel(a.bAt);
            const arrow = interpolate(fr, [6, Math.max(7, bAt)], [0, 1], clamp);
            const k2 = pop(fr, bAt);
            return (
              <div style={{ position: "absolute", inset: 0, opacity: fadeOut(fr, len) }}>
                <Chip text={a.a} bg={V4.cream} color={V4.navy} k={k1} x={270} y={a.y} />
                <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                  <path d={`M 430 ${a.y} L 640 ${a.y}`} stroke={V4.saffron} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrow} />
                  <path d={`M 600 ${a.y - 40} L 650 ${a.y} L 600 ${a.y + 40}`} fill="none" stroke={V4.saffron} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.95 ? 1 : 0} />
                </svg>
                <Chip text={a.b} bg={`linear-gradient(160deg, #F5D77A, ${V4.gold})`} color={V4.navy} k={k2} x={810} y={a.y} />
              </div>
            );
          }}
        </At>
      );
    case "badge":
      return (
        <At from={from} to={r(a.to)} name={`badge ${a.text}`}>
          {(fr, len) => {
            const k = pop(fr);
            const tick = interpolate(fr, [4, 12], [1, 0], clamp);
            return (
              <div
                style={{
                  position: "absolute", left: 540, top: a.y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.6) * fadeOut(fr, len),
                  display: "flex", alignItems: "center", gap: 22, background: V4.cream, borderRadius: 60, padding: "16px 40px 16px 18px", boxShadow: `10px 12px 0 ${V4.navy}`, whiteSpace: "nowrap",
                }}
              >
                <svg width={86} height={86}>
                  <circle cx={43} cy={43} r={40} fill={V4.saffron} />
                  <path d="M 24 45 L 38 59 L 64 30" fill="none" stroke={V4.navy} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={tick} />
                </svg>
                <span style={{ fontFamily: BARLOW, fontWeight: 800, fontSize: 68, color: V4.navy, letterSpacing: 2 }}>{a.text}</span>
              </div>
            );
          }}
        </At>
      );
    case "chipRow":
      return (
        <At from={from} to={r(a.to)} name="chip row">
          {(fr, len) => {
            const flipAt = a.flipAt === undefined ? null : rel(a.flipAt);
            return (
              <div style={{ position: "absolute", left: 50, right: 50, top: a.y, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", opacity: fadeOut(fr, len) }}>
                {a.items.map((it, n) => {
                  const k = pop(fr, rel(it.at));
                  const flip = flipAt !== null && fr >= flipAt ? spring({ frame: fr - flipAt - n * 3, fps: FPS, config: { damping: 14 } }) : 0;
                  return (
                    <div
                      key={it.text}
                      style={{
                        transform: `scale(${0.5 + 0.5 * k}) rotateX(${flip * 360}deg)`, opacity: Math.min(1, k * 1.6),
                        background: n === a.items.length - 1 ? V4.saffron : V4.cream, color: V4.navy, borderRadius: 12, padding: "6px 22px 2px",
                        fontFamily: BARLOW, fontWeight: 800, fontSize: 70, letterSpacing: 3, boxShadow: `7px 8px 0 ${V4.navy}`,
                      }}
                    >
                      {it.text}
                    </div>
                  );
                })}
              </div>
            );
          }}
        </At>
      );
    case "bos":
      return (
        <At from={from} to={r(a.to)} name="bit of sense card">
          {(fr, len) => {
            const card = pop(fr);
            const sAt = rel(a.strike.at);
            const p = pop(fr, sAt);
            const stAt = rel(a.strike.strikeAt);
            const strike = interpolate(fr, [stAt, stAt + 8], [0, 1], clamp);
            const aAt = rel(a.answer.at);
            const tr = interpolate(fr, [aAt, aAt + 6], [2, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
            const fly = interpolate(fr, [0, 12], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
            // the note lands with the answer, or on its own spoken line (`noteAt`)
            const nAt = a.answer.noteAt !== undefined ? rel(a.answer.noteAt) : aAt + 3;
            const noteK = interpolate(fr, [nAt, nAt + 6], [0, 1], clamp);
            // long titles: a wider card and a smaller question (default = the Ep 1 card)
            const box = a.box ?? { x: 470, y: 360, w: 470 };
            return (
              <div
                style={{
                  position: "absolute", left: box.x, top: box.y, width: box.w, padding: "28px 32px 34px", opacity: fadeOut(fr, len),
                  transform: `rotate(2deg) scale(${0.8 + 0.2 * card})`, transformOrigin: "100% 0", background: V4.cream, borderRadius: 22, boxShadow: `12px 14px 0 ${V4.navy}`,
                }}
              >
                <div style={{ fontFamily: BARLOW, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: V4.saffron }}>{a.label}</div>
                <div
                  style={{
                    fontFamily: BARLOW, fontWeight: 800, fontStyle: a.flyTitle ? "italic" : "normal", fontSize: a.titleSize ?? (a.flyTitle ? 62 : 78), lineHeight: 1, color: V4.navy,
                    marginTop: 4, marginBottom: a.sub ? 22 : 10, whiteSpace: "nowrap",
                    // flyTitle: the pinned episode title (top-centre) drops into the card as its question
                    transform: a.flyTitle ? `translate(${(1 - fly) * (TITLE_PIN.cx - 185 - (box.x + 30))}px, ${(1 - fly) * (TITLE_PIN.cy - (box.y + 97))}px) scale(${0.7 + 0.3 * fly})` : undefined,
                    transformOrigin: "0 50%",
                  }}
                >
                  {a.title}
                </div>
                {a.sub && <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 30, color: V4.inkSoft }}>{a.sub}</div>}
                <div style={{ position: "relative", display: fr >= sAt ? "inline-block" : "none", opacity: Math.min(1, p * 1.5) }}>
                  <span style={{ fontFamily: BARLOW, fontWeight: 800, fontSize: 112, color: V4.inkSoft }}>{a.strike.text}</span>
                  <span style={{ position: "absolute", left: -6, right: -6, top: "50%", height: 12, background: V4.brick, borderRadius: 6, transform: `scaleX(${strike}) rotate(-6deg)`, transformOrigin: "0 50%" }} />
                </div>
                <div style={{ display: fr >= aAt ? "block" : "none", fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic", fontSize: 128, lineHeight: 0.95, paddingRight: 12, color: V4.saffron, transform: `scale(${tr})`, transformOrigin: "0 50%", textShadow: `6px 7px 0 ${V4.navy}` }}>
                  {a.answer.text}
                </div>
                {a.answer.note && (
                  <div style={{ marginTop: 12, fontFamily: BARLOW, fontWeight: 700, fontStyle: "italic", fontSize: 40, lineHeight: 1.05, color: V4.navy, whiteSpace: "pre-line", opacity: noteK, transform: `translateY(${(1 - noteK) * 10}px)` }}>
                    {a.answer.note}
                  </div>
                )}
              </div>
            );
          }}
        </At>
      );
    case "follow":
      return (
        <At from={from} to={r(a.to)} name="follow button">
          {(fr) => {
            const k = pop(fr);
            const press = interpolate(fr, [16, 20, 24], [1, 0.92, 1], clamp);
            return (
              <div
                style={{
                  position: "absolute", left: a.x, top: a.y, transform: `translate(-50%, -50%) scale(${(0.5 + 0.5 * k) * press})`, opacity: Math.min(1, k * 1.6),
                  display: "flex", alignItems: "center", gap: 14, background: V4.saffron, color: V4.navy, borderRadius: 60, padding: "16px 40px 14px 30px",
                  fontFamily: BARLOW, fontWeight: 800, fontSize: 80, letterSpacing: 3, boxShadow: `10px 12px 0 ${V4.navy}`, border: `6px solid ${V4.cream}`,
                }}
              >
                <span style={{ fontSize: 86, lineHeight: 0.8 }}>+</span> FOLLOW
              </div>
            );
          }}
        </At>
      );
    case "sticker":
      return (
        <At from={from} to={r(a.to)} name={`sticker ${a.text}`}>
          {(fr, len) => <Sticker a={a} fr={fr} len={len} />}
        </At>
      );
  }
};

/** Starburst path centred on (0, 0). */
const burst = (r1: number, r2: number, n: number) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n;
    const r = i % 2 === 0 ? r2 : r1;
    return `${i === 0 ? "M" : "L"} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ") + " Z";

/** Reaction sticker: slaps on with overshoot, wiggles while it holds, flicks off. */
const Sticker: React.FC<{ a: Extract<AccentSpec, { kind: "sticker" }>; fr: number; len: number }> = ({ a, fr, len }) => {
  const k = spring({ frame: fr, fps: FPS, config: { damping: 9, stiffness: 300, mass: 0.55 } });
  const out = interpolate(fr, [len - 6, len], [1, 0], clamp);
  const wig = Math.sin(fr / 5) * 2.2 * Math.min(1, fr / 10);
  const rot = (a.rot ?? -6) + wig + (1 - k) * 25;
  const bg = a.bg ?? V4.saffron;
  const color = a.color ?? V4.navy;
  const shape = a.shape ?? "tag";
  const text = (
    <span style={{ position: "relative", fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic", fontSize: shape === "burst" ? 70 : 64, letterSpacing: 2, color, whiteSpace: "nowrap", lineHeight: 1 }}>
      {a.text}
    </span>
  );
  return (
    <div style={{ position: "absolute", left: a.x, top: a.y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${(0.3 + 0.7 * k) * (0.85 + 0.15 * out)})`, opacity: Math.min(1, k * 2) * out }}>
      {shape === "burst" ? (
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: 330, height: 330 }}>
          <svg width={360} height={360} viewBox="-180 -180 360 360" style={{ position: "absolute", left: -15, top: -15, transform: `rotate(${fr * 1.5}deg)` }}>
            <path d={burst(130, 168, 14)} fill={V4.navy} transform="translate(9 11)" />
            <path d={burst(130, 168, 14)} fill={bg} stroke={V4.cream} strokeWidth={8} strokeLinejoin="round" />
          </svg>
          <div style={{ position: "relative", textAlign: "center", maxWidth: 240, whiteSpace: "normal" }}>{text}</div>
        </div>
      ) : (
        <div
          style={{
            position: "relative", background: bg, borderRadius: shape === "bubble" ? 40 : 14, padding: "14px 32px 10px", border: `6px solid ${V4.cream}`,
            boxShadow: `9px 11px 0 ${V4.navy}`,
          }}
        >
          {text}
          {shape === "bubble" && (
            <svg width={60} height={50} style={{ position: "absolute", left: 40, bottom: -44 }}>
              <path d="M 0 0 L 52 0 L 6 46 Z" fill={bg} stroke={V4.cream} strokeWidth={6} strokeLinejoin="round" />
              <rect x={4} y={-8} width={44} height={10} fill={bg} />
            </svg>
          )}
        </div>
      )}
    </div>
  );
};

export const AccentLayer: React.FC = () => {
  const { spec } = useEpisode();
  return (
    <>
      {spec.accents.map((a, i) => (
        <Accent key={i} a={a} />
      ))}
    </>
  );
};
