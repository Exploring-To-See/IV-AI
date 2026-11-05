import React from "react";
import { staticFile } from "remotion";
import { RAJDHANI } from "../../brand/fonts";
import { V4, type Pt } from "../tokens";

/** Illustrative ₹500 note, note-local units 1360 × 600 (≈ 2.27 : 1).
 *  Visibly illustrative: engraved guilloche and hatching, an abstract medallion where a real note
 *  would have a portrait (docs/qa.md D1), live-text "₹500". No bank name, signature, serial, emblem
 *  or invented fine print.
 *  Layers (ids): note-paper (plain paper base) · note-ink (printed skin, peelable) · note-flap · note-flap-shadow. */
export const NOTE_W = 1360;
export const NOTE_H = 600;

// hypotrochoid guilloche, precomputed once
function trochoid(
  cx: number,
  cy: number,
  R: number,
  r: number,
  d: number,
  sx = 1,
  sy = 1,
  steps = 900,
) {
  const k = (R - r) / r;
  const turns = r / gcd(R, r);
  let s = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = cx + sx * ((R - r) * Math.cos(t) + d * Math.cos(k * t));
    const y = cy + sy * ((R - r) * Math.sin(t) - d * Math.sin(k * t));
    s += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return s;
}
function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a;
}
const wave = (
  x0: number,
  x1: number,
  y: number,
  amp: number,
  period: number,
  phase = 0,
) => {
  let s = `M${x0} ${y}`;
  for (let x = x0; x <= x1; x += 4)
    s += `L${x} ${(y + amp * Math.sin(((x - x0) / period) * Math.PI * 2 + phase)).toFixed(1)}`;
  return s;
};
const hatch = (() => {
  let s = "";
  for (let i = -NOTE_H; i < NOTE_W; i += 9)
    s += `M${i} ${NOTE_H}L${i + NOTE_H} 0`;
  return s;
})();
const ROSETTE = [
  trochoid(250, 300, 150, 44, 88),
  trochoid(250, 300, 120, 35, 60),
  trochoid(250, 300, 96, 26, 50),
];
const MEDALLION = trochoid(720, 300, 132, 22, 70, 0.82, 1.08, 1400);
const MEDALLION_INNER = trochoid(720, 300, 70, 14, 32, 0.82, 1.08, 800);
const WAVES = [0, 1, 2].flatMap((k) => [
  wave(60, 1300, 44 + k * 7, 4, 38, k),
  wave(60, 1300, 556 - k * 7, 4, 38, k + 1),
]);

/** Peel geometry: the top-right corner C=(W,0) folds over line A–B. Returns clip + flap polygons. */
export function peelGeometry(peel: number) {
  const a = Math.max(0.001, peel) * NOTE_W * 0.62;
  const b = Math.max(0.001, peel) * NOTE_H * 1.35;
  const A: Pt = [NOTE_W - a, 0];
  const B: Pt = [NOTE_W, Math.min(b, NOTE_H)];
  const dx = B[0] - A[0],
    dy = B[1] - A[1];
  const pa: Pt = [NOTE_W - A[0], 0 - A[1]];
  const k = (pa[0] * dx + pa[1] * dy) / (dx * dx + dy * dy);
  const C2: Pt = [A[0] + 2 * k * dx - pa[0], A[1] + 2 * k * dy - pa[1]];
  const skin: Pt[] = [[0, 0], A, B, [NOTE_W, NOTE_H], [0, NOTE_H]];
  return { A, B, C2, skin, flap: [A, C2, B] as Pt[] };
}

const pts = (q: Pt[]) =>
  q.map((v) => `${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(" ");

export const IllustrativeNote: React.FC<{
  id?: string;
  peel?: number; // 0..~0.5
  ink?: { dx: number; dy: number; opacity: number; ground?: number }; // printed skin sliding away (ground = its paper fill)
  sheen?: number; // 0..1 light sweep across the engraving
  showPaper?: boolean;
}> = ({
  id = "n",
  peel = 0,
  ink = { dx: 0, dy: 0, opacity: 1 },
  sheen = -1,
  showPaper = true,
}) => {
  const g = peelGeometry(peel);
  const ground = ink.ground ?? 1;
  const clipId = `${id}-skinclip`;
  return (
    <g>
      <defs>
        <pattern
          id={`${id}-fibre`}
          width="512"
          height="512"
          patternUnits="userSpaceOnUse"
        >
          <image
            href={staticFile("textures/paperfibre-512.png")}
            width="512"
            height="512"
          />
        </pattern>
        <clipPath id={clipId}>
          <polygon points={pts(g.skin)} />
        </clipPath>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EDE3CF" />
          <stop offset="0.55" stopColor="#E6DDC6" />
          <stop offset="1" stopColor="#E9D8BE" />
        </linearGradient>
        <linearGradient id={`${id}-flapfill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBF6EC" />
          <stop offset="1" stopColor="#E4D8C4" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* note-paper: plain cream paper that is revealed underneath */}
      <g id="note-paper" opacity={showPaper ? 1 : 0}>
        <rect
          x="0"
          y="0"
          width={NOTE_W}
          height={NOTE_H}
          rx="10"
          fill={V4.cream}
        />
        <rect
          x="0"
          y="0"
          width={NOTE_W}
          height={NOTE_H}
          rx="10"
          fill={`url(#${id}-fibre)`}
          opacity="0.55"
        />
      </g>

      {/* shadow cast by the lifted corner */}
      {peel > 0.002 && (
        <g
          id="note-flap-shadow"
          transform={`translate(${ink.dx} ${ink.dy})`}
          opacity={0.35 * ink.opacity * ground}
        >
          <polygon
            points={pts([g.A, [g.C2[0] - 18, g.C2[1] + 26], g.B])}
            fill="#000"
            filter={`url(#${id}-blur)`}
          />
        </g>
      )}

      {/* note-ink: the printed skin, clipped where the corner has peeled */}
      <g
        id="note-ink"
        transform={`translate(${ink.dx} ${ink.dy})`}
        opacity={ink.opacity}
      >
        <g clipPath={`url(#${clipId})`}>
          <rect
            x="0"
            y="0"
            width={NOTE_W}
            height={NOTE_H}
            rx="10"
            fill={`url(#${id}-ground)`}
            opacity={ground}
          />
          <rect
            x="0"
            y="0"
            width={NOTE_W}
            height={NOTE_H}
            rx="10"
            fill={`url(#${id}-fibre)`}
            opacity={0.35 * ground}
          />
          <path d={hatch} stroke={V4.ink} strokeWidth="1.1" opacity="0.13" />
          <rect
            x="22"
            y="22"
            width={NOTE_W - 44}
            height={NOTE_H - 44}
            rx="6"
            fill="none"
            stroke={V4.ink}
            strokeWidth="4"
            opacity="0.8"
          />
          <rect
            x="70"
            y="70"
            width={NOTE_W - 140}
            height={NOTE_H - 140}
            rx="4"
            fill="none"
            stroke={V4.ink}
            strokeWidth="1.4"
            opacity="0.6"
          />
          {WAVES.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 2 ? V4.teal : V4.ink}
              strokeWidth="1.3"
              opacity={i % 2 ? 0.55 : 0.5}
            />
          ))}
          {/* rosette */}
          <circle
            cx="250"
            cy="300"
            r="205"
            fill="#E3D5BA"
            opacity={0.55 * ground}
          />
          {ROSETTE.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i === 1 ? V4.saffron : V4.ink}
              strokeWidth={i === 1 ? 1.5 : 1.1}
              opacity={i === 1 ? 0.8 : 0.62}
            />
          ))}
          <circle
            cx="250"
            cy="300"
            r="26"
            fill="none"
            stroke={V4.ink}
            strokeWidth="3"
            opacity="0.7"
          />
          {/* thread strip */}
          <line
            x1="452"
            y1="24"
            x2="452"
            y2={NOTE_H - 24}
            stroke={V4.saffron}
            strokeWidth="7"
            strokeDasharray="22 10"
            opacity="0.8"
          />
          <line
            x1="464"
            y1="24"
            x2="464"
            y2={NOTE_H - 24}
            stroke={V4.teal}
            strokeWidth="2"
            opacity="0.6"
          />
          {/* abstract medallion (NOT a portrait) */}
          <ellipse
            cx="720"
            cy="300"
            rx="160"
            ry="205"
            fill="#E1D2B5"
            opacity={0.7 * ground}
          />
          {[0, 1, 2, 3, 4].map((k) => (
            <ellipse
              key={k}
              cx="720"
              cy="300"
              rx={160 - k * 7}
              ry={205 - k * 9}
              fill="none"
              stroke={V4.ink}
              strokeWidth="1"
              opacity={0.5 - k * 0.06}
            />
          ))}
          <path
            d={MEDALLION}
            fill="none"
            stroke={V4.ink}
            strokeWidth="1"
            opacity="0.55"
          />
          <path
            d={MEDALLION_INNER}
            fill="none"
            stroke={V4.saffron}
            strokeWidth="1.3"
            opacity="0.8"
          />
          {/* denomination (live text, display face) */}
          <text
            x="96"
            y="140"
            fontFamily={RAJDHANI}
            fontWeight={600}
            fontSize="74"
            fill={V4.ink}
            opacity="0.75"
          >
            500
          </text>
          <text
            x={NOTE_W - 96}
            y="140"
            textAnchor="end"
            fontFamily={RAJDHANI}
            fontWeight={600}
            fontSize="74"
            fill={V4.ink}
            opacity="0.75"
          >
            500
          </text>
          <rect
            x="930"
            y="418"
            width="340"
            height="10"
            fill={V4.saffron}
            opacity="0.9"
          />
          <text
            x={NOTE_W - 92}
            y="408"
            textAnchor="end"
            fontFamily={RAJDHANI}
            fontWeight={600}
            fontSize="250"
            letterSpacing="-6"
            fill={V4.ink}
          >
            <tspan fill={V4.saffron}>₹</tspan>500
          </text>
          {sheen >= 0 && (
            <rect
              x={-600 + sheen * (NOTE_W + 1200)}
              y="-50"
              width="420"
              height={NOTE_H + 100}
              fill={`url(#${id}-sheen)`}
              transform={`rotate(12 ${NOTE_W / 2} ${NOTE_H / 2})`}
            />
          )}
        </g>
        {/* the lifted corner: back of the printed skin */}
        {peel > 0.002 && (
          <g id="note-flap" opacity={ground}>
            <polygon points={pts(g.flap)} fill={`url(#${id}-flapfill)`} />
            <polygon
              points={pts(g.flap)}
              fill={`url(#${id}-fibre)`}
              opacity="0.4"
            />
            <line
              x1={g.A[0]}
              y1={g.A[1]}
              x2={g.B[0]}
              y2={g.B[1]}
              stroke="#C7B89E"
              strokeWidth="3"
            />
          </g>
        )}
      </g>
    </g>
  );
};
