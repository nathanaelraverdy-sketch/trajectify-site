// Shared by index.html (the curve test) and chiffre.html: the full-screen scene and its motion.
// Everything on screen (question, drawing or number, axes) breaks into small dots in the app's blue,
// and the dots fly to re-form the chart: the trajectories build from left to right, as time passes.
window.TRJ_SCENE = (function () {
  'use strict';

  const { N, V_MAX, V_MIN, monthOf, clamp, GROUPS, SHOWN_SET, displaySet } = window.TRJ_COURBE;
  // 10 of the model's 100 lines, about one in ten once sorted by 12-month value, so they keep the spread of the full
  // set and its five groups (4, 2, 2, 1, 1). Without week-to-week variations: the study does not observe them
  // (audit of 2026-12-22). The model's monthly points and end points are unchanged.
  // Two are pointed out, by rank: one ends above the starting weight (+5.7 %); one goes down to -7.8 % at month 6,
  // then back up to -4 %. Only one of each, so that regain does not look frequent: the study does not measure it.
  // The line at rank 81 (stable weight) stands for 85, which would end just above the starting weight: a second, unnamed gain.
  const RANKS = [5, 15, 25, 35, 45, 55, 65, 75, 81, 95];
  const EXAMPLES = { 95: 'gain', 65: 'regain' };
  const chartData = {
    ...window.TRJ_COURBE.chartData,
    sims: displaySet(SHOWN_SET, false).map(row => row.map(loss => -loss)).sort((p, q) => p.at(-1) - q.at(-1))
      .map((values, rank) => ({ values, kind: EXAMPLES[rank] || '', rank })).filter(({ rank }) => RANKS.includes(rank)),
  };
  const [a, b, c, d, e] = GROUPS;
  const study = {
    fr: [
      ['Ce que montre Trajectify', 'Les 10 lignes sont des exemples illustratifs, pas de vrais parcours de patients. Leurs points d’arrivée sont construits à partir des résultats publiés à un an ; leur forme entre le départ et un an est simulée. Elles représentent les cinq groupes de résultats. Un exemple de prise de poids et un exemple de reprise de poids sont mis en évidence. Trajectoires fictives à visée pédagogique : les formes des courbes et la fréquence des reprises de poids ne sont pas issues de données individuelles observées. Le point à 12 mois de la moyenne (−8,7 %) et les trois moyennes selon l’arrêt du traitement ont été observés dans l’étude : le trajet moyen en pointillé est une estimation à partir des courbes publiées. Une position à 3 ou 6 mois n’est pas un résultat attendu.'],
      ['Perte de poids à un an sur 100 personnes', `Moins de 5 % (poids stable ou en hausse compris) → ${a}. De 5 à moins de 10 % → ${b}. De 10 à moins de 15 % → ${c}. De 15 à moins de 20 % → ${d}. Au moins 20 % → ${e}.`],
    ],
    en: [
      ['What Trajectify shows', 'The 10 lines are illustrative examples, not real patient journeys. Their end points are built from the published one-year results; their shape between the start and one year is simulated. They represent the five groups of results. One example of weight gain and one of weight regain are highlighted. These are fictional journeys for education: the shapes of the curves and the frequency of weight regain do not come from observed individual data. The 12-month point of the average (−8.7%) and the three averages by treatment status were observed in the study: the dotted average path is an estimate from published curves. A position at 3 or 6 months is not an expected result.'],
      ['Weight loss at one year per 100 people', `Less than 5% (including stable weight or weight gain) → ${a}. 5% to under 10% → ${b}. 10% to under 15% → ${c}. 15% to under 20% → ${d}. At least 20% → ${e}.`],
    ],
  };
  // Who was studied
  const population = {
    fr: 'Une étude en vie réelle portant sur 6 477 adultes sans diabète de type 2 qui avaient commencé un médicament pour perdre du poids et dont le poids a été réévalué environ un an plus tard, y compris les participants qui avaient arrêté le traitement.',
    en: 'A real-world study involving 6,477 adults without type 2 diabetes who started weight-loss medication and had their weight reassessed approximately one year later, including participants who had discontinued treatment.',
  };
  // Shown on the chart as long as the simulated lines are
  const chartNote = {
    fr: 'Simulations — pas de vrais parcours de patients.',
    en: 'Simulated paths — not actual patient journeys.',
  };
  // Drawn on the chart while the two examples are pointed out
  const marks = {
    fr: { start: 'Poids initial', gain: 'Poids supérieur au poids initial', regain: 'Le poids diminue, puis remonte' },
    en: { start: 'Starting weight', gain: 'Weight above starting weight', regain: 'Weight decreases, then increases again' },
  };
  // Mean change at 12 months by treatment status, observed in the study (Gasoyan et al., 2025; n = 6,477)
  const STATUS = [-3.6, -6.8, -11.9];
  const statusText = {
    fr: {
      heading: ['Moyennes observées', 'à un an'],
      labels: [['Arrêt avant 3 mois'], ['Arrêt entre 3', 'et 12 mois'], ['Traitement', 'poursuivi']],
      note: ['Les lignes sont simulées et ne permettent pas', 'd’identifier qui a arrêté son traitement.'],
    },
    en: {
      heading: ['Observed averages', 'at one year'],
      labels: [['Stopped within', '3 months'], ['Stopped between', '3 and 12 months'], ['Treatment', 'continued']],
      note: ['The lines are simulated and cannot show', 'who stopped treatment.'],
    },
  };
  // One caption per step of the reveal, as [title, text, last line]. The study, its average, then three moments on
  // the same chart (the lines, the two examples, the averages by treatment status): each stays until the reader
  // presses "Continue", however long it takes.
  const stages = {
    fr: [
      ['Et dans la vraie vie ?', 'Une étude a suivi 6 477 adultes sans diabète de type 2 qui ont commencé un médicament pour perdre du poids et ont été pesés environ un an plus tard.'],
      ['8,7 %', 'Perte de poids moyenne après un an, y compris chez les personnes qui ont arrêté le traitement.', 'Mais une moyenne ne peut pas vous dire combien vous perdrez.'],
      ['Des évolutions très différentes', 'Exemples de trajectoires simulées. La ligne 0 % est le poids initial.'],
      ['Prise ou reprise de poids', 'Deux exemples : dans l’un, le poids dépasse le poids initial. Dans l’autre, il diminue, puis remonte.'],
      ['Pourquoi des résultats si différents ?', 'Dans cette étude, les personnes ayant arrêté leur traitement avaient, en moyenne, perdu moins de poids après un an. Mais les résultats variaient aussi au sein de chaque groupe.'],
    ],
    en: [
      ['What happened in real life?', 'A study followed 6,477 adults without type 2 diabetes who started weight-loss medication and had their weight measured about one year later.'],
      ['8.7%', 'Average weight loss after one year, including people who stopped treatment.', 'But an average cannot tell you how much weight you will lose.'],
      ['Very different journeys', 'Examples of simulated weight journeys. The 0% line is the starting weight.'],
      ['Weight gain or regain', 'Two examples: in one, weight rises above the starting weight. In the other, it decreases, then increases again.'],
      ['Why are results so different?', 'In this study, people who discontinued treatment lost less weight on average after one year. However, outcomes also varied widely within each group.'],
    ],
  };
  const continueLabel = { fr: 'Continuer', en: 'Continue' };
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const signed = (v, lang = document.documentElement.lang, digits = 2) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString(lang, { maximumFractionDigits: digits });

  // ---------------------------------------------------------------- Chart geometry, sized to the screen

  // Plot inside an element (CSS pixels). The plot is never taller than 1.3 × its width, and is centred.
  // `side` keeps room on the right for the observed averages; the heights do not change
  function geometry(svg, side = false) {
    const r = svg.getBoundingClientRect();
    const w = r.width, h = r.height;
    const m = { l: 38, r: 14, t: 14, b: 26 };
    const flat = h - m.t - m.b < 230;   // phone held sideways: the panel's words go on one line each
    const sideW = side ? (flat ? 200 : clamp(w * 0.36, 122, 150)) : 0;
    const plotW = w - m.l - (side ? sideW + 10 : m.r);
    const plotH = Math.min(h - m.t - m.b, (w - m.l - m.r) * 1.3);
    const y0 = m.t + (h - m.t - m.b - plotH) / 2;
    const g = { w, h, left: r.left, top: r.top, x0: m.l, x1: m.l + plotW, y0, y1: y0 + plotH, side: side && { x: w - sideW, w: sideW, flat } };
    g.X = mo => g.x0 + (mo / 12) * (g.x1 - g.x0);
    g.Y = v => g.y0 + ((V_MAX - v) / (V_MAX - V_MIN)) * (g.y1 - g.y0);
    g.pt = (i, v) => [g.X(monthOf(i)), g.Y(clamp(v, V_MIN - 2, V_MAX))];
    // Keep the original stroke for the drawing and its preview.
    g.path = (vals, upto = vals.length - 1) => {
      const stride = (N - 1) / (vals.length - 1);
      let d = '';
      for (let i = 0; i <= upto; i++) {
        if (vals[i] == null || Number.isNaN(vals[i])) continue;
        const [x, y] = g.pt(i * stride, vals[i]);
        d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      return d;
    };
    // Monotone cubic Hermite interpolation on a uniform grid (PCHIP).
    // Harmonic mean slopes, flat at reversals: no overshoot between samples.
    // The average uses its 13 monthly values directly.
    g.modelPath = values => {
      const dx = (g.x1 - g.x0) / (values.length - 1);
      const y = values.map(g.Y);
      const delta = y.slice(1).map((v, i) => v - y[i]);
      const slope = y.map((_, i) => {
        if (i === 0) return delta[0];
        if (i === delta.length) return delta[i - 1];
        const left = delta[i - 1], right = delta[i];
        return left * right <= 0 ? 0 : 2 * left * right / (left + right);
      });
      const point = (i, v) => (g.x0 + i * dx).toFixed(3) + ' ' + v.toFixed(3);
      let d = 'M' + point(0, y[0]);
      for (let i = 1; i < y.length; i++) {
        d += 'C' + point(i - 2/3, y[i - 1] + slope[i - 1] / 3)
          + ' ' + point(i - 1/3, y[i] - slope[i] / 3) + ' ' + point(i, y[i]);
      }
      return d;
    };
    // Screen coordinates
    g.sx = x => r.left + x;
    g.sy = y => r.top + y;
    return g;
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // Axes: a few light lines and labels. Returns the layers to draw in.
  function axes(svg, g, monthsLabel) {
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
    const grid = el('g', { class: 'grid' }, svg);
    for (const v of [10, 0, -10, -20, -30, -40]) {
      el('line', { x1: g.x0, x2: g.x1, y1: g.Y(v), y2: g.Y(v), class: v === 0 ? 'zero' : 'gridline' }, grid);
      el('text', { x: g.x0 - 6, y: g.Y(v) + 3.5, 'text-anchor': 'end', class: 'axis-text' }, grid).textContent = signed(v) + ' %';
    }
    for (const mo of g.x1 - g.x0 < 200 ? [0, 3, 6, 12] : [0, 3, 6, 9, 12]) {   // no room for 9 beside "12 months"
      el('text', { x: g.X(mo), y: g.y1 + 18, 'text-anchor': mo === 12 ? 'end' : 'middle', class: 'axis-text' }, grid)
        .textContent = mo === 12 ? `12 ${monthsLabel}` : mo;
    }
    const L = { grid };
    for (const name of ['band', 'sims', 'others', 'mean', 'user', 'tags', 'top', 'note', 'status']) L[name] = el('g', {}, svg);
    return L;
  }

  // A clip that uncovers the chart from left to right while the dots land
  function sweepClip(svg, g, id) {
    const defs = el('defs', {}, svg);
    const cp = el('clipPath', { id }, defs);
    const rect = el('rect', { x: 0, y: -20, width: 0, height: g.h + 40 }, cp);
    const full = () => rect.setAttribute('width', g.w + 20);
    return { set: x => (Number.isFinite(x) ? rect.setAttribute('width', Math.max(0, x)) : full()), full };
  }

  function tag(layer, g, text, v, cls, dy) {
    const e = el('text', { x: g.x1 - 2, y: g.Y(clamp(v, V_MIN, V_MAX)) + dy, 'text-anchor': 'end', class: 'tag ' + cls }, layer);
    e.textContent = text;
    return e;
  }

  // On narrow screens it starts further left, clear of the top line
  const note = (layer, g) => {
    const e = el('text', { x: clamp(g.x1 - 285, 0, g.x0), y: g.y0 + 6, class: 'chart-note' }, layer);
    e.textContent = chartNote[document.documentElement.lang === 'fr' ? 'fr' : 'en'];
    return e.textContent;   // for the chart's label: screen readers do not read text drawn in it
  };

  // The simulated lines, each with its dot at 12 months
  function examples(L, g, sims) {
    for (const { values, kind } of sims) {
      const cls = kind && ` example ${kind}`;
      el('path', { d: g.modelPath(values), class: 'sim' + cls }, L.sims);
      el('circle', { cx: g.x1, cy: g.Y(values.at(-1)), r: 2.5, class: 'end' + cls }, L.sims);
    }
  }

  // The words that go with the two examples, and the starting weight between them
  function drawMarks(layer, g, sims) {
    const mark = (name, x, y, anchor) => el('text', { x, y, 'text-anchor': anchor, class: 'mark', 'data-mark': name }, layer);
    const line = kind => sims.find(sim => sim.kind === kind).values;
    mark('gain', g.x1, g.Y(line('gain').at(-1)) - 11, 'end');
    mark('start', g.X(6.5), g.Y(0) + 13, 'middle');
    mark('regain', g.X(6), g.Y(Math.min(...line('regain'))) + 20, 'middle');
  }

  // The observed averages by treatment status, in a panel of their own beside the simulated lines: black like
  // the study's overall average, each marker at its true height, joined to its words. Returns them as text.
  function drawStatus(layer, g) {
    const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    const { heading, labels, note } = statusText[lang];
    const { x, w, flat } = g.side, LINE = 13, GAP = flat ? 3 : 9;
    const title = flat ? [heading.join(' ')] : heading;
    layer.textContent = '';
    const text = (words, px, py, cls) => { el('text', { x: px, y: py, class: cls }, layer).textContent = words; };
    // Blocks of words start level with their marker, then move apart evenly until none overlap
    const heights = labels.map(lines => 15 + (flat ? 0 : LINE * lines.length));
    const wanted = STATUS.map(v => g.Y(v) - 8);
    const tops = [];
    wanted.forEach((y, i) => { tops[i] = i ? Math.max(y, tops[i - 1] + heights[i - 1] + GAP) : y; });
    const highest = flat ? LINE + 14 : g.y0 + 2 * LINE + 16;
    const lift = Math.min(tops.reduce((sum, y, i) => sum + y - wanted[i], 0) / tops.length, tops[0] - highest);
    const start = tops[0] - lift - title.length * LINE - 14, bottom = tops[2] - lift + heights[2] + 8;
    el('rect', { x, y: start, width: w, height: bottom - start, rx: 12, class: 'status-panel' }, layer);
    title.forEach((words, i) => text(words, x + 10, start + 17 + i * LINE, 'status-heading'));
    STATUS.forEach((v, i) => {
      const y = g.Y(v), top = tops[i] - lift;
      el('path', { d: `M${x + 9} ${y}L${x + 21} ${top + 8}`, class: 'status-link' }, layer);
      el('path', { d: `M${x + 9} ${y - 5}l5 5l-5 5l-5 -5z`, class: 'status-marker' }, layer);
      text(`${signed(v)} %`, x + 25, top + 13, 'status-value');
      if (flat) text(labels[i].join(' '), x + 74, top + 13, 'status-label');
      else labels[i].forEach((words, k) => text(words, x + 25, top + 13 + LINE * (k + 1), 'status-label'));
    });
    note.forEach((words, i) => text(words, g.x0 + 2, (flat ? g.Y(-30) - 3 : g.Y(-30) + 15) + i * LINE, 'status-note'));
    return `${heading.join(' ')} : ${STATUS.map((v, i) => `${labels[i].join(' ')}, ${signed(v)} %`).join(' ; ')}.`;
  }

  // The average: a dotted path (estimated), then a solid dot at 12 months (observed in the study)
  function averageLine(L, g, values) {
    el('path', { d: g.modelPath(values), class: 'mean' }, L.mean);
    el('circle', { cx: g.x1, cy: g.Y(values.at(-1)), r: 5, class: 'mean-dot' }, L.mean);
  }

  // ---------------------------------------------------------------- Points to break apart / to re-form

  // Points every `gap` pixels along a polyline, in screen coordinates
  function polylinePoints(pts, gap) {
    const out = [];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / gap));
      for (let k = 0; k < n; k++) out.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]);
    }
    if (pts.length) out.push(pts[pts.length - 1]);
    return out;
  }
  const curvePoints = (g, vals, gap) => polylinePoints(vals.map((v, i) => { const [x, y] = g.pt(i, v); return [g.sx(x), g.sy(y)]; }), gap);

  // Wrap each word in a span, so the text can later be redrawn word by word and broken into dots
  function setWords(el, text) {
    el.innerHTML = text.split(' ').map(w => `<span class="w">${escapeHTML(w)}</span>`).join(' ');
  }

  // Dots covering the letters of an element's words (or of the element itself), in screen coordinates
  function textPoints(el, step = 2) {
    const W = Math.ceil(innerWidth), H = Math.ceil(innerHeight);
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const ctx = off.getContext('2d');
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    const words = el.querySelectorAll('.w');
    for (const w of (words.length ? words : [el])) {
      const r = w.getBoundingClientRect();
      if (!r.width) continue;
      const cs = getComputedStyle(w);   // each word in its own size (a smaller "%", for example)
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      ctx.fillText(w.textContent, r.left, r.top + r.height / 2 + parseFloat(cs.fontSize) * 0.04);
    }
    const data = ctx.getImageData(0, 0, W, H).data;
    const pts = [];
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 120) pts.push([x, y]);
    return pts;
  }

  // ---------------------------------------------------------------- The morph

  const hexToRgb = hex => {
    const m = hex.replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
    return m ? m.slice(1).map(h => parseInt(h, 16)) : [80, 110, 160];
  };
  const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  const easeInOut = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

  // sources: [{ x, y, c }] dots of what is on screen (c: hex colour)
  // targets: [{ x, y, c }] dots of the chart to form (c: the colour they take on landing)
  // x0, x1: screen span of the chart; onSweep(x) is called each frame with how far the chart is uncovered.
  function morph({ sources, targets, x0, x1, onSweep, onDone }) {
    if (reducedMotion || !sources.length || !targets.length) { onSweep?.(Infinity); onDone?.(); return; }
    const canvas = document.getElementById('fx');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = innerWidth, H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; canvas.hidden = false;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const BLUE = hexToRgb(css('--primary'));

    // Pair sources and targets by horizontal order (with a little shuffling): dots flow down into place
    const byX = arr => arr.map((p, i) => ({ p, k: p.x + (Math.random() - 0.5) * 90, i })).sort((a, b) => a.k - b.k).map(o => o.p);
    const src = byX(sources), tgt = byX(targets);
    const DISSOLVE = 420, SWEEP = 1000, FLIGHT = 1050, FADE = 380;
    const parts = tgt.map((t, j) => {
      const s = src[Math.floor(j * src.length / tgt.length)];
      const jitter = src.length < tgt.length ? 3 : 0;   // more targets than sources: spread the copies a little
      const sx = s.x + (Math.random() - 0.5) * jitter * 2, sy = s.y + (Math.random() - 0.5) * jitter * 2;
      const a = Math.random() * Math.PI * 2, drift = 4 + Math.random() * 16;
      const mx = (sx + t.x) / 2, my = (sy + t.y) / 2, len = Math.hypot(t.x - sx, t.y - sy);
      const side = (Math.random() - 0.5) * 0.9;
      return {
        sx, sy, dx: Math.cos(a) * drift, dy: Math.sin(a) * drift,
        // Curved flight: the control point is pushed sideways and slightly up
        cx: mx - (t.y - sy) / (len || 1) * len * side, cy: my + (t.x - sx) / (len || 1) * len * side - 40,
        tx: t.x, ty: t.y,
        from: hexToRgb(s.c), to: hexToRgb(t.c),
        delay: DISSOLVE * 0.6 + clamp((t.x - x0) / (x1 - x0), 0, 1) * SWEEP + Math.random() * 160,
        r: 1 + Math.random() * 0.9,
      };
    });
    // Sources that find no target drift away and fade
    const extra = src.length > tgt.length ? src.filter((_, i) => i % Math.ceil(src.length / (src.length - tgt.length)) === 0) : [];
    const strays = extra.map(s => ({ x: s.x, y: s.y, vx: (Math.random() - 0.5) * 80, vy: -20 - Math.random() * 60, c: hexToRgb(s.c) }));

    const t0 = performance.now();
    const total = DISSOLVE * 0.6 + SWEEP + 160 + FLIGHT + FADE;
    const frame = now => {
      const T = now - t0;
      ctx.clearRect(0, 0, W, H);
      // The chart uncovers behind the dots, just after they land
      onSweep?.(x0 + clamp((T - DISSOLVE * 0.6 - FLIGHT) / SWEEP, 0, 1) * (x1 - x0) + 6);
      for (const p of parts) {
        const d = clamp(T / DISSOLVE, 0, 1), sw = 1 - Math.pow(1 - d, 2);
        const bx = p.sx + p.dx * sw, by = p.sy + p.dy * sw;
        const u = clamp((T - p.delay) / FLIGHT, 0, 1), e = easeInOut(u);
        let x, y;
        if (u <= 0) { x = bx; y = by; }
        else {
          const q = 1 - e;
          x = q * q * bx + 2 * q * e * p.cx + e * e * p.tx;
          y = q * q * by + 2 * q * e * p.cy + e * e * p.ty;
        }
        // Colour: what it was → the app's blue while dissolving → its colour in the chart on landing
        const c = u < 0.75 ? mix(p.from, BLUE, d) : mix(BLUE, p.to, (u - 0.75) / 0.25);
        const after = T - p.delay - FLIGHT;
        const alpha = after > 0 ? 1 - clamp(after / FADE, 0, 1) : 1;
        if (alpha <= 0) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
        const r = p.r * (u > 0 && u < 1 ? 1.25 : 1);
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (const s of strays) {
        const k = clamp(T / 900, 0, 1);
        if (k >= 1) continue;
        ctx.globalAlpha = 1 - k;
        const c = mix(s.c, BLUE, k);
        ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
        ctx.fillRect(s.x + s.vx * k, s.y + s.vy * k, 1.6, 1.6);
      }
      ctx.globalAlpha = 1;
      if (T < total) requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, W, H); canvas.hidden = true; onSweep?.(Infinity); onDone?.(); }
    };
    requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- Building the chart without dots

  const wait = ms => new Promise(ok => setTimeout(ok, reducedMotion ? 0 : ms));

  // Draws a path from its start to its end
  function drawIn(path, ms) {
    return new Promise(ok => {
      if (reducedMotion) return ok();
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len} ${len}`;
      path.style.strokeDashoffset = len;
      path.getBoundingClientRect();
      path.style.transition = `stroke-dashoffset ${ms}ms cubic-bezier(.45, 0, .2, 1)`;
      path.style.strokeDashoffset = 0;
      setTimeout(() => { path.style.transition = ''; path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; ok(); }, ms + 40);
    });
  }

  // Step by step, each with its caption above the chart: the study, its average, the simulated lines, the two
  // examples alone in full colour, then the observed averages beside the faded lines. `redraw(true)` draws the chart
  // narrower, with the panel; `redraw(false)` the final one, without it: at full strength, a line that ends level with
  // a marker would look like someone who stopped treatment.
  async function reveal({ L, g, clip, sims, redraw }) {
    const caption = document.getElementById('stage'), next = document.getElementById('next'), button = next.querySelector('button');
    const langButton = document.getElementById('lang'), chart = L.sims.ownerSVGElement;
    let step = 0;
    const write = () => {
      const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
      const [title, text, last] = stages[lang][step];
      caption.innerHTML = (last ? `<b>${escapeHTML(title)}</b>` : escapeHTML(title)) + (text ? ` <span class="result-sub">${escapeHTML(text)}</span>` : '')
        + (last ? ` <span class="result-sub strong">${escapeHTML(last)}</span>` : '');
      button.textContent = continueLabel[lang];
      L.note.querySelector('.chart-note').textContent = chartNote[lang];
      if (g.side) drawStatus(L.status, g);
      L.note.querySelectorAll('.mark').forEach(mark => { mark.textContent = marks[lang][mark.dataset.mark]; });
    };
    const clear = async () => { caption.classList.add('out'); await wait(500); };
    const say = async i => {
      if (!caption.classList.contains('out')) await clear();
      step = i;
      write();
      caption.classList.remove('out');
    };
    const read = () => new Promise(ok => {
      next.classList.remove('out');
      const shown = performance.now();
      const press = () => {
        if (performance.now() - shown < 400) return;   // second half of a double click on the previous step
        button.removeEventListener('click', press);
        next.classList.add('out');
        ok();
      };
      button.addEventListener('click', press);
    });
    // The same chart, narrower or wider: it slides from one width to the other
    const resize = async side => {
      const before = g.x1;
      ({ L, g } = redraw(side));
      if (side) write();
      await slide(L, (before - g.x0) / (g.x1 - g.x0), g.x0);
    };
    langButton.addEventListener('click', write);   // after the page's own listener: the language is already changed

    drawMarks(L.note, g, sims);
    L.sims.style.visibility = 'hidden';
    L.note.style.opacity = 0;   // they come together, after the average
    await say(0);
    await read();
    await say(1);
    await Promise.all([sweep(clip, g, 1200), read()]);
    chart.classList.add('plain');   // at first the lines all look the same
    await say(2);
    const dots = L.sims.querySelectorAll('.end');
    dots.forEach(dot => { dot.style.opacity = 0; });   // each comes once its line is drawn
    await wait(650);   // the dots' own fade, still out of sight
    L.sims.style.visibility = L.note.style.opacity = '';
    L.note.classList.add('fade-in');
    await Promise.all(Array.from(L.sims.querySelectorAll('.sim'), path => drawIn(path, 1400)));
    dots.forEach(dot => { dot.style.opacity = ''; });
    await read();
    await say(3);
    chart.classList.remove('plain');
    chart.dataset.focus = 'examples';
    await read();
    await say(4);
    chart.dataset.focus = 'status';
    await wait(600);   // the lines fade first
    await resize(true);
    await read();
    langButton.removeEventListener('click', write);
    await clear();
    delete chart.dataset.focus;
    await resize(false);
    caption.textContent = '';   // no longer read by screen readers
  }

  // The chart goes from its former width (`k` times the new one) to the new one; the panel, if any, comes last
  async function slide(L, k, x0) {
    if (reducedMotion) return;
    const parts = [L.sims, L.mean, L.user, L.top, ...L.grid.querySelectorAll('line')];
    L.grid.querySelectorAll('text').forEach(text => text.animate([{ opacity: 0 }, { opacity: 1 }], 900));
    L.status.animate([{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], 1400);
    await Promise.all(parts.map(part => {
      part.style.transformOrigin = `${x0}px 0`;
      return part.animate([{ transform: `scaleX(${k})` }, { transform: 'none' }], { duration: 700, easing: 'ease-in-out' }).finished;
    }));
  }

  // Uncovers a clipped part of the chart from left to right
  function sweep(clip, g, ms) {
    return new Promise(ok => {
      if (reducedMotion) { clip.full(); return ok(); }
      const t0 = performance.now();
      const frame = now => {
        const u = clamp((now - t0) / ms, 0, 1);
        const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        clip.set(g.x0 + e * (g.x1 - g.x0) + 4);
        if (u < 1) requestAnimationFrame(frame); else { clip.full(); ok(); }
      };
      requestAnimationFrame(frame);
    });
  }

  // ---------------------------------------------------------------- Dots that leave by every edge

  // sources: [{ x, y }]. The dots are shared out evenly between the four edges (a quarter each),
  // and spread evenly along each edge, keeping their order around the number. Resolves when all are gone.
  function scatterToEdges(sources) {
    return new Promise(ok => {
      if (reducedMotion || !sources.length) return ok();
      const canvas = document.getElementById('fx');
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = innerWidth, H = innerHeight, M = 14;
      canvas.width = W * dpr; canvas.height = H * dpr; canvas.hidden = false;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      let blue, accent;
      function palette() {
        blue = hexToRgb(css('--primary'));
        accent = hexToRgb(css('--accent'));
      }
      palette();
      window.addEventListener('trajectify:theme', palette);
      const cx = sources.reduce((a, p) => a + p.x, 0) / sources.length;
      const cy = sources.reduce((a, p) => a + p.y, 0) / sources.length;
      // Order the dots around the number, starting at the top left corner and going clockwise
      const TAU = Math.PI * 2;
      const order = sources
        .map(p => ({ p, a: ((Math.atan2(p.y - cy, p.x - cx) + 0.75 * Math.PI) % TAU + TAU) % TAU }))
        .sort((a, b) => a.a - b.a);
      const n = order.length, per = Math.ceil(n / 4);
      const parts = order.map(({ p }, rank) => {
        const edge = Math.min(3, Math.floor(rank / per));
        const k = rank - edge * per, m = Math.min(per, n - edge * per);
        const u = (k + 0.5) / m;
        // top: left → right; right: top → bottom; bottom: right → left; left: bottom → top
        const [ex, ey] = [[u * W, -M], [W + M, u * H], [(1 - u) * W, H + M], [-M, (1 - u) * H]][edge];
        const a = Math.atan2(p.y - cy, p.x - cx), drift = 5 + Math.random() * 12;
        return {
          sx: p.x, sy: p.y, dx: Math.cos(a) * drift, dy: Math.sin(a) * drift, ex, ey,
          delay: 260 + Math.random() * 260, dur: 1000 + Math.random() * 350, r: 1 + Math.random() * 0.9,
        };
      });
      const SWELL = 320, total = 260 + 260 + 1350 + 50;
      const t0 = performance.now();
      const frame = now => {
        const T = now - t0;
        ctx.clearRect(0, 0, W, H);
        for (const q of parts) {
          const s = 1 - Math.pow(1 - clamp(T / SWELL, 0, 1), 2);
          const bx = q.sx + q.dx * s, by = q.sy + q.dy * s;
          const u = clamp((T - q.delay) / q.dur, 0, 1);
          if (u >= 1) continue;
          const e = easeInOut(u);
          const c = mix(accent, blue, s);
          ctx.globalAlpha = u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15;
          ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
          const r = q.r * (1 + 0.3 * Math.sin(u * Math.PI));
          ctx.fillRect(bx + (q.ex - bx) * e - r, by + (q.ey - by) * e - r, r * 2, r * 2);
        }
        ctx.globalAlpha = 1;
        if (T < total) requestAnimationFrame(frame);
        else {
          window.removeEventListener('trajectify:theme', palette);
          ctx.clearRect(0, 0, W, H);
          canvas.hidden = true;
          ok();
        }
      };
      requestAnimationFrame(frame);
    });
  }

  // ---------------------------------------------------------------- Small shared pieces

  // Language: FR / EN
  const LANGS = ['fr', 'en'];
  const STORAGE_KEY = 'trajectify-lang';
  function detectLanguage() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* storage unavailable */ }
    for (const l of navigator.languages || [navigator.language]) {
      const code = (l || '').slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return 'en';
  }
  // Language choice kept for this browsing session only (sessionStorage, erased when the tab is closed):
  // a preference the visitor asked for, nothing persistent (TRJ-V0-004).
  function saveLanguage(lang) { try { sessionStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ } }

  return {
    chartData, study, population, reducedMotion, css, escapeHTML, signed, geometry, el, axes, sweepClip, tag,
    polylinePoints, curvePoints, setWords, textPoints, morph, wait, drawIn, reveal, note, examples, drawStatus, averageLine, scatterToEdges, detectLanguage, saveLanguage,
  };
})();
