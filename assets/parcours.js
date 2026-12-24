// Trial of 2026-12-24: five other drawings for the screen "Behind this average, very different results." (retenir.js).
//   1  Violeta's mock-up: seven illustrative curves, no box, no figure on the axis
//   2  Six journeys named in words, on the real scale, with the reader's own line
//   3  The same, over the 100 example lines, very pale
//   4  The same, leading to 100 dots piled up by result at one year
//   5  2 after the audit: calmer lines, three landmarks instead of six names, no line of the reader's
// 2 to 5 take their lines from the engine, unchanged. Orange: what the reader expects. Blue, always the same: illustrative
// examples. Black: the published average, a single point at one year.
window.TRJ_PARCOURS = (function () {
  'use strict';

  const S = window.TRJ_SCENE;
  const { el } = S;
  const MEAN = -window.TRJ_COURBE.MEAN_12, TOP = 15, LOW = -40;
  // The engine's values every three months, joined smoothly: [month, change] points
  const QUARTERS = [0, 3, 6, 9, 12];
  const SIMS = S.chartData.sims.map(line => QUARTERS.map(month => [month, line[month * (line.length - 1) / 12]]));
  // Six lines of the set, chosen for paths that differ; none ends close to the average
  const PICKED = [37, 20, 6, 75, 89, 97].map(i => SIMS[i]);
  // For 5, six others without a sharp turn, and the lines each landmark stands for
  const CALM = [37, 20, 4, 75, 82, 94].map(i => SIMS[i]), LANDMARKS = [[0, 0], [1, 2], [3, 5]];
  // The mock-up, read off the picture. Two curves are moved away from the average, so that none looks like its path
  const SKETCH = [
    [[0, 0], [1.4, -.2], [4, 4.4], [6.8, 7.4], [8.4, 7.1], [9.6, 7.8], [11, 10], [12, 10.8]],
    [[0, 0], [2, -4], [4.3, -6.3], [6.5, -4.4], [9.5, -.2], [11.4, 1.1], [12, 1]],
    [[0, 0], [2.5, -3], [5.6, -4.4], [12, -4.2]],
    [[0, 0], [2.5, -1.4], [4.5, -7], [6.5, -12], [8.8, -14.2], [12, -13.6]],
    [[0, 0], [2.5, -6.5], [4.5, -13], [6.5, -16.3], [9, -17.7], [12, -18.6]],
    [[0, 0], [2.3, -13], [4.3, -21.8], [6.4, -25.8], [8.5, -24], [10.5, -21], [12, -20.6]],
    [[0, 0], [2.4, -10.5], [5, -23.5], [7, -28.7], [8.8, -30.1], [12, -29.7]],
  ];
  const STEP = 420, last = values => values.at(-1)[1];

  const TEXT = {
    fr: {
      names: [['Prise de poids'], ['Poids stable'], ['Perte,', 'puis reprise'], ['Perte', 'progressive'], ['Perte rapide,', 'puis stable'], ['Perte plus', 'importante']],
      own: ['Votre attente'], mean: ['Moyenne', '8,7\u00a0% de perte'], start: 'Départ', end: '1\u00a0an',
      gain: 'Prise de poids', loss: 'Perte de poids', from: ['Poids', 'de départ'], average: 'Moyenne\u00a0: 8,7\u00a0%',
      1: ['Exemples illustratifs d’évolution du poids', 'Parcours illustratifs. Les courbes ne représentent ni\u00a0des patients réels ni la fréquence des\u00a0résultats.'],
      2: ['Six exemples simulés de parcours', 'Ni de vrais patients, ni la fréquence des\u00a0résultats. La forme avant un\u00a0an est une\u00a0hypothèse.'],
      3: ['Six parcours parmi 100\u00a0exemples simulés', 'Parcours simulés, pas de vrais patients. Leur\u00a0forme avant un\u00a0an est une\u00a0hypothèse.'],
      landmarks: [['Prise de poids'], ['Peu ou pas', 'de perte'], ['Perte plus', 'importante']], study: ['Moyenne de l’étude', '8,7\u00a0% de perte'],
      5: ['Six exemples simulés de parcours', 'Courbes simulées\u00a0: ni de vrais patients, ni\u00a0la\u00a0fréquence des résultats. Leur forme avant un\u00a0an est\u00a0supposée.'],
      4: ['Six exemples de parcours, 100\u00a0résultats à un\u00a0an', 'Chaque petit point\u00a0: 1\u00a0personne sur 100. Répartition et courbes simulées, forme supposée avant un\u00a0an.'],
    },
    en: {
      names: [['Weight gain'], ['Stable weight'], ['Loss,', 'then regain'], ['Gradual loss'], ['Fast loss,', 'then stable'], ['Larger loss']],
      own: ['Your', 'expectation'], mean: ['Average', '8.7% loss'], start: 'Start', end: '1\u00a0year',
      gain: 'Weight gain', loss: 'Weight loss', from: ['Starting', 'weight'], average: 'Average: 8.7%',
      1: ['Illustrative examples of weight change', 'Illustrative journeys. The curves show neither real patients nor how common each result\u00a0is.'],
      2: ['Six simulated example journeys', 'Neither real patients nor how common each result\u00a0is. The shape before one\u00a0year is an\u00a0assumption.'],
      3: ['Six journeys among 100\u00a0simulated examples', 'Simulated journeys, not real patients. Their\u00a0shape before one\u00a0year is an\u00a0assumption.'],
      landmarks: [['Weight gain'], ['Little or', 'no loss'], ['Larger loss']], study: ['Study average', '8.7% loss'],
      5: ['Six simulated example journeys', 'Simulated curves: neither real patients nor how common each result\u00a0is. Their shape before one\u00a0year is\u00a0assumed.'],
      4: ['Six example journeys, 100\u00a0results at one\u00a0year', 'Each small dot: 1\u00a0person in 100. Spread and curves are simulated, their shape before one\u00a0year assumed.'],
    },
  };

  // A smooth path through [month, change] points that never goes past them (monotone cubic, as in scene.js, for uneven steps).
  // `round`: softer turns, for the mock-up
  function smooth(points, X, Y, round) {
    const x = points.map(p => X(p[0])), y = points.map(p => Y(p[1])), n = x.length - 1;
    const rise = i => (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
    const slope = y.map((_, i) => {
      if (i === 0) return rise(0);
      if (i === n) return rise(n - 1);
      const a = rise(i - 1), b = rise(i);
      if (round) return (a * (x[i + 1] - x[i]) + b * (x[i] - x[i - 1])) / (x[i + 1] - x[i - 1]);
      return a * b <= 0 ? 0 : 2 * a * b / (a + b);
    });
    return y.slice(1).reduce((d, end, i) => {
      const third = (x[i + 1] - x[i]) / 3;
      return `${d}C${[x[i] + third, y[i] + slope[i] * third, x[i + 1] - third, end - slope[i + 1] * third, x[i + 1], end].map(v => v.toFixed(2)).join(' ')}`;
    }, `M${x[0].toFixed(2)} ${y[0].toFixed(2)}`);
  }

  // A plot between two corners, in the pixels of the drawing
  function plot(x0, x1, y0, y1, top = TOP, low = LOW, round = false) {
    const X = month => x0 + month / 12 * (x1 - x0), Y = v => y0 + (top - v) / (top - low) * (y1 - y0);
    return { x0, x1, y0, y1, low, X, Y, line: values => smooth(values, X, Y, round) };
  }
  const write = (parent, x, y, lines, attrs = {}, gap = 15) => {
    const text = el('text', { x, y, ...attrs }, parent);
    lines.forEach((line, i) => { el('tspan', { x, ...(i ? { dy: gap } : {}) }, text).textContent = line; });
    return text;
  };
  const percent = v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}${document.documentElement.lang === 'fr' ? '\u00a0' : ''}%`;

  function grid(layer, g, words) {
    for (const v of [10, 0, -10, -20, -30, -40].filter(v => v >= g.low)) {
      el('line', { x1: g.x0, x2: g.x1, y1: g.Y(v), y2: g.Y(v), class: v ? 'gridline' : 'zero' }, layer);
      if (g.Y(0) - g.Y(10) > 18 || v % 20 === 0) write(layer, g.x0 - 8, g.Y(v) + 4, [percent(v)], { 'text-anchor': 'end' });
    }
    if (g.x1 - g.x0 > 70) write(layer, g.x0, g.y1 + 19, [words.start]);
    write(layer, g.x1, g.y1 + 19, [words.end], { 'text-anchor': 'middle' });
  }

  // The reader's drawing, or the level of their number
  function own(layer, g, mine) {
    if (!mine) return;
    const values = mine.map(v => Math.max(LOW, Math.min(TOP, v)));
    el('path', { d: values.map((v, i) => `${i ? 'L' : 'M'}${g.X(i / (values.length - 1) * 12).toFixed(1)} ${g.Y(v).toFixed(1)}`).join(''), class: values.length > 2 ? 'user' : 'estimate' }, layer);
    const near = Math.abs(g.Y(values.at(-1)) - g.Y(MEAN)) < 9;   // it stays visible around the average
    el('circle', { cx: g.x1, cy: g.Y(values.at(-1)), r: near ? 10.5 : 5.5, class: 'start' }, layer);
  }
  // A line that is drawn, then its end
  function journey(layer, g, values, i, dot = 4.5) {
    const group = el('g', { class: 'path', style: `--at:${i * STEP}ms` }, layer);
    el('path', { d: g.line(values), pathLength: 1 }, group);
    const end = el('g', {}, group);
    el('circle', { cx: g.x1, cy: g.Y(last(values)), r: dot }, end);
    return end;
  }
  const mean = (layer, g, lines) => {
    const end = el('g', {}, el('g', { class: 'path average-point', style: `--at:${lines * STEP}ms` }, layer));
    el('circle', { cx: g.x1, cy: g.Y(MEAN), r: 7 }, end);
    return end;
  };

  // The names in a column, each beside the end of its line, moved apart when two of them would touch
  function names(g, x, items, bottom) {
    const LINE = 15, GAP = Math.min(5, Math.max(0, (bottom - g.y0 - items.reduce((sum, item) => sum + item.words.length * LINE, 0)) / items.length));
    for (const item of items) { item.h = item.words.length * LINE + GAP; item.at = item.y; }
    items.sort((a, b) => a.y - b.y || a.rank - b.rank);
    for (let turn = 0; turn < 200; turn++) {
      items.forEach((item, i) => {
        const next = items[i + 1], over = next && item.at + item.h / 2 - (next.at - next.h / 2);
        if (over > 0) { item.at -= over / 2; next.at += over / 2; }
        item.at = Math.max(g.y0 - 6 + item.h / 2, Math.min(bottom - item.h / 2, item.at));
      });
    }
    for (const { layer, words, at, y, from, cls } of items) {
      if (Math.abs(at - y) > 6) el('path', { d: `M${from} ${y}L${x - 5} ${at}`, class: `tie ${cls}` }, layer);
      write(layer, x, at + 4.5 - (words.length - 1) * LINE / 2, words, { class: `name ${cls}` });
    }
  }

  // 2 to 4: the names on the right
  function chart(svg, words, mine) {
    const { width: w, height: h } = svg.getBoundingClientRect(), wide = w > 480;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const column = wide ? 116 : 104, pile = kind === '4' ? (wide ? 118 : 70) : 0;
    const g = plot(wide ? 58 : 44, w - column - pile - 10, 8, h - 26);
    const layer = name => el('g', { class: name }, svg);
    const back = layer('grid'), all = layer('all'), dots = layer('dots'), lines = layer('lines'), reader = layer('reader'), top = layer('top');
    grid(back, g, words);
    if (kind === '3') for (const values of SIMS) if (!PICKED.includes(values)) el('path', { d: g.line(values), class: 'pale' }, all);
    let edge = g.x1;
    if (kind === '4') {
      // One row for every 2.5 points, starting from the average: no dot is on its level
      const HIGH = 2.5, rows = new Map(), step = Math.min(pile / 11, wide ? 10 : 6.2);
      const row = v => Math.floor((v - MEAN) / HIGH);
      for (const values of [...PICKED, ...SIMS.filter(line => !PICKED.includes(line))]) {
        const k = row(last(values)), n = rows.get(k) || 0;
        rows.set(k, n + 1);
        el('circle', { cx: g.x1 + 15 + n * step, cy: g.Y(MEAN + (k + .5) * HIGH), r: step * .39 }, dots);
      }
      edge = g.x1 + pile;
      el('path', { d: `M${g.x1} ${g.Y(MEAN)}H${edge + 5}`, class: 'level' }, dots);
    }
    const x = edge + 15, items = [];
    own(reader, g, mine);
    if (mine) items.push({ layer: reader, words: words.own, y: g.Y(Math.max(LOW, Math.min(TOP, mine.at(-1)))), cls: 'own', rank: 1 });
    PICKED.forEach((values, i) => items.push({ layer: journey(lines, g, values, i), words: words.names[i], y: g.Y(last(values)), cls: '', rank: 0 }));
    items.push({ layer: mean(top, g, PICKED.length), words: words.mean, y: g.Y(MEAN), cls: 'strong', rank: 2 });
    for (const item of items) item.from = kind === '4' ? edge + 7 : g.x1 + 8;
    names(g, x, items, g.y1 + 6);
  }

  // 5: a landmark beside the ends it stands for, tied together by a fine bracket
  function calm(svg, words) {
    const { width: w, height: h } = svg.getBoundingClientRect(), wide = w > 480;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const g = plot(wide ? 58 : 44, w - (wide ? 150 : 141), 8, h - 26, 12, -30, true), x = g.x1 + 21;
    grid(el('g', { class: 'grid' }, svg), g, words);
    const beside = (layer, y, lines, cls = '') => write(layer, x, y + 4.5 - (lines.length - 1) * 7.5, lines, { class: `name ${cls}` });
    const ends = CALM.map((values, i) => journey(svg, g, values, i));
    LANDMARKS.forEach(([from, to], i) => {
      const [y0, y1] = [from, to].map(k => g.Y(last(CALM[k])));
      if (y1 > y0) el('path', { d: `M${g.x1 + 9} ${y0}h4V${y1}h-4`, class: 'bracket' }, ends[to]);
      const lines = words.landmarks[i], clear = g.Y(MEAN) - 15 * (1 + lines.length / 2) - 2;   // the names never touch the average's
      beside(ends[to], y1 < g.Y(MEAN) ? Math.min((y0 + y1) / 2, clear) : (y0 + y1) / 2, lines);
    });
    beside(mean(svg, g, CALM.length), g.Y(MEAN), words.study, 'strong');
  }

  // 1: the mock-up. Words for the two sides, the average named beside its point
  function sketch(svg, words) {
    const { width: w, height: h } = svg.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const g = plot(8, w - 10, 6, h - 26, 16, -35, true), back = el('g', { class: 'grid' }, svg);
    el('line', { x1: g.x0, x2: g.x1, y1: g.Y(0), y2: g.Y(0), class: 'zero' }, back);
    write(back, g.x0, g.y0 + 8, [words.gain]);
    write(back, g.x0, g.Y(0) - 25, words.from);
    write(back, g.x0, g.y1 - 8, [words.loss]);
    write(back, g.x0, g.y1 + 19, [words.start]);
    write(back, g.x1, g.y1 + 19, [words.end], { 'text-anchor': 'end' });
    SKETCH.forEach((values, i) => journey(svg, g, values, i, 0));
    el('circle', { cx: g.x0, cy: g.Y(0), r: 5.5, class: 'origin' }, svg);
    write(mean(svg, g, SKETCH.length), g.x1 - 13, g.Y(MEAN) + 5, [words.average], { 'text-anchor': 'end', class: 'name strong' });
  }

  const language = () => TEXT[document.documentElement.lang === 'fr' ? 'fr' : 'en'];
  const kind = document.documentElement.dataset.graph;
  const drawing = { 1: sketch, 5: calm }[kind] || chart;
  return {
    kind,
    DRAWN: (kind === '1' ? SKETCH : PICKED).length * STEP + 700,   // ms until the average is shown
    // The words above the chart and under it, and what a screen reader says of the lines
    words: () => { const words = language(); return { text: words[kind][0], note: words[kind][1], spoken: [...(kind === '1' ? [[words.gain], [words.loss]] : kind === '5' ? words.landmarks : [...words.names, ...(S.own ? [words.own] : [])]), kind === '5' ? words.study : words.mean].map(lines => lines.join(' ')).join(', ') }; },
    draw(svg) { svg.textContent = ''; drawing(svg, language(), S.own); },
  };
})();
