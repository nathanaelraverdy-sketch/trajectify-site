// "Le test de la courbe": after the average, five labelled lines and what to remember, before the feedback and the final question. A link,
// "Explore the study results", opens the optional part: 100 lines that appear little by little, then four subjects (what 8.7 % means, the five
// groups, why results differ, stopping treatment). So that nobody loses the way to the questions, the main button leads straight to them from
// every one of these screens (2026-12-23).
window.TRJ_RETENIR = (function () {
  'use strict';

  const S = window.TRJ_SCENE, { escapeHTML } = S;
  // Mean loss at 12 months by treatment status, observed in the study (Gasoyan et al., 2025; n = 6,477).
  // On a screen of their own, away from the simulated lines: none of those shows who stopped treatment.
  const STATUS = [3.6, 6.8, 11.9];
  const statusText = {
    fr: {
      title: 'Et si le traitement est arrêté\u00a0?',
      heading: 'Perte de poids moyenne observée après un an. Moyenne de toute l’étude : 8,7 %.',
      labels: ['Arrêt dans les 3 premiers mois', 'Arrêt entre 3 et 12 mois', 'Traitement poursuivi'],
      text: 'Dans cette étude, les personnes ayant arrêté leur traitement avaient, en moyenne, perdu moins de poids. Mais les résultats variaient aussi au sein de chaque groupe.',
      cause: 'Ces différences observées ne prouvent pas que l’arrêt du traitement en est la cause.',
    },
    en: {
      title: 'What about stopping treatment?',
      heading: 'Average weight loss observed after one year. Average for the whole study: 8.7%.',
      labels: ['Stopped within the first 3 months', 'Stopped between 3 and 12 months', 'Treatment continued'],
      text: 'In this study, people who discontinued treatment lost less weight on average. However, outcomes also varied widely within each group.',
      cause: 'These observed differences do not prove that stopping treatment is the cause.',
    },
  };
  // Kept in view on the screens `why` and `status`, so that nobody has to remember what the figures are about (2026-12-23)
  // What follows "|" is left out on the narrowest screens
  const context = { fr: ['Médicaments| pour perdre du poids', '1\u00a0an', '6\u00a0477\u00a0adultes'], en: ['Weight-loss medication', '1\u00a0year', '6,477\u00a0adults'] };
  // The screen `why`, after a mock-up of 2026-12-23. Two levels that must not be confused: tiles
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
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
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
  // The first optional subject
  const averageText = {
    fr: {
      title: 'Perte de poids moyenne dans l’étude',
      figure: '8,7\u00a0%', unit: 'du poids de départ, après un an',
      question: 'Que représente une perte de 8,7\u00a0%\u00a0?',
      example: [['100\u00a0kg', 'Poids de départ'], ['91,3\u00a0kg', 'Exemple illustratif']],
      who: 'Chez 6\u00a0477\u00a0adultes en surpoids ou en situation d’obésité ayant commencé un médicament pour perdre du poids, qu’ils l’aient continué ou non.',
    },
    en: {
      title: 'Average weight loss in the study',
      figure: '8.7%', unit: 'of starting body weight, after one year',
      question: 'What does 8.7% weight loss mean?',
      example: [['100\u00a0kg', 'Starting weight'], ['91.3\u00a0kg', 'Illustrative example']],
      who: 'Among 6,477\u00a0adults with overweight or obesity who started weight-loss medication, whether or not they continued it.',
    },
  };
  // After the 100 lines, the optional subjects. `groups` is the sheet of the five groups (quiz.js)
  const moreText = {
    fr: { title: 'En savoir plus', back: 'Retour', cards: [
      ['average', 'average', 'Que représentent les 8,7\u00a0%\u00a0?'], ['groups', 'people', 'Combien de personnes ont perdu combien\u00a0?'],
      ['why', 'bulb', 'Pourquoi les résultats sont\u2011ils différents\u00a0?'], ['status', 'pill', 'Et si le traitement est arrêté\u00a0?']] },
    en: { title: 'Learn more', back: 'Back', cards: [
      ['average', 'average', 'What does 8.7% mean?'], ['groups', 'people', 'How many people lost how much?'],
      ['why', 'bulb', 'Why do results differ?'], ['status', 'pill', 'What about stopping treatment?']] },
  };
  // Without the feedback, or once it has been given
  const goText = { fr: ['Dernière question', 'Terminer'], en: ['Last question', 'Finish'] };
  // The last page of the main path (texts and mock-up of 2026-12-24), an aid to understanding and the message to remember: a few
  // lines named in words against the average, drawn one after the other, then the average as a point. A drawing of its
  // own: it does not use the study's values, apart from the average
  const pathsText = {
    fr: { title: 'Derrière cette moyenne, des\u00a0parcours très\u00a0différents.', text: 'Après un an, les résultats varient d’une personne à l’autre.',
      start: 'Départ', end: '1\u00a0an', average: ['Moyenne de l’étude', '8,7\u00a0% de perte'],
      names: [['Prise de poids'], ['Poids stable'], ['Perte plus faible'], ['Perte plus importante'], ['Perte beaucoup', 'plus importante']],
      note: 'Courbes illustratives, pas de vrais parcours de patients. Elles ne représentent pas la fréquence des différents résultats.', sum: ['Une moyenne.', 'Des réalités multiples.'],
      keep: 'La moyenne résume les résultats du groupe. Elle\u00a0ne prédit pas votre propre résultat.',
      studied: 'L’étude inclut des personnes ayant poursuivi leur traitement et d’autres l’ayant arrêté.', more: 'Explorer les résultats de l’étude' },
    en: { title: 'Behind this average, very\u00a0different\u00a0journeys.', text: 'After one year, results vary from person to person.',
      start: 'Start', end: '1\u00a0year', average: ['Study average', '8.7% loss'],
      names: [['Weight gain'], ['Stable weight'], ['Smaller loss'], ['Larger loss'], ['Much larger loss']],
      note: 'Illustrative curves, not actual patient journeys. They do not show how common each result is.', sum: ['One average.', 'Many realities.'],
      keep: 'An average describes a group. It\u00a0cannot predict your own result.',
      studied: 'The study included people who continued their treatment and others who stopped it.', more: 'Explore the study results' },
  };
  // The first page of the optional part: 100 lines on the chart of the main path. Their ends come from the engine, built from the
  // published results; no line stands out, and the average is a point. Five lines first, close to the five of the page before, then 25, then all
  const linesText = {
    fr: { title: 'Tout le monde ne perd pas le même poids.', text: 'Certaines personnes perdent plus que la moyenne, d’autres moins.', chart: '100 exemples d’évolution du poids sur un an',
      note: 'Simulations illustratives, pas de vrais parcours de patients. Leur point d’arrivée est construit à partir des résultats publiés\u00a0; leur forme est simulée.',
      skip: 'Tout afficher', replay: 'Revoir l’animation', more: 'Voir les résultats en détail' },
    en: { title: 'Not everyone loses the same amount of\u00a0weight.', text: 'Some people lose more than average. Others lose less.', chart: '100 examples of weight change over one year',
      note: 'Illustrative simulations, not actual patient journeys. Where they end is built from the published results; their shape is simulated.',
      skip: 'Show all', replay: 'Play again', more: 'See the results in detail' },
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
    const g = S.geometry(svg), L = S.axes(svg, g);
    L.zones();
    order.forEach((lines, k) => lines.forEach((line, i) => {
      const at = GROUPED[k][0] + (i * 0.61803398875 % 1) * GROUPED[k][1];   // spread evenly, always in the same order
      S.el('path', { d: g.modelPath(line), class: 'sim', pathLength: 1, style: `--at:${Math.round(at)}ms` }, L.sims);
    }));
    S.averagePoint(L, g);
  }
  // The lines appear; the control shows them all at once, then plays them again
  let playing;
  function play(moving) {
    const words = linesText[document.documentElement.lang === 'fr' ? 'fr' : 'en'], control = status.querySelector('.lines-control');
    clearTimeout(playing);
    status.classList.toggle('still', !moving);
    if (!control) return;
    control.textContent = moving ? words.skip : words.replay;
    control.onclick = () => { if (!moving) drawLines(); play(!moving); };
    if (moving) playing = setTimeout(() => play(false), LINES_DRAWN);
  }
  const START = 75, ENDS = [28, START, 107, 199, 238], AVERAGE = 155, STEP = 550, DRAWN = ENDS.length * STEP + 900;   // heights at one year; STEP: ms between two lines; DRAWN: ms until the average is shown

  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  const menu = ({ title, cards }) => `<h2 tabindex="-1">${escapeHTML(title)}</h2>
        ${cards.map(([name, picture, heading]) => `<button type="button" class="card" data-panel="${name}">${icon(picture)}<span><b>${escapeHTML(heading)}</b></span>${icon('next')}</button>`).join('')}`;
  const PANELS = {
    average(lang) {
      const { title, figure, unit, question, example, who } = averageText[lang];
      const [before, after] = example.map(([weight, name]) => `<span><b>${escapeHTML(weight)}</b> <small>${escapeHTML(name)}</small></span>`);
      return `<div class="mean-figure"><h2 tabindex="-1">${escapeHTML(title)}</h2><p><b>${escapeHTML(figure)}</b> <strong>${escapeHTML(unit)}</strong></p></div>
        <div class="mean-example"><p>${escapeHTML(question)}</p><p>${before} <i aria-hidden="true">→</i> ${after}</p></div>
        <div class="mean-who"><p>${escapeHTML(who)}</p></div>`;
    },
    paths(lang) {
      const { title, text, studied, start, end, names, average, note, sum, keep, more } = pathsText[lang];
      const words = (lines, y, type = '') => `<text x="194" y="${y + 5 - (lines.length > 1 ? 8.5 : 0)}"${type}>${lines.map((line, i) => `<tspan x="194"${i ? ' dy="17"' : ''}>${escapeHTML(line)}</tspan>`).join('')}</text>`;
      const line = (y, i) => `<g class="path" style="--at:${i * STEP}ms"><path pathLength="1" d="M16 ${START}C90 ${START} 106 ${y} 180 ${y}"/><g><circle cx="180" cy="${y}" r="5.5"/>${words(names[i], y)}</g></g>`;
      const spoken = [...names, average].map(lines => lines.join(' ')).join(', ');
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2>
        <p class="paths-text">${escapeHTML(text)}</p>
        <svg class="paths-chart" viewBox="0 0 356 286" role="img" aria-label="${escapeHTML(`${spoken}. ${note}`)}">
          <rect class="zone" width="356" height="66" rx="14"/><rect class="zone" y="84" width="356" height="178" rx="14"/>
          <text x="10" y="280">${escapeHTML(start)}</text><text x="180" y="280" text-anchor="middle">${escapeHTML(end)}</text>
          ${ENDS.map((y, i) => line(y, i)).join('')}
          <g class="path average-point" style="--at:${ENDS.length * STEP}ms"><g><circle cx="180" cy="${AVERAGE}" r="8"/>${words(average, AVERAGE, ' class="strong"')}</g></g>
        </svg>
        <p class="paths-note">${escapeHTML(note)}</p>
        <p class="paths-sum">${sum.map(sentence => `<span>${escapeHTML(sentence)}</span>`).join(' ')}</p>
        <p class="paths-text paths-keep">${escapeHTML(keep)}</p>
        <p class="paths-text paths-studied">${escapeHTML(studied)}</p>
        <button type="button" class="learn-link" data-panel="lines" style="--at:${DRAWN}ms">${escapeHTML(more)}${icon('next')}</button>`;
    },
    lines(lang) {
      const { title, text, chart, note, more } = linesText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p class="paths-text">${escapeHTML(text)}</p>
        <svg class="chart lines-chart" role="img" aria-label="${escapeHTML(`${chart}. ${note}`)}"></svg>
        ${reducedMotion ? '' : '<button type="button" class="lines-control"></button>'}
        <p class="paths-note">${escapeHTML(note)}</p>
        <button type="button" class="learn-link" data-panel="more">${escapeHTML(more)}${icon('next')}</button>`;
    },
    more: lang => menu(moreText[lang]),
    why(lang) {
      const { title, sub, studied, general, end, limit } = reasons[lang];
      const list = ([name, items]) => `<div class="factors"><h3>${escapeHTML(name)}</h3><ul role="list">${items.map(([picture, item]) => `<li>${icon(picture)}<span>${escapeHTML(item)}</span></li>`).join('')}</ul></div>`;
      return `${reminder(lang)}<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>${list(studied)}${list(general)}
        <div class="factors-end"><p><strong>${escapeHTML(end)}</strong></p><p>${escapeHTML(limit)}</p></div>`;
    },
    status(lang) {
      const { title, heading, labels, text, cause } = statusText[lang];
      return `${reminder(lang)}<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(heading)}</p>
        <ul class="averages">${STATUS.map((v, i) => `<li><b>${v.toLocaleString(lang)}${lang === 'fr' ? '\u00a0' : ''}%</b> <span>${escapeHTML(labels[i])}</span><i style="width:${v / Math.max(...STATUS) * 100}%" aria-hidden="true"></i></li>`).join('')}</ul>
        <p class="status-text">${escapeHTML(text)}</p>
        <p class="status-text"><strong>${escapeHTML(cause)}</strong> <small>Gasoyan et\u00a0al.,\u00a02025</small></p>`;
    },
  };
  const reminder = lang => `<span class="context">${context[lang].map(escapeHTML).join(' · ').replace(/\|([^·]*) ·/, '<span class="wide">$1</span> ·')}</span>`;


  const screen = document.getElementById('remember');
  const status = screen.querySelector('.status'), next = screen.querySelector('.next'), button = next.querySelector('.main'), back = next.querySelector('.back');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(ok => setTimeout(ok, reducedMotion ? 0 : ms));
  let panel = '';   // what is on screen: 'paths', 'lines', 'more', 'average', 'why' or 'status'
  const BEFORE = { lines: 'paths', more: 'lines', average: 'more', groups: 'more', why: 'more', status: 'more' };   // where "Back" leads

  let drawn;        // ends the wait for the drawing of the lines
  let learned = false;   // whether the optional subjects were opened before the feedback

  // The main button, the same on all these screens: the feedback, unless it has already been given or is left out
  const goLabel = lang => window.TRJ_AVIS?.invite() || goText[lang][window.TRJ_QUIZ.asked() ? 1 : 0];

  function write() {
    const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    button.textContent = goLabel(lang);
    back.textContent = moreText[lang].back;
    back.hidden = panel === 'paths';
    for (const name of ['average', 'why', 'paths', 'lines']) status.classList.toggle(name, name === panel);
    status.classList.toggle('explore', panel === 'more');
    status.innerHTML = PANELS[panel](lang);
    drawLines();
  }

  // Resolves with the card pressed, 'back', or 'go' for the main button
  const read = () => new Promise(ok => {
    next.classList.remove('out');
    const shown = performance.now();
    const press = event => {
      const pressed = event.target.closest('button');
      if (!pressed || pressed.matches('.lines-control') || performance.now() - shown < 400) return;   // second half of a double click on the previous step
      screen.removeEventListener('click', press);
      next.classList.add('out');
      ok(pressed === button ? 'go' : pressed === back ? 'back' : pressed.dataset.panel);
    };
    screen.addEventListener('click', press);
  });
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
  let resizing;
  addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(() => { if (panel === 'lines') { drawLines(); play(false); } }, 120); });

  // Back from a subject, its card (`from`) has the focus
  async function show(name, from) {
    panel = name;
    write();
    play(!from);   // the lines are drawn once
    status.scrollTop = 0;
    status.classList.remove('out');
    for (let i = 0; i < 10 && !status.contains(document.activeElement); i++) {   // it can only take the focus once visible
      await new Promise(ok => setTimeout(ok, 50));
      status.querySelector(from ? `[data-panel="${from}"]` : 'h2').focus();
    }
    if (name === 'paths' && !from) await Promise.race([wait(DRAWN), new Promise(ok => { drawn = ok; })]);   // the button comes after the average
    const choice = await read();
    status.classList.add('out');
    await wait(500);
    return choice;
  }

  // Resolves when the reader goes on, from any of these screens. `groups(label)`: the sheet of the five groups (quiz.js).
  // The screen stays, empty, behind the sheets of the questions
  async function remember(groups) {
    screen.hidden = false;
    document.querySelectorAll('.slot, .area, .foot').forEach(e => { e.inert = true; });
    let at = 'paths', from;   // from: the page or the subject just left with "Back", to put the focus back on its link
    for (;;) {
      const choice = await (at === 'groups' ? groups(goLabel) : show(at, from));
      if (choice === 'go') break;
      from = choice === 'back' ? at : undefined;
      at = from ? BEFORE[at] : choice;
      if (at === 'lines' && window.TRJ_AVIS?.invite()) learned = true;
    }
    panel = '';
    clearTimeout(playing);
  }
  // "Play again"
  const leave = () => { screen.hidden = true; };

  return { remember, leave, learned: () => learned };
})();
