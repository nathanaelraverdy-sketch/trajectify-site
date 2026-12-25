// Shared by index.html (the curve test) and chiffre.html: the study and its method, the sheet behind "i", the chart
// geometry, and the way from one screen to another.
window.TRJ_SCENE = (function () {
  'use strict';

  const { N, V_MAX, V_MIN, monthOf, clamp, GROUPS, SHOWN_SET, displaySet } = window.TRJ_COURBE;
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
      ['Publié, simulé ou supposé\u00a0?', 'Publié\u00a0: la perte de poids moyenne à un an (8,7\u00a0%), les moyennes selon l’arrêt ou la poursuite du traitement et la répartition des résultats à un an. Ces chiffres viennent de l’étude.\nSimulé, à partir de ces résultats\u00a0: les points d’arrivée des 100\u00a0trajectoires. Ils reproduisent, à la précision des arrondis près, la moyenne, la dispersion et les proportions de perte de poids rapportées dans l’étude.\nSupposé\u00a0: la forme de ces lignes avant un an, leurs écarts en cours de route et les reprises de poids éventuelles. La correspondance avec les statistiques à un an ne constitue pas une validation des trajets intermédiaires. Une position à 3 ou 6\u00a0mois n’est pas un résultat attendu. Le trajet de la moyenne, relevé sur un graphique de l’étude, est une approximation\u00a0: il n’est pas dessiné.\nCes 100\u00a0lignes sont un ensemble d’exemples parmi plusieurs possibles. Elles ne reconstituent pas les parcours des patients de l’étude.\nLes six courbes montrées après la moyenne sont choisies parmi ces 100\u00a0lignes pour montrer des parcours différents, dont un qui finit près de la moyenne\u00a0; les 94\u00a0autres s’affichent sur demande, derrière elles. Sur ce graphique, leur dessin est adouci\u00a0: seules leurs valeurs au départ et à 3, 6, 9 et 12\u00a0mois sont gardées, reliées par une courbe. Elles ne représentent pas des catégories de l’étude et n’indiquent pas la fréquence des résultats.'],
      ['Les limites', 'Étude d’observation dans un seul réseau de soins, en Ohio et en Floride, avec deux médicaments\u00a0: les résultats peuvent être différents ailleurs ou avec un autre traitement.\nSur 7\u00a0881\u00a0personnes ayant commencé un traitement, 6\u00a0477 avaient un poids mesuré à un an. La moyenne de 8,7\u00a0% porte sur elles.\nL’étude décrit des différences entre des groupes, sans prouver leur cause. Elle ne permet de prédire le résultat de personne.'],
      ['Pourquoi les résultats diffèrent', 'Dans l’étude, une perte d’au moins 10\u00a0% du poids en un an était plus fréquente avec l’un des deux médicaments étudiés, avec une dose élevée et chez les personnes qui n’avaient pas arrêté le traitement, ou l’avaient arrêté plus tard. Un traitement y est compté comme arrêté après plus de 90\u00a0jours sans médicament\u00a0: dans les 3 premiers mois, ou entre 3 et 12 mois. Sinon, il est compté comme poursuivi, même avec une interruption plus courte ou un changement de médicament. Ce sont des associations, pas des causes prouvées. Les données de l’étude ne disent pas qui suivait aussi un programme d’alimentation ou d’activité physique, ou voyait un diététicien\u00a0: elle ne permet donc pas d’évaluer le rôle de l’alimentation ou de l’activité physique. Les autres facteurs affichés sont généraux\u00a0: ils ne sont pas des résultats de cette étude.'],
      ['Perte de poids à un an sur 100 personnes', `Moins de 5 % (poids stable ou en hausse compris)\u00a0: ${a}\nDe 5 à moins de 10 %\u00a0: ${b}\nDe 10 à moins de 15 %\u00a0: ${c}\nDe 15 à moins de 20 %\u00a0: ${d}\nAu moins 20 %\u00a0: ${e}`],
    ],
    en: [
      ['The study', population.en],
      ['Published, simulated or assumed?', 'Published: the average weight loss at one year (8.7%), the averages for people who stopped or continued treatment, and the spread of results at one year. These figures come from the study.\nSimulated, from those results: the end points of the 100\u00a0trajectories. They reproduce, within rounding, the average, the spread and the proportions of weight loss reported in the study.\nAssumed: the shape of these lines before one year, the gaps between them along the way and any weight regain. Matching the one-year statistics does not validate the paths in between. A position at 3 or 6\u00a0months is not an expected result. The path of the average, read from a chart in the study, is an approximation, so it is not drawn.\nThese 100\u00a0lines are one set of examples among several possible ones. They do not reconstruct the journeys of the patients in the study.\nThe six curves shown after the average are chosen from these 100\u00a0lines to show different journeys, one of which ends close to the average; the 94\u00a0others appear on request, behind them. On this chart, their drawing is softened: only their values at the start and at 3, 6, 9 and 12\u00a0months are kept, joined by a curve. They do not stand for categories from the study and do not show how common each result is.'],
      ['Limitations', 'An observational study in one health system, in Ohio and Florida, with two medications: results may differ elsewhere or with another treatment.\nOf 7,881\u00a0people who started treatment, 6,477 had their weight measured at one year. The 8.7% average is about them.\nThe study describes differences between groups, without proving their cause. It cannot predict anyone’s result.'],
      ['Why results differ', 'In the study, losing at least 10% of body weight in one year was more common with one of the two medications studied, with a high dose, and among people who had not stopped treatment or had stopped later. Treatment is counted there as stopped after more than 90\u00a0days without medication: within the first 3 months, or between 3 and 12 months. Otherwise it is counted as continued, even with a shorter break or a change of medication. These are associations, not proven causes. The study’s data do not say who was also following a diet or exercise programme, or seeing a dietitian, so it cannot assess the role of eating habits or physical activity. The other factors shown are general: they are not findings of this study.'],
      ['Weight loss at one year per 100 people', `Less than 5% (including stable weight or weight gain): ${a}\n5% to under 10%: ${b}\n10% to under 15%: ${c}\n15% to under 20%: ${d}\nAt least 20%: ${e}`],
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
    return sections.map(([h, p]) => `<h3>${escapeHTML(h)}</h3>${p.split('\n').map(line => `<p>${escapeHTML(line).replace(/^(Publié|Simulé|Supposé|Published|Simulated|Assumed)/, '<strong>$1</strong>')}</p>`).join('')}`).join('')
      + `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(intro)}</p>`
      + [[0, 1], [1, 4], [4, 6]].map(([from, to], i) => `<h4>${escapeHTML(levels[i])}</h4><ol class="studies" start="${from + 1}">${studies.slice(from, to).map(item).join('')}</ol>`).join('')
      + `<p>${escapeHTML(note)}</p>`;
  }
  // What the sheet says first, for the screen it is opened from: a few lines, without leaving the path. The whole method waits below,
  // in a closed panel (audit of 2026-12-24: the science stays at hand, in the background)
  const contexts = {
    fr: {
      welcome: ['À propos de Trajectify', ['Trajectify est un projet indépendant d’éducation en santé, gratuit et non commercial, fondé sur des données publiées.', 'Il ne prédit aucun résultat individuel et ne donne aucun conseil médical.']],
      draw: ['À propos de votre dessin', ['Il n’y a ni bonne ni mauvaise réponse\u00a0: tracez ce que vous imaginez.', 'La ligne «\u00a0Poids de départ\u00a0» est le point de départ. En dessous, une perte de poids\u00a0; au-dessus, une prise de poids, en pourcentage du poids de départ.', 'Votre dessin reste sur votre appareil.']],
      number: ['À propos de votre chiffre', ['Il n’y a ni bonne ni mauvaise réponse\u00a0: indiquez ce que vous imaginez.', 'Le pourcentage se rapporte au poids de départ. Par exemple, 10\u00a0% de 80\u00a0kg représentent 8\u00a0kg.', 'Votre chiffre reste sur votre appareil.']],
      average: ['À propos de l’étude', ['Étude américaine en vie réelle auprès de 6\u00a0477\u00a0adultes avec obésité, ou surpoids et problème de santé associé, sans diabète de type\u00a02.', 'Ils avaient commencé un médicament pour perdre du poids et ont été pesés environ un an plus tard. Environ la moitié avaient arrêté leur médicament\u00a0: leurs résultats comptent aussi dans la moyenne.', 'L’étude porte sur deux médicaments, le sémaglutide et le tirzépatide\u00a0: cette moyenne ne vaut pas pour tous les traitements de l’obésité.', 'Étude d’observation dans un seul réseau de soins, en Ohio et en Floride\u00a0: les résultats peuvent être différents ailleurs, et elle ne dit pas pourquoi une personne a perdu plus ou moins de poids.', 'En kilos, une perte de 8,7\u00a0% ferait passer une personne de 100\u00a0kg à 91,3\u00a0kg. C’est un exemple fictif, pas une prédiction.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['À propos de ces courbes', ['Publié\u00a0: la moyenne à un an.', 'Simulé, à partir des chiffres de l’étude\u00a0: le résultat à un an de chaque courbe.', 'Supposé\u00a0: la forme des courbes avant un an.', 'Les six premières courbes ont été choisies parmi les 100 pour montrer des parcours différents. L’une d’elles finit près de la moyenne, comme certaines personnes\u00a0: ce n’est pas le trajet de la moyenne. Les six courbes n’indiquent pas la fréquence des résultats et ne correspondent pas à des types de patients.']],
      question: ['À propos de cette question', ['Elle aide à comprendre ce que dit une moyenne. Il n’y a pas de score.', 'Votre réponse reste dans cette page\u00a0: le site ne l’envoie pas et ne la garde pas.']],
      people: ['À propos de ces résultats', ['Les proportions viennent d’une étude auprès de 6\u00a0477\u00a0adultes. Elles sont arrondies pour représenter 100\u00a0personnes.', `Moins de 5\u00a0% de perte, poids stable ou prise de poids\u00a0: ${a}. De 5 à moins de 10\u00a0%\u00a0: ${b}. De 10 à moins de 15\u00a0%\u00a0: ${c}. De 15 à moins de 20\u00a0%\u00a0: ${d}. 20\u00a0% ou plus\u00a0: ${e}.`, 'Aucun de ces niveaux n’est un objectif à atteindre. Ces chiffres ne prédisent pas le résultat d’une personne et ne disent pas pourquoi les résultats diffèrent.', 'Gasoyan et\u00a0al., Obesity, 2025, tableau\u00a0S3.']],
    },
    en: {
      welcome: ['About Trajectify', ['Trajectify is an independent health education project, free and non-commercial, based on published data.', 'It does not predict individual results and gives no medical advice.']],
      draw: ['About your drawing', ['There is no right or wrong answer: draw what you imagine.', 'The “Starting weight” line is where you begin. Below it, weight loss; above it, weight gain, as a percentage of starting weight.', 'Your drawing stays on your device.']],
      number: ['About your number', ['There is no right or wrong answer: give the number you imagine.', 'The percentage refers to starting weight. For example, 10% of 80\u00a0kg is 8\u00a0kg.', 'Your number stays on your device.']],
      average: ['About the study', ['A US real-world study of 6,477\u00a0adults with obesity, or overweight and a related health condition, without type\u00a02 diabetes.', 'They had started weight-loss medication and were weighed about one year later. About half had stopped their medication: their results count in the average too.', 'The study covers two medications, semaglutide and tirzepatide: this average does not apply to every obesity treatment.', 'An observational study in one health system, in Ohio and Florida: results may differ elsewhere, and it does not say why a person lost more or less weight.', 'In kilos, a loss of 8.7% would take a person from 100\u00a0kg to 91.3\u00a0kg. This is a fictional example, not a prediction.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['About these curves', ['Published: the average at one year.', 'Simulated, from the study’s figures: the one-year result of each curve.', 'Assumed: the shape of the curves before one year.', 'The first six curves were chosen from the 100 to show different journeys. One of them ends close to the average, as some people do: it is not the path of the average. The six curves do not show how common each result is and do not stand for types of patients.']],
      question: ['About this question', ['It helps to understand what an average says. There is no score.', 'Your answer stays in this page: the site does not send it or keep it.']],
      people: ['About these results', ['The proportions come from a study of 6,477\u00a0adults. They are rounded to represent 100\u00a0people.', `Less than 5% loss, stable weight or weight gain: ${a}. 5% to under 10%: ${b}. 10% to under 15%: ${c}. 15% to under 20%: ${d}. 20% or more: ${e}.`, 'None of these levels is a target. These figures do not predict anyone’s result and do not say why results differ.', 'Gasoyan et\u00a0al., Obesity, 2025, Table\u00a0S3.']],
    },
  };
  const source = document.getElementById('source'), method = document.getElementById('source-method');
  let context = 'method';
  // `name`: a screen, or 'method' for the whole text, already open
  function writeAbout() {
    const [title, lines] = contexts[language()][context] || [language() === 'fr' ? 'À propos et méthode' : 'About and method', []];
    document.getElementById('source-title').textContent = title;
    document.getElementById('source-context').innerHTML = lines.map(line => `<p>${escapeHTML(line)}</p>`).join('');
  }
  function openAbout(name = screenName) {
    context = name === 'draw' && document.getElementById('number') ? 'number' : name;
    writeAbout();
    method.open = !contexts.fr[context];
    source.showModal();
    source.querySelector('.sheet-body').scrollTop = 0;
  }
  document.getElementById('about').addEventListener('click', () => openAbout());
  // A sheet goes down as it came up, whatever closes it, and follows the finger that pulls its grey bar
  function sheet(dlg) {
    let start = null, left = false;
    dlg.close = () => {
      if (left || !dlg.open) return;
      left = true;
      dlg.classList.add('leaving');
      setTimeout(() => {
        left = false;
        dlg.classList.remove('leaving');
        dlg.style.translate = '';
        HTMLDialogElement.prototype.close.call(dlg);
      }, 200);
    };
    dlg.addEventListener('cancel', event => { event.preventDefault(); dlg.close(); });
    dlg.addEventListener('submit', event => { event.preventDefault(); dlg.close(); });
    dlg.addEventListener('pointerdown', event => {
      if (!event.target.closest('.grabber')) return;
      start = event.clientY;
      event.target.setPointerCapture(event.pointerId);
    });
    const pulled = event => Math.max(0, event.clientY - start);
    dlg.addEventListener('pointermove', event => { if (start !== null) dlg.style.translate = `0 ${pulled(event)}px`; });
    dlg.addEventListener('pointerup', event => {
      if (start === null) return;
      if (pulled(event) > 70) dlg.close(); else dlg.style.translate = '';
      start = null;
    });
    dlg.addEventListener('pointercancel', () => { start = null; dlg.style.translate = ''; });
  }
  sheet(source);
  // The study sheet also closes with a press outside it, not with a text selection that ends there
  let pressed = false;
  source.addEventListener('pointerdown', event => { pressed = event.target === source; });
  source.addEventListener('click', event => { if (pressed && event.detail < 2 && event.target === source) source.close(); });   // not the second half of a double click on the button

  // ---------------------------------------------------------------- From one screen to another

  // One entry of the browser's history per screen: "Back", on the page, on the phone or in the browser, leads to the screen
  // before instead of leaving the site, and what was drawn is still there. Nothing is stored but the name of the screen.
  const screens = {};   // name → function that shows it, called with { back, from }
  const covered = document.querySelectorAll('.slot, .area, .foot');
  let screenName = 'draw', historyWorks = true;
  let at = 0, drawAt = null;   // the place of the screen in the history, and that of the first drawing
  const stack = [];     // where the browser's history cannot be used
  function display(name, move = {}) {
    const from = screenName;
    screenName = name;
    if (name === 'draw') drawAt ??= at;
    const start = name === 'welcome' || name === 'draw';
    const welcome = document.getElementById('welcome');
    if (welcome) welcome.hidden = name !== 'welcome';
    document.getElementById('remember').hidden = start || name === 'bye';
    document.getElementById('closing').hidden = name !== 'bye';
    covered.forEach(e => { e.inert = name !== 'draw'; e.classList.toggle('away', name !== 'draw'); });   // never seen behind another screen
    screens[name]({ ...move, from });
  }
  function record(way, name) {
    try { history[way]({ screen: name, at }, ''); } catch (e) { historyWorks = false; }
  }
  function visit(name) {
    if (name === screenName) return;
    stack.push(name);
    at++;
    record('pushState', name);
    display(name);
  }
  // "Start again": to the entry of the first drawing, so that "Back" does not go through the visit before
  function rewind() {
    if (historyWorks && drawAt !== null && drawAt < at) history.go(drawAt - at); else visit('draw');
  }
  function back() {
    if (historyWorks) return history.back();
    stack.pop();
    display(stack.at(-1), { back: true });
  }
  addEventListener('popstate', event => {
    const wanted = event.state?.screen;
    if (!wanted || !screens[wanted]) return;
    document.querySelectorAll('dialog.leaving').forEach(dlg => HTMLDialogElement.prototype.close.call(dlg));   // already on its way out
    const sheet = [...document.querySelectorAll('dialog[open]')].at(-1);
    if (sheet) {   // "back" on a sheet closes the sheet, and the screen under it stays
      record('pushState', screenName);
      return sheet.close();
    }
    at = event.state.at ?? 0;
    // Without a drawing or a number (erased, changed since, or the page loaded again), the screens after it have nothing to show
    const name = scene.own || wanted === 'welcome' ? wanted : 'draw';
    if (name !== wanted) record('replaceState', name);
    display(name, { back: true });
  });
  // The first screen; after a reload, the one the reader was on, or the drawing
  function begin(first) {
    const last = history.state?.screen;
    const name = last && screens.welcome ? (last === 'welcome' ? 'welcome' : 'draw') : first;
    at = history.state?.at ?? 0;
    stack.push(name);
    record('replaceState', name);
    display(name, { first: true });
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // A loss as people say it, without a minus sign: 8,7 % or 8.7%
  const loss = v => Math.abs(v).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 }) + (document.documentElement.lang === 'fr' ? '\u00a0%' : '%');

  // ---------------------------------------------------------------- Chart geometry, sized to the screen

  // Plot inside an element (CSS pixels). The plot is never taller than 1.7 × its width, and stays close to the text above it.
  function geometry(svg) {
    const r = svg.getBoundingClientRect();
    const w = r.width, h = r.height;
    const m = { l: w < 310 ? 68 : w < 480 ? 74 : 80, r: 8, t: 6, b: 28 };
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
    return g;
  }

  // A finger trembles and moves by small steps: each point becomes the weighted mean of its neighbours, a week and a half around it.
  // The two ends stay where they are, so the value at one year is the one that was drawn
  const NEAR = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => [k, Math.exp(-(k * k) / (2 * 1.5 ** 2))]), WEIGHT = NEAR.reduce((sum, [, w]) => sum + w, 0);
  function smooth(values) {
    const end = values.length - 1;
    const at = i => (i < 0 ? 2 * values[0] - values[Math.min(-i, end)] : i > end ? 2 * values[end] - values[Math.max(2 * end - i, 0)] : values[i]);
    return values.map((_, i) => NEAR.reduce((sum, [k, w]) => sum + w * at(i + k), 0) / WEIGHT);
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // Axes: a few light lines, in percent of the starting weight (mock-up of 2026-12-24). Returns the layers to draw in.
  // The starting weight is named, not numbered
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const AXIS = {
    fr: { percent: '\u00a0%', start: ['Poids', 'de départ'], months: ['Départ', '6\u00a0mois', '1\u00a0an'], gain: 'Prise de poids', loss: 'Perte de poids' },
    en: { percent: '%', start: ['Starting', 'weight'], months: ['Start', '6\u00a0months', '1\u00a0year'], gain: 'Weight gain', loss: 'Weight loss' },
  };
  function axes(svg, g) {
    const names = AXIS[language()];
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
    const L = {};
    for (const name of ['grid', 'sides', 'user', 'end', 'top']) L[name] = el('g', {}, svg);
    L.grid.setAttribute('class', 'grid');
    const write = (x, y, anchor, words, cls = 'axis-text') => { el('text', { x, y, 'text-anchor': anchor, class: cls }, cls === 'zone-name' ? L.sides : L.grid).textContent = words; };
    const low = g.Y(0) - g.Y(10) < 18;   // a phone held sideways: every other line is named, so that the words stay apart
    for (const v of [10, 0, -10, -20, -30, -40]) {
      const y = g.Y(v);
      el('line', { x1: g.x0, x2: g.x1, y1: y, y2: y, class: v === 0 ? 'zero' : 'gridline' }, L.grid);
      if (low && v % 20) continue;
      if (v === 0) names.start.forEach((word, i) => write(g.x0 - 16, y - 3 + i * 14, 'end', word));   // clear of the ring around the first point
      else write(g.x0 - 10, y + 4, 'end', `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}${names.percent}`);
    }
    [0, 6, 12].forEach((mo, i) => {
      if (mo === 6 && g.x1 - g.x0 < 170) return;   // no room between the two others
      write(g.X(mo), g.y1 + 21, ['start', 'middle', 'end'][i], names.months[i]);
    });
    // Which side is which, in words
    if (!low) {
      write(g.x0 + 6, g.Y(10) - 8, 'start', names.gain, 'zone-name');
      write(g.x0 + 6, g.Y(-40) - 8, 'start', names.loss, 'zone-name');
    }
    return L;
  }

  // ---------------------------------------------------------------- Small shared pieces

  // Language: FR / EN
  const LANGS = ['fr', 'en'];
  const STORAGE_KEY = 'trajectify-lang';
  function detectLanguage() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) { saveLanguage(fromUrl); return fromUrl; }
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

  // The test link (?test): the same path, with the questions of the user test before the closing message. Nothing more is recorded or sent.
  // It follows the reader to the other version, and the legal pages open beside it
  const testing = new URLSearchParams(location.search).has('test');
  if (testing) document.querySelectorAll('.brand, .other-way').forEach(link => {
    const to = new URL(link.href);
    to.searchParams.set('test', '');
    link.href = to.href;
  });
  document.querySelectorAll('#source .legal a').forEach(link => { link.target = '_blank'; link.rel = 'noopener'; });   // the drawing and the answers stay here

  // A picture, not a chart: journeys without a scale or a figure, on the welcome and last screens. One goes up, one stays level: not every journey is a loss
  const CURVES = `<svg class="curves" viewBox="0 0 320 130" aria-hidden="true"><path class="curves-grid" d="M6 34H314M6 62H314M6 90H314M6 118H314"/>${
    ['C90 40 180 46 312 10', 'C100 40 210 30 312 37', 'C90 52 190 66 312 64', 'C80 66 180 92 312 92', 'C70 80 170 118 312 122'].map(d => `<path d="M8 34${d}"/><circle cx="312" cy="${d.split(' ').at(-1)}" r="4"/>`).join('')}<circle cx="8" cy="34" r="5"/></svg>`;

  const scene = {
    CURVES,
    own: null, chartData, study, about, writeAbout, openAbout, reducedMotion, escapeHTML, loss, geometry, smooth, el, axes, sheet,
    screens, visit, back, rewind, begin, testing, screen: () => screenName, detectLanguage, saveLanguage,
  };
  return scene;
})();
