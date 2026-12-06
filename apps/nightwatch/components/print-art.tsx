/**
 * Two-ink "club flyer" artwork for listings with no verified image (Direction A's poster system):
 * one bright paper colour and one Midnight ink, five line motifs, picked and mirrored from a seed.
 * Pure SVG, no state, so it renders on the server and costs nothing.
 */
const FIELDS = ["#ff5938", "#deb4cf", "#ffc387", "#aab9ff", "#b7d2ac"];
const INK = "#0e1430";

export function seedOf(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function fieldFor(seed: string) {
  return FIELDS[seedOf(seed) % FIELDS.length];
}

function slinky() {
  const out: string[] = [];
  for (let i = 0; i <= 34; i++) {
    const t = i / 34, u = 1 - t;
    const x = u * u * 30 + 2 * u * t * 330 + t * t * 360, y = u * u * 430 + 2 * u * t * 470 + t * t * 110;
    const dx = 2 * u * (330 - 30) + 2 * t * (360 - 330), dy = 2 * u * (470 - 430) + 2 * t * (110 - 470);
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    out.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="34" ry="118" transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
  }
  return `<g fill="none" stroke="${INK}" stroke-width="2.2">${out.join("")}</g>`;
}

function sunset(field: string) {
  const lines: string[] = [];
  for (let y = 262, k = 0; y < 520; y += 11, k++) {
    const amp = 2 + k * 0.9;
    let d = `M-10 ${y}`;
    for (let x = -10; x <= 410; x += 20) d += ` Q${x + 10} ${y + (k % 2 ? amp : -amp)} ${x + 20} ${y}`;
    lines.push(`<path d="${d}"/>`);
  }
  return `<circle cx="200" cy="230" r="104" fill="#fff1d6"/><rect y="256" width="400" height="260" fill="${field}"/><g fill="none" stroke="${INK}" stroke-width="2.2">${lines.join("")}</g>`;
}

function bolt(id: string) {
  const pts = "160,30 312,30 236,196 336,196 118,480 192,268 92,268";
  return `<defs><pattern id="h${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="9" stroke="${INK}" stroke-width="2.4"/></pattern></defs><polygon points="${pts}" transform="translate(16 16)" fill="none" stroke="${INK}" stroke-width="1.6"/><polygon points="${pts}" fill="url(#h${id})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
}

function moire() {
  const a: string[] = [], b: string[] = [];
  for (let r = 8; r < 320; r += 9) { a.push(`<circle cx="160" cy="220" r="${r}"/>`); b.push(`<circle cx="250" cy="290" r="${r}"/>`); }
  return `<g fill="none" stroke="${INK}" stroke-width="1.6"><g>${a.join("")}</g><g opacity=".85">${b.join("")}</g></g>`;
}

function halftone() {
  const d: string[] = [];
  for (let y = 7; y < 510; y += 15) for (let x = 7 + ((y / 15) % 2) * 7; x < 410; x += 15) {
    const dist = Math.hypot(x - 300, y - 120), r = Math.max(0, 6.6 - dist / 62);
    if (r > 0.5) d.push(`<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}"/>`);
  }
  return `<g fill="${INK}">${d.join("")}</g>`;
}

export function PrintArt({ seed, className }: { seed: string; className?: string }) {
  const h = seedOf(seed), field = FIELDS[h % FIELDS.length], motif = (h >>> 3) % 5, flip = (h >>> 6) & 1;
  const id = (h % 99991).toString(36);
  const body = [slinky(), sunset(field), bolt(id), moire(), halftone()][motif];
  return (
    <svg aria-hidden viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className={className}
      dangerouslySetInnerHTML={{ __html: `<rect width="400" height="500" fill="${field}"/><g${flip ? ' transform="translate(400 0) scale(-1 1)"' : ""}>${body}</g>` }} />
  );
}
