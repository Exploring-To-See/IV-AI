// Seeded starfield as an SVG string, so every export is identical. stars(w, h, n, seed)
function stars(w, h, n, seed) {
  let s = seed >>> 0; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  let o = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`;
  for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, k = r(); o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${k > 0.96 ? 3 : k > 0.82 ? 2 : 1.2}" fill="#F5F0E6" fill-opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`; }
  return o + '</svg>';
}
// Shrink an element's font size until it fits its box (width, and height if given)
function fit(el, maxPx, minPx, maxW, maxH) {
  let px = maxPx; el.style.fontSize = px + 'px';
  while (px > minPx && (el.scrollWidth > maxW || (maxH && el.scrollHeight > maxH))) { px -= 2; el.style.fontSize = px + 'px'; }
  return px;
}
