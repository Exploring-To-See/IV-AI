import React from "react";
import { V4 } from "../tokens";

/* Clean, simplified vector hands + groceries for S03 (docs/qa.md D10: hands only).
   Flat fills + one shade tone each (screenprint). Layer ids are named for later designer swaps. */

/** Rounded "capsule" from (x1,y1) to (x2,y2) with width w — the building block of the iconographic hands. */
const Capsule: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w: number;
  fill: string;
}> = ({ x1, y1, x2, y2, w, fill }) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={fill}
    strokeWidth={w}
    strokeLinecap="round"
  />
);

/** Customer hand reaching in from the LEFT (top view), gripping a note by its left edge:
 *  palm behind the note, thumb lying on top of it, four fingertips showing under its lower edge.
 *  Local box ≈ 560 × 250. The note's top-left corner goes at NOTE_AT (render it via children). */
export const CUSTOMER_GRIP = { x: 352, y: 70 };
export const CustomerHand: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => (
  <g id="hand-customer">
    <g id="hand-customer-sleeve">
      <rect
        x="-300"
        y="64"
        width="520"
        height="150"
        rx="18"
        fill={V4.saffron}
      />
      <rect x="-300" y="172" width="520" height="42" rx="12" fill="#C9710F" />
      <rect x="196" y="60" width="30" height="158" rx="12" fill="#C9710F" />
    </g>
    <g id="hand-customer-hand">
      <rect
        x="218"
        y="92"
        width="80"
        height="100"
        rx="30"
        fill={V4.skinShade}
      />
      {/* fingertips under the note (drawn first, note covers their roots) */}
      {[0, 1, 2, 3].map((k) => (
        <Capsule
          key={k}
          x1={384 + k * 30}
          y1={168}
          x2={392 + k * 30}
          y2={214 - Math.abs(k - 1.5) * 6}
          w={26}
          fill={k % 2 ? V4.skinShade : V4.skin}
        />
      ))}
      <rect
        id="hand-customer-palm"
        x="262"
        y="74"
        width="140"
        height="132"
        rx="48"
        fill={V4.skin}
      />
      {children}
      {/* thumb on top of the note */}
      <Capsule x1={330} y1={98} x2={420} y2={116} w={34} fill={V4.skinLight} />
      <path
        d="M 404 104 C 414 106 422 110 426 116"
        stroke={V4.skinShade}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  </g>
);

/** Merchant (kirana uncle) hand from the RIGHT (top view): bare forearm, open palm up,
 *  four fingers fanned to the left, thumb up-left. PALM is the centre of the palm. */
export const MERCHANT_PALM = { x: 250, y: 150 };
export const MerchantHand: React.FC<{ cup?: number }> = ({ cup = 0 }) => {
  const curl = cup * 14; // fingers shorten slightly as the hand closes around the note
  const fingers = [
    { y: 104, len: 88, a: -9 },
    { y: 134, len: 100, a: -3 },
    { y: 164, len: 96, a: 3 },
    { y: 192, len: 78, a: 9 },
  ];
  return (
    <g id="hand-merchant">
      <rect
        id="hand-merchant-forearm"
        x="290"
        y="98"
        width="560"
        height="112"
        rx="40"
        fill={V4.skinShade}
      />
      <rect x="290" y="170" width="560" height="40" rx="18" fill="#7F5134" />
      <g id="hand-merchant-fingers">
        {fingers.map((q, i) => {
          const L = q.len - curl;
          const r = (q.a * Math.PI) / 180;
          return (
            <Capsule
              key={i}
              x1={200}
              y1={q.y}
              x2={200 - L * Math.cos(r)}
              y2={q.y + L * Math.sin(r)}
              w={27}
              fill={i % 2 ? V4.skin : V4.skinLight}
            />
          );
        })}
      </g>
      <rect
        id="hand-merchant-palm"
        x="178"
        y="86"
        width="150"
        height="128"
        rx="50"
        fill={V4.skin}
      />
      <ellipse
        cx="250"
        cy="152"
        rx="46"
        ry="34"
        fill={V4.skinLight}
        opacity="0.55"
      />
      <Capsule
        x1={232}
        y1={96}
        x2={186 - curl * 0.4}
        y2={48 + curl * 0.6}
        w={30}
        fill={V4.skin}
      />
    </g>
  );
};

/** Unbranded milk pouch (≈ 150 × 200). */
export const MilkPouch: React.FC = () => (
  <g id="item-milk">
    <path
      d="M 20 30 L 130 30 L 138 176 C 138 190 128 200 114 200 L 36 200 C 22 200 12 190 12 176 Z"
      fill={V4.cream}
    />
    <path d="M 20 30 L 44 6 L 106 6 L 130 30 Z" fill="#DCD2C1" />
    <path d="M 14 110 L 136 110 L 137 146 L 13 146 Z" fill={V4.teal} />
    <path
      d="M 75 58 C 88 74 94 84 94 92 C 94 102 86 108 75 108 C 64 108 56 102 56 92 C 56 84 62 74 75 58 Z"
      fill={V4.teal}
    />
    <path
      d="M 100 30 L 110 196 C 124 194 136 186 138 176 L 130 30 Z"
      fill="#DCD2C1"
      opacity="0.7"
    />
  </g>
);

/** Vegetables in a paper cone bag (≈ 230 × 220). */
export const VegBundle: React.FC = () => (
  <g id="item-veg">
    <path
      d="M 70 40 C 60 10 90 -6 104 20 C 110 -4 146 -2 142 28 C 164 12 190 30 170 58 Z"
      fill="#4E9A6A"
    />
    <path
      d="M 104 20 L 120 70 M 142 28 L 128 72"
      stroke="#2F6B4B"
      strokeWidth="4"
    />
    <circle cx="80" cy="84" r="34" fill="#E0643A" />
    <circle cx="146" cy="80" r="30" fill="#E0643A" />
    <path
      d="M 70 56 q 10 -10 20 0 M 136 52 q 10 -10 20 0"
      stroke="#2F6B4B"
      strokeWidth="5"
      fill="none"
    />
    <path d="M 18 96 L 212 96 L 176 216 L 54 216 Z" fill="#C79A63" />
    <path d="M 18 96 L 212 96 L 204 122 L 26 122 Z" fill="#B0844F" />
    <path d="M 118 122 L 110 216" stroke="#B0844F" strokeWidth="4" />
  </g>
);

/** Cutting-chai glass with steam (≈ 120 × 220). `t` drives the steam. */
export const ChaiGlass: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g id="item-chai">
    {[0, 1].map((k) => (
      <path
        key={k}
        d={`M ${48 + k * 26} 60 C ${36 + k * 26 + Math.sin(t / 9 + k) * 8} 36 ${64 + k * 26} 22 ${50 + k * 26 + Math.sin(t / 7 + k) * 6} 0`}
        stroke={V4.cream}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity={0.45}
      />
    ))}
    <path
      d="M 10 76 L 110 76 L 98 214 C 97 220 92 224 86 224 L 34 224 C 28 224 23 220 22 214 Z"
      fill="#E8DCC8"
      opacity="0.55"
    />
    <path
      d="M 14 104 L 106 104 L 98 214 C 97 220 92 224 86 224 L 34 224 C 28 224 23 220 22 214 Z"
      fill="#C9772E"
    />
    <path d="M 14 104 L 106 104 L 105 116 L 15 116 Z" fill="#E1A061" />
    {[130, 156, 182].map((y) => (
      <path
        key={y}
        d={`M ${16 + (y - 104) * 0.07} ${y} L ${104 - (y - 104) * 0.07} ${y}`}
        stroke="#A95E1E"
        strokeWidth="3"
        opacity="0.6"
      />
    ))}
    <path
      d="M 10 76 L 110 76"
      stroke={V4.cream}
      strokeWidth="4"
      opacity="0.8"
    />
  </g>
);
