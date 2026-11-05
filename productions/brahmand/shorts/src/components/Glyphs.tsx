import React from "react";

// Poppins/Inter (Google subsets) have no → (U+2192) or ✓ (U+2713). Draw them so they never fall
// back to a random system font; the visible text still matches the script exactly.
const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    style={{
      width: "0.9em",
      height: "0.9em",
      verticalAlign: "-0.08em",
      overflow: "visible",
    }}
  >
    <path
      d="M3 12 H19 M13 5.5 L19.5 12 L13 18.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const Check = () => (
  <svg
    viewBox="0 0 24 24"
    style={{
      width: "0.85em",
      height: "0.85em",
      verticalAlign: "-0.06em",
      overflow: "visible",
    }}
  >
    <path
      d="M4 12.5 L9.5 18 L20 6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function glyphText(text: string): React.ReactNode {
  if (!/[→✓]/.test(text)) return text;
  return text
    .split(/([→✓])/)
    .map((part, i) =>
      part === "→" ? (
        <Arrow key={i} />
      ) : part === "✓" ? (
        <Check key={i} />
      ) : (
        part
      ),
    );
}
