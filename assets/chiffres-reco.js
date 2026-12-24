// Recognises a number written with a finger, entirely in the browser (nothing is sent anywhere).
// Strokes are grouped into digits by their horizontal position, then each digit is matched with the
// $P point-cloud recogniser (Vatavu, Anthony & Wobbrock, 2012) against hand-made templates of 0 to 9.
// $P ignores stroke order and direction, so "4" or "5" written in one or two strokes both work.
window.TRJ_DIGITS = (function () {
  'use strict';

  const SAMPLES = 32;

  // ---- Templates, drawn in a 100 × 100 box (y goes down)
  const arc = (cx, cy, rx, ry, a0, a1, n = 16) =>
    Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const line = (x0, y0, x1, y1, n = 8) =>
    Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]);
  const PI = Math.PI;

  const TEMPLATES = {
    0: [
      [arc(50, 50, 30, 48, -PI / 2, 1.5 * PI, 24)],
      [arc(50, 50, 20, 48, -PI / 2, 1.5 * PI, 24)],
      [arc(50, 50, 38, 46, -0.6 * PI, 1.5 * PI, 24)],
    ],
    1: [
      [line(50, 0, 50, 100)],
      [[...line(30, 24, 50, 0, 4), ...line(50, 0, 50, 100)]],
      [[...line(30, 24, 50, 0, 4), ...line(50, 0, 50, 100)], line(28, 100, 72, 100, 5)],
      [line(56, 0, 44, 100)],
    ],
    2: [
      [[...arc(50, 30, 32, 28, PI, 2 * PI, 12), ...line(82, 30, 15, 100, 10), ...line(15, 100, 88, 100, 8)]],
      [[...arc(50, 32, 32, 30, 0.85 * PI, 2.1 * PI, 12), ...line(80, 44, 12, 100, 10), ...line(12, 100, 90, 98, 8)]],
      [[...arc(50, 30, 30, 28, PI, 2.15 * PI, 12), ...arc(70, 100, 58, 52, -0.75 * PI, -PI, 6), ...line(12, 100, 88, 100, 8)]],
    ],
    3: [
      [[...arc(48, 26, 30, 24, -0.85 * PI, 0.5 * PI, 14), ...arc(48, 74, 32, 26, -0.5 * PI, 0.85 * PI, 14)]],
      [[...line(15, 2, 80, 2, 6), ...line(80, 2, 40, 45, 6), ...arc(48, 72, 32, 28, -0.6 * PI, 0.85 * PI, 14)]],
      [[...arc(46, 25, 28, 23, -PI, 0.4 * PI, 14), ...arc(46, 73, 34, 27, -0.4 * PI, PI, 14)]],
    ],
    4: [
      [[...line(62, 0, 10, 68), ...line(10, 68, 90, 68)], line(66, 30, 66, 100)],
      [[...line(20, 0, 15, 60), ...line(15, 60, 85, 60)], line(70, 0, 70, 100)],
      [[...line(62, 0, 10, 68), ...line(10, 68, 90, 68)], line(66, 0, 66, 100)],
      [[...line(20, 0, 15, 60), ...line(15, 60, 85, 60), ...line(85, 60, 70, 0, 4), ...line(70, 0, 70, 100)]],
    ],
    5: [
      [line(80, 2, 28, 2), [...line(28, 2, 22, 45), ...arc(48, 70, 30, 28, -0.75 * PI, 0.8 * PI, 16)]],
      [[...line(80, 2, 28, 2), ...line(28, 2, 22, 45), ...arc(48, 70, 30, 28, -0.75 * PI, 0.8 * PI, 16)]],
      [[...line(28, 2, 22, 45), ...arc(48, 70, 30, 28, -0.75 * PI, 0.8 * PI, 16)], line(28, 2, 82, 2)],
    ],
    6: [
      [[...line(70, 2, 40, 25, 5), ...line(40, 25, 22, 60, 5), ...arc(50, 72, 28, 27, PI, 3 * PI, 20)]],
      [[...arc(80, 60, 58, 58, -0.6 * PI, -PI, 8), ...arc(50, 74, 28, 25, PI, 3 * PI, 20)]],
    ],
    7: [
      [[...line(10, 2, 90, 2), ...line(90, 2, 38, 100)]],
      [[...line(10, 2, 90, 2), ...line(90, 2, 38, 100)], line(40, 52, 76, 52, 5)],
      [[...line(12, 12, 12, 2, 2), ...line(12, 2, 88, 2), ...line(88, 2, 50, 100)]],
    ],
    8: [
      [[...arc(50, 26, 22, 24, 0.5 * PI, -1.5 * PI, 18), ...arc(50, 74, 28, 26, -0.5 * PI, 1.5 * PI, 18)]],
      [[...arc(50, 25, 24, 23, 0.5 * PI, 2.5 * PI, 18), ...arc(50, 74, 26, 26, -0.5 * PI, -2.5 * PI, 18)]],
    ],
    9: [
      [[...arc(48, 28, 28, 26, 0, 2 * PI, 20), ...line(76, 28, 70, 100)]],
      [[...arc(48, 28, 28, 26, 0, 2 * PI, 20), ...line(76, 28, 76, 100)]],
      [[...arc(48, 28, 28, 26, 0, 2 * PI, 20), ...arc(30, 28, 46, 72, 0, 0.6 * PI, 8)]],
    ],
  };

  // ---- $P
  const toPoints = strokes => {
    const pts = [];
    strokes.forEach((s, id) => s.forEach(([x, y]) => pts.push({ x, y, id })));
    return pts;
  };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function resample(points, n) {
    let len = 0;
    for (let i = 1; i < points.length; i++) if (points[i].id === points[i - 1].id) len += dist(points[i - 1], points[i]);
    const I = len / (n - 1);
    if (!(I > 0)) return Array.from({ length: n }, () => ({ ...points[0] }));
    const pts = points.map(p => ({ ...p }));
    const out = [{ ...pts[0] }];
    let D = 0;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].id !== pts[i - 1].id) continue;
      const d = dist(pts[i - 1], pts[i]);
      if (D + d >= I && d > 0) {
        const r = (I - D) / d;
        const q = { x: pts[i - 1].x + r * (pts[i].x - pts[i - 1].x), y: pts[i - 1].y + r * (pts[i].y - pts[i - 1].y), id: pts[i].id };
        out.push(q);
        pts.splice(i, 0, q);
        D = 0;
      } else D += d;
    }
    while (out.length < n) out.push({ ...pts[pts.length - 1] });
    return out.slice(0, n);
  }

  function normalize(strokes) {
    let pts = resample(toPoints(strokes), SAMPLES);
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const size = Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY) || 1;
    pts = pts.map(p => ({ x: (p.x - minX) / size, y: (p.y - minY) / size, id: p.id }));
    const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length, cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
    return pts.map(p => ({ x: p.x - cx, y: p.y - cy, id: p.id }));
  }

  function cloudDistance(a, b, start) {
    const n = a.length, matched = new Array(n).fill(false);
    let sum = 0, i = start;
    do {
      let min = Infinity, index = -1;
      for (let j = 0; j < n; j++) {
        if (matched[j]) continue;
        const d = dist(a[i], b[j]);
        if (d < min) { min = d; index = j; }
      }
      matched[index] = true;
      sum += (1 - ((i - start + n) % n) / n) * min;
      i = (i + 1) % n;
    } while (i !== start);
    return sum;
  }

  function greedyMatch(a, b) {
    const step = Math.floor(Math.pow(a.length, 0.5));
    let min = Infinity;
    for (let i = 0; i < a.length; i += step) min = Math.min(min, cloudDistance(a, b, i), cloudDistance(b, a, i));
    return min;
  }

  const CLOUDS = [];
  for (const digit in TEMPLATES) for (const strokes of TEMPLATES[digit]) {
    // Most people write digits taller than wide: without a narrow copy of each, a narrow 2 or 7 is read as a 1
    for (const width of digit === '1' ? [1] : [1, 0.6]) {
      CLOUDS.push({ digit: Number(digit), pts: normalize(strokes.map(s => s.map(([x, y]) => [x * width, y]))) });
    }
  }

  // Best and second-best digit for one group of strokes
  function recogniseDigit(strokes) {
    const pts = normalize(strokes);
    const best = {};
    for (const c of CLOUDS) {
      const d = greedyMatch(pts, c.pts);
      if (!(c.digit in best) || d < best[c.digit]) best[c.digit] = d;
    }
    const ranked = Object.entries(best).sort((a, b) => a[1] - b[1]);
    // Thin, tall strokes are almost always a 1, whatever the cloud says
    const xs = strokes.flat().map(p => p[0]), ys = strokes.flat().map(p => p[1]);
    const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    if (h > 0 && w / h < 0.22) return { digit: 1, distance: ranked[0][1] };
    return { digit: Number(ranked[0][0]), distance: ranked[0][1] };
  }

  // Group strokes that overlap horizontally: each group is one digit
  function segment(strokes) {
    const items = strokes
      .filter(s => s.length > 1)
      .map(s => { const xs = s.map(p => p[0]); return { s, x0: Math.min(...xs), x1: Math.max(...xs) }; })
      .sort((a, b) => a.x0 - b.x0);
    const groups = [];
    for (const it of items) {
      const g = groups[groups.length - 1];
      if (g) {
        const overlap = Math.min(g.x1, it.x1) - Math.max(g.x0, it.x0);
        const narrow = Math.max(4, Math.min(g.x1 - g.x0, it.x1 - it.x0));
        const centre = (it.x0 + it.x1) / 2;
        if (overlap > narrow * 0.3 || (centre > g.x0 && centre < g.x1)) {
          g.strokes.push(it.s); g.x0 = Math.min(g.x0, it.x0); g.x1 = Math.max(g.x1, it.x1);
          continue;
        }
      }
      groups.push({ strokes: [it.s], x0: it.x0, x1: it.x1 });
    }
    return groups;
  }

  // strokes: array of strokes, each an array of [x, y]. Returns { value, digits } or null.
  function recognise(strokes) {
    const groups = segment(strokes);
    if (!groups.length) return null;
    const digits = groups.map(g => recogniseDigit(g.strokes).digit);
    return { value: Number(digits.join('')), digits };
  }

  return { recognise, TEMPLATES };
})();
