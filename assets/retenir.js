// "Le test de la courbe": after the average, six example journeys and what to remember, before the feedback and the final question. A card,
// "And how many people had each of these results?", opens the optional part on the results observed in the study (how many people out of 100 reached a level of loss);
// from there, 100 example lines. A link below the card, and another after the 100 people, open the menu of four subjects: the average, the different results, why results differ, stopping treatment. So that nobody loses the way to the questions, the main button leads straight to them from
// every one of these screens (2026-12-23).
window.TRJ_RETENIR = (function () {
  'use strict';

  const S = window.TRJ_SCENE, { escapeHTML } = S;
  // Mean loss at 12 months by treatment status, observed in the study (Gasoyan et al., 2025; n = 6,477).
  // On a screen of their own, away from the simulated lines: none of those shows who stopped treatment.
  const STATUS = [3.6, 6.8, 11.9], STATUS_SCALE = 15;   // the three bars share one scale, 0 to 15 %
  // Texts and mock-up of 2026-12-24: one year after the START of treatment, no cause, no prediction, no advice to go on or to stop
  const statusText = {
    fr: {
      title: 'Poursuite ou arrêt du traitement\u00a0: qu’a\u2011t\u2011on\u00a0observé\u00a0?',
      heading: 'Perte de poids moyenne un an après le début du traitement',
      labels: ['Arrêt dans les 3\u00a0premiers mois', 'Arrêt entre 3 et 12\u00a0mois', 'Traitement poursuivi'],
      varied: 'Les résultats variaient aussi beaucoup au sein de chaque\u00a0groupe.',
      cause: 'Ces différences observées ne prouvent pas que l’arrêt du traitement en est la\u00a0cause.',
      doctor: 'Pour toute question sur votre traitement, parlez-en à votre\u00a0médecin.', source: 'Gasoyan et\u00a0al., Obesity, 2025.',
    },
    en: {
      title: 'Continuing or stopping treatment: what did the\u00a0study\u00a0find?',
      heading: 'Average weight loss one year after starting treatment',
      labels: ['Stopped within the first 3\u00a0months', 'Stopped between 3 and 12\u00a0months', 'Continued treatment'],
      varied: 'Results also varied widely within each\u00a0group.',
      cause: 'These observed differences do not prove that stopping treatment is the\u00a0cause.',
      doctor: 'If you have questions about your treatment, talk to your\u00a0doctor.', source: 'Gasoyan et\u00a0al., Obesity, 2025.',
    },
  };
  // Kept in view on the screen `why`, so that nobody has to remember what the figures are about (2026-12-23)
  // What follows "|" is left out on the narrowest screens
  const context = { fr: ['Médicaments| pour perdre du poids', '1\u00a0an', '6\u00a0477\u00a0adultes'], en: ['Weight-loss medication', '1\u00a0year', '6,477\u00a0adults'] };
  // The screen `why` (texts and mock-up of 2026-12-24). Two levels that must not be confused: tiles for what results varied with in
  // the study (associations, not causes), plain icons for general factors, which it did not weigh. No figure, no colour that judges
  const reasons = {
    fr: {
      title: 'Pourquoi ne perdons\u2011nous pas tous autant de\u00a0poids\u00a0?',
      studied: ['Dans cette étude, les résultats variaient selon\u00a0:', [['pill', 'Le médicament et\u00a0sa\u00a0dose'], ['calendar', 'La poursuite ou\u00a0l’arrêt du\u00a0traitement']]],
      general: ['Plus généralement, d’autres facteurs peuvent aussi jouer un rôle\u00a0:', [['food', 'L’alimentation'], ['steps', 'L’activité physique'], ['dna', 'Le fonctionnement de\u00a0notre organisme'], ['heart', 'Notre état de\u00a0santé']]],
      end: 'Plusieurs facteurs peuvent contribuer aux différences de résultats.',
      limit: 'L’étude ne permet pas de savoir pourquoi une personne a perdu plus ou moins de poids qu’une autre.',
    },
    en: {
      title: 'Why doesn’t everyone lose the same amount of\u00a0weight?',
      studied: ['In this study, outcomes varied according to:', [['pill', 'Medication and\u00a0dose'], ['calendar', 'Continuing or stopping treatment']]],
      general: ['More generally, other factors may also play a role:', [['food', 'Eating habits'], ['steps', 'Physical activity'], ['dna', 'How our bodies\u00a0work'], ['heart', 'Overall health']]],
      end: 'Several factors may contribute to differences in results.',
      limit: 'The study cannot tell us why one person lost more or less weight than another.',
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
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    average: '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    people: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7"/><path d="m8.5 8.5 7 7"/>',
    calendar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 2v3"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
    steps: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
    dna: '<path d="m10 16 1.5 1.5"/><path d="m14 8-1.5-1.5"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m16.5 10.5 1 1"/><path d="m17 6-2.891-2.891"/><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="m20 9 .891.891"/><path d="M3.109 14.109 4 15"/><path d="m6.5 12.5 1 1"/><path d="m7 18 2.891 2.891"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/>',
    heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  };
  // The first optional subject, without a chart: the percentage in kilos, then what an average does not say (mock-up of 2026-12-24)
  const averageText = {
    fr: {
      title: 'Que signifie vraiment cette moyenne\u00a0?',
      lead: 'La perte de poids moyenne après un an', figure: '8,7\u00a0%', unit: 'du poids de départ',
      question: 'Concrètement, cela représente quoi\u00a0?',
      example: [['100\u00a0kg', 'Au départ'], ['91,3\u00a0kg', 'Après une perte de 8,7\u00a0%']], made: 'Exemple fictif, pas une prédiction.',
      but: 'Mais une moyenne ne signifie pas que la plupart des personnes ont obtenu ce résultat.', others: 'Certaines ont perdu plus, d’autres moins.',
      who: 'Étude portant sur 6\u00a0477\u00a0adultes sans diabète de type\u00a02, ayant commencé un médicament pour perdre du poids et dont le poids a été mesuré environ un an plus tard, qu’ils aient poursuivi ou arrêté leur traitement.',
    },
    en: {
      title: 'What does this average really mean?',
      lead: 'Average weight loss after one year', figure: '8.7%', unit: 'of starting weight',
      question: 'What does that look like in practice?',
      example: [['100\u00a0kg', 'At the start'], ['91.3\u00a0kg', 'After losing 8.7%']], made: 'Fictional example, not a prediction.',
      but: 'But an average does not mean that most people had this result.', others: 'Some lost more, others less.',
      who: 'A study of 6,477\u00a0adults without type\u00a02 diabetes who started weight-loss medication and whose weight was measured about one year later, whether they continued or stopped treatment.',
    },
  };
  // The menu of the optional part (mock-up of 2026-12-24): four subjects, no fifth, and a discreet way to the study itself
  const moreText = {
    fr: { title: 'Envie d’en savoir plus\u00a0?', text: 'Explorez les résultats à votre rythme.', back: 'Retour', study: 'À propos de l’étude scientifique', cards: [
      ['average', 'average', 'Comprendre la moyenne', 'Que signifient les 8,7\u00a0%\u00a0?'], ['people', 'people', 'Découvrir les différents résultats', 'Combien de poids les personnes ont\u2011elles perdu\u00a0?'],
      ['why', 'bulb', 'Comprendre les différences', 'Pourquoi les résultats varient\u2011ils autant\u00a0?'], ['status', 'pill', 'Poursuite ou arrêt du traitement', 'Qu’a\u2011t\u2011on observé dans l’étude\u00a0?']] },
    en: { title: 'Curious to learn more?', text: 'Explore the findings at your own pace.', back: 'Back', study: 'About the study', cards: [
      ['average', 'average', 'Understanding the average', 'What does 8.7% mean?'], ['people', 'people', 'Exploring different outcomes', 'How much weight did people lose?'],
      ['why', 'bulb', 'Why outcomes differ', 'Why do results vary so much?'], ['status', 'pill', 'Continuing or stopping treatment', 'What did the study observe?']] },
  };
  // Without the feedback, or once it has been given
  const goText = { fr: ['Dernière question', 'Terminer'], en: ['Last question', 'Finish'] };
  // The last page of the main path (texts of 2026-12-24), an aid to understanding and the message to remember: one chart in three steps
  // (`drawPaths`): the reader's expectation in orange and the average, a point; six simulated journeys, as the orange fades; the 94 other lines, on request
  const pathsText = {
    fr: { real: 'Et dans la vie réelle\u00a0?', after: 'Après un an, en pourcentage du poids de\u00a0départ', group: 'La moyenne résume les résultats du\u00a0groupe.',
      study: 'Étude américaine auprès de 6\u00a0477\u00a0adultes avec obésité, ou surpoids et problème de santé associé, sans diabète de type\u00a02. Environ la moitié ont arrêté leur médicament.',
      ask: 'Mais tout le monde a\u2011t\u2011il perdu 8,7\u00a0%\u00a0?', go: 'Découvrir les différences',
      title: 'Derrière cette moyenne, des\u00a0résultats très\u00a0différents.',
      start: 'Départ', end: '1\u00a0an', from: ['Poids', 'de', 'départ'], gain: 'Prise de poids', loss: 'Perte de poids',
      own: ['Votre', 'attente'], average: ['Moyenne', 'de l’étude'], lost: 'de perte', gained: 'de prise', same: 'Poids stable',
      note: 'Ces courbes illustrent des évolutions possibles du poids. Elles ne représentent pas de vrais patients ni la\u00a0fréquence des\u00a0résultats.',
      others: ['Voir 94\u00a0autres exemples simulés', 'Masquer les 94\u00a0autres exemples'],
      sum: ['Une moyenne.', 'Des parcours différents.'],
      keep: 'La moyenne décrit les résultats d’un groupe. Elle\u00a0ne prédit pas votre propre\u00a0résultat.',
      card: ['Et combien de personnes ont obtenu ces différents résultats\u00a0?', 'Découvrir les chiffres de l’étude'], more: 'Explorer les résultats de l’étude' },
    en: { real: 'And in real\u00a0life?', after: 'After one year, as a percentage of starting\u00a0weight', group: 'The average sums up the results of the\u00a0group.',
      study: 'US study of 6,477\u00a0adults with obesity, or overweight and a related health condition, without type\u00a02 diabetes. About half stopped their medication.',
      ask: 'But did everyone lose\u00a08.7%?', go: 'Discover the differences',
      title: 'Behind this average, very\u00a0different\u00a0results.',
      start: 'Start', end: '1\u00a0year', from: ['Starting', 'weight'], gain: 'Weight gain', loss: 'Weight loss',
      own: ['You', 'expected'], average: ['Study', 'average'], lost: 'loss', gained: 'gain', same: 'Stable weight',
      note: 'These curves illustrate possible changes in weight. They do not represent real patients or how common each result\u00a0is.',
      others: ['See 94\u00a0other simulated examples', 'Hide the 94\u00a0other examples'],
      sum: ['One average.', 'Many journeys.'],
      keep: 'An average describes the results of a group. It\u00a0does not predict your own\u00a0result.',
      card: ['And how many people had each of these results?', 'Discover the figures from the study'], more: 'Explore the study results' },
  };
  // How many people out of 100 lost at least so much: the reader chooses the level (mock-up of 2026-12-24). The five groups read as types
  // of patients: they wait in a closed panel. Shares of Gasoyan et al., Table S3, all patients together: 60.7, 40.4, 24.5 (1,586 of 6,477, so 24.49) and 13.2 %,
  // that is 61, 40, 24 and 13 people, the sums of the groups of the engine
  const LEVELS = [5, 10, 15, 20], REACHED = LEVELS.map((_, i) => window.TRJ_COURBE.GROUPS.slice(i + 1).reduce((a, b) => a + b));
  const peopleText = {
    fr: { when: 'Les résultats à un\u00a0an', title: 'Au\u2011delà de la\u00a0moyenne.', ask: 'Combien de personnes ont perdu au\u00a0moins…', of: 'sur\u00a0100', said: 'ont perdu au moins {v} de leur poids de\u00a0départ.',
      rest: 'Les autres personnes ont perdu moins de\u00a0{v}, maintenu leur poids ou pris du\u00a0poids.', sum: 'Une\u00a0moyenne. Des\u00a0parcours\u00a0différents.',
      note: 'Illustration fondée sur les proportions arrondies de l’étude. Il ne s’agit pas d’une prédiction\u00a0individuelle.', detail: 'Détails des résultats de l’étude',
      groups: ['Moins de 5\u00a0% de perte, poids stable ou prise de\u00a0poids', '5 à moins de 10\u00a0% de\u00a0perte', '10 à moins de 15\u00a0% de\u00a0perte', '15 à moins de 20\u00a0% de\u00a0perte', '20\u00a0% ou plus de\u00a0perte'], more: 'Voir 100 exemples de parcours', other: 'Explorer d’autres questions' },
    en: { when: 'Results at one\u00a0year', title: 'Beyond the\u00a0average.', ask: 'How many people lost at\u00a0least…', of: 'in\u00a0100', said: 'lost at least {v} of their starting\u00a0weight.',
      rest: 'The others lost less than\u00a0{v}, maintained their weight or gained\u00a0weight.', sum: 'One\u00a0average. Many\u00a0journeys.',
      note: 'Illustration based on the study’s rounded proportions. It is not an individual\u00a0prediction.', detail: 'Details of the study results',
      groups: ['Less than 5% loss, stable weight or weight\u00a0gain', '5% to less than 10%\u00a0loss', '10% to less than 15%\u00a0loss', '15% to less than 20%\u00a0loss', '20% loss or\u00a0more'], more: 'See 100 example journeys', other: 'Explore other questions' },
  };
  // Behind a link of that page, away from the people: 100 lines on the chart of the main path. Their ends come from the engine, built from the
  // published results; no line stands out, and the average is a point. Five lines first, spread like the journeys of the page before, then 25, then all
  const linesText = {
    fr: { title: 'Tout le monde ne perd pas le même poids.', text: 'Certaines personnes perdent plus que la moyenne, d’autres moins.', chart: '100 exemples d’évolution du poids sur un an',
      note: 'Un ensemble d’exemples simulés parmi plusieurs possibles, pas les parcours des patients de l’étude. Seule la moyenne à un\u00a0an est publiée\u00a0; la forme des lignes avant un\u00a0an est une\u00a0hypothèse.',
      skip: 'Tout afficher', replay: 'Revoir l’animation' },
    en: { title: 'Not everyone loses the same amount of\u00a0weight.', text: 'Some people lose more than average. Others lose less.', chart: '100 examples of weight change over one year',
      note: 'One set of simulated examples among several possible ones, not the journeys of the patients in the study. Only the average at one\u00a0year is published; the shape of the lines before one\u00a0year is an\u00a0assumption.',
      skip: 'Show all', replay: 'Play again' },
  };
  const FIRST = [6, 0, -4, -16, -28];
  const order = (() => {
    const ranked = [...S.chartData.sims].sort((a, b) => a.at(-1) - b.at(-1));
    const first = FIRST.map(v => ranked.reduce((best, line) => (Math.abs(line.at(-1) - v) < Math.abs(best.at(-1) - v) ? line : best)));
    const rest = ranked.filter(line => !first.includes(line)), second = rest.filter((_, i) => i % 5 === 2).concat([rest[0]]);
    return [first, second, rest.filter(line => !second.includes(line))];
  })();
  const GROUPED = [[0, 900], [2900, 1200], [5600, 1800]], LINES_DRAWN = 8200;   // [start, spread] of each group and end of the whole, in ms
  function drawLines() {
    const svg = status.querySelector('.lines-chart');
    if (!svg) return;
    const g = S.geometry(svg), L = S.axes(svg, g, { half: true });
    L.names(true);
    order.forEach((lines, k) => lines.forEach((line, i) => {
      const at = GROUPED[k][0] + (i * 0.61803398875 % 1) * GROUPED[k][1];   // spread evenly, always in the same order
      S.el('path', { d: g.modelPath(line), class: 'sim', pathLength: 1, style: `--at:${Math.round(at)}ms` }, L.sims);
    }));
    S.averagePoint(L, g);
  }
  // The lines appear; the control shows them all at once, then plays them again
  let playing;
  function play(moving) {
    const words = linesText[document.documentElement.lang === 'fr' ? 'fr' : 'en'], control = status.querySelector('.lines-control:not(.others-link)');
    clearTimeout(playing);
    status.classList.toggle('still', !moving);
    if (!control) return;
    control.textContent = moving ? words.skip : words.replay;
    control.onclick = event => { if (event.detail > 1) return; if (!moving) drawLines(); play(!moving); };
    if (moving) playing = setTimeout(() => play(false), LINES_DRAWN);
  }
  // One chart in three steps ("graphique 2.5", mock-ups of 2026-12-24). The scale, the axes and the average never move: a step only adds to
  // the drawing or fades a part of it. The six journeys are lines of the engine, unchanged, chosen for paths that differ; none ends close
  // to the average. All the lines keep the engine's values at the start and every three months, joined smoothly: only the drawing is softer
  const quarters = line => [0, 1, 2, 3, 4].map(k => line[k * (line.length - 1) / 4]);
  const PICKED = [75, 20, 82, 37, 4, 94], SIX = PICKED.map(i => quarters(S.chartData.sims[i])), OTHERS = S.chartData.sims.filter((_, i) => !PICKED.includes(i)).map(quarters);
  const MEAN = -window.TRJ_COURBE.MEAN_12, TOP = 15, LOW = -40;
  const FADE = 900, STEP = 420, DRAWN = FADE + SIX.length * STEP + 400;   // ms: the orange fades; between two lines; until all are drawn
  let step = 1, addLines;   // addLines: draws the lines of the step on the chart already there
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  function drawPaths() {
    const svg = status.querySelector('.paths-chart');
    if (!svg) return;
    svg.textContent = '';
    const words = pathsText[language()], { el } = S, own = S.own;
    const { width: w, height: h } = svg.getBoundingClientRect(), low = h < 220, wide = w > 480;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    // As wide as the names at its sides allow: they stay out of it, so that they never hide a line
    const x0 = low || wide ? 66 : 50, x1 = w - (wide ? 124 : low ? 128 : 78), y1 = h - 26, name = x1 + 14;
    const Y = v => 4 + (TOP - v) / (TOP - LOW) * (y1 - 4);
    const layer = cls => el('g', { class: cls }, svg);
    const write = (parent, x, y, text, attrs = {}) => { el('text', { x, y, ...attrs }, parent).textContent = text; };
    const curve = values => {
      const y = values.map(Y), n = y.length - 1, dx = (x1 - x0) / n;
      const slope = y.map((_, k) => (y[Math.min(k + 1, n)] - y[Math.max(k - 1, 0)]) / (Math.min(k + 1, n) - Math.max(k - 1, 0)) / 3);
      return y.slice(1).reduce((path, end, k) => `${path}C${[x0 + (k + 1 / 3) * dx, y[k] + slope[k], x0 + (k + 2 / 3) * dx, end - slope[k + 1], x0 + (k + 1) * dx, end].map(v => v.toFixed(2)).join(' ')}`, `M${x0} ${y[0].toFixed(2)}`);
    };
    // Scale. The three landmarks are words of the scale, away from the lines: weight gain, starting weight, weight loss
    const grid = layer('grid'), space = language() === 'fr' ? '\u00a0' : '';
    for (const v of [10, 0, -10, -20, -30, -40]) {
      el('line', { x1: x0, x2: x1, y1: Y(v), y2: Y(v), class: v ? 'gridline' : 'zero' }, grid);
      const from = low || wide ? [words.from[0], words.from.slice(1).join(' ')].filter(Boolean) : words.from;
      if (!v) from.forEach((word, i) => write(grid, x0 - 8, Y(0) + 4.5 + (i - (from.length - 1) / 2) * 13, word, { 'text-anchor': 'end', class: 'landmark' }));
      else write(grid, x0 - 8, Y(v) + 4, `${v > 0 ? '+' : '−'}${Math.abs(v)}${space}%`, { 'text-anchor': 'end' });
    }
    write(grid, x0 + 4, Y(10) - (low ? 3 : 6), words.gain, { class: 'landmark' });
    write(grid, x0 + 4, Y(-40) - (low ? 4 : 8), words.loss, { class: 'landmark' });
    write(grid, x0, y1 + 19, words.start);
    write(grid, x1, y1 + 19, words.end, { 'text-anchor': 'middle' });
    const others = layer('others'), mine = layer('own'), six = layer('six'), mean = layer('mean');
    // A name and its figure beside the end of a line, centred on `y`
    const line = h < 250 ? 13 : 15, size = h < 250 ? 18 : 22;
    const label = (parent, y, names, figure, unit) => {
      const rows = low ? [[names.join(' '), 15], [`${figure} ${unit}`, 15]] : [...names.map(text => [text, line]), [figure, size, 'figure'], [unit, line]];
      let at = y - rows.reduce((sum, row) => sum + row[1], 0) / 2 - 3;
      for (const [text, height, cls = ''] of rows) if (text) write(parent, name, at += height, text, { class: `name ${cls}`, ...(cls ? { style: `font-size: ${size}px` } : {}) });
    };
    const tall = lines => (low ? 30 : lines * line + size);
    label(mean, Y(MEAN), wide ? [words.average.join(' ')] : words.average, S.loss(MEAN), words.lost);
    el('circle', { cx: x1, cy: Y(MEAN), r: 7, class: 'mean-dot' }, mean);
    // The reader's drawing, or a single point at one year for a number: it says nothing about the way there. Its name keeps clear of the average's, which does not move
    if (own) {
      const values = own.values.map(v => Math.max(LOW, Math.min(TOP, v))), end = values.at(-1), y = Y(end), last = values.length - 1;
      if (last) el('path', { d: values.map((v, i) => `${i ? 'L' : 'M'}${(x0 + i / last * (x1 - x0)).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), class: 'user' }, mine);
      el('circle', { cx: x1, cy: y, r: Math.abs(y - Y(MEAN)) < 9 ? 11 : 6, class: 'start' }, mine);
      const apart = (tall(wide ? 2 : 3) + tall(wide ? 2 : 3)) / 2 + (low ? 6 : h < 250 ? 5 : 8), side = end > MEAN ? -1 : 1;
      const at = side * (y - Y(MEAN)) < apart ? Y(MEAN) + side * apart : y;
      if (Math.abs(at - y) > tall(wide ? 2 : 3) / 2 - 4) el('path', { d: `M${x1 + 9} ${y}L${name - 4} ${at}`, class: 'tie' }, mine);
      if (own.expected) label(mine, Math.max(tall(wide ? 2 : 3) / 2, Math.min(at, y1 - tall(wide ? 2 : 3) / 2)), wide ? [words.own.join(' ')] : words.own, S.loss(own.expected), own.expected < 0 ? words.lost : words.gained);
      else [...(wide || low ? [words.own.join(' '), words.same] : [...words.own, ...words.same.split(' ')])].forEach((text, i, all) => write(mine, name, at + 4.5 + (i - (all.length - 1) / 2) * line, text, { class: 'name' }));
    }
    addLines = () => {
      if (step > 1 && !six.firstChild) SIX.forEach((values, i) => {
        const group = el('g', { class: 'path', style: `--at:${FADE + i * STEP}ms` }, six);
        el('path', { d: curve(values), pathLength: 1 }, group);
        el('circle', { cx: x1, cy: Y(values[4]), r: 3.5 }, el('g', {}, group));
      });
      if (step > 2 && !others.firstChild) for (const values of OTHERS) el('path', { d: curve(values) }, others);
    };
    addLines();
  }
  // What the step says around the chart, which stays where it is
  function writeStep() {
    const words = pathsText[language()], names = [words.gain, words.from.join(' '), words.loss].join(', ');
    const mean = `${words.average.join(' ')} ${S.loss(MEAN)} ${words.lost}`, own = S.own;
    const mine = own && `${words.own.join(' ')} ${own.expected ? `${S.loss(own.expected)} ${own.expected < 0 ? words.lost : words.gained}` : words.same}`;
    for (const n of [1, 2, 3]) status.classList.toggle(`step-${n}`, n === step);
    status.querySelector('.paths-chart').setAttribute('aria-label', step === 1 ? [mine, mean].filter(Boolean).join('. ') : `${words.note} ${names}. ${mean}`);
    status.querySelector('.others-link').textContent = words.others[step > 2 ? 1 : 0];
    status.querySelector('.others-link').setAttribute('aria-expanded', step > 2);
    button.textContent = step === 1 ? words.go : goLabel(language());
  }

  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  const menu = ({ title, text, study, cards }) => `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(text)}</p>
        ${cards.map(([name, picture, heading, line]) => `<button type="button" class="card" data-panel="${name}"><span class="card-icon">${icon(picture)}</span><span><b>${escapeHTML(heading)}</b> ${escapeHTML(line)}</span>${icon('next')}</button>`).join('')}
        <button type="button" class="learn-link study-link">${icon('book')}${escapeHTML(study)}</button>`;
  const PANELS = {
    average(lang) {
      const { title, lead, figure, unit, question, example, made, but, others, who } = averageText[lang];
      const [before, after] = example.map(([weight, name]) => `<span><b>${escapeHTML(weight)}</b> <small>${escapeHTML(name)}</small></span>`);
      return `<div class="mean-figure"><h2 tabindex="-1">${escapeHTML(title)}</h2><p class="mean-lead">${escapeHTML(lead)}</p><p><b>${escapeHTML(figure)}</b> <span>${escapeHTML(unit)}</span></p></div>
        <div class="mean-example"><p class="mean-lead">${escapeHTML(question)}</p><p class="mean-kilos">${before} <i aria-hidden="true">→</i> ${after}</p><p>${escapeHTML(made)}</p></div>
        <div class="mean-but"><p class="mean-lead">${escapeHTML(but)}</p><p>${escapeHTML(others)}</p></div>
        <div class="mean-who"><p>${escapeHTML(who)}</p></div>`;
    },
    paths(lang) {
      const { real, after, note, group, study, ask, title, sum, keep, card, more } = pathsText[lang];
      return `<div class="paths-head"><div class="first"><h2 tabindex="-1">${escapeHTML(real)}</h2><p class="paths-text">${escapeHTML(after)}</p></div>
          <h2 class="then" tabindex="-1">${escapeHTML(title)}</h2></div>
        <svg class="chart paths-chart" role="img"></svg>
        <div class="paths-foot first"><p class="paths-group">${escapeHTML(group)}</p><p class="paths-study">${escapeHTML(study)}</p><p class="paths-sum">${escapeHTML(ask)}</p></div>
        <div class="paths-foot then"><p class="paths-note">${escapeHTML(note)}</p>
        <p class="paths-sum">${sum.map(sentence => `<span>${escapeHTML(sentence)}</span>`).join(' ')}</p>
        <p class="paths-text paths-keep">${escapeHTML(keep)}</p>
        <button type="button" class="card paths-card" data-panel="people" style="--at:${DRAWN}ms"><span class="card-icon">${icon('people')}</span><span><b>${escapeHTML(card[0])}</b> ${escapeHTML(card[1])}</span>${icon('next')}</button>
        <button type="button" class="lines-control others-link" style="--at:${DRAWN}ms" aria-expanded="false"></button>
        <button type="button" class="learn-link" data-panel="more" style="--at:${DRAWN}ms">${escapeHTML(more)}${icon('next')}</button></div>`;
    },
    lines(lang) {
      const { title, text, chart, note } = linesText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p class="paths-text">${escapeHTML(text)}</p>
        <svg class="chart lines-chart" role="img" aria-label="${escapeHTML(`${chart}. ${note}`)}"></svg>
        ${reducedMotion ? '' : '<button type="button" class="lines-control"></button>'}
        <p class="paths-note">${escapeHTML(note)}</p>`;
    },
    people(lang) {
      const { when, title, ask, of, sum, note, detail, groups, more, other } = peopleText[lang], open = Boolean(status.querySelector('.people-detail[open]'));
      const link = (to, name) => `<button type="button" class="learn-link" data-panel="${to}">${escapeHTML(name)}${icon('next')}</button>`;
      return `<div class="people-ask"><h2 tabindex="-1"><span class="context">${escapeHTML(when)}</span> ${escapeHTML(title)}</h2><p id="people-question">${escapeHTML(ask)}</p>
          <div class="levels" role="group" aria-labelledby="people-question">${LEVELS.map((v, i) => `<button type="button" class="level" data-level="${i}">${S.loss(v)}</button>`).join('')}</div>
          <p class="people-figure" aria-hidden="true"><b></b> <span>${escapeHTML(of)}</span></p><p class="people-said" aria-hidden="true"></p><p class="sr-only people-spoken" aria-live="polite"></p></div>
        <div class="people-show"><svg class="people-chart" viewBox="0 0 395 212" aria-hidden="true">${Array.from({ length: 100 }, (_, i) => `<rect x="${i % 10 * 40.4}" y="${Math.floor(i / 10) * 22}" width="31" height="14" rx="7" style="--i:${i}"/>`).join('')}</svg>
          <p class="people-rest" aria-hidden="true"></p>
          <details class="people-detail"${open ? ' open' : ''}><summary>${escapeHTML(detail)}${icon('next')}</summary>
            <ul role="list">${window.TRJ_COURBE.GROUPS.map((n, i) => `<li><b>${n}</b><span>${escapeHTML(groups[i])}</span></li>`).join('')}</ul><p>Gasoyan et\u00a0al., Obesity, 2025.</p></details>
          <p class="people-sum">${escapeHTML(sum)}</p><p class="paths-note">${escapeHTML(note)}</p>${link('more', other)}${link('lines', more)}</div>`;
    },
    more: lang => menu(moreText[lang]),
    why(lang) {
      const { title, studied, general, end, limit } = reasons[lang];
      const list = ([name, items]) => `<div class="factors"><h3>${escapeHTML(name)}</h3><ul role="list">${items.map(([picture, item]) => `<li>${icon(picture)}<span>${escapeHTML(item)}</span></li>`).join('')}</ul></div>`;
      return `${reminder(lang)}<h2 tabindex="-1">${escapeHTML(title)}</h2>${list(studied)}${list(general)}
        <div class="factors-end"><p><strong>${escapeHTML(end)}</strong></p><p>${escapeHTML(limit)}</p></div>`;
    },
    status(lang) {
      const { title, heading, labels, varied, cause, doctor, source } = statusText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(heading)}</p>
        <ul class="averages" role="list">${STATUS.map((v, i) => `<li><b>${v.toLocaleString(lang)}${lang === 'fr' ? '\u00a0' : ''}%</b> <span>${escapeHTML(labels[i])}</span><i aria-hidden="true"><i style="width:${v / STATUS_SCALE * 100}%"></i></i></li>`).join('')}</ul>
        <p class="stop-varied"><strong>${escapeHTML(varied)}</strong></p>
        <p>${escapeHTML(cause)}</p>
        <p>${escapeHTML(doctor)}</p>
        <p class="stop-source">${escapeHTML(source)}</p>`;
    },
  };
  const reminder = lang => `<span class="context">${context[lang].map(escapeHTML).join(' · ').replace(/\|([^·]*) ·/, '<span class="wide">$1</span> ·')}</span>`;


  const screen = document.getElementById('remember');
  const status = screen.querySelector('.status'), next = screen.querySelector('.next'), button = next.querySelector('.main'), back = next.querySelector('.back');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(ok => setTimeout(ok, reducedMotion ? 0 : ms));
  let panel = '';   // what is on screen: 'paths', 'more' or a subject ('lines' comes behind 'people')
  const trail = [];   // the screens gone through, where "Back" leads

  let drawn;        // ends the wait for the drawing of the lines
  const opened = new Set();   // the optional screens opened before any answer

  // The main button, the same on all these screens: the feedback, unless it has already been given or is left out
  const goLabel = lang => window.TRJ_AVIS?.invite() || goText[lang][window.TRJ_QUIZ.asked() ? 1 : 0];

  // This page alone tries the plainer style: off-white ground, no relief (`pure`, in retenir.css)
  function restyle() {
    const root = document.documentElement, pure = panel === 'people';
    if (root.classList.contains('pure') !== pure) {   // the ground changes gently, on the way in and out only
      root.classList.add('restyling');
      setTimeout(() => root.classList.remove('restyling'), 700);
    }
    root.classList.toggle('pure', pure);
    document.querySelector('meta[name="theme-color"]').content = S.css('--bg');
  }
  window.addEventListener('trajectify:theme', restyle);
  function write() {
    const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    button.textContent = goLabel(lang);
    back.textContent = moreText[lang].back;
    back.hidden = panel === 'paths';
    for (const name of ['average', 'why', 'paths', 'people', 'lines']) status.classList.toggle(name, name === panel);
    status.classList.toggle('explore', panel === 'more');
    status.classList.toggle('stopping', panel === 'status');
    status.innerHTML = PANELS[panel](lang);
    drawLines();
    drawPaths();
    if (panel === 'people') writeLevel();
    restyle();
    if (panel === 'paths') writeStep(); else for (const n of [1, 2, 3]) status.classList.remove(`step-${n}`);
  }

  // Resolves with the card pressed, 'back', or 'go' for the main button
  const read = shown => new Promise(ok => {
    next.classList.remove('out');
    const press = event => {
      const pressed = event.target.closest('button');
      if (!pressed || pressed.matches('.lines-control, .study-link, .level') || performance.now() - shown < 400) return;   // second half of a double click on the previous step
      screen.removeEventListener('click', press);
      next.classList.add('out');
      ok(pressed === button ? 'go' : pressed === back ? 'back' : pressed.dataset.panel);
    };
    screen.addEventListener('click', press);
  });
  // The 94 other lines, on request, on the same chart
  status.addEventListener('click', event => {
    if (!event.target.closest('.others-link') || event.detail > 1) return;
    step = step > 2 ? 2 : 3;
    addLines();
    writeStep();
    status.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });   // back to the chart, to see them come or go
  });
  // The 100 people: the level chosen, its figure in large type and as many shapes coloured. The shapes never move, only their colour changes.
  // It opens on 15 %, as on the mock-up; to be confirmed by the user tests
  const START = 2;
  let level = START, arriving = false;
  const colour = n => status.querySelectorAll('.people-chart rect').forEach((shape, i) => shape.classList.toggle('reached', i < n));
  function writeLevel() {
    const words = peopleText[language()], n = REACHED[level], [said, rest] = [words.said, words.rest].map(text => text.replace('{v}', S.loss(LEVELS[level])));
    status.querySelectorAll('.level').forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === level)));
    colour(arriving ? 0 : n);
    status.querySelector('.people-figure b').textContent = n;
    status.querySelector('.people-said').textContent = said;
    status.querySelector('.people-rest').textContent = rest;
    status.querySelector('.people-spoken').textContent = `${n} ${words.of} ${said} ${rest}`;
  }
  status.addEventListener('click', event => {
    const choice = event.target.closest('.level');
    if (choice && Number(choice.dataset.level) !== level) { level = Number(choice.dataset.level); writeLevel(); }
  });
  // The study itself: the sheet behind "i", over the menu
  status.addEventListener('click', event => { if (event.target.closest('.study-link')) document.getElementById('source').showModal(); });
  // A held Enter key does not open again the card it has just closed
  status.addEventListener('keydown', event => { if (event.repeat && event.key === 'Enter') event.preventDefault(); });
  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => {
    if (!panel) return;
    status.classList.add('still');   // all the lines at once, and the button
    drawn?.();
    write();
    play(false);
  });
  // A phone's address bar that comes or goes does not change the drawing: the animation goes on
  const resized = () => { const svg = status.querySelector('.paths-chart'), { width, height } = svg.getBoundingClientRect(); return svg.getAttribute('viewBox') !== `0 0 ${width} ${height}`; };
  let resizing;
  addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(() => {
    if (panel === 'lines') { drawLines(); play(false); }
    if (panel === 'paths' && resized()) { status.classList.add('still'); drawPaths(); drawn?.(); }
  }, 120); });

  // Back from a subject, its card (`from`) has the focus
  async function show(name, from) {
    panel = name;
    arriving = name === 'people' && !reducedMotion;   // the 100 shapes appear alike, then those of the level take their colour
    const shown = performance.now();
    write();
    play(!from);   // the lines are drawn once
    status.scrollTop = 0;
    status.classList.remove('out');
    if (arriving) setTimeout(() => { arriving = false; if (panel === 'people') colour(REACHED[level]); }, 600);
    for (let i = 0; i < 10 && !status.contains(document.activeElement); i++) {   // it can only take the focus once visible
      await new Promise(ok => setTimeout(ok, 50));
      status.querySelector(from ? `[data-panel="${from}"]` : name === 'paths' && step > 1 ? 'h2.then' : 'h2').focus();
    }
    if (name === 'paths' && step === 1) {
      await wait(1200);
      await read(shown);
      step = 2;   // the orange fades, the average stays, then the six journeys are drawn
      const from = performance.now();
      status.scrollTop = 0;
      status.classList.remove('still');
      writeStep();
      addLines();
      status.querySelector('h2.then').focus({ preventScroll: true });
      await Promise.race([wait(DRAWN), new Promise(ok => { drawn = ok; })]);   // the button comes after the lines
      return leaveWith(await read(from));
    }
    return leaveWith(await read(shown));
  }
  async function leaveWith(choice) {
    status.classList.add('out');
    await wait(500);
    return choice;
  }

  // Resolves when the reader goes on, from any of these screens.
  // The screen stays, empty, behind the sheets of the questions
  async function remember() {
    screen.hidden = false;
    document.querySelectorAll('.slot, .area, .foot').forEach(e => { e.inert = true; });
    step = 1;
    level = START;
    let at = 'paths', from;   // from: the page or the subject just left with "Back", to put the focus back on its link
    for (;;) {
      const choice = await show(at, from);
      if (choice === 'go') break;
      from = choice === 'back' ? at : undefined;
      if (!from) trail.push(at);
      at = from ? trail.pop() : choice;
      if (at !== 'paths' && window.TRJ_AVIS?.nothing()) opened.add(at);
    }
    panel = '';
    restyle();
    trail.length = 0;
    clearTimeout(playing);
  }
  // "Play again"
  const leave = () => { screen.hidden = true; };

  return { remember, leave, learned: lang => opened.size > 0 && moreText[lang].cards.filter(([name]) => opened.has(name)).map(card => card[2]) };
})();
