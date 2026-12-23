// Shared by index.html (the curve test) and chiffre.html: the full-screen scene and its motion.
// Everything on screen (question, drawing or number, axes) breaks into small dots in the app's blue,
// and the dots fly to re-form the chart: the trajectories build from left to right, as time passes.
window.TRJ_SCENE = (function () {
  'use strict';

  const { N, V_MAX, V_MIN, monthOf, clamp, GROUPS, SHOWN_SET, MEAN_12, displaySet } = window.TRJ_COURBE;
  // 10 of the model's 100 lines, about one in ten once sorted by 12-month value, so they keep the spread of the full
  // set and its five groups (4, 2, 2, 1, 1). Without week-to-week variations: the study does not observe them
  // (audit of 2026-12-22). The model's monthly points and end points are unchanged.
  // The line at rank 81 (stable weight) stands for 85, which would end just above the starting weight, a second gain.
  const RANKS = [5, 15, 25, 35, 45, 55, 65, 75, 81, 95];
  const chartData = {
    ...window.TRJ_COURBE.chartData,
    sims: displaySet(SHOWN_SET, false).map(row => row.map(loss => -loss)).sort((p, q) => p.at(-1) - q.at(-1))
      
      .filter((_, rank) => RANKS.includes(rank)),
  };
  const [a, b, c, d, e] = GROUPS;
  const study = {
    fr: [
      ['Ce que montre Trajectify', 'Les 10 lignes sont des exemples illustratifs, pas de vrais parcours de patients. Leurs points d’arrivée sont construits à partir des résultats publiés à un an ; leur forme entre le départ et un an est simulée. Elles représentent les cinq groupes de résultats. Trajectoires fictives à visée pédagogique : les formes des courbes et la fréquence des reprises de poids ne sont pas issues de données individuelles observées. Le point à 12 mois de la moyenne (−8,7 %) et les trois moyennes selon l’arrêt du traitement ont été observés dans l’étude : le trajet moyen en pointillé est une estimation à partir des courbes publiées. Une position à 3 ou 6 mois n’est pas un résultat attendu.'],
      ['Pourquoi les résultats diffèrent', 'Dans l’étude, une perte d’au moins 10\u00a0% du poids en un an était plus fréquente avec l’un des deux médicaments étudiés, avec une dose élevée et chez les personnes qui n’avaient pas arrêté le traitement, ou l’avaient arrêté plus tard. La «\u00a0durée du traitement\u00a0» désigne ici le moment de l’arrêt\u00a0: dans les 3 premiers mois, entre 3 et 12 mois, ou pas d’arrêt. Ce sont des associations, pas des causes prouvées. L’étude n’a pas relevé la participation à des programmes portant sur le mode de vie ni l’accompagnement nutritionnel\u00a0: elle ne permet donc pas d’évaluer le rôle de l’alimentation ou de l’activité physique. Les autres facteurs affichés sont généraux\u00a0: ils ne sont pas des résultats de cette étude.'],
      ['Perte de poids à un an sur 100 personnes', `Moins de 5 % (poids stable ou en hausse compris) → ${a}. De 5 à moins de 10 % → ${b}. De 10 à moins de 15 % → ${c}. De 15 à moins de 20 % → ${d}. Au moins 20 % → ${e}.`],
    ],
    en: [
      ['What Trajectify shows', 'The 10 lines are illustrative examples, not real patient journeys. Their end points are built from the published one-year results; their shape between the start and one year is simulated. They represent the five groups of results. These are fictional journeys for education: the shapes of the curves and the frequency of weight regain do not come from observed individual data. The 12-month point of the average (−8.7%) and the three averages by treatment status were observed in the study: the dotted average path is an estimate from published curves. A position at 3 or 6 months is not an expected result.'],
      ['Why results differ', 'In the study, losing at least 10% of body weight in one year was more common with one of the two medications studied, with a high dose, and among people who had not stopped treatment or had stopped later. “Treatment duration” here means when treatment stopped: within the first 3 months, between 3 and 12 months, or not at all. These are associations, not proven causes. The study did not record participation in lifestyle programmes or nutritional counselling, so it cannot assess the role of eating habits or physical activity. The other factors shown are general: they are not findings of this study.'],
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
    fr: 'Exemples simulés — pas de vrais parcours de patients.',
    en: 'Simulated examples — not actual patient journeys.',
  };
  // Above the starting point, level with the 0 % label
  const startNote = { fr: 'Poids initial', en: 'Starting weight' };
  // At 12 months, beside the end of the average. Only this value is written: it was observed in the study, while the
  // ends of the simulated lines were not (asked for on 2026-12-23)
  const meanNote = { fr: 'Moyenne', en: 'Average' };
  // Mean loss at 12 months by treatment status, observed in the study (Gasoyan et al., 2025; n = 6,477).
  // On a screen of their own, away from the simulated lines: none of those shows who stopped treatment.
  const STATUS = [3.6, 6.8, 11.9];
  const statusText = {
    fr: {
      title: 'Et selon la poursuite du traitement ?',
      heading: 'Perte de poids moyenne observée après un an. Dans toute l’étude : 8,7 %.',
      labels: ['Arrêt dans les 3 premiers mois', 'Arrêt entre 3 et 12 mois', 'Traitement poursuivi'],
      text: 'Dans cette étude, les personnes ayant arrêté leur traitement avaient, en moyenne, perdu moins de poids. Mais les résultats variaient aussi au sein de chaque groupe.',
      cause: 'Ces différences observées ne prouvent pas que l’arrêt du traitement en est la cause.',
    },
    en: {
      title: 'And depending on whether treatment continued?',
      heading: 'Average weight loss observed after one year. In the whole study: 8.7%.',
      labels: ['Stopped within the first 3 months', 'Stopped between 3 and 12 months', 'Treatment continued'],
      text: 'In this study, people who discontinued treatment lost less weight on average. However, outcomes also varied widely within each group.',
      cause: 'These observed differences do not prove that stopping treatment is the cause.',
    },
  };
  // Kept in view on every result screen, so that nobody has to remember what the figures are about (2026-12-23)
  // What follows "|" is left out on the narrowest screens
  const context = { fr: ['Médicaments| pour perdre du poids', '1\u00a0an', '6\u00a0477\u00a0adultes'], en: ['Weight-loss medication', '1\u00a0year', '6,477\u00a0adults'] };
  // Before the averages by treatment status, after a mock-up of 2026-12-23. Two levels that must not be confused: tiles
  // for what the study found associated with weight loss, plain icons for general factors, which it does not weigh.
  const reasons = {
    fr: {
      title: 'Pourquoi les résultats sont-ils différents\u00a0?',
      sub: 'Le médicament n’explique pas tout.',
      studied: ['Facteurs associés à la perte de poids dans cette étude', [['pill', 'Médicament et dose'], ['calendar', 'Durée du traitement']]],
      general: ['Autres facteurs pouvant influencer la perte de poids', [['food', 'Alimentation'], ['steps', 'Activité physique'], ['dna', 'Biologie individuelle'], ['heart', 'État de santé']]],
      end: 'Aucun facteur ne suffit à tout expliquer.',
      limit: 'Cette étude ne permet pas d’expliquer pourquoi chaque personne a obtenu un résultat particulier.',
    },
    en: {
      title: 'Why do weight‑loss results differ?',
      sub: 'Medication is only part of the story.',
      studied: ['Factors associated with weight loss in this study', [['pill', 'Medication and dose'], ['calendar', 'Treatment duration']]],
      general: ['Other factors that may influence weight loss', [['food', 'Eating habits'], ['steps', 'Physical activity'], ['dna', 'Individual biology'], ['heart', 'Overall health']]],
      end: 'No single factor tells the whole story.',
      limit: 'This study cannot explain why each person experienced a particular weight change.',
    },
  };
  /* Icons: Lucide (lucide.dev). ISC License. Copyright (c) 2026 Lucide Icons and Contributors.
     Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby
     granted, provided that the above copyright notice and this permission notice appear in all copies.
     THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL
     IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
     INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN
     AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
     PERFORMANCE OF THIS SOFTWARE. */
  const ICONS = {
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7"/><path d="m8.5 8.5 7 7"/>',
    calendar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 2v3"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
    steps: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
    dna: '<path d="m10 16 1.5 1.5"/><path d="m14 8-1.5-1.5"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m16.5 10.5 1 1"/><path d="m17 6-2.891-2.891"/><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="m20 9 .891.891"/><path d="M3.109 14.109 4 15"/><path d="m6.5 12.5 1 1"/><path d="m7 18 2.891 2.891"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/>',
    heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  };
  // The average, alone on the screen, after a mock-up of 2026-12-23: a tester took it for what most people lose
  const averageText = {
    fr: {
      title: 'La perte de poids moyenne après un an',
      figure: '8,7\u00a0%', unit: 'du poids de départ',
      question: 'Que représente une perte de 8,7\u00a0%\u00a0?',
      example: [['100\u00a0kg', 'Poids de départ'], ['91,3\u00a0kg', 'Exemple illustratif']],
      end: 'Une moyenne n’est pas forcément ce que vivent la plupart des gens.',
      text: 'Certaines personnes ont perdu beaucoup plus. D’autres ont perdu moins, ont gardé le même poids ou en ont pris.',
      next: 'Découvrir les différences',
    },
    en: {
      title: 'The average weight loss after one year',
      figure: '8.7%', unit: 'of starting body weight',
      question: 'What does 8.7% weight loss mean?',
      example: [['100\u00a0kg', 'Starting weight'], ['91.3\u00a0kg', 'Illustrative example']],
      end: 'An average is not necessarily what most people experience.',
      text: 'Some lost much more weight. Others lost less, stayed at the same weight or gained weight.',
      next: 'Discover the differences',
    },
  };
  // One caption per step on the chart, as [title, text]: the study, then the average and the lines.
  // Each stays until the reader presses "Continue", however long it takes.
  const stages = {
    fr: [
      ['Et dans la vraie vie ?', 'Une étude a suivi 6 477 adultes sans diabète de type 2 qui ont commencé un médicament pour perdre du poids et ont été pesés environ un an plus tard. Les médicaments, les doses et les durées de traitement variaient, et certaines personnes ont arrêté leur traitement.'],
      ['Des évolutions très différentes', 'Le poids peut diminuer, rester stable ou augmenter. Les résultats varient aussi bien chez les personnes qui poursuivent leur traitement que chez celles qui l’arrêtent.'],
    ],
    en: [
      ['What happened in real life?', 'A study followed 6,477 adults without type 2 diabetes who started weight-loss medication and had their weight measured about one year later. Medications, doses and treatment durations varied, and some people stopped treatment.'],
      ['Very different journeys', 'Weight can decrease, remain stable or increase. Outcomes vary among people who continue treatment and those who discontinue it.'],
    ],
  };
  const continueLabel = { fr: 'Continuer', en: 'Continue' };
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const signed = (v, lang = document.documentElement.lang, digits = 2) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString(lang, { maximumFractionDigits: digits });

  const percent = () => (document.documentElement.lang === 'fr' ? ' %' : '%');

  // ---------------------------------------------------------------- Chart geometry, sized to the screen

  // Plot inside an element (CSS pixels). The plot is never taller than 1.3 × its width, and is centred.
  // `labels` keeps room on the right for the names of the two lines; the heights do not change
  function geometry(svg, labels = false) {
    const r = svg.getBoundingClientRect();
    const w = r.width, h = r.height;
    const m = { l: 38, r: 14, t: 14, b: 26 };
    const plotW = w - m.l - (labels ? 72 : m.r);
    const plotH = Math.min(h - m.t - m.b, (w - m.l - m.r) * 1.3);
    const y0 = m.t + (h - m.t - m.b - plotH) / 2;
    const g = { labels, w, h, left: r.left, top: r.top, x0: m.l, x1: m.l + plotW, y0, y1: y0 + plotH };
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
      // No line at 0 %: the label and the starting point are enough (asked for on 2026-12-23)
      if (v !== 0) el('line', { x1: g.x0, x2: g.x1, y1: g.Y(v), y2: g.Y(v), class: 'gridline' }, grid);
      el('text', { x: g.x0 - 6, y: g.Y(v) + 3.5, 'text-anchor': 'end', class: 'axis-text' }, grid).textContent = signed(v) + percent();
    }
    for (const mo of [0, 3, 6, 9, 12]) {
      el('text', { x: g.X(mo), y: g.y1 + 18, 'text-anchor': mo === 12 && !g.labels ? 'end' : 'middle', class: 'axis-text' }, grid)
        .textContent = mo === 12 ? `12 ${monthsLabel}` : mo;
    }
    const L = { grid };
    for (const name of ['band', 'sims', 'others', 'mean', 'user', 'top', 'note']) L[name] = el('g', {}, svg);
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

  // On narrow screens it starts further left, clear of the top line
  const note = (layer, g) => {
    const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    const room = g.Y(0) - g.y0, flat = room < 34;   // phone held sideways: the two notes come closer
    const words = (text, x, y) => { el('text', { x, y, class: 'chart-note' }, layer).textContent = text; };
    words(chartNote[lang], clamp(g.w - 300, 0, g.x0), g.y0 + (flat ? -6 : 6));
    words(startNote[lang], g.x0 + 6, g.Y(0) - (flat ? 7 : Math.max(20, g.Y(0) - g.Y(2.6) + 6)));
    return `${startNote[lang]}${lang === 'fr' ? '\u00a0' : ''}: 0 %. ${chartNote[lang]}`;   // for the chart's label: screen readers do not read text drawn in it
  };

  // The simulated lines, each with its dot at 12 months
  function examples(L, g, sims) {
    for (const values of sims) {
      el('path', { d: g.modelPath(values), class: 'sim' }, L.sims);
      el('circle', { cx: g.x1, cy: g.Y(values.at(-1)), r: 2.5, class: 'end' }, L.sims);
    }
  }

  // The average: a dotted path (estimated), then a solid dot at 12 months (observed in the study)
  function averageLine(L, g, values) {
    el('path', { d: g.modelPath(values), class: 'mean' }, L.mean);
    el('circle', { cx: g.x1, cy: g.Y(values.at(-1)), r: 5, class: 'mean-dot' }, L.mean);
    const words = meanNote[document.documentElement.lang === 'fr' ? 'fr' : 'en'];
    [words, signed(values.at(-1)) + percent()].forEach((text, i) => {
      el('text', { x: g.x1 + 9, y: g.Y(values.at(-1)) - 2 + i * 13, class: 'mean-label' }, L.mean).textContent = text;
    });
  }

  // The reader's own line is named wherever it shows (asked for on 2026-12-23). On the results, at its end, clear of
  // the name of the average
  function ownLabel(layer, g, words, value) {
    const flat = g.y1 - g.y0 < 160, gap = 29;   // phone held sideways
    const top = g.y0 + (flat ? -14 : 28), bottom = g.y1 - 8, mean = g.Y(-MEAN_12);
    let y = clamp(g.Y(Math.max(value, V_MIN)), top, bottom);
    if (Math.abs(y - mean) < gap) {
      const above = mean - gap >= top, below = mean + gap <= bottom;
      y = above && (y < mean || !below) ? mean - gap : mean + gap;
    }
    words.split(' ').forEach((word, i) => {
      el('text', { x: g.x1 + 9, y: y - 2 + i * 13, class: 'own-label' }, layer).textContent = word;
    });
  }
  // While it is being drawn, near its start, on the side it leaves free
  function placeOwnLabel(text, g, values, last) {
    const near = values.slice(0, Math.min(last, 18) + 1).filter(v => v != null);
    const high = Math.max(0, ...near), low = Math.min(0, ...near), above = high <= -low;
    text.setAttribute('x', g.x0 + 12);
    text.setAttribute('y', above ? g.Y(high) - 14 : g.Y(low) + 25);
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

  // Step by step: the study, beside the chart; its average, alone on the screen; the simulated lines around it, on the
  // chart; `groups()`, the panel of the five groups; the reasons, then the averages by treatment status, each alone.
  // `legend()`: the chart's key.
  // `redraw()` draws the chart again, in the current language and at the current screen size.
  async function reveal({ L, g, clip, legend, groups, redraw }) {
    const caption = document.getElementById('stage'), next = document.getElementById('next'), button = next.querySelector('button');
    const status = document.getElementById('status'), langButton = document.getElementById('lang');
    let step = 0, average = false, lines = false;   // what the chart shows so far, after the reader's own line
    let panel = '';   // what is on screen in place of the chart: 'average', then 'why' and 'status'
    const write = () => {
      const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
      const [title, text] = stages[lang][step];
      const reminder = `<span class="context">${context[lang].map(escapeHTML).join(' · ').replace(/\|([^·]*) ·/, '<span class="wide">$1</span> ·')}</span>`;
      caption.innerHTML = panel ? '' : (step ? reminder + ' ' : '') + escapeHTML(title) + (text ? ` <span class="result-sub">${escapeHTML(text)}</span>` : '') + (step ? `<span class="legend">${legend()}</span>` : '');
      button.textContent = panel === 'average' ? averageText[lang].next : continueLabel[lang];
      status.className = status.className.replace(/ (average|why)\b/g, '') + (panel === 'average' || panel === 'why' ? ` ${panel}` : '');
      if (panel === 'average') {
        const { title: heading, figure, unit, question, example, end, text: words } = averageText[lang];
        const [before, after] = example.map(([weight, name]) => `<span><b>${escapeHTML(weight)}</b> <small>${escapeHTML(name)}</small></span>`);
        status.innerHTML = `${reminder}<div class="mean-figure"><h2 tabindex="-1">${escapeHTML(heading)}</h2><p><b>${escapeHTML(figure)}</b> <strong>${escapeHTML(unit)}</strong></p></div>
          <div class="mean-example"><p>${escapeHTML(question)}</p><p>${before} <i aria-hidden="true">→</i> ${after}</p></div>
          <div class="mean-end"><p><strong>${escapeHTML(end)}</strong></p><p>${escapeHTML(words)}</p></div>`;
        return;
      }
      if (panel === 'why') {
        const { title: question, sub, studied, general, end, limit } = reasons[lang];
        const list = ([name, items]) => `<div class="factors"><h3>${escapeHTML(name)}</h3><ul role="list">${items.map(([icon, item]) => `<li><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg><span>${escapeHTML(item)}</span></li>`).join('')}</ul></div>`;
        status.innerHTML = `${reminder}<h2 tabindex="-1">${escapeHTML(question)}</h2><p>${escapeHTML(sub)}</p>${list(studied)}${list(general)}
          <div class="factors-end"><p><strong>${escapeHTML(end)}</strong></p><p>${escapeHTML(limit)}</p></div>`;
        return;
      }
      const { title: heading, heading: unit, labels, text: words, cause } = statusText[lang];
      status.innerHTML = `${reminder}<h2 tabindex="-1">${escapeHTML(heading)}</h2><p>${escapeHTML(unit)}</p>
        <ul class="averages">${STATUS.map((v, i) => `<li><b>${v.toLocaleString(lang)}${lang === 'fr' ? '\u00a0' : ''}%</b> <span>${escapeHTML(labels[i])}</span><i style="width:${v / Math.max(...STATUS) * 100}%" aria-hidden="true"></i></li>`).join('')}</ul>
        <p class="status-text">${escapeHTML(words)}</p>
        <p class="status-text"><strong>${escapeHTML(cause)}</strong> <small>Gasoyan et\u00a0al.,\u00a02025</small></p>`;
    };
    const clear = async () => { caption.classList.add('out'); await wait(500); };
    const say = async i => {
      if (!caption.classList.contains('out')) await clear();
      step = i;
      write();
      fit();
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
    // Until the lines come, together with their note, they are out of sight
    const hideLines = () => { L.sims.style.visibility = lines ? '' : 'hidden'; L.note.style.opacity = lines ? '' : 0; };
    const rebuild = () => {
      ({ L, g, clip } = redraw());
      if (average) clip.full();
      hideLines();
      L.grid.ownerSVGElement.classList.toggle('away', !!panel);
    };
    // On a small screen, the chart gives a long caption the room it lacks
    const slot = caption.parentElement;
    const fit = () => {
      for (let i = 0; i < 4; i++) {
        const missing = caption.scrollHeight + 4 - slot.clientHeight - L.note.querySelector('.chart-note').getBBox().y;
        if (missing <= 0) return;
        slot.style.height = `${Math.ceil(slot.clientHeight + missing)}px`;
        rebuild();
      }
    };
    const refresh = () => {
      slot.style.height = '';
      rebuild();
      const held = status.contains(document.activeElement);
      write();
      if (held) status.querySelector('h2').focus();   // written again, the title had lost the focus
      if (!panel) fit();
    };
    let resizeTimer;
    const resized = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(refresh, 120); };
    langButton.addEventListener('click', refresh);   // after the page's own listener: the language is already changed
    addEventListener('resize', resized);

    // A screen of its own, without any line beside its figures
    const show = async name => {
      panel = name;
      caption.textContent = '';
      L.grid.ownerSVGElement.classList.add('away');
      await wait(500);
      slot.style.height = '';
      write();
      status.scrollTop = 0;
      status.classList.remove('out');
      await new Promise(ok => setTimeout(ok, 80));   // it can only take the focus once visible
      status.querySelector('h2').focus();
      await read();
    };
    const hide = async () => { status.classList.add('out'); await wait(500); panel = ''; };

    hideLines();
    await say(0);
    await read();
    await clear();
    await show('average');
    await hide();
    L.grid.ownerSVGElement.classList.remove('away');
    await say(1);
    average = true;
    await sweep(clip, g, 1200);
    const dots = L.sims.querySelectorAll('.end');
    dots.forEach(dot => { dot.style.opacity = 0; });   // each comes once its line is drawn
    await wait(650);   // the dots' own fade, still out of sight
    lines = true;
    hideLines();
    L.note.classList.add('fade-in');
    await Promise.all(Array.from(L.sims.querySelectorAll('.sim'), path => drawIn(path, 1400)));
    dots.forEach(dot => { dot.style.opacity = ''; });
    await read();
    await clear();
    caption.textContent = '';   // no longer read by screen readers
    await groups();
    await show('why');
    await hide();
    await show('status');
    langButton.removeEventListener('click', refresh);
    removeEventListener('resize', resized);
    clearTimeout(resizeTimer);
    await hide();
  }

  // After the drawing, the chart narrows to make room for the name of the average: it slides from its former width
  function makeRoom(L, g, formerX1) {
    if (reducedMotion) return;
    const k = (formerX1 - g.x0) / (g.x1 - g.x0);
    for (const part of [L.user, ...L.grid.querySelectorAll('line')]) {
      part.style.transformOrigin = `${g.x0}px 0`;
      part.animate([{ transform: `scaleX(${k})` }, { transform: 'none' }], { duration: 600, easing: 'ease-in-out' });
    }
    L.grid.querySelectorAll('text').forEach(text => text.animate([{ opacity: 0 }, { opacity: 1 }], 600));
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
    chartData, study, population, reducedMotion, css, escapeHTML, signed, geometry, el, axes, sweepClip,
    polylinePoints, curvePoints, setWords, textPoints, morph, wait, drawIn, reveal, note, examples, averageLine, ownLabel, placeOwnLabel, makeRoom, scatterToEdges, detectLanguage, saveLanguage,
  };
})();
