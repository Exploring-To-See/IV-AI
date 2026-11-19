// Pixel sprites for IV-AI Office, drawn in code (no third-party tilesets).
// Ishu: the pixel version of the IV-AI Brahmand v3 toy (swept fringe, thick brows,
// stubble, broad smile, silver chain, teal printed camp-collar shirt).
// IV-AI bots: the IV-AI satellite (gold foil cube, screen face, dish, solar panels)
// with a band in their desk's colour.

const BOT = [
  '....dddddd....',
  '.....DDDD.....',
  '......oo......',
  '..oooooooooo..',
  '..ohhgggggGo..',
  'PPogssssssGoPP',
  'ppogsessesGopp',
  'PPogsmssmsGoPP',
  '..ogssmmssGo..',
  '..oggggggGGo..',
  '..ogaaaaaaGo..',
  '..oGgGgGgGGo..',
  '..oooooooooo..',
  '....oo..oo....',
];
const BOT_BLINK = BOT.map((r, i) => (i === 6 ? 'ppogssssssGopp' : r));

const ISHU = [
  '...HHHHHH...',
  '..HHHHHhHHH.',
  '.HHHHHHHHHH.',
  '.HHkkkkHHHH.',
  '.HkbbkkbbkH.',
  '.kkwekkwekk.',
  '.kkkkKkkkkk.',
  '.kuummmmuuk.',
  '..uuuuuuuu..',
  '....kkkk....',
  '..TTcTTcTT..',
  '.TTTtcctTTT.',
  'kTtTTTTTTtTk',
  'kTTTtTTtTTTk',
  '..TTTTTTTT..',
  '..jjjjjjjj..',
];
const LEGS = [
  ['..jjj..jjj..', '..jjj..jjj..', '..nnn..nnn..', '..NNN..NNN..'],
  ['..jjj...jjj.', '.jjj....jjj.', '.nnn....nnn.', '.NNN....NNN.'],
  ['...jjj.jjj..', '...jjj.jjj..', '...nnnnnnn..', '...NNN.NNN..'],
];
const ISHU_BLINK_ROW = '.kkkkkkkkkk.';

export const BASE = {
  o: '#1A1F2B', d: '#C9CED6', D: '#8A93A3', g: '#E9B949', G: '#B7862A', h: '#FFE08A',
  s: '#13203A', e: '#7CF3FF', m: '#7CF3FF', p: '#2F5DA8', P: '#8DB4F0',
  H: '#2A1B14', k: '#C68B5F', K: '#A8704A', b: '#1E140F', w: '#FFFFFF', u: '#9A7258',
  T: '#1F8A7A', t: '#8FE3CF', c: '#E6E9EF', j: '#1C1F2A', n: '#F4F4F4', N: '#B8BCC6',
};
// The mouth inside Ishu's face is a warm red, not the bot's screen cyan.
const ISHU_PAL = { ...BASE, m: '#7A3B2E', e: '#1E140F' };

function lighten(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.round(v + (255 - v) * amt);
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((v) => ch(v).toString(16).padStart(2, '0')).join('')}`;
}

function drawRows(ctx, rows, pal, x, y, px) {
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let c = 0; c < row.length; c++) {
      const col = pal[row[c]];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(Math.round(x + c * px), Math.round(y + r * px), px, px);
    }
  }
}

export function botRows(blink) { return blink ? BOT_BLINK : BOT; }

// Draw centred on (cx, bottom). px = device pixels per art pixel.
export function drawBot(ctx, cx, bottom, px, accent, { blink = false } = {}) {
  const rows = blink ? BOT_BLINK : BOT;
  drawRows(ctx, rows, { ...BASE, a: accent }, cx - 7 * px, bottom - rows.length * px, px);
}

export function drawPerson(ctx, cx, bottom, px, { shirt, frame = 0, blink = false } = {}) {
  const pal = shirt ? { ...ISHU_PAL, T: shirt, t: lighten(shirt, 0.5) } : ISHU_PAL;
  const body = ISHU.map((r, i) => (blink && i === 5 ? ISHU_BLINK_ROW : r));
  const rows = [...body, ...LEGS[frame % LEGS.length]];
  drawRows(ctx, rows, pal, cx - 6 * px, bottom - rows.length * px, px);
}

export const SIZE = { bot: { w: 14, h: 14 }, person: { w: 12, h: 20 } };

// Small portrait for the UI (data URL), cached per key.
const cache = new Map();
export function portrait(agent, skin = 'bots', size = 48) {
  const key = `${agent.id}:${skin}:${size}`;
  if (cache.has(key)) return cache.get(key);
  if (typeof document === 'undefined') return '';
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = size;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const asPerson = agent.kind === 'clone' || skin === 'clones';
  if (asPerson) {
    const px = Math.floor(size / 13);
    // Head and shoulders: rows 0-13 of the figure.
    const pal = agent.kind === 'clone' ? ISHU_PAL : { ...ISHU_PAL, T: agent.accent, t: lighten(agent.accent, 0.5) };
    drawRows(ctx, ISHU.slice(0, 14), pal, (size - 12 * px) / 2, size - 14 * px, px);
  } else {
    const px = Math.floor(size / 15);
    drawRows(ctx, BOT, { ...BASE, a: agent.accent }, (size - 14 * px) / 2, (size - 14 * px) / 2, px);
  }
  const url = cv.toDataURL();
  cache.set(key, url);
  return url;
}

export { lighten };
