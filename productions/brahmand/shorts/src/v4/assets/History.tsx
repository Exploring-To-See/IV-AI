import React from "react";
import { RAJDHANI, POPPINS } from "../../brand/fonts";
import { V4, mix } from "../tokens";

// V4 history assets: flat screenprint silhouettes (base, shade side, one highlight, contact shadow).
// Everything is drawn around (0, 0) so scenes place it with translate/scale. No real currency designs,
// no generated lettering; the only text is live, typeset brand copy.

const SHADOW = "#05090F";

export const ContactShadow: React.FC<{ w: number; y?: number; o?: number }> = ({
  w,
  y = 0,
  o = 0.35,
}) => <ellipse cx={0} cy={y} rx={w / 2} ry={w * 0.09} fill={SHADOW} opacity={o} />;

/** Cowrie shell, ventral side up. `aperture` rotates the toothed slit 0→90°; `body` fades the shell,
 *  so the slit alone becomes a proto-ledger mark (S05 → S06). */
export const Cowrie: React.FC<{ aperture?: number; body?: number; slitColor?: string }> = ({
  aperture = 0,
  body = 1,
  slitColor = "#3E2E22",
}) => {
  const teeth = [-44, -30, -16, -2, 12, 26, 40];
  return (
    <g>
      <g opacity={body}>
        <ContactShadow w={104} y={70} o={0.28} />
        <path
          d="M0 -75 C 48 -75 58 -30 56 5 C 54 48 34 75 0 75 C -34 75 -54 48 -56 5 C -58 -30 -48 -75 0 -75 Z"
          fill="#EDE3CF"
        />
        <path
          d="M0 -75 C 48 -75 58 -30 56 5 C 54 48 34 75 0 75 C 22 52 28 4 20 -38 C 16 -58 9 -70 0 -75 Z"
          fill="#D6C7AE"
        />
        <ellipse cx={-24} cy={-30} rx={9} ry={24} fill="#FBF6EC" opacity={0.75} />
      </g>
      <g transform={`rotate(${aperture * 90})`}>
        <path
          d="M -3 -60 C 5 -30 7 22 -1 62 C -9 30 -10 -22 -3 -60 Z"
          fill={slitColor}
        />
        {teeth.map((y) => (
          <g key={y} opacity={body}>
            <line x1={-6} y1={y} x2={-15} y2={y + 2} stroke={slitColor} strokeWidth={3} strokeLinecap="round" />
            <line x1={4} y1={y} x2={13} y2={y + 2} stroke={slitColor} strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </g>
  );
};

/** A clay wedge impression (head + tail). */
export const Wedge: React.FC<{ color?: string; rot?: number }> = ({
  color = "#7A4428",
  rot = 0,
}) => (
  <g transform={`rotate(${rot})`}>
    <path d="M -15 -10 L 7 0 L -15 10 Z" fill={color} />
    <line x1={5} y1={0} x2={28} y2={0} stroke={color} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const SLAB_W = 700;
export const SLAB_H = 470;
export const SLAB_ROWS_Y = [-165, -85, -5, 75, 155];
export const ROW0_XS = Array.from({ length: 13 }, (_, i) => -300 + i * 50);

/** Clay slab. Row 0 is drawn by the scene (it arrives from the cowries); rows 1–4 draw in with
 *  `rows[i]` 0..1. */
export const ClaySlab: React.FC<{ rows: number[] }> = ({ rows }) => (
  <g>
    <ContactShadow w={640} y={250} o={0.4} />
    <rect x={-350} y={-235} width={700} height={470} rx={46} fill="#B5704A" />
    <path
      d="M 350 -150 L 350 189 Q 350 235 304 235 L -270 235 Q 120 200 300 -120 Z"
      fill="#9A5A3A"
      opacity={0.75}
    />
    <rect x={-322} y={-225} width={560} height={14} rx={7} fill="#C98A5E" opacity={0.7} />
    {[1, 2, 3, 4].map((r) => {
      const n = r % 2 ? 11 : 12;
      const shown = Math.floor((rows[r - 1] ?? 0) * n + 1e-6);
      return Array.from({ length: shown }, (_, i) => (
        <g
          key={`${r}-${i}`}
          transform={`translate(${-290 + i * (580 / (n - 1))} ${SLAB_ROWS_Y[r]})`}
        >
          <Wedge rot={r === 2 ? 90 : r === 4 ? -30 : 0} />
        </g>
      ));
    })}
  </g>
);

/** Reed stylus; tip at (0, 0), body up and to the right. */
export const Stylus: React.FC = () => (
  <g transform="rotate(-38)">
    <path d="M -10 -330 L 10 -330 L 12 -30 L 0 0 L -12 -30 Z" fill="#C9A26B" />
    <path d="M 2 -330 L 10 -330 L 12 -30 L 0 0 Z" fill="#A9844E" />
    {[-280, -200, -120].map((y) => (
      <rect key={y} x={-11} y={y} width={22} height={6} fill="#8D6C3C" opacity={0.6} />
    ))}
  </g>
);

/** Round gold coin with a simple lion stamp (illustrative). */
export const LionCoin: React.FC<{ tone?: number }> = ({ tone = 1 }) => {
  return (
    <g>
      <circle r={86} fill={tone > 0.5 ? "#A88618" : "#9A5A3A"} />
      <circle r={78} fill={tone > 0.5 ? V4.gold : "#B5704A"} />
      <g opacity={tone}>
        <circle r={64} fill="#D9B53A" opacity={0.55} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <path
              key={i}
              d={`M ${Math.cos(a) * 30 - 6} ${Math.sin(a) * 30 - 4} L ${Math.cos(a) * 46 - 6} ${Math.sin(a) * 46 - 4} L ${Math.cos(a + 0.26) * 30 - 6} ${Math.sin(a + 0.26) * 30 - 4} Z`}
              fill="#A88618"
            />
          );
        })}
        <circle cx={-6} cy={-4} r={30} fill="#A88618" />
        <circle cx={-2} cy={-2} r={19} fill="#E7C65A" />
        <circle cx={4} cy={-7} r={3} fill="#7A5F0E" />
        <path d="M 6 4 Q 18 6 22 0 L 24 10 Q 14 16 4 10 Z" fill="#7A5F0E" />
        <path
          d="M -58 -40 A 72 72 0 0 1 -10 -70"
          fill="none"
          stroke="#F0D77A"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.7}
        />
      </g>
    </g>
  );
};

/** Square silver punch-marked coin with sun, wheel and arch marks (illustrative). */
export const PunchCoin: React.FC = () => (
  <g>
    <rect x={-70} y={-66} width={140} height={132} rx={20} fill="#9EA4AD" />
    <rect x={-64} y={-72} width={134} height={130} rx={20} fill="#C3C8CF" />
    <rect x={-56} y={-64} width={58} height={10} rx={5} fill="#E2E5E9" opacity={0.7} />
    <g transform="translate(-26 -24)" fill="#7E8590" stroke="#7E8590">
      <circle r={11} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 15}
            y1={Math.sin(a) * 15}
            x2={Math.cos(a) * 22}
            y2={Math.sin(a) * 22}
            strokeWidth={4}
            strokeLinecap="round"
          />
        );
      })}
    </g>
    <g transform="translate(28 -20)" stroke="#7E8590" strokeWidth={4} fill="none">
      <circle r={17} />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={Math.cos((i * Math.PI) / 4) * -17}
          y1={Math.sin((i * Math.PI) / 4) * -17}
          x2={Math.cos((i * Math.PI) / 4) * 17}
          y2={Math.sin((i * Math.PI) / 4) * 17}
        />
      ))}
    </g>
    <path
      d="M -34 38 q 11 -22 22 0 q 11 -22 22 0 q 11 -22 22 0"
      fill="none"
      stroke="#7E8590"
      strokeWidth={5}
      strokeLinecap="round"
    />
  </g>
);

/** Wooden cart loaded with coins. `strain` 0..1 sags the bed and cracks a wheel. */
export const CoinCart: React.FC<{ strain?: number; pile?: number }> = ({
  strain = 0,
  pile = 1,
}) => {
  const coins = Array.from({ length: 26 }, (_, i) => {
    const row = Math.floor(i / 7);
    const x = -170 + (i % 7) * 56 + (row % 2) * 26;
    const y = -70 - row * 26 - Math.abs(x) * 0.05;
    return { x, y, show: i / 26 < pile };
  });
  const sag = 22 * strain;
  return (
    <g>
      <ContactShadow w={460} y={110} o={0.4} />
      {coins.map(
        (c, i) =>
          c.show && (
            <g key={i} transform={`translate(${c.x} ${c.y + sag * (1 - Math.abs(c.x) / 200)})`}>
              <ellipse rx={30} ry={11} cy={5} fill="#A88618" />
              <ellipse rx={30} ry={11} fill={i % 3 ? V4.gold : "#D9B53A"} />
            </g>
          ),
      )}
      <path
        d={`M -230 -40 L 230 -40 L 210 ${30 + sag} Q 0 ${46 + sag * 1.6} -210 ${30 + sag} Z`}
        fill="#8B5A3C"
      />
      <path d={`M -230 -40 L 230 -40 L 226 -26 L -226 -26 Z`} fill="#A9744F" />
      <line x1={230} y1={-30} x2={330} y2={-70} stroke="#6E4630" strokeWidth={12} strokeLinecap="round" />
      {[-130, 130].map((x, k) => (
        <g key={x} transform={`translate(${x} ${66 + sag * 0.5})`}>
          <circle r={46} fill="#5E3B26" />
          <circle r={34} fill="#8B5A3C" />
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={Math.cos((i * Math.PI) / 4) * -34}
              y1={Math.sin((i * Math.PI) / 4) * -34}
              x2={Math.cos((i * Math.PI) / 4) * 34}
              y2={Math.sin((i * Math.PI) / 4) * 34}
              stroke="#5E3B26"
              strokeWidth={6}
            />
          ))}
          <circle r={9} fill="#5E3B26" />
          {k === 1 && strain > 0.4 && (
            <path
              d="M -6 -46 L 4 -20 L -8 2 L 6 24"
              fill="none"
              stroke="#2B1A10"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={Math.min(1, (strain - 0.4) / 0.3)}
            />
          )}
        </g>
      ))}
    </g>
  );
};

/** Plain cream sheet → framed historic-style paper note (vertical, no characters). `form` 0..1. */
export const HistoricNote: React.FC<{ form?: number }> = ({ form = 1 }) => (
  <g>
    <rect x={-120} y={-205} width={240} height={410} rx={8} fill="#E9DCC0" />
    <rect x={-120} y={-205} width={240} height={410} rx={8} fill="#D9CDB8" opacity={0.25} />
    <g opacity={form}>
      <rect x={-104} y={-189} width={208} height={378} rx={4} fill="none" stroke={V4.inkSoft} strokeWidth={5} />
      <rect x={-94} y={-179} width={188} height={358} rx={2} fill="none" stroke={V4.inkSoft} strokeWidth={2} />
      {[0, 1, 2].map((k) => (
        <path
          key={k}
          d={`M -80 ${-150 + k * 16} q 20 -10 40 0 t 40 0 t 40 0 t 40 0`}
          fill="none"
          stroke={V4.inkSoft}
          strokeWidth={3}
        />
      ))}
      <rect x={-70} y={-80} width={140} height={150} rx={6} fill="none" stroke={V4.inkSoft} strokeWidth={3} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect
          key={i}
          x={-56 + (i % 4) * 30}
          y={-66 + Math.floor(i / 4) * 32}
          width={18}
          height={18}
          rx={3}
          fill={V4.inkSoft}
          opacity={0.55}
        />
      ))}
      <rect x={-40} y={104} width={80} height={60} rx={8} fill={V4.saffron} opacity={0.85} />
      <rect x={-28} y={116} width={56} height={36} rx={4} fill="none" stroke="#E9DCC0" strokeWidth={4} />
    </g>
  </g>
);

/** Generic horizontal paper note for the gold-link and 1971 scenes (not the ₹500). `dollar` 0..1 stamps a $. */
export const PlainNote: React.FC<{ dollar?: number }> = ({ dollar = 0 }) => (
  <g>
    <ContactShadow w={330} y={112} o={0.3} />
    <rect x={-180} y={-90} width={360} height={180} rx={10} fill="#E9DCC0" />
    <rect x={-166} y={-76} width={332} height={152} rx={6} fill="none" stroke={V4.inkSoft} strokeWidth={4} />
    {[0, 1].map((k) => (
      <path
        key={k}
        d={`M -150 ${-54 + k * 108} q 25 -8 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`}
        fill="none"
        stroke={V4.inkSoft}
        strokeWidth={2.5}
        opacity={0.7}
      />
    ))}
    <circle r={46} fill="none" stroke={V4.inkSoft} strokeWidth={4} />
    <circle r={34} fill={V4.inkSoft} opacity={0.12} />
    {dollar > 0 && (
      <text
        x={0}
        y={2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={RAJDHANI}
        fontWeight={600}
        fontSize={72}
        fill={V4.ink}
        opacity={dollar}
        transform={`scale(${mix(1.25, 1, dollar)})`}
      >
        $
      </text>
    )}
  </g>
);

export const Bar: React.FC<{ metal?: "gold" | "silver" }> = ({ metal = "gold" }) => {
  const c =
    metal === "gold"
      ? { top: "#E0BE45", front: V4.gold, side: "#A88618", hi: "#F0D77A" }
      : { top: "#DDE0E4", front: "#BFC4CB", side: "#9EA4AD", hi: "#F1F3F5" };
  return (
    <g>
      <ContactShadow w={250} y={48} o={0.35} />
      <path d="M -88 -40 L 88 -40 L 112 40 L -112 40 Z" fill={c.front} />
      <path d="M -70 -64 L 70 -64 L 88 -40 L -88 -40 Z" fill={c.top} />
      <path d="M 88 -40 L 112 40 L 96 40 L 76 -40 Z" fill={c.side} opacity={0.8} />
      <line x1={-62} y1={-56} x2={30} y2={-56} stroke={c.hi} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** Chain between two points. `links` 0..1 grows it link by link from `a`; `tension` stretches and thins
 *  the centre link; `snap` 0..1 splits the centre link, the halves recoil with their side. */
export const Chain: React.FC<{
  a: [number, number];
  b: [number, number];
  n?: number;
  links?: number;
  tension?: number;
  snap?: number;
  glow?: number;
}> = ({ a, b, n = 7, links = 1, tension = 0, snap = 0, glow = 0 }) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const len = Math.hypot(dx, dy);
  const step = len / n;
  const mid = Math.floor(n / 2);
  const shown = links * n;
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`}>
      {Array.from({ length: n }, (_, i) => {
        if (i + 1 > shown + 0.999) return null;
        const appear = Math.min(1, shown - i);
        const cx = (i + 0.5) * step;
        const isMid = i === mid;
        const side = i < mid ? -1 : 1;
        const recoil = snap * (40 + Math.abs(i - mid) * 6) * side;
        const w = step * 1.32 * (isMid ? 1 + 0.35 * tension : 1);
        const h = (i % 2 ? 22 : 40) * (isMid ? 1 - 0.3 * tension : 1);
        const stroke = isMid
          ? glow > 0
            ? V4.brick
            : "#B9BEC6"
          : "#B9BEC6";
        if (isMid && snap > 0) {
          const gap = 18 + 60 * snap;
          return (
            <g key={i} opacity={appear}>
              {[-1, 1].map((s) => (
                <path
                  key={s}
                  d={`M ${cx + (s * gap) / 2} ${-h / 2} L ${cx + s * (w / 2 - h / 2)} ${-h / 2} A ${h / 2} ${h / 2} 0 0 ${s > 0 ? 1 : 0} ${cx + s * (w / 2 - h / 2)} ${h / 2} L ${cx + (s * gap) / 2} ${h / 2}`}
                  fill="none"
                  stroke={V4.brick}
                  strokeWidth={9}
                  strokeLinecap="round"
                  transform={`translate(${s * snap * 46} 0) rotate(${s * snap * 18} ${cx} 0)`}
                />
              ))}
            </g>
          );
        }
        return (
          <rect
            key={i}
            x={cx - w / 2 + recoil}
            y={-h / 2}
            width={w}
            height={h}
            rx={h / 2}
            fill="none"
            stroke={stroke}
            strokeWidth={isMid ? 9 * (1 - 0.3 * tension) : 9}
            opacity={appear}
            style={
              isMid && glow > 0
                ? { filter: `drop-shadow(0 0 ${12 * glow}px rgba(214,69,69,0.9))` }
                : undefined
            }
          />
        );
      })}
    </g>
  );
};

/** Generic phone (no real app UI). Centre at (0, 0), 340 × 660. */
export const Phone: React.FC<{
  balance?: number;
  paid?: number;
  press?: number;
  screenOn?: number;
}> = ({ balance = 1, paid = 0, press = 0, screenOn = 1 }) => (
  <g>
    <ContactShadow w={300} y={350} o={0.35} />
    <rect x={-170} y={-330} width={340} height={660} rx={56} fill={V4.navyLift} stroke="#2A3A5C" strokeWidth={8} />
    <rect x={-150} y={-310} width={300} height={620} rx={40} fill={V4.navy} opacity={screenOn} />
    <rect x={-46} y={-296} width={92} height={22} rx={11} fill={V4.navyLift} />
    <g opacity={balance * screenOn}>
      <text
        x={0}
        y={-80}
        textAnchor="middle"
        fontFamily={RAJDHANI}
        fontWeight={600}
        fontSize={128}
        fill={V4.cream}
      >
        ₹500
      </text>
      <rect x={-120} y={-36} width={240} height={4} rx={2} fill={V4.saffron} opacity={0.8} />
    </g>
    <g transform={`translate(0 ${120}) scale(${1 - 0.05 * press})`} opacity={screenOn}>
      <rect
        x={-110}
        y={-46}
        width={220}
        height={92}
        rx={46}
        fill={paid > 0.5 ? V4.teal : V4.saffron}
      />
      {paid > 0.5 ? (
        <path
          d="M -24 0 L -6 18 L 28 -18"
          fill="none"
          stroke={V4.navy}
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={90}
          strokeDashoffset={90 * (1 - Math.min(1, (paid - 0.5) * 2))}
        />
      ) : (
        <text
          x={0}
          y={2}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={POPPINS}
          fontWeight={500}
          fontSize={42}
          fill={V4.navy}
        >
          Pay
        </text>
      )}
    </g>
  </g>
);

/** Fingertip pointing up; tip at (0, 0). */
export const Fingertip: React.FC = () => (
  <g>
    <rect x={-34} y={0} width={68} height={260} rx={34} fill={V4.skin} />
    <rect x={8} y={0} width={26} height={260} rx={13} fill={V4.skinShade} opacity={0.5} />
    <rect x={-20} y={10} width={40} height={44} rx={16} fill={V4.skinLight} opacity={0.8} />
  </g>
);

export const TinyPerson: React.FC<{ color: string; s?: number }> = ({ color, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle cy={-34} r={14} fill={V4.skin} />
    <path d="M -22 18 Q -22 -14 0 -16 Q 22 -14 22 18 Z" fill={color} />
  </g>
);

/** Chalk strokes: cream, round caps, slightly broken dash so it reads as chalk. */
const chalk = {
  fill: "none",
  stroke: V4.cream,
  strokeWidth: 7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeDasharray: "26 3 9 2",
  opacity: 0.92,
};

export const ChalkGoat: React.FC<{ draw?: number }> = ({ draw = 1 }) => (
  <g opacity={draw}>
    <path {...chalk} d="M -90 0 Q -80 -40 -20 -40 L 60 -40 Q 90 -40 96 -10 L 100 20 Q 80 26 66 14 L 60 0" />
    <path {...chalk} d="M 96 -36 L 122 -70 M 112 -56 L 140 -64 M 96 -40 Q 120 -30 128 -8 Q 116 6 102 -6" />
    <path {...chalk} d="M -70 0 L -74 70 M -40 4 L -38 70 M 30 4 L 26 70 M 56 6 L 60 70" />
    <path {...chalk} d="M -90 -16 Q -108 -24 -112 -4" />
  </g>
);

export const ChalkSack: React.FC<{ draw?: number }> = ({ draw = 1 }) => (
  <g opacity={draw}>
    <path {...chalk} d="M -60 -50 Q -26 -66 0 -60 Q 26 -66 60 -50 L 74 40 Q 76 78 0 80 Q -76 78 -74 40 Z" />
    <path {...chalk} d="M -26 -60 L -14 -84 M 26 -60 L 14 -84 M -16 -84 Q 0 -94 16 -84" />
    {[[-24, 4], [8, 20], [30, -8], [-6, 42], [22, 48]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3.5} fill={V4.cream} opacity={0.85} />
    ))}
  </g>
);

export const chalkStyle = chalk;
