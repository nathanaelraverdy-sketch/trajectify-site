// Shared by index.html (the curve test) and chiffre.html: the full-screen scene and its motion.
// Everything on screen (question, drawing or number, axes) breaks into small dots in the app's blue,
// and the dots fly to re-form the chart: the trajectories build from left to right, as time passes.
window.TRJ_SCENE = (function () {
  'use strict';

  const { N, V_MAX, V_MIN, monthOf, clamp, GROUPS, SHOWN_SET, MEAN_12, displaySet } = window.TRJ_COURBE;
  // The 100 lines without week-to-week variations: the study does not observe them (audit of 2026-12-22).
  // The monthly points and the 12-month values are the model's, unchanged.
  const chartData = { ...window.TRJ_COURBE.chartData, sims: displaySet(SHOWN_SET, false).map(row => row.map(loss => -loss)) };
  const [a, b, c, d, e] = GROUPS;
  // Who was studied
  const population = {
    fr: 'Une étude en vie réelle portant sur 6 477 adultes sans diabète de type 2 qui avaient commencé un médicament pour perdre du poids et dont le poids a été réévalué environ un an plus tard, y compris les participants qui avaient arrêté le traitement.',
    en: 'A real-world study involving 6,477 adults without type 2 diabetes who started weight-loss medication and had their weight reassessed approximately one year later, including participants who had discontinued treatment.',
  };
  const study = {
    fr: [
      ['L’étude', population.fr],
      ['Publié, estimé ou simulé\u00a0?', 'Publié\u00a0: la perte de poids moyenne à un an (8,7\u00a0%), les moyennes selon l’arrêt ou la poursuite du traitement et la répartition des résultats à un an. Ces chiffres viennent de l’étude.\nEstimé\u00a0: le trajet de cette moyenne entre le départ et un an. Nous l’avons relevé sur un graphique de l’étude, c’est une approximation. Il a servi à construire les 100\u00a0lignes, mais il n’est pas dessiné\u00a0: la moyenne est un seul point, à un an.\nSimulé\u00a0: les 100\u00a0lignes de la partie facultative. Ce ne sont pas de vrais parcours de patients. Leurs points d’arrivée sont construits à partir des résultats publiés à un an, leur forme avant un an est simulée. Une position à 3 ou 6\u00a0mois n’est pas un résultat attendu.\nLes cinq courbes annotées sont de simples schémas\u00a0: elles n’indiquent pas la fréquence des résultats.'],
      ['Pourquoi les résultats diffèrent', 'Dans l’étude, une perte d’au moins 10\u00a0% du poids en un an était plus fréquente avec l’un des deux médicaments étudiés, avec une dose élevée et chez les personnes qui n’avaient pas arrêté le traitement, ou l’avaient arrêté plus tard. Un traitement y est compté comme arrêté après plus de 90\u00a0jours sans médicament\u00a0: dans les 3 premiers mois, ou entre 3 et 12 mois. Sinon, il est compté comme poursuivi, même avec une interruption plus courte ou un changement de médicament. Ce sont des associations, pas des causes prouvées. L’étude n’a pas relevé la participation à des programmes portant sur le mode de vie ni l’accompagnement nutritionnel\u00a0: elle ne permet donc pas d’évaluer le rôle de l’alimentation ou de l’activité physique. Les autres facteurs affichés sont généraux\u00a0: ils ne sont pas des résultats de cette étude.'],
      ['Perte de poids à un an sur 100 personnes', `Moins de 5 % (poids stable ou en hausse compris) → ${a}. De 5 à moins de 10 % → ${b}. De 10 à moins de 15 % → ${c}. De 15 à moins de 20 % → ${d}. Au moins 20 % → ${e}.`],
    ],
    en: [
      ['The study', population.en],
      ['Published, estimated or simulated?', 'Published: the average weight loss at one year (8.7%), the averages for people who stopped or continued treatment, and the spread of results at one year. These figures come from the study.\nEstimated: the path of that average between the start and one year. We read it from a chart in the study, so it is an approximation. It helped to build the 100\u00a0lines, but it is not drawn: the average is a single point, at one year.\nSimulated: the 100\u00a0lines in the optional part. They are not real patient journeys. Their end points are built from the published one-year results; their shape before one year is simulated. A position at 3 or 6\u00a0months is not an expected result.\nThe five labelled curves are simple sketches: they do not show how common each result is.'],
      ['Why results differ', 'In the study, losing at least 10% of body weight in one year was more common with one of the two medications studied, with a high dose, and among people who had not stopped treatment or had stopped later. Treatment is counted there as stopped after more than 90\u00a0days without medication: within the first 3 months, or between 3 and 12 months. Otherwise it is counted as continued, even with a shorter break or a change of medication. These are associations, not proven causes. The study did not record participation in lifestyle programmes or nutritional counselling, so it cannot assess the role of eating habits or physical activity. The other factors shown are general: they are not findings of this study.'],
      ['Weight loss at one year per 100 people', `Less than 5% (including stable weight or weight gain) → ${a}. 5% to under 10% → ${b}. 10% to under 15% → ${c}. 15% to under 20% → ${d}. At least 20% → ${e}.`],
    ],
  };
  // The six published studies behind the simulated lines, on three levels, each with what it was used for. The titles are
  // the published ones and may name medicines (Violeta, 24 December 2026): build.mjs lets `article` through, nothing else.
  const studies = [
    { article: 'Changes in weight and glycemic control following obesity treatment with semaglutide or tirzepatide by discontinuation status.',
      reference: 'Gasoyan H, et al. Obesity, 2025;33:1657‑1667.', doi: '10.1002/oby.24331',
      fr: 'Points d’arrivée des 100 lignes à un an et moyenne de 8,7\u00a0%. 6\u00a0477\u00a0adultes pesés à un an, États‑Unis.',
      en: 'Where the 100 lines end at one year and the 8.7% average. 6,477\u00a0adults weighed at one year, United\u00a0States.' },
    { article: 'Real-world, digital-first delivery of GLP-1 receptor agonist therapy in women.',
      reference: 'Deanfield J, et al. Nature Medicine, 2026;32:4319‑4329.', doi: '10.1038/s41591-026-04687-x',
      fr: 'Rythme de la perte de poids pendant les six premiers mois. 8\u00a0127\u00a0femmes, Royaume‑Uni.',
      en: 'Pace of weight loss during the first six months. 8,127\u00a0women, United\u00a0Kingdom.' },
    { article: '12-month weight-loss trajectories and predictors of response to tirzepatide under individualized dosing: A multicenter real-world study.',
      reference: 'Angelopoulos N, et al. Obesity Pillars, 2026;20:100344.', doi: '10.1016/j.obpill.2026.100344',
      fr: 'Évolution entre six mois et un an\u00a0: le poids peut encore baisser, se stabiliser ou remonter, et les six premiers mois ne permettent guère de le prévoir. 249\u00a0adultes, Grèce.',
      en: 'Change between six months and one year: weight may keep falling, level off or go back up, and the first six months say little about which. 249\u00a0adults, Greece.' },
    { article: 'Weight trajectories after last tirzepatide or semaglutide prescription across a federated health network.',
      reference: 'Murugadoss K, et al. Biology Methods and Protocols, 2026;11(1):bpag020.', doi: '10.1093/biomethods/bpag020',
      fr: 'Allure d’une reprise de poids. 4\u00a0182\u00a0personnes suivies six mois après leur dernière ordonnance, ce qui ne veut pas toujours dire un arrêt du traitement.',
      en: 'Shape of a weight regain. 4,182\u00a0people followed for six months after their last prescription, which does not always mean that treatment stopped.' },
    { article: 'Weight-loss dynamics with tirzepatide versus semaglutide.',
      reference: 'Venkatakrishnan AJ, et al. PNAS Nexus, 2026;5(6):pgag171.', doi: '10.1093/pnasnexus/pgag171',
      fr: 'Diversité des résultats et de la vitesse de perte de poids. Ses proportions n’ont pas été reprises.',
      en: 'Variety of results and of the pace of weight loss. Its proportions were not used.' },
    { article: 'Tirzepatide Once Weekly for the Treatment of Obesity.',
      reference: 'Jastreboff AM, et al. New England Journal of Medicine, 2022;387:205‑216.', doi: '10.1056/NEJMoa2206038',
      fr: 'Essai randomisé, 2\u00a0539\u00a0participants\u00a0: vérification de l’allure générale, une perte de poids qui ralentit avec le temps. Il n’a pas servi à fixer les résultats à un an.',
      en: 'Randomised trial, 2,539\u00a0participants: a check of the general shape, weight loss that slows over time. It was not used to set the one-year results.' },
  ];
  const sources = {
    fr: { title: 'Les études qui ont servi à tracer les trajectoires', intro: 'Six publications scientifiques\u00a0: cinq études observationnelles et un essai randomisé.',
      levels: ['L’étude de référence', 'Pour la forme des lignes', 'Comme inspiration et vérification'],
      note: 'Ces études portent sur des groupes différents. Les lignes restent des simulations, et une partie des écarts entre elles avant un an est une hypothèse. Aucune ligne ne représente un arrêt du traitement.' },
    en: { title: 'The studies used to draw the trajectories', intro: 'Six scientific publications: five observational studies and one randomised trial.',
      levels: ['The reference study', 'For the shape of the lines', 'As inspiration and a check'],
      note: 'These studies looked at different groups. The lines remain simulations, and part of the spread between them before one year is an assumption. No line represents stopping treatment.' },
  };
  // "About and method": the sections of a version, then the studies
  function about(sections, lang) {
    const { title, intro, levels, note } = sources[lang];
    const item = ({ article, reference, doi, [lang]: use }) => `<li><cite lang="en">${escapeHTML(article)}</cite><span>${escapeHTML(reference)}
      <a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi:${doi}</a></span><span>${escapeHTML(use)}</span></li>`;
    return sections.map(([h, p]) => `<h3>${escapeHTML(h)}</h3>${p.split('\n').map(line => `<p>${escapeHTML(line)}</p>`).join('')}`).join('')
      + `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(intro)}</p>`
      + [[0, 1], [1, 4], [4, 6]].map(([from, to], i) => `<h4>${escapeHTML(levels[i])}</h4><ol class="studies" start="${from + 1}">${studies.slice(from, to).map(item).join('')}</ol>`).join('')
      + `<p>${escapeHTML(note)}</p>`;
  }
  // The study sheet also closes with a press outside it, not with a text selection that ends there
  const source = document.getElementById('source');
  if (source) {
    let pressed = false;
    source.addEventListener('pointerdown', event => { pressed = event.target === source; });
    source.addEventListener('click', event => { if (pressed && event.detail < 2 && event.target === source) source.close(); });   // not the second half of a double click on the button
  }
  // On the chart, the average is a single point: only the one-year result was published as such, its path is an estimate
  // (asked for on 2026-12-24)
  const pointLabel = { fr: 'Moyenne\u00a0: ', en: 'Average: ' };
  // On the first two pages, the question above the button and the button
  const discover = {
    fr: [['Et dans la vie réelle\u00a0?', 'Découvrir les résultats'], ['Mais tout le monde a-t-il perdu 8,7\u00a0%\u00a0?', 'Découvrir les différences']],
    en: [['What happened in real\u00a0life?', 'Discover the results'], ['But did everyone lose\u00a08.7%?', 'Discover the differences']],
  };
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // A loss as people say it, without a minus sign: 8,7 % or 8.7%
  const loss = v => Math.abs(v).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 }) + (document.documentElement.lang === 'fr' ? '\u00a0%' : '%');

  // ---------------------------------------------------------------- Chart geometry, sized to the screen

  // Plot inside an element (CSS pixels). The plot is never taller than 1.7 × its width, and stays close to the text above it.
  function geometry(svg) {
    const r = svg.getBoundingClientRect();
    const w = r.width, h = r.height;
    const m = { l: w < 310 ? 82 : w < 480 ? 90 : 104, r: 8, t: 6, b: 28 };   // left: the axis is named in words
    const plotW = w - m.l - m.r;
    const plotH = Math.min(h - m.t - m.b, plotW * 1.7);
    const y0 = m.t + (h - m.t - m.b - plotH) / 4;
    const g = { w, h, left: r.left, top: r.top, x0: m.l, x1: m.l + plotW, y0, y1: y0 + plotH };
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

  // Axes: a few light lines, named in words rather than with minus signs. Returns the layers to draw in.
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const AXIS = {
    fr: { above: v => `${v}\u00a0% de prise`, start: 'Poids initial', below: v => `${v}\u00a0% de perte`, months: ['Début', '6\u00a0mois', '1\u00a0an'], gain: 'Prise de poids', loss: 'Perte de poids' },
    en: { above: v => `${v}% gain`, start: 'Starting weight', below: v => `${v}% loss`, months: ['Start', '6\u00a0months', '1\u00a0year'], gain: 'Weight gain', loss: 'Weight loss' },
  };
  function axes(svg, g) {
    const names = AXIS[language()];
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
    const L = {};
    for (const name of ['band', 'grid', 'sims', 'user', 'end', 'average', 'tags', 'top']) L[name] = el('g', {}, svg);
    L.grid.setAttribute('class', 'grid');
    const write = (attrs, words, layer) => { el('text', attrs, layer).textContent = words; };
    for (const v of [10, 0, -10, -20, -30, -40]) {
      el('line', { x1: g.x0, x2: g.x1, y1: g.Y(v), y2: g.Y(v), class: v === 0 ? 'zero' : 'gridline' }, L.grid);
      write({ x: g.x0 - 10, y: g.Y(v) + 4, 'text-anchor': 'end', class: 'axis-text' }, v > 0 ? names.above(v) : v < 0 ? names.below(-v) : names.start, L.grid);
    }
    [0, 6, 12].forEach((mo, i) => {
      write({ x: g.X(mo), y: g.y1 + 21, 'text-anchor': ['start', 'middle', 'end'][i], class: 'axis-text' }, names.months[i], L.grid);
    });
    // Gain and loss, behind the reader's own line: two shades of the same blue, neither better than the other
    L.zones = () => {
      const zone = (from, to, name, y) => {
        el('rect', { x: g.x0, y: from, width: g.x1 - g.x0, height: to - from, rx: 9, class: `zone ${name}` }, L.band);
        if (g.y1 - g.y0 > 170) write({ x: g.x0 + 10, y, class: 'zone-name' }, names[name], L.band);
      };
      zone(g.y0, g.Y(0) - 4, 'gain', g.y0 + 15);
      zone(g.Y(0) + 4, g.y1 + 5, 'loss', g.y1 - 8);
    };
    return L;
  }

  // What the reader expects at one year, in large type: a loss, a gain, or about the same weight. No study figure here
  const EXPECT = {
    fr: { name: 'Votre attente', loss: 'de perte de poids', gain: 'de prise de poids', time: ' en un\u00a0an', same: 'Un poids stable', over: 'sur un\u00a0an',
      title: 'Dans la vie réelle', average: 'Moyenne de l’étude', after: 'Après un an',
      study: 'Une étude en vie réelle auprès d’adultes sans diabète de type\u00a02 ayant commencé un médicament pour perdre du poids, y compris ceux qui l’ont arrêté.' },
    en: { name: 'Your expectation', loss: 'weight loss', gain: 'weight gain', time: ' after one\u00a0year', same: 'Stable weight', over: 'over one\u00a0year',
      title: 'In real life', average: 'Study average', after: 'After one year',
      study: 'A real-\u2060world study of adults without type\u00a02 diabetes who started weight-\u2060loss medication, including those who stopped.' },
  };
  function expectation(change) {
    const words = EXPECT[language()];
    const [figure, text] = change ? [loss(change), (change < 0 ? words.loss : words.gain) + words.time] : [words.same, words.over];
    return `<span class="expect"><span class="expect-name" role="heading" aria-level="2">${words.name}</span> <b class="expect-figure${change ? '' : ' words'}">${figure}</b> <span class="expect-text">${text}</span></span>`;
  }

  // The same expectation beside the average observed in the study: two figures of the same size, and no comment on the gap
  function comparison(change) {
    const words = EXPECT[language()];
    const side = (cls, name, v) => `<span class="side ${cls}"><span class="side-name">${name}</span> ${v
      ? `<b>${loss(v)}</b> <span class="side-text">${v < 0 ? words.loss : words.gain}</span>` : `<b class="words">${words.same}</b>`}</span>`;
    return `<span class="compare"><span class="compare-title" role="heading" aria-level="2">${words.title}</span> ${side('own', words.name, change)} ${side('study', words.average, -MEAN_12)} <span class="compare-after">${words.after}</span> <span class="compare-study">${words.study}</span></span>`;
  }

  function tag(layer, g, text, v, cls, dy) {
    const e = el('text', { x: g.x1 - 2, y: g.Y(clamp(v, V_MIN, V_MAX)) + dy, 'text-anchor': 'end', class: 'tag ' + cls }, layer);
    e.textContent = text;
    return e;
  }

  // Name of a line, above or below its last point and clear of the paths it runs along, without going too far from that point
  function endName(layer, g, words, cls, above, value, ...paths) {
    const text = tag(layer, g, words, value, cls, 0);
    const y = g.Y(clamp(value, V_MIN, V_MAX)), from = g.x1 - text.getComputedTextLength() - 8, ys = [y];
    for (const path of paths) {
      path.forEach((v, i) => { if (g.x0 + i / (path.length - 1) * (g.x1 - g.x0) >= from) ys.push(g.Y(v)); });
    }
    const at = above ? Math.max(Math.min(...ys) - 8, y - 44) : Math.min(Math.max(...ys) + 17, y + 44);
    text.setAttribute('y', at);
    return at;
  }

  // Whether a line ends under the average. When the two almost meet, the months before decide, so that the names are on
  // the same sides as the lines
  function under(own, average = chartData.mean) {
    const late = path => { const part = path.slice(-Math.ceil(path.length / 4)); return part.reduce((a, b) => a + b) / part.length; };
    const gap = own.at(-1) - average.at(-1);
    return (Math.abs(gap) < 1.5 ? late(own) - late(average) : gap) < 0;
  }

  // The average observed at one year: a point, with its name clear of the reader's line. `L.near`: the two almost meet
  function averagePoint(L, g, own) {
    const end = chartData.mean.at(-1), y = g.Y(end);
    el('circle', { cx: g.x1, cy: y, r: 6, class: 'mean-dot' }, L.average);
    const at = endName(L.average, g, pointLabel[language()] + loss(end), 'mean-tag', own ? under(own) : true, end, ...(own ? [own] : []));
    if (y - at > 20) el('path', { d: `M${g.x1} ${at + 5}V${y - 8}`, class: 'leader' }, L.average);   // ties the name to its point
    L.near = !!own && Math.abs(g.Y(own.at(-1)) - y) < 9;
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

  // The result in two pages on the same chart: the reader's own expectation, then the average of the study beside it.
  // `draw` draws the chart and returns its layers. Each page stays until its button is pressed, however long it takes
  async function reveal({ draw, expected }) {
    const caption = document.getElementById('stage'), next = document.getElementById('next'), button = next.querySelector('button');
    const question = document.getElementById('next-question'), source = document.getElementById('study-line'), langButton = document.getElementById('lang');
    let step = 0, L, resizing, coming = false;   // coming: the average fades in the first time it is drawn
    const paint = () => {
      L = draw();
      if (coming) L.average.classList.add('fade-in');
      L.average.style.opacity = step ? '' : 0;
      L.end.classList.toggle('near', step > 0 && L.near);   // the end of the reader's line stays visible around the average
    };
    const write = () => {
      const [ask, go] = discover[language()][step];
      caption.innerHTML = [expectation, comparison][step](expected);
      question.textContent = ask;
      button.innerHTML = `${go} <span aria-hidden="true">→</span>`;
      source.textContent = EXPECT[language()].study;
    };
    const translate = () => { paint(); write(); };   // after the page's own listener: the language is already changed
    const resize = () => { clearTimeout(resizing); resizing = setTimeout(paint, 120); };
    langButton.addEventListener('click', translate);
    addEventListener('resize', resize);
    const show = async () => {
      translate();
      caption.classList.remove('out');
      for (let i = 0; i < 10 && document.activeElement !== caption; i++) {   // it can only take the focus once visible
        caption.focus({ preventScroll: true });
        await new Promise(ok => setTimeout(ok, 30));
      }
    };
    const read = () => new Promise(ok => {
      question.classList.remove('out');
      next.classList.remove('out');
      const shown = performance.now();
      const press = () => {
        if (performance.now() - shown < 400) return;   // second half of a double click on the previous step
        button.removeEventListener('click', press);
        for (const e of [question, next, caption]) e.classList.add('out');
        ok(wait(500));
      };
      button.addEventListener('click', press);
    });

    await show();
    await read();
    step = 1;   // the average joins the reader's line, then comes the question that leads to the differences
    coming = true;
    const shown = show();
    coming = false;
    await shown;
    source.classList.remove('out');
    await wait(2600);
    await read();
    source.classList.add('out');
    langButton.removeEventListener('click', translate);
    removeEventListener('resize', resize);
    clearTimeout(resizing);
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
    chartData, study, about, reducedMotion, css, escapeHTML, loss, geometry, el, axes, tag, endName, under,
    polylinePoints, curvePoints, setWords, textPoints, morph, wait, drawIn, reveal, averagePoint, scatterToEdges, detectLanguage, saveLanguage,
  };
})();
