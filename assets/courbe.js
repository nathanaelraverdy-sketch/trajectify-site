// "Le test de la courbe", curve version: one full screen, no scrolling, as few words as possible.
// The visitor draws the weight curve they imagine over 12 months; once it reaches one year and is confirmed,
// the chart builds around the drawing: the average, the lowest and highest trajectories, then the
// other examples a few at a time, each step with a caption.
// Earlier version (with the questionnaire, kept for later): archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe - Trajectify',
      metaDescription: 'Explorez un an d’évolution du poids à travers les résultats d’une étude en vie réelle. Aucune information de santé demandée.',
      versions: 'Version du test', versionCurve: 'Dessiner une courbe', versionNumber: 'Écrire un chiffre', langSwitch: 'English version', langCode: 'EN',
      welcomeTitle: 'À votre avis, comment évolue le poids après le début d’un traitement pour perdre du\u00a0poids\u00a0?',
      welcomeSignature: 'Imaginer. Découvrir. Comprendre.',
      welcomeText: 'Explorez un\u00a0an d’évolution du poids à travers les résultats d’une étude en vie\u00a0réelle.',
      welcomeStart: 'Je veux découvrir',
      welcomeNote: 'Environ 2\u00a0minutes · Aucune\u00a0information de\u00a0santé demandée',
      welcomeTestInvite: 'Donnez votre avis à la fin pour nous aider à\u00a0progresser.',
      welcomePurpose: 'À visée éducative uniquement. Sans\u00a0prédiction individuelle ni conseil médical.',
      prompt: 'Comment pensez-vous que votre poids évoluerait en un\u00a0an\u00a0?',
      promptSub: 'Imaginez que vous commencez un médicament pour perdre du\u00a0poids.',
      challenged: 'Défi reçu',
      chartLabel: 'Zone de dessin : évolution du poids, de 15 % de prise à 40 % de perte, sur un an. Partez du point, à gauche.',
      start: 'Tracez votre courbe jusqu’à 1\u00a0an.', startHere: 'Commencez ici', again: 'Recommencer', confirm: 'Valider mon dessin',
      keepGoing: 'Votre courbe n’est pas finie. Continuez jusqu’à 1\u00a0an.', goOn: 'Continuez →',
      thanks: 'Merci !', thanksText: 'Vous avez terminé.\nVous pouvez fermer cette page.',
      resultTitle: 'Les résultats varient d’une\u00a0personne\u00a0à\u00a0l’autre.',
      resultSub: 'Certaines personnes ont perdu beaucoup plus que la moyenne. D’autres ont perdu moins, ou ont pris du poids. L’étude a inclus des personnes qui ont poursuivi leur traitement et d’autres qui l’ont arrêté.',
      you: 'Votre attente', them: 'Votre proche', meanPath: 'Trajet moyen estimé', sims: 'Simulations',
      sourceTitle: 'À propos et méthode',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne, ne compare jamais votre dessin aux simulations et ne dit rien de l\'efficacité d\'un traitement.'],
        ['Votre dessin', 'Il reste sur votre téléphone.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variation moyenne à 12 mois −8,7 %, écart-type 9,6 %. Selon l’arrêt du traitement, la perte moyenne était de 3,6 % (écart-type 8,1) après un arrêt dans les 3 premiers mois, de 6,8 % (9,1) après un arrêt entre 3 et 12 mois et de 11,9 % (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test - Trajectify',
      metaDescription: 'Explore one year of weight change through the findings of a real-world study. No health information required.',
      versions: 'Test version', versionCurve: 'Draw a curve', versionNumber: 'Write a number', langSwitch: 'Version française', langCode: 'FR',
      welcomeTitle: 'What do you think happens to weight after starting weight-\u2060loss medication?',
      welcomeSignature: 'Imagine. Discover. Understand.',
      welcomeText: 'Explore one\u00a0year of weight change through the findings of a real-\u2060world study.',
      welcomeStart: 'Let’s find out',
      welcomeNote: 'About 2\u00a0minutes · No\u00a0health information required',
      welcomeTestInvite: 'Share your feedback at the end to help us\u00a0improve.',
      welcomePurpose: 'For educational purposes only. No\u00a0individual predictions or medical advice.',
      prompt: 'How do you think your weight would change over one\u00a0year?',
      promptSub: 'Imagine starting weight-\u2060loss medication.',
      challenged: 'Challenge received',
      chartLabel: 'Drawing area: weight change, from 15% gain to 40% loss, over one year. Start from the dot, on the left.',
      start: 'Draw your own curve, up to 1\u00a0year.', startHere: 'Start here', again: 'Start over', confirm: 'Confirm my drawing',
      keepGoing: 'Your curve is not finished. Keep drawing up to 1\u00a0year.', goOn: 'Keep going →',
      thanks: 'Thank you!', thanksText: 'You have finished.\nYou can close this page.',
      resultTitle: 'Results vary from\u00a0person\u00a0to\u00a0person.',
      resultSub: 'Some people lost much more than the average. Others lost less, or gained weight. The study included people who continued treatment and people who stopped.',
      you: 'Your expectation', them: 'Your friend', meanPath: 'Estimated average path', sims: 'Simulations',
      sourceTitle: 'About and method',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey, never compares your drawing with the simulations, and says nothing about how well a treatment works.'],
        ['Your drawing', 'It stays on your phone.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Mean change at 12 months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3 months, 6.8% (9.1) when it stopped between 3 and 12 months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.'],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is asked. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      legal: 'Legal notice', privacy: 'Privacy', close: 'Close',
    },
  };

  const { N, STEP, V_MAX, V_MIN, clamp } = window.TRJ_COURBE;
  const S = window.TRJ_SCENE;
  const SIM = S.chartData;
  const $ = id => document.getElementById(id);
  let lang = 'fr';
  const t = (key, vars) => {
    let s = STRINGS[lang][key];
    if (typeof s === 'string' && vars) for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
    return s;
  };

  const svg = $('chart');
  const state = { phase: 'draw', values: new Array(N).fill(null), last: -1, friend: null };
  const done = () => state.last === N - 1;
  // Lifting in the last month counts as finished: the line then stays level to 12 months.
  // Any earlier, nothing is added to the drawing: the visitor is asked to carry on from the dot.
  const NEARLY = Math.round(11 / STEP);
  const GRAB = 32;   // pixels around the dot where touching picks the curve up without shortening it
  const userCurve = () => state.values.map(v => (v == null ? 0 : v));

  // ---------------------------------------------------------------- Drawing screen

  let g, L, userPath, endDot, goal, goOn, pulse, startName;
  function renderDraw() {
    g = S.geometry(svg);
    L = S.axes(svg, g);
    svg.setAttribute('aria-label', t('chartLabel'));
    L.zones();
    // Only the starting point is animated: an example curve would suggest a shape and an amount
    goal = S.el('path', { class: 'goal', d: `M${g.x1} ${g.y0}V${g.y1}` }, L.others);   // where the drawing has to end
    userPath = S.el('path', { class: 'user', d: '' }, L.user);
    pulse = S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'pulse' }, L.top);
    S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'start' }, L.top);
    startName = S.el('text', { x: g.X(0) + 14, y: g.Y(0) - 10, class: 'tag go-on' }, L.top);
    startName.textContent = t('startHere');
    endDot = S.el('circle', { r: 5, class: 'end-dot', opacity: 0 }, L.top);
    goOn = S.el('text', { class: 'tag go-on' }, L.top);
    redrawUser();
    if (pointer === null) askForRest();
  }

  function redrawUser() {
    userPath.setAttribute('d', g.path(state.values, state.last));
    const started = state.last > 0;
    pulse.style.display = startName.style.display = started ? 'none' : '';
    $('draw-again').disabled = !started;
    $('draw-done').disabled = !done();
    if (started && !done()) {
      const [x, y] = g.pt(state.last, state.values[state.last]);
      endDot.setAttribute('cx', x); endDot.setAttribute('cy', y); endDot.setAttribute('opacity', 1);
    } else endDot.setAttribute('opacity', 0);
  }

  // Between two strokes: how to start, or that the curve is not finished and where to pick it up
  function askForRest() {
    const unfinished = state.last > 0 && !done();
    setHint(t(unfinished ? 'keepGoing' : 'start'), unfinished);
    endDot.classList.toggle('wait', unfinished);
    goal.classList.toggle('wait', unfinished);
    goOn.textContent = unfinished ? t('goOn') : '';
    if (!unfinished) return;
    const [x, y] = g.pt(state.last, state.values[state.last]);
    const room = g.x1 - x > 100;
    goOn.setAttribute('x', room ? x + 16 : x - 4);
    goOn.setAttribute('y', room ? y + 5 : y + (y + 34 < g.y1 ? 30 : -18));
    goOn.setAttribute('text-anchor', room ? 'start' : 'end');
  }

  function toValue(evt) {
    const r = svg.getBoundingClientRect();
    const mo = clamp((evt.clientX - r.left - g.x0) / (g.x1 - g.x0) * 12, 0, 12);
    const v = clamp(V_MAX - (evt.clientY - r.top - g.y0) / (g.y1 - g.y0) * (V_MAX - V_MIN), V_MIN, V_MAX);
    return { i: Math.round(mo / STEP), v };
  }

  function drawTo(i, v) {
    if (state.last < 0) { state.values[0] = 0; state.last = 0; }
    if (i === 0) return;
    if (i <= state.last) {
      // Moving back: the curve ends under the finger
      for (let k = i + 1; k <= state.last; k++) state.values[k] = null;
      state.values[i] = v; state.last = i;
    } else {
      const from = state.last, v0 = state.values[from];
      for (let k = from + 1; k <= i; k++) state.values[k] = v0 + (v - v0) * (k - from) / (i - from);
      state.last = i;
    }
  }

  function onDot(evt) {
    if (state.last <= 0 || done()) return false;
    const r = svg.getBoundingClientRect(), [x, y] = g.pt(state.last, state.values[state.last]);
    return Math.hypot(evt.clientX - r.left - x, evt.clientY - r.top - y) <= GRAB;
  }

  let pointer = null, picked = null;   // picked: the curve was picked up again by its 'dot' or its 'label'
  svg.addEventListener('pointerdown', e => {
    if (state.phase !== 'draw' || (pointer !== null && !e.isPrimary)) return;   // a second finger does not disturb the drawing
    e.preventDefault();
    pointer = e.pointerId;
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    setHint(t('start'));
    endDot.classList.remove('wait');
    goal.classList.remove('wait');
    const label = goOn.textContent && goOn.getBoundingClientRect();   // "Continuez →" may be touched like a button
    const onLabel = label && e.clientX >= label.left - 8 && e.clientX <= label.right + 8 && e.clientY >= label.top - 8 && e.clientY <= label.bottom + 8;
    goOn.textContent = '';
    const { i, v } = toValue(e);
    picked = onLabel ? 'label' : onDot(e) ? 'dot' : null;
    if (!picked) drawTo(i, v);
    redrawUser();
  });
  svg.addEventListener('pointermove', e => {
    if (pointer !== e.pointerId || state.phase !== 'draw') return;
    const events = e.getCoalescedEvents?.() || [];
    for (const ev of (events.length ? events : [e])) {
      const { i, v } = toValue(ev);
      if (picked && i <= state.last && (picked === 'label' || onDot(ev))) continue;   // keep the curve whole
      picked = null;
      drawTo(i, v);
    }
    redrawUser();
  });
  const endStroke = e => {
    if (pointer !== e.pointerId) return;
    pointer = null;
    if (state.phase !== 'draw') return;
    if (state.last >= NEARLY && !done()) { drawTo(N - 1, state.values[state.last]); redrawUser(); }
    askForRest();
  };
  svg.addEventListener('pointerup', endStroke);
  svg.addEventListener('pointercancel', endStroke);

  // The curve can be changed or drawn again until it is confirmed
  $('draw-again').addEventListener('click', () => {
    if (state.phase !== 'draw') return;
    state.values.fill(null); state.last = -1;
    redrawUser();
    askForRest();
  });
  $('draw-done').addEventListener('click', () => { if (state.phase === 'draw' && done()) buildResult(); });

  function setHint(text, strong = false) { $('hint').textContent = text; $('hint').classList.toggle('strong', strong); }

  // ---------------------------------------------------------------- Building the chart
  // No dots here: the drawing stays, then the average and the examples come step by step
  // (`reveal`, in scene.js).

  async function buildResult() {
    state.phase = 'build';
    const view = () => `${lang} ${innerWidth}x${innerHeight}`, builtIn = view();
    for (const id of ['ask', 'draw-next']) $(id).classList.add('out');
    const { lowest, highest } = renderResult(true);
    await S.wait(300);
    await S.reveal({ L, sims: SIM.sims, names: () => ({ 'user-tag': t('you'), 'friend-tag': t('them') }), expected: expected(), lowest, highest });
    if (state.phase !== 'build') return;
    if (view() !== builtIn) renderResult(false);   // the language or the screen size changed meanwhile
    showResultTexts();
  }

  // What the drawing says at one year, to the nearest whole %
  const expected = () => Math.round(userCurve()[N - 1]);

  // The result chart. With `animated`, the extremes are drawn later and the simulations wait for their staggered starts.
  function renderResult(animated) {
    g = S.geometry(svg);
    L = S.axes(svg, g);
    const user = userCurve();
    const { lo, hi } = S.extremes(SIM.sims);
    SIM.sims.forEach((s, k) => { if (k !== lo && k !== hi) S.el('path', { d: g.modelPath(s), class: 'sim' }, L.sims); });
    const note = S.note(L.note, g);
    if (state.friend) S.el('path', { d: g.path(state.friend), class: 'friend' }, L.user);
    S.el('path', { d: g.path(user), class: 'user' }, L.user);
    S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'start' }, L.top);
    // Labels at the right end, kept apart
    const below = S.under(user);
    const average = S.averageLine(L, g, SIM.mean, user);
    S.endName(L.tags, g, t('you'), 'user-tag', !((below && user[N - 1] > V_MIN + 4) || user[N - 1] > 8), user[N - 1], user);
    if (state.friend) S.tag(L.tags, g, t('them'), state.friend[N - 1], 'friend-tag', state.friend[N - 1] < user[N - 1] ? 15 : -8);
    L.label = `${average}, ${t('sims')}, ${t('you')}. ${note}`;
    if (!animated) {
      S.extremeLine(L, g, SIM.sims[lo], false);
      S.extremeLine(L, g, SIM.sims[hi], false);
      return;
    }
    // Each of these layers has its moment in `reveal`
    for (const name of ['sims', 'mean', 'average', 'others', 'note']) L[name].style.opacity = 0;
    L.zones();
    S.el('circle', { cx: g.x1, cy: g.Y(user[N - 1]), r: 6, class: 'start' }, L.end);
    L.tags.classList.add('fade-in');   // the drawing is named from the first step on
    return { lowest: () => S.extremeLine(L, g, SIM.sims[lo], true), highest: () => S.extremeLine(L, g, SIM.sims[hi], true) };
  }

  function showResultTexts() {
    state.phase = 'result';
    svg.setAttribute('aria-label', L.label);
    L.extremes.querySelectorAll('.extreme').forEach(p => p.classList.replace('extreme', 'extreme-final'));
    const sub = t('resultSub');
    $('result').innerHTML = `${t('resultTitle')}<span class="result-sub">${S.escapeHTML(sub)}</span>`;
    $('result').classList.remove('out');
    $('legend').innerHTML = [
      [t('you'), 'var(--accent)'], ...(state.friend ? [[t('them'), 'var(--primary)']] : []),
      [t('meanPath'), 'var(--logo)', 'dotted'], [t('sims'), 'var(--sim-strong)'],
    ].map(([label, c, style = '']) => `<span><i class="${style}" style="color:${c}"></i>${S.escapeHTML(label)}</span>`).join('');
    $('legend').classList.remove('out');
    window.TRJ_QUIZ.start();
  }

  // ---------------------------------------------------------------- Challenge links

  // Drawings travel in links only: 25 points (every half month), whole %, one character each
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function decode(s) {
    if (!/^[A-Za-z0-9_-]{25}$/.test(s || '')) return null;
    const pts = [...s].map(c => ALPHABET.indexOf(c) - 30);
    if (pts.some(p => p > 10)) return null;
    return Array.from({ length: N }, (_, i) => (i % 2 ? (pts[(i - 1) / 2] + pts[(i + 1) / 2]) / 2 : pts[i / 2]));
  }
  // ---------------------------------------------------------------- Buttons, language, start

  $('about').addEventListener('click', () => { $('source').showModal(); });

  function setPrompt() {
    S.setWords($('prompt'), t('prompt'));
    const challenged = state.friend && state.phase === 'draw';   // the chip takes the place of the second line
    if (challenged) $('prompt').insertAdjacentHTML('afterbegin', `<span class="chip">${S.escapeHTML(t('challenged'))}</span><br>`);
    else $('prompt').insertAdjacentHTML('beforeend', ` <span class="prompt-sub">${S.escapeHTML(t('promptSub'))}</span>`);
  }

  function applyTexts() {
    document.documentElement.lang = lang;
    document.title = t('metaTitle');
    document.querySelector('meta[name=description]').content = t('metaDescription');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.aria)); e.title = t(e.dataset.aria); });
    $('lang').textContent = t('langCode');
    $('lang').setAttribute('aria-label', t('langSwitch'));
    $('legal-link').href = lang === 'fr' ? 'mentions-legales.html' : 'legal-notice.html';
    $('privacy-link').href = lang === 'fr' ? 'confidentialite.html' : 'privacy.html';
    $('source-body').innerHTML = S.about(t('sections'), lang);
    setPrompt();
  }

  function rerender() {
    if (state.phase === 'draw') renderDraw();
    else if (state.phase === 'result') { renderResult(false); showResultTexts(); }
  }

  $('lang').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    S.saveLanguage(lang);
    applyTexts();
    rerender();
  });
  // The welcome screen covers the drawing until "Start"; a challenge link goes straight to the drawing
  const covered = document.querySelectorAll('.slot, .area, .foot');
  function closeWelcome() {
    $('welcome').remove();
    covered.forEach(e => { e.inert = false; });
  }
  $('welcome-start').addEventListener('click', () => { closeWelcome(); $('prompt').focus(); });

  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(rerender, 120); });

  // #defi=… (current links) or ?defi=… (older links)
  state.friend = decode(new URLSearchParams(location.hash.slice(1)).get('defi') || new URLSearchParams(location.search).get('defi'));
  if (state.friend) closeWelcome(); else covered.forEach(e => { e.inert = true; });
  lang = S.detectLanguage();
  applyTexts();
  // Wait for the font, so the question breaks into dots exactly where its letters are
  (document.fonts?.ready || Promise.resolve()).then(renderDraw);
  renderDraw();
})();
