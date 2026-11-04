// IV-AI channel-2 design tokens. `color` = UI/brand set (text, backgrounds, accents).
// `art` = illustration tints for the cast and props only, never for text or UI.
export const color = {
  ink: '#171B23',      // base background: warm slate ink
  abyss: '#0E1117',    // deepest shade, vignettes
  slate: '#222833',    // cards, chips, table plinth
  line: '#3A4352',     // dividers, grid lines
  paper: '#F3EEE4',    // main text, a warm white
  mist: '#A9B2C0',     // secondary text
  beam: '#19D3C5',     // accent 1: IV-AI's light, "built / running", the thing to look at
  kesar: '#F2792C',    // accent 2: Ishu's warmth, "proposed / under construction", the CTA
};
export const art = {
  // Ishu
  skin: '#A86D48', skinShade: '#6B3B26', skinLit: '#D49A6C', blush: '#D9775C',
  hair: '#1B1620', hairShade: '#0C0A10', hairLit: '#4B4560',
  shirt: '#B4532E', shirtShade: '#5E2415', shirtLit: '#E88A55',
  tee: '#EFE6D2', teeShade: '#A99F8A',
  jeans: '#2C3A5E', jeansShade: '#161E36', jeansLit: '#4F6192',
  shoe: '#E9E5DA', shoeShade: '#8C8798', sole: '#F2792C',
  helmet: '#F3EEE4', helmetShade: '#A9A397', vest: '#FF8F1F', vestShade: '#B4560B', reflect: '#E6F2C9',
  pen: '#19D3C5',
  eyeWhite: '#F6F1E7', iris: '#2A1A12', mouth: '#34121B', tongue: '#D46A6A', teeth: '#F8F4EA',
  // IV-AI
  glassHi: '#E9FFFB', glass: '#7BEBDD', beamDeep: '#0B6E73', core: '#FFF3D0', coreWarm: '#FFD58A', inkFace: '#08363A',
  // shared lights
  warmKey: '#FFC46B', rimBeam: '#7DEFE3', rimCool: '#9FB4FF',
};
export const motion = {
  personality: 'Calm-clever: ease-out on every entrance, no overshoot on text; IV-AI floats, Ishu reacts with his eyebrows first',
  easeOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
  easeInOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  textIn: '450ms', textOut: '250ms',
  breathe: 'Ishu: body scale 1 -> 1.012, 3.4 s sine loop',
  hover: 'IV-AI: y +/- 8 px over 3.6 s sine, ring rotates 360 deg per 24 s, beam fingertip orbits a 5 px circle while drawing',
  blink: '4 frames closed at 30 fps, every 2.5 to 5 s (random), never during a wide-open D mouth',
  mouth: 'hard switch per frame, hold each shape at least 2 frames, no tween between mouths',
  reaction: 'Ishu: eyebrows move first (80 ms ahead of the head), head tilts 3 to 5 deg toward IV-AI over 300 ms ease-out',
};
