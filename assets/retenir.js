// "Le test de la courbe": the screens after the drawing or the number (audit of 5.7.1, 2026-12-24). The path is a line: the average,
// six example journeys on the same chart, the results of 100 people at one year, then the message to remember. Each screen has one button
// to go on and one to go back, and a link to a few lines about what it shows (the sheet of scene.js).
// From the six curves and from the last screen, "Going further" opens five optional subjects, away from the path; "Back" leads to where it was opened.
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
      labels: ['Arrêt dans les 3\u00a0premiers mois', 'Arrêt entre 3 et 12\u00a0mois', 'Sans arrêt du\u00a0traitement'],
      found: 'Les personnes ayant arrêté leur traitement avaient, en moyenne, perdu moins de\u00a0poids.', stop: 'Un traitement est compté comme arrêté après plus de 90\u00a0jours sans\u00a0médicament.',
      varied: 'Les résultats variaient aussi beaucoup au sein de chaque\u00a0groupe.',
      cause: 'Ces différences observées ne prouvent pas que l’arrêt du traitement en est la\u00a0cause. D’autres facteurs peuvent aussi les\u00a0expliquer.', person: 'Cette étude ne permet pas de savoir ce qui arriverait à votre poids si vous arrêtiez votre\u00a0traitement.',
      doctor: 'Pour toute question sur votre traitement, parlez-en à votre\u00a0médecin.', source: 'Gasoyan et\u00a0al., Obesity, 2025.',
    },
    en: {
      title: 'Continuing or stopping treatment: what did the\u00a0study\u00a0find?',
      heading: 'Average weight loss one year after starting treatment',
      labels: ['Stopped within the first 3\u00a0months', 'Stopped between 3 and 12\u00a0months', 'Did not stop\u00a0treatment'],
      found: 'People who had stopped treatment had, on average, lost less\u00a0weight.', stop: 'Treatment is counted as stopped after more than 90\u00a0days without\u00a0medication.',
      varied: 'Results also varied widely within each\u00a0group.',
      cause: 'These observed differences do not prove that stopping treatment is the\u00a0cause. Other factors may also explain\u00a0them.', person: 'This study cannot tell you what would happen to your weight if you stopped\u00a0treatment.',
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
      sub: 'Plusieurs facteurs peuvent contribuer à ces\u00a0différences.', linked: 'Ce sont des associations, pas des causes\u00a0prouvées.', unknown: 'L’étude n’a relevé ni l’alimentation ni l’activité\u00a0physique.',
      studied: ['Dans cette étude, les résultats variaient selon\u00a0:', [['pill', 'Le médicament et\u00a0sa\u00a0dose'], ['calendar', 'La poursuite ou\u00a0l’arrêt du\u00a0traitement']]],
      general: ['Plus généralement, d’autres facteurs peuvent aussi jouer un rôle\u00a0:', [['food', 'L’alimentation'], ['steps', 'L’activité physique'], ['dna', 'Le fonctionnement de\u00a0notre organisme'], ['heart', 'Notre état de\u00a0santé']]],
      end: 'Ces différences ne disent rien des efforts d’une\u00a0personne.',
      limit: 'L’étude ne permet pas de savoir pourquoi une personne a perdu plus ou moins de poids qu’une autre.',
    },
    en: {
      title: 'Why doesn’t everyone lose the same amount of\u00a0weight?',
      sub: 'Several factors may contribute to these\u00a0differences.', linked: 'These are associations, not proven\u00a0causes.', unknown: 'The study did not record eating habits or physical\u00a0activity.',
      studied: ['In this study, outcomes varied according to:', [['pill', 'Medication and\u00a0dose'], ['calendar', 'Continuing or stopping treatment']]],
      general: ['More generally, other factors may also play a role:', [['food', 'Eating habits'], ['steps', 'Physical activity'], ['dna', 'How our bodies\u00a0work'], ['heart', 'Overall health']]],
      end: 'These differences say nothing about a person’s\u00a0efforts.',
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
    bars: '<rect x="3" y="11" width="6" height="10" rx="1"/><rect x="9" y="3" width="6" height="18" rx="1"/><rect x="15" y="8" width="6" height="13" rx="1"/>',
    branch: '<path d="M15 6a9 9 0 0 0-9 9V3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    average: '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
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
      but: 'Cette moyenne résume les résultats du\u00a0groupe.', others: 'Elle ne signifie pas que chaque personne a perdu 8,7\u00a0% de son poids, ni que la plupart ont obtenu ce résultat. Certaines ont perdu plus, d’autres\u00a0moins.',
      who: 'Étude portant sur 6\u00a0477\u00a0adultes sans diabète de type\u00a02, ayant commencé un médicament pour perdre du poids et dont le poids a été mesuré environ un an plus tard, qu’ils aient poursuivi ou arrêté leur traitement.',
    },
    en: {
      title: 'What does this average really mean?',
      lead: 'Average weight loss after one year', figure: '8.7%', unit: 'of starting weight',
      question: 'What does that look like in practice?',
      example: [['100\u00a0kg', 'At the start'], ['91.3\u00a0kg', 'After losing 8.7%']], made: 'Fictional example, not a prediction.',
      but: 'This average sums up the results of the\u00a0group.', others: 'It does not mean that each person lost 8.7% of their weight, or that most people had this result. Some lost more, others\u00a0less.',
      who: 'A study of 6,477\u00a0adults without type\u00a02 diabetes who started weight-loss medication and whose weight was measured about one year later, whether they continued or stopped treatment.',
    },
  };
  // The space "Going further", away from the path (Violeta's mock-up of 2026-12-24): five subjects, from the results to the data. It holds all the science
  // that the path leaves out: simple in front, rich behind
  const moreText = {
    fr: { title: 'Aller plus loin.', text: 'Explorez les données scientifiques à votre rythme.', cards: [
      ['people', 'bars', 'Les résultats à un\u00a0an', 'Combien de personnes ont perdu au moins 5, 10, 15 ou\u00a020\u00a0% de leur poids\u00a0?'], ['mean', 'average', 'Que signifie la moyenne\u00a0?', 'Comprendre ce que les 8,7\u00a0% nous disent… et ne nous disent\u00a0pas.'],
      ['why', 'branch', 'Pourquoi les résultats diffèrent\u2011ils\u00a0?', 'Découvrir les facteurs associés à la diversité des\u00a0réponses.'], ['status', 'pill', 'Et lorsque le traitement est arrêté\u00a0?', 'Explorer les résultats observés selon le moment de\u00a0l’arrêt.'],
      ['data', 'book', 'Les données derrière Trajectify', 'Sources scientifiques, simulations et\u00a0limites.']] },
    en: { title: 'Go further.', text: 'Explore the scientific data at your own pace.', cards: [
      ['people', 'bars', 'Results at one\u00a0year', 'How many people lost at least 5, 10, 15 or\u00a020% of their weight?'], ['mean', 'average', 'What does the average mean?', 'What the 8.7% tells us… and what it\u00a0doesn’t.'],
      ['why', 'branch', 'Why do results differ?', 'Discover the factors associated with different\u00a0results.'], ['status', 'pill', 'What if treatment is stopped?', 'Explore the results by when treatment was\u00a0stopped.'],
      ['data', 'book', 'The data behind Trajectify', 'Scientific sources, simulations and\u00a0limitations.']] },
  };
  // The screens of the path (texts and mock-ups of 2026-12-24). The first two share one chart (`drawPaths`): the reader's expectation, dashed, and the
  // average, a point; then six simulated journeys, as the expectation fades, and the 94 other lines, on request
  const pathText = {
    fr: { back: 'Retour',
      real: 'Et dans la réalité\u00a0?', after: 'Dans une étude auprès de 6\u00a0477\u00a0adultes ayant commencé un médicament pour perdre du poids, la perte moyenne à un\u00a0an était de\u00a08,7\u00a0%.', unit: 'Changement en\u00a0% du poids de départ', study: 'À propos de l’étude',
      group: '8,7\u00a0%, c’est la moyenne du groupe.', ask: 'Mais que se cache\u2011t\u2011il derrière cette\u00a0moyenne\u00a0?', go: 'Découvrir les parcours',
      sum: ['Une\u00a0moyenne.', 'Des\u00a0parcours\u00a0différents.'],
      start: 'Départ', end: '1\u00a0an', from: ['Poids', 'de départ'], gain: 'Prise de poids', loss: 'Perte de poids',
      own: ['Votre', 'attente'], average: ['Moyenne', 'observée'], lost: 'de perte', gained: 'de prise', same: 'Poids stable',
      note: ['Exemples simulés,', 'et non parcours de patients réels.'],
      others: ['Voir 94\u00a0autres exemples simulés', 'Revenir aux six exemples'], explore: 'Aller plus loin', results: 'Découvrir les résultats à un\u00a0an',
      keep: ['La moyenne décrit un groupe.', 'Elle ne prédit pas votre propre résultat.'],
      question: 'Une dernière question (facultative)', finish: 'Terminer', more: 'Aller plus loin' },
    en: { back: 'Back',
      real: 'And in real\u00a0life?', after: 'In a study of 6,477\u00a0adults who had started weight-\u2060loss medication, the average loss at one\u00a0year was\u00a08.7%.', unit: 'Change as a\u00a0% of starting weight', study: 'About the study',
      group: '8.7% is the average for the\u00a0group.', ask: 'But what lies behind this\u00a0average?', go: 'Discover the journeys',
      sum: ['One\u00a0average.', 'Many\u00a0journeys.'],
      start: 'Start', end: '1\u00a0year', from: ['Starting', 'weight'], gain: 'Weight gain', loss: 'Weight loss',
      own: ['You', 'expected'], average: ['Observed', 'average'], lost: 'loss', gained: 'gain', same: 'Stable weight',
      note: ['Simulated examples,', 'not the journeys of real patients.'],
      others: ['See 94\u00a0more simulated examples', 'Back to the six examples'], explore: 'Go further', results: 'See the one-\u2060year results',
      keep: ['An average describes a group.', 'It does not predict your own result.'],
      question: 'One last question (optional)', finish: 'Finish', more: 'Go further' },
  };
  // The 100 people at one year: the whole spread first, then, on request, how many lost at least so much. Every bar keeps the same colour,
  // whatever the level: two colours would read as success and failure (audit of 5.7.1). The level is shown by a bracket over the bars it counts.
  // Shares of Gasoyan et al., Table S3, all patients together: 60.7, 40.4, 24.5 (1,586 of 6,477, so 24.49) and 13.2 %, that is 61, 40, 24 and 13 people,
  // the sums of the groups of the engine
  const GROUPS = window.TRJ_COURBE.GROUPS, LEVELS = [0, 5, 10, 15, 20], REACHED = LEVELS.map((_, i) => GROUPS.slice(i).reduce((a, b) => a + b));
  const peopleText = {
    fr: { when: 'Les résultats à un\u00a0an', title: ['100\u00a0personnes.', 'Des\u00a0résultats\u00a0différents.'], axis: 'Perte de poids',
      ranges: ['Moins de 5\u00a0%*', '5 à moins de\u00a010\u00a0%', '10 à moins de\u00a015\u00a0%', '15 à moins de\u00a020\u00a0%', '20\u00a0% ou\u00a0plus'], star: '* Inclut le poids stable et la prise de\u00a0poids.',
      ask: 'Explorez les différents niveaux de perte de\u00a0poids.', all: 'Tous', least: 'Au moins {v}', whole: 'Chaque nombre indique combien de personnes sur\u00a0100 ont obtenu ce\u00a0résultat.',
      said: '<b>{n}</b> personnes sur\u00a0100 ont perdu au moins\u00a0{v} de leur poids de\u00a0départ.', rest: 'Les autres ont perdu moins de\u00a0{v}, gardé un poids stable ou pris du\u00a0poids.',
      note: 'Illustration des proportions publiées, arrondies sur 100\u00a0personnes.', about: 'À propos de ces chiffres', next: 'Continuer' },
    en: { when: 'Results at one\u00a0year', title: ['100\u00a0people.', 'Different\u00a0results.'], axis: 'Weight loss',
      ranges: ['Less than 5%*', '5 to under 10%', '10 to under 15%', '15 to under 20%', '20% or\u00a0more'], star: '* Includes stable weight and weight\u00a0gain.',
      ask: 'Explore the different levels of weight\u00a0loss.', all: 'All', least: 'At least {v}', whole: 'Each number shows how many people out of\u00a0100 had this\u00a0result.',
      said: '<b>{n}</b> people in\u00a0100 lost at least\u00a0{v} of their starting\u00a0weight.', rest: 'The others lost less than\u00a0{v}, kept a stable weight or gained\u00a0weight.',
      note: 'Illustration of the published proportions, rounded to 100\u00a0people.', about: 'About these figures', next: 'Continue' },
  };
  // One chart in three steps ("graphique 2.5", mock-ups of 2026-12-24). The scale, the axes and the average never move: a step only adds to
  // the drawing or fades a part of it. The six journeys are lines of the engine, unchanged, chosen for paths that differ; one ends close
  // to the average, as some people do, without touching its point: it would read as the path of the average (audit of 5.8.2). All the lines keep the engine's values at the start and every three months, joined smoothly: only the drawing is softer
  const quarters = line => [0, 1, 2, 3, 4].map(k => line[k * (line.length - 1) / 4]);
  const PICKED = [82, 20, 63, 37, 4, 94], SIX = PICKED.map(i => quarters(S.chartData.sims[i])), OTHERS = S.chartData.sims.filter((_, i) => !PICKED.includes(i)).map(quarters);
  const MEAN = -window.TRJ_COURBE.MEAN_12, TOP = 15, LOW = -40;
  const FADE = 900, STEP = 420;   // ms: the expectation fades; between two lines
  let step = 1, addLines;   // addLines: draws the lines of the step on the chart already there
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  function drawPaths() {
    const svg = status.querySelector('.paths-chart');
    if (!svg) return;
    svg.textContent = '';
    const words = pathText[language()], { el } = S, own = S.own;
    const { width: w, height: h } = svg.getBoundingClientRect(), wide = w > 480;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    // As wide as the names at its sides allow: they stay out of it, so that they never hide a line
    const x0 = 66, x1 = w - (wide ? 140 : 80), y1 = h - 44, name = x1 + 18;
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
      if (!v) words.from.forEach((word, i) => write(grid, x0 - 8, Y(0) + 4.5 + (i - .5) * 13, word, { 'text-anchor': 'end', class: 'landmark' }));
      else write(grid, x0 - 8, Y(v) + 4, `${v > 0 ? '+' : '−'}${Math.abs(v)}${space}%`, { 'text-anchor': 'end' });
    }
    write(grid, x0 + 4, Y(10) - 6, words.gain, { class: 'landmark' });
    write(grid, x0 + 4, Y(-40) - 8, words.loss, { class: 'landmark' });
    write(grid, x0, y1 + 19, words.start);
    write(grid, x1, y1 + 19, words.end, { 'text-anchor': 'middle' });
    write(grid, (x0 + x1) / 2, y1 + 38, words.unit, { 'text-anchor': 'middle' });
    const others = layer('others'), mine = layer('own'), six = layer('six'), mean = layer('mean');
    // A name and its figure beside the end of a line, centred on `y`
    const line = h < 250 ? 13 : 15, size = h < 250 ? 18 : 22;
    const label = (parent, y, names, figure, unit) => {
      const rows = [...names.map(text => [text, line]), [figure, size, 'figure'], ...(unit ? [[unit, line]] : [])];
      let at = y - rows.reduce((sum, row) => sum + row[1], 0) / 2 - 3;
      for (const [text, height, cls = ''] of rows) write(parent, name, at += height, text, { class: `name ${cls}`, ...(cls ? { style: `font-size: ${size}px` } : {}) });
    };
    const tall = lines => lines * line + size;
    // "of loss" under both figures, where the chart is tall enough for the two names, whatever the expectation.
    // A gain is always named, or it would read as a loss
    const names = wide ? 1 : 2, said = y1 - Y(MEAN) > 1.5 * tall(names + 1) + 8 ? words.lost : '', between = h < 250 ? 5 : 8;
    const unit = own?.expected > 0 ? words.gained : said, height = own?.expected ? tall(names + (unit ? 1 : 0)) : (wide ? 2 : 4) * line, side = own?.expected > MEAN ? -1 : 1;
    // The name of the average is beside its point, a little lower where the reader's own name needs the room above it
    const half = tall(names + (said ? 1 : 0)) / 2, middle = Math.max(Y(MEAN), own && side < 0 ? height + between + half : 0);
    label(mean, middle, wide ? [words.average.join(' ')] : words.average, S.loss(MEAN), said);
    el('circle', { cx: x1, cy: Y(MEAN), r: h < 250 ? 5 : 7, class: 'mean-dot' }, mean);
    // The reader's drawing, or a single point at one year for a number: it says nothing about the way there. Its name keeps clear of the average's, which does not move
    if (own) {
      const values = own.values.map(v => Math.max(LOW, Math.min(TOP, v))), end = values.at(-1), y = Y(end), last = values.length - 1;
      if (last) el('path', { d: values.map((v, i) => `${i ? 'L' : 'M'}${(x0 + i / last * (x1 - x0)).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), class: 'user told' }, mine);
      el('circle', { cx: x1, cy: y, r: Math.abs(y - Y(MEAN)) < 9 ? 11 : 6, class: 'hollow' }, mine);
      const apart = half + between + height / 2;
      const at = Math.max(height / 2, Math.min(side * (y - middle) < apart ? middle + side * apart : y, y1 - height / 2));
      if (Math.abs(at - y) > height / 2 - 4) el('path', { d: `M${x1 + 7} ${y}h4V${at}h4`, class: 'tie' }, mine);
      if (own.expected) label(mine, at, wide ? [words.own.join(' ')] : words.own, S.loss(own.expected), unit);
      else [...(wide ? [words.own.join(' '), words.same] : [...words.own, ...words.same.split(' ')])].forEach((text, i, all) => write(mine, name, at + 4.5 + (i - (all.length - 1) / 2) * line, text, { class: 'name' }));
    }
    addLines = () => {
      if (step > 1 && !six.firstChild) SIX.forEach((values, i) => {
        const group = el('g', { class: 'path', style: `--at:${FADE + i * STEP}ms` }, six);
        el('path', { d: curve(values), pathLength: 1 }, group);
        el('circle', { cx: x1, cy: Y(values[4]), r: h < 250 ? 2 : 3.5 }, el('g', {}, group));
      });
      if (step > 2 && !others.firstChild) for (const values of OTHERS) el('path', { d: curve(values) }, others);
    };
    addLines();
  }
  // What the step says around the chart, which stays where it is
  function writeStep() {
    const words = pathText[language()], names = [words.gain, words.from.join(' '), words.loss].join(', ');
    const mean = `${words.average.join(' ')} ${S.loss(MEAN)} ${words.lost}`, own = S.own;
    const mine = own && `${words.own.join(' ')} ${own.expected ? `${S.loss(own.expected)} ${own.expected < 0 ? words.lost : words.gained}` : words.same}`;
    for (const n of [1, 2, 3]) status.classList.toggle(`step-${n}`, n === step);
    status.querySelector('.paths-chart').setAttribute('aria-label', `${words.unit}. ${step === 1 ? [mine, mean].filter(Boolean).join('. ') : `${words.note.join(' ')} ${names}. ${mean}`}`);
    status.querySelector('.others-link').textContent = words.others[step > 2 ? 1 : 0];
  }

  const sentences = list => list.map(text => `<span class="sentence">${escapeHTML(text)}</span>`).join(' ');
  const info = (name, text) => `<button type="button" class="learn-link" data-info="${name}">${escapeHTML(text)}</button>`;
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  const menu = ({ title, text, cards }) => `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(text)}</p>
        ${cards.map(([name, picture, heading, line]) => `<button type="button" class="card" data-panel="${name}"><span class="card-icon">${icon(picture)}</span><span><b>${escapeHTML(heading)}</b> ${escapeHTML(line)}</span>${icon('next')}</button>`).join('')}`;
  const PANELS = {
    mean(lang) {
      const { title, lead, figure, unit, question, example, made, but, others, who } = averageText[lang];
      const [before, after] = example.map(([weight, name]) => `<span><b>${escapeHTML(weight)}</b> <small>${escapeHTML(name)}</small></span>`);
      return `<div class="mean-figure"><h2 tabindex="-1">${escapeHTML(title)}</h2><p class="mean-lead">${escapeHTML(lead)}</p><p><b>${escapeHTML(figure)}</b> <span>${escapeHTML(unit)}</span></p></div>
        <div class="mean-example"><p class="mean-lead">${escapeHTML(question)}</p><p class="mean-kilos">${before} <i aria-hidden="true">→</i> ${after}</p><p>${escapeHTML(made)}</p></div>
        <div class="mean-but"><p class="mean-lead">${escapeHTML(but)}</p><p>${escapeHTML(others)}</p></div>
        <div class="mean-who"><p>${escapeHTML(who)}</p></div>`;
    },
    chart(lang) {
      const { real, after, study, group, ask, sum, note, explore } = pathText[lang];
      return `<div class="paths-head"><div class="first"><h2 tabindex="-1">${escapeHTML(real)}</h2><p class="paths-text">${escapeHTML(after)}</p></div>
          <h2 class="then" tabindex="-1">${sentences(sum)}</h2></div>
        <svg class="chart paths-chart" role="img"></svg>
        <div class="paths-feet"><div class="paths-foot first">${info('average', study)}<p class="paths-sum">${escapeHTML(group)} <strong>${escapeHTML(ask)}</strong></p></div>
        <div class="paths-foot then"><p class="paths-note">${sentences(note)}</p>
        <div class="paths-links"><button type="button" class="learn-link others-link"></button><button type="button" class="learn-link explore-link" data-panel="more">${escapeHTML(explore)}${icon('next')}</button></div></div></div>`;
    },
    people(lang) {
      const { when, title, axis, ranges, star, ask, all, least, note, about } = peopleText[lang];
      return `<h2 tabindex="-1"><span class="people-when">${escapeHTML(when)}</span> ${sentences(title)}</h2>
        <div class="people-chart"><ul role="list">${GROUPS.map((n, i) => `<li style="--n:${n}"><b>${n}</b><i aria-hidden="true"></i><span>${escapeHTML(ranges[i])}</span></li>`).join('')}</ul><div class="people-mark" aria-hidden="true"></div></div>
        <p class="people-star"><span aria-hidden="true">${escapeHTML(axis)}</span> ${escapeHTML(star)}</p>
        <div class="people-said" aria-live="polite"></div>
        <p class="people-ask" id="people-question">${escapeHTML(ask)}</p>
        <div class="levels" role="group" aria-labelledby="people-question">${LEVELS.map((v, i) => `<button type="button" class="level" data-level="${i}"${v ? ` aria-label="${escapeHTML(least.replace('{v}', S.loss(v)))}"` : ''}>${v ? S.loss(v) : escapeHTML(all)}</button>`).join('')}</div>
        <p class="paths-note">${escapeHTML(note)}</p>${info('people', about)}`;
    },
    end(lang) {
      const { sum, keep, question, more } = pathText[lang], opinion = !S.testing && window.TRJ_AVIS?.invite();
      return `${S.CURVES}<h2 tabindex="-1">${sentences(sum)}</h2><p class="end-keep">${sentences(keep)}</p>
        ${window.TRJ_QUIZ.asked() ? '' : `<button type="button" class="act end-question" data-act="question">${escapeHTML(question)}${icon('next')}</button>`}
        <div class="end-links">${opinion ? `<button type="button" class="learn-link" data-act="opinion">${escapeHTML(opinion)}</button>` : ''}
        <button type="button" class="learn-link" data-panel="more">${escapeHTML(more)}</button></div>`;
    },
    more: lang => menu(moreText[lang]),
    data: lang => `<h2 tabindex="-1">${escapeHTML(moreText[lang].cards.find(([name]) => name === 'data')[2])}</h2>
      <button type="button" class="learn-link to-sources">${escapeHTML(window.TRJ_SOURCES.title(lang))}</button>
      ${S.about(S.study[lang], lang)}${window.TRJ_SOURCES.html(lang, 'h3')}`,
    why(lang) {
      const { title, sub, studied, linked, general, unknown, end, limit } = reasons[lang];
      const list = ([name, items], said) => `<div class="factors"><h3>${escapeHTML(name)}</h3><ul role="list">${items.map(([picture, item]) => `<li>${icon(picture)}<span>${escapeHTML(item)}</span></li>`).join('')}</ul><p>${escapeHTML(said)}</p></div>`;
      return `${reminder(lang)}<h2 tabindex="-1">${escapeHTML(title)}</h2><p><strong>${escapeHTML(end)}</strong></p>${list(studied, linked)}${list(general, unknown)}
        <div class="factors-end"><p>${escapeHTML(sub)} ${escapeHTML(limit)}</p></div>`;
    },
    status(lang) {
      const { title, heading, labels, found, stop, varied, cause, person, doctor, source } = statusText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(heading)}</p>
        <ul class="averages" role="list">${STATUS.map((v, i) => `<li><b>${v.toLocaleString(lang)}${lang === 'fr' ? '\u00a0' : ''}%</b> <span>${escapeHTML(labels[i])}</span><i aria-hidden="true"><i style="width:${v / STATUS_SCALE * 100}%"></i></i></li>`).join('')}</ul>
        <p class="stop-varied"><strong>${escapeHTML(found)} ${escapeHTML(varied)}</strong></p>
        <p>${escapeHTML(cause)}</p><p>${escapeHTML(person)}</p>
        <p>${escapeHTML(doctor)}</p>
        <p class="stop-source">${escapeHTML(stop)} ${escapeHTML(source)}</p>`;
    },
  };
  const reminder = lang => `<span class="context">${context[lang].map(escapeHTML).join(' · ').replace(/\|([^·]*) ·/, '<span class="wide">$1</span> ·')}</span>`;

  const screen = document.getElementById('remember');
  const status = screen.querySelector('.status'), next = screen.querySelector('.next'), button = next.querySelector('.main'), back = next.querySelector('.back');
  const reducedMotion = S.reducedMotion;
  const wait = ms => new Promise(ok => setTimeout(ok, reducedMotion ? 0 : ms));
  let panel = '';   // what is on screen; the average and the journeys are two steps of the same one, 'chart'
  const opened = new Set();   // the menu and the optional subjects opened before any answer

  // The main button of each screen of the path, and where it leads. The optional subjects only have "Back"
  const asides = new Set();
  let aside = false;   // the 100 people, opened from the menu: "Back" leads to it, like the other subjects
  const onward = {
    average: [lang => pathText[lang].go, () => S.visit('paths')],
    paths: [lang => pathText[lang].results, () => S.visit('people')],
    people: [lang => peopleText[lang].next, () => window.TRJ_QUIZ.leavePath()],
    end: [lang => pathText[lang].finish, () => S.visit('bye')],
  };

  const CLASSES = { chart: 'paths', people: 'people', end: 'end', more: 'explore', mean: 'average', why: 'why', status: 'stopping', data: 'data' };
  function write() {
    const lang = language();
    panel = ['average', 'paths'].includes(S.screen()) ? 'chart' : S.screen();
    for (const name in CLASSES) status.classList.toggle(CLASSES[name], name === panel);
    status.innerHTML = PANELS[panel](lang);
    if (panel === 'chart') { writeStep(); drawPaths(); }   // the words first: the chart takes the room they leave
    else for (const n of [1, 2, 3]) status.classList.remove(`step-${n}`);
    if (panel === 'people') writeLevel();
    writeButtons();
  }
  function writeButtons() {
    const lang = language(), main = !aside && onward[S.screen()];
    button.hidden = !main;
    if (main) button.textContent = main[0](lang);
    back.querySelector('span').textContent = pathText[lang].back;
    next.classList.toggle('alone', !main);
  }

  let shown = 0;   // when the screen came: a press just after is the second half of a double click on the one before
  next.addEventListener('click', event => {
    const pressed = event.target.closest('button');
    if (!pressed || event.detail > 1 || performance.now() - shown < 400) return;
    if (pressed === back) S.back(); else onward[S.screen()][1]();
  });
  status.addEventListener('click', event => {
    const pressed = event.target.closest('button');
    if (!pressed || event.detail > 1 && !pressed.matches('.level')) return;
    const { info: about, panel: subject, act } = pressed.dataset;
    if (pressed.matches('.to-sources')) {   // the last part of a long page, one press away
      const part = status.querySelector('#sources');
      part.tabIndex = -1;
      part.focus({ preventScroll: true });
      part.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
    } else if (pressed.matches('.level')) { level = Number(pressed.dataset.level); writeLevel(); }
    else if (pressed.matches('.others-link')) {   // the 94 other lines, on request, on the same chart
      step = step > 2 ? 2 : 3;
      addLines();
      writeStep();
      status.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });   // back to the chart, to see them come or go
    } else if (about) S.openAbout(about);
    else if (performance.now() - shown < 400) return;
    else if (subject) S.visit(subject);
    else if (act === 'question') window.TRJ_QUIZ.question().then(refresh);
    else if (act === 'opinion') window.TRJ_QUIZ.opinion();
  });
  // The last screen after a sheet: a question already answered is not offered again
  function refresh() {
    if (S.screen() !== 'end') return;
    write();
    status.querySelector('h2').focus({ preventScroll: true });
  }
  // A held Enter key does not open again what it has just closed
  screen.addEventListener('keydown', event => { if (event.repeat && event.key === 'Enter') event.preventDefault(); });

  // The 100 people: 0 for all, or the level chosen. A bracket goes over the bars it counts; no bar changes
  let level = 0;
  function writeLevel() {
    const words = peopleText[language()], v = S.loss(LEVELS[level]), chart = status.querySelector('.people-chart');
    status.querySelectorAll('.level').forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === level)));
    chart.classList.toggle('counted', level > 0);
    chart.style.setProperty('--from', level);
    chart.style.setProperty('--tall', Math.max(...GROUPS.slice(level)));
    status.querySelector('.people-said').innerHTML = level ? `<p>${escapeHTML(words.said).replace('&lt;b&gt;{n}&lt;/b&gt;', `<b>${REACHED[level]}</b>`).replace('{v}', v)}</p><p class="people-rest">${escapeHTML(words.rest).replace('{v}', v)}</p>`
      : `<p>${escapeHTML(words.whole)}</p>`;
  }

  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => {
    if (screen.hidden) return;
    status.classList.add('still');
    write();
  });
  // Where a page does not fit, an arrow says that it goes on, until its end is reached (Violeta, 2026-12-24). It is only a sign for the eyes:
  // the keyboard and screen readers go through the page itself
  const arrow = document.createElement('button');
  arrow.type = 'button'; arrow.className = 'below-arrow'; arrow.tabIndex = -1; arrow.hidden = true;
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = icon('next');
  screen.append(arrow);
  arrow.addEventListener('click', () => status.scrollBy({ top: status.clientHeight * .8, behavior: reducedMotion ? 'auto' : 'smooth' }));
  function overflow() {
    const below = !status.classList.contains('out') && status.scrollHeight - status.clientHeight - status.scrollTop > 2;
    status.classList.toggle('below', below);
    arrow.hidden = !below;
    next.classList.toggle('long', status.scrollHeight - status.clientHeight > 2);   // keeps the arrow's place beside "Back", even once it is gone
  }
  status.addEventListener('scroll', overflow, { passive: true });
  new ResizeObserver(overflow).observe(status);
  new MutationObserver(overflow).observe(status, { childList: true, subtree: true, attributeFilter: ['class'] });

  // A phone's address bar that comes or goes does not change the drawing: the animation goes on
  const resized = () => { const svg = status.querySelector('.paths-chart'), { width, height } = svg.getBoundingClientRect(); return svg.getAttribute('viewBox') !== `0 0 ${width} ${height}`; };
  let resizing;
  addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(() => {
    if (!screen.hidden && panel === 'chart' && resized()) { status.classList.add('still'); drawPaths(); }
  }, 120); });

  // Shows a screen. `move.from`: the one before; `move.back`: reached with "Back"
  let turn = 0;
  async function show(move) {
    const mine = ++turn, name = S.screen(), chart = name === 'average' || name === 'paths';
    shown = performance.now();
    // Kept with its place in the history: "Back" and "Forward" may jump over the menu
    const place = history.state?.at;
    if (name === 'people' && !move.back) asides[move.from === 'more' ? 'add' : 'delete'](place);
    aside = name === 'people' && asides.has(place);
    if ((name === 'more' || ['mean', 'why', 'status', 'data'].includes(name) || aside) && window.TRJ_AVIS?.nothing()) opened.add(name);
    // From the average to the journeys, and back: the same chart, only its lines change
    if (chart && panel === 'chart' && ['average', 'paths'].includes(move.from)) {
      step = name === 'average' ? 1 : 2;
      status.classList.toggle('still', !!move.back);
      status.classList.remove('out');
      status.scrollTop = 0;
      if (step === 1) status.querySelectorAll('.six, .others').forEach(layer => { layer.textContent = ''; });
      addLines();
      writeStep();
      writeButtons();
      return status.querySelector(step === 1 ? '.first h2' : 'h2.then').focus({ preventScroll: true });
    }
    if (['average', 'paths', 'people', 'end', 'more', 'mean', 'why', 'status', 'data'].includes(move.from)) {
      status.classList.add('out');
      await wait(250);
      if (mine !== turn) return;
    }
    // Back from "Going further": the chart as it was left, the 94 other lines included
    if (chart && !(name === 'paths' && move.back && move.from === 'more' && step > 1)) step = name === 'average' ? 1 : 2;
    if (name === 'people' && !move.back) level = 0;
    write();
    status.classList.toggle('still', !!move.back);
    status.scrollTop = 0;
    status.classList.remove('out');
    next.classList.remove('out');
    const target = () => (move.back && status.querySelector(`[data-panel="${move.from}"]`)) || status.querySelector(name === 'paths' ? 'h2.then' : 'h2');
    for (let i = 0; i < 10 && mine === turn && !status.contains(document.activeElement); i++) {   // it can only take the focus once visible
      target().focus({ preventScroll: !move.back });
      await new Promise(ok => setTimeout(ok, 50));
    }
  }
  for (const name of ['average', 'paths', 'people', 'end', 'more', 'mean', 'why', 'status', 'data']) S.screens[name] = show;

  const reset = () => { opened.clear(); asides.clear(); level = 0; panel = ''; status.innerHTML = ''; };   // "Start again"
  return { reset, learned: lang => opened.size > 0 && moreText[lang].cards.filter(([name]) => opened.has(name)).map(card => card[2]) };
})();
