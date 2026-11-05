// Text width in px for live SVG text (word underlines, highlight strips). Measured with the real font
// via canvas; a value is cached only once that font has loaded, so an early pass never sticks.
const cache = new Map<string, number>();

export function measureText(text: string, font: string): number {
  const key = `${font}|${text}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const doc = (globalThis as { document?: Document }).document;
  const ctx = doc?.createElement("canvas").getContext("2d");
  if (!ctx) return text.length * 0.55 * parseFloat(font.match(/(\d+)px/)?.[1] ?? "40");
  ctx.font = font;
  const w = ctx.measureText(text).width;
  if (doc?.fonts?.check(font, text)) cache.set(key, w);
  return w;
}
