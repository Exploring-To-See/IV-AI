// BitSense design tokens (kickoff §5). Every component reads from here.
export const CANVAS = { width: 1080, height: 1920, fps: 30 } as const;

export const COLORS = {
  navy: "#0B1426", // base background
  navyLight: "#16223A",
  navyDeep: "#070D19",
  orange: "#F7931A", // Ledger Line + highlight words
  cream: "#F5EFE6", // paper, cards
  creamShade: "#E6DDCF",
  paper: "#E9E4DA", // drained, "just paper"
  gold: "#C9A227", // coins, value
  goldLight: "#E3C35A",
  silver: "#B9C0C8",
  teal: "#2EC4B6", // "sense", positive moments
  brick: "#D64545", // problems, broken
  ink: "#1B2233", // dark line work on cream
  clay: "#B7835A",
  clayDark: "#8E5F3D",
  wood: "#8A5A3B",
  woodDark: "#5E3C27",
  chalk: "#EDEFE8",
  board: "#1F3A33",
} as const;

// All text + key visuals stay inside this box (Reels/Shorts UI covers the rest).
export const SAFE = { left: 80, right: 960, top: 240, bottom: 1480 } as const;
export const SAFE_W = SAFE.right - SAFE.left;

export const CAPTION = {
  top: 1250,
  bottom: 1420,
  size: 78,
  maxWidth: 880,
} as const;

export const TYPE = {
  headline: 120,
  hookSlam: 118,
  label: 44,
  small: 30,
  tag: 26,
} as const;
