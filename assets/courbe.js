// "Le test de la courbe", curve version: one full screen, no scrolling, as few words as possible.
// The visitor draws the weight curve they imagine over 12 months; as soon as it reaches 12 months,
// the chart builds around the drawing: the average, the lowest and highest trajectories, then the
// other examples a few at a time, each step with a caption.
// Earlier version (with the questionnaire, kept for later): archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe - Trajectify',
      metaDescription: 'Dessinez la perte de poids que vous attendriez d’un médicament pour maigrir, puis découvrez ce qu\'une moyenne ne montre pas. Aucune donnée de santé demandée.',
      versions: 'Version du test', versionCurve: 'Dessiner une courbe', versionNumber: 'Écrire un chiffre', langSwitch: 'English version', langCode: 'EN',
      welcomeKicker: 'Une expérience interactive',
      welcomeTitle: 'Comment évolue le poids après le début d’un traitement pour perdre du\u00a0poids\u00a0?',
      welcomeText: 'Imaginez comment le poids pourrait évoluer en un\u00a0an. Découvrez ensuite les résultats d’une étude en vie\u00a0réelle.',
      welcomeStart: 'Commencer l’expérience',
      welcomeNote: 'Environ 2\u00a0minutes · Aucune\u00a0donnée personnelle de\u00a0santé demandée',
      welcomeTestTitle: 'Aidez-nous à améliorer Trajectify.',
      welcomeTestInvite: 'Partagez votre avis à la fin de l’expérience.',
      welcomePurpose: 'À visée éducative uniquement. Sans\u00a0prédiction individuelle ni conseil médical.',
      prompt: 'Quelle perte de poids attendriez-vous après avoir commencé un médicament pour maigrir ?',
      promptSub: 'Dessinez comment, selon vous, le poids évoluerait en un an.',
      challenged: 'Défi reçu',
      chartLabel: 'Zone de dessin : variation du poids en %, de +15 % à −40 %, sur 12 mois. Partez du point, à gauche.',
      start: 'Partez du point et tracez jusqu\'à 12 mois.',
      keepGoing: 'Votre courbe n\'est pas finie. Repartez du dernier point et continuez jusqu\'à 12 mois.', goOn: 'Continuez →',
      months: 'mois',
      thanks: 'Merci !', thanksText: 'Vous avez terminé.\nVous pouvez fermer cette page.',
      resultTitle: 'Les résultats varient d’une\u00a0personne\u00a0à\u00a0l’autre.',
      resultSub: 'Certaines personnes ont perdu beaucoup plus que la moyenne. D’autres ont perdu moins, ou ont pris du poids. L’étude a inclus des personnes qui ont poursuivi leur traitement et d’autres qui l’ont arrêté.',
      // The caption while the reader's own line is alone: a loss, no change, a gain
      expected: ['Vous vous attendez à perdre environ {v} de votre poids après un an de traitement.', 'Vous vous attendez à garder à peu près le même poids après un an de traitement.', 'Vous vous attendez à une prise de poids d’environ {v} après un an de traitement.'],
      you: 'Votre attente', them: 'Votre proche', meanPath: 'Trajet moyen estimé', sims: 'Simulations',
      sourceTitle: 'À propos et méthode',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne, ne compare jamais votre dessin aux simulations et ne dit rien de l\'efficacité d\'un traitement.'],
        ['Votre dessin', 'Il reste sur votre téléphone.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. ' + window.TRJ_SCENE.population.fr + ' Variation moyenne à 12 mois −8,7 %, écart-type 9,6 %. Selon l’arrêt du traitement, la perte moyenne était de 3,6 % (écart-type 8,1) après un arrêt dans les 3 premiers mois, de 6,8 % (9,1) après un arrêt entre 3 et 12 mois et de 11,9 % (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test - Trajectify',
      metaDescription: 'Draw the weight loss you would expect from weight-loss medication, then see what an average does not show. No health data asked.',
      versions: 'Test version', versionCurve: 'Draw a curve', versionNumber: 'Write a number', langSwitch: 'Version française', langCode: 'FR',
      welcomeKicker: 'An interactive experience',
      welcomeTitle: 'What happens to weight after starting weight-\u2060loss medication?',
      welcomeText: 'Imagine how weight might change over one\u00a0year. Then discover what a real-\u2060world study found.',
      welcomeStart: 'Start the experience',
      welcomeNote: 'About 2\u00a0minutes · No\u00a0personal health information required',
      welcomeTestTitle: 'Help us improve Trajectify.',
      welcomeTestInvite: 'Share your feedback at the end of the experience.',
      welcomePurpose: 'For educational purposes only. No\u00a0individual predictions or medical advice.',
      prompt: 'What weight loss would you expect after starting weight-loss medication?',
      promptSub: 'Draw how you think weight might change over one year.',
      challenged: 'Challenge received',
      chartLabel: 'Drawing area: weight change in %, from +15% to −40%, over 12 months. Start from the dot, on the left.',
      start: 'Start from the dot and draw to 12 months.',
      keepGoing: 'Your curve is not finished. Go back to the last dot and keep drawing to 12 months.', goOn: 'Keep going →',
      months: 'months',
      thanks: 'Thank you!', thanksText: 'You have finished.\nYou can close this page.',
      resultTitle: 'Results vary from\u00a0person\u00a0to\u00a0person.',
      resultSub: 'Some people lost much more than the average. Others lost less, or gained weight. The study included people who continued treatment and people who stopped.',
      // The caption while the reader's own line is alone: a loss, no change, a gain
      expected: ['You expect to lose about {v} of your weight after one year with medication.', 'You expect your weight to stay about the same after one year with medication.', 'You expect a weight gain of about {v} after one year with medication.'],
      you: 'Your expectation', them: 'Your friend', meanPath: 'Estimated average path', sims: 'Simulations',
      sourceTitle: 'About and method',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey, never compares your drawing with the simulations, and says nothing about how well a treatment works.'],
        ['Your drawing', 'It stays on your phone.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. ' + window.TRJ_SCENE.population.en + ' Mean change at 12 months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3 months, 6.8% (9.1) when it stopped between 3 and 12 months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.'],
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

  let g, L, userPath, endDot, goal, goOn, pulse;
  function renderDraw() {
    g = S.geometry(svg);
    L = S.axes(svg, g, t('months'));
    svg.setAttribute('aria-label', t('chartLabel'));
    // Only the starting point is animated: an example curve would suggest a shape and an amount
    goal = S.el('path', { class: 'goal', d: `M${g.x1} ${g.y0}V${g.y1}` }, L.others);   // where the drawing has to end
    userPath = S.el('path', { class: 'user', d: '' }, L.user);
    pulse = S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'pulse' }, L.top);
    S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'start' }, L.top);
    endDot = S.el('circle', { r: 5, class: 'end-dot', opacity: 0 }, L.top);
    goOn = S.el('text', { class: 'tag go-on' }, L.top);
    redrawUser();
    if (pointer === null) askForRest();
  }

  function redrawUser() {
    userPath.setAttribute('d', g.path(state.values, state.last));
    const started = state.last > 0;
    pulse.style.display = started ? 'none' : '';
    if (started && !done()) {
      const [x, y] = g.pt(state.last, state.values[state.last]);
      endDot.setAttribute('cx', x); endDot.setAttribute('cy', y); endDot.setAttribute('opacity', 1);
    } else endDot.setAttribute('opacity', 0);
  }

  // Between two strokes: how to start, or that the curve is not finished and where to pick it up
  function askForRest() {
    const unfinished = state.last > 0 && !done();
    setHint(done() ? '' : t(unfinished ? 'keepGoing' : 'start'), unfinished);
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

  let pointer = null, goTimer = null, picked = null;   // picked: the curve was picked up again by its 'dot' or its 'label'
  svg.addEventListener('pointerdown', e => {
    if (state.phase !== 'draw' || (pointer !== null && !e.isPrimary)) return;   // a second finger does not disturb the drawing
    e.preventDefault();
    pointer = e.pointerId;
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    clearTimeout(goTimer);
    setHint('');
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
    if (done()) goTimer = setTimeout(buildResult, 380);   // no confirmation screen: the curve is the answer
  };
  svg.addEventListener('pointerup', endStroke);
  svg.addEventListener('pointercancel', endStroke);

  function setHint(text, strong = false) { $('hint').textContent = text; $('hint').classList.toggle('strong', strong); }

  // ---------------------------------------------------------------- Building the chart
  // No dots here: the drawing stays, then the average and the examples come step by step
  // (`reveal`, in scene.js).

  async function buildResult() {
    state.phase = 'build';
    const view = () => `${lang} ${innerWidth}x${innerHeight}`, builtIn = view();
    setHint('');
    $('prompt').classList.add('out');
    const { clip, lowest, highest } = renderResult(true);
    await S.wait(300);
    await S.reveal({ L, g, clip, sims: SIM.sims, names: () => ({ 'user-tag': t('you'), 'friend-tag': t('them') }), expected, lowest, highest });
    if (state.phase !== 'build') return;
    if (view() !== builtIn) renderResult(false);   // the language or the screen size changed meanwhile
    showResultTexts();
  }

  // What the drawing says at one year, to the nearest whole %
  function expected() {
    const end = Math.round(userCurve()[N - 1]);
    return S.escapeHTML(t('expected')[end < 0 ? 0 : end ? 2 : 1]).replace('{v}', `<span class="you">${S.loss(end)}</span>`);
  }

  // The result chart. With `animated`, the extremes are drawn later and the simulations wait for their staggered starts.
  function renderResult(animated) {
    g = S.geometry(svg);
    L = S.axes(svg, g, t('months'));
    const user = userCurve();
    const clip = S.sweepClip(svg, g, 'sweep');
    for (const layer of [L.sims, L.mean, L.average]) layer.setAttribute('clip-path', 'url(#sweep)');
    const { lo, hi } = S.extremes(SIM.sims);
    SIM.sims.forEach((s, k) => { if (k !== lo && k !== hi) S.el('path', { d: g.modelPath(s), class: 'sim' }, L.sims); });
    const note = S.note(L.note, g);
    if (state.friend) S.el('path', { d: g.path(state.friend), class: 'friend' }, L.user);
    S.el('path', { d: g.path(user), class: 'user' }, L.user);
    S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 4, class: 'start' }, L.top);
    // Labels at the right end, kept apart
    const below = S.under(user);
    const average = S.averageLine(L, g, SIM.mean, user);
    S.endName(L.tags, g, t('you'), 'user-tag', !((below && user[N - 1] > V_MIN + 4) || user[N - 1] > 8), user[N - 1], user);
    if (state.friend) S.tag(L.tags, g, t('them'), state.friend[N - 1], 'friend-tag', state.friend[N - 1] < user[N - 1] ? 15 : -8);
    L.label = `${average}, ${t('sims')}, ${t('you')}. ${note}`;
    if (!animated) {
      S.extremeLine(L, g, SIM.sims[lo], false);
      S.extremeLine(L, g, SIM.sims[hi], false);
      clip.full();
      return { clip };
    }
    L.tags.classList.add('fade-in');   // the drawing is named from the first step on
    return { clip, lowest: () => S.extremeLine(L, g, SIM.sims[lo], true), highest: () => S.extremeLine(L, g, SIM.sims[hi], true) };
  }

  function showResultTexts() {
    state.phase = 'result';
    svg.setAttribute('aria-label', L.label);
    L.extremes.querySelectorAll('.extreme').forEach(p => p.classList.replace('extreme', 'extreme-final'));
    $('prompt').classList.add('out');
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
