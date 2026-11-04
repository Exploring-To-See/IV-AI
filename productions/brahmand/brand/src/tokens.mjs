// Brahmand design tokens. `color` is the UI/brand set (text, backgrounds, the one accent).
// `art` tints are for illustrations only (cast, planets), never for text or UI.
export const color = {
  night: '#0B1026',     // base background (deep space)
  abyss: '#060915',     // deepest shade, vignettes, outlines
  panel: '#161D44',     // cards and chips on Night
  line: '#2A3366',      // dividers, orbit lines
  starlight: '#F5F0E6', // main text, warm white
  mist: '#A9B1D6',      // secondary text on Night
  marigold: '#FFB547',  // the one warm accent: key word, CTA, the thing to look at
};
export const art = {
  outline: '#070A1A',
  skin: '#B97A55', skinShade: '#9C603F', blush: '#D9876A',
  hair: '#2E2448', hairHi: '#5B4A8C',
  teal: '#2F8F8A', tealShade: '#236F6B',
  denim: '#3A4A8C', denimShade: '#2C3A72',
  mouth: '#3B1424', tongue: '#E07A7A', teeth: '#FFFFFF',
  foil: '#C9963A', foilShade: '#9E7027', foilHi: '#E8C06A', scorch: '#4A3018',
  metal: '#C9CEDC', metalShade: '#8E95AB', white: '#EEF0F6',
  screen: '#0F1636', glow: '#BDF2FF',
  cell: '#2B55B8', cellLine: '#7FA6FF',
  violet: '#6C4BD8', blue: '#4FA3FF', coral: '#FF7A5C',
};
export const motion = {
  personality: 'Premium-calm (motion-design archetype): ease-out, no overshoot on text',
  easeOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
  easeInOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  textIn: '450ms', textOut: '250ms', cut: 'hard cut between scenes; camera pushes 3-6 s, ease-in-out',
  breathe: 'scale 1 -> 1.015 on the body, 3.2 s sine loop',
  hover: 'Pathik: y +/- 6 px, 4 s sine loop; dish rotates +/- 2 deg out of phase',
  blink: '4 frames closed at 30 fps, every 2.5 to 5 s (random), never during a mouth wide-open D',
  mouth: 'hard switch per frame, hold each shape at least 2 frames, no tween',
  speaker: 'speaker head tilts 2 to 4 deg toward the listener over 300 ms ease-out',
};
export const type = {
  display: 'Anek Devanagari (variable: wght 600-800, wdth 82-118), OFL',
  body: 'Mukta 500/600/800, OFL',
};
