// "Le test de la courbe", number version: one full screen, no scrolling, as few words as possible.
// The visitor writes with a finger the average weight loss they imagine after 12 months. The number is
// read in the browser (chiffres-reco.js), shows for a moment in big type, then breaks into blue dots
// that leave evenly by the four edges of the screen. The chart then builds without dots: the estimate
// as a line, then the average and the examples step by step. Nothing is sent or stored.
// Earlier version: archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe, version chiffre - Trajectify',
      metaDescription: 'Écrivez au doigt la perte de poids moyenne que vous attendriez un an après le début d’un médicament pour maigrir, puis découvrez ce qu\'une moyenne ne montre pas.',
      versions: 'Version du test', versionCurve: 'Dessiner une courbe', versionNumber: 'Écrire un chiffre', langSwitch: 'English version', langCode: 'EN',
      prompt: 'Quelle perte de poids moyenne, en %, attendriez-vous un an après le début d’un médicament pour maigrir ?',
      padLabel: 'Zone d\'écriture : écrivez un nombre au doigt.',
      unreadable: 'Pas réussi à lire. Réessayez, plus grand.',
      outOfRange: 'Un nombre entre 0 et 60.',
      months: 'mois',
      thanks: 'Merci !', thanksText: 'Vous avez terminé.\nVous pouvez fermer cette page.',
      resultTitle: '<span class="part">Votre attente : <b class="you">{v}</b>.</span> <span class="part">Perte de poids moyenne : <b>{m}</b>.</span>',
      resultSub: 'Certaines personnes ont perdu beaucoup plus que la moyenne. D’autres ont perdu moins, ou ont pris du poids. L’étude a inclus des personnes qui ont poursuivi leur traitement et d’autres qui l’ont arrêté.',
      // The caption while the reader's own line is alone: a loss, or none
      expected: ['Vous vous attendez à une perte de poids moyenne de {v} après un an de traitement.', 'Vous ne vous attendez à aucune perte de poids en moyenne après un an de traitement.'],
      you: 'Votre attente', meanPath: 'Trajet moyen estimé', sims: 'Simulations',
      replay: 'Rejouer',
      sourceTitle: 'À propos et méthode',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne et ne dit rien de l\'efficacité d\'un traitement. Votre réponse est comparée à la moyenne d\'un groupe, jamais à une personne.'],
        ['Votre écriture', 'Le nombre est lu directement sur votre téléphone. Ni votre écriture ni votre réponse ne sont envoyées ou enregistrées.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. ' + window.TRJ_SCENE.population.fr + ' Variation moyenne à 12 mois −8,7 %, écart-type 9,6 %. Selon l’arrêt du traitement, la perte moyenne était de 3,6 % (écart-type 8,1) après un arrêt dans les 3 premiers mois, de 6,8 % (9,1) après un arrêt entre 3 et 12 mois et de 11,9 % (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test, number version - Trajectify',
      metaDescription: 'Write with your finger the average weight loss you would expect one year after starting weight-loss medication, then see what an average does not show.',
      versions: 'Test version', versionCurve: 'Draw a curve', versionNumber: 'Write a number', langSwitch: 'Version française', langCode: 'FR',
      prompt: 'What average weight loss, in %, would you expect one year after starting weight-loss medication?',
      padLabel: 'Writing area: write a number with your finger.',
      unreadable: 'Could not read that. Try again, bigger.',
      outOfRange: 'A number between 0 and 60.',
      months: 'months',
      thanks: 'Thank you!', thanksText: 'You have finished.\nYou can close this page.',
      resultTitle: '<span class="part">Your expectation: <b class="you">{v}</b>.</span> <span class="part">Average weight loss: <b>{m}</b>.</span>',
      resultSub: 'Some people lost much more than the average. Others lost less, or gained weight. The study included people who continued treatment and people who stopped.',
      // The caption while the reader's own line is alone: a loss, or none
      expected: ['You expect an average weight loss of {v} after one year with medication.', 'You expect no weight loss on average after one year with medication.'],
      you: 'Your expectation', meanPath: 'Estimated average path', sims: 'Simulations',
      replay: 'Play again',
      sourceTitle: 'About and method',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey and says nothing about how well a treatment works. Your answer is compared with a group average, never with a person.'],
        ['Your handwriting', 'The number is read on your phone. Neither your handwriting nor your answer is sent or stored.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. ' + window.TRJ_SCENE.population.en + ' Mean change at 12 months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3 months, 6.8% (9.1) when it stopped between 3 and 12 months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.'],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is asked. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      legal: 'Legal notice', privacy: 'Privacy', close: 'Close',
    },
  };

  const { N, V_MIN, clamp } = window.TRJ_COURBE;
  const S = window.TRJ_SCENE;
  const SIM = S.chartData;
  const { recognise } = window.TRJ_DIGITS;
  const MAX = 60;
  const $ = id => document.getElementById(id);
  let lang = 'fr';
  const t = (key, vars) => {
    let s = STRINGS[lang][key];
    if (typeof s === 'string' && vars) for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
    return s;
  };

  const state = { phase: 'write', strokes: [], value: null };
  const est = () => -state.value;   // a loss of 15 % is a change of −15 %

  // ---------------------------------------------------------------- Writing

  const pad = $('pad'), ctx = pad.getContext('2d');
  function sizePad() {
    const r = pad.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    pad.width = Math.round(r.width * dpr); pad.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawInk();
  }
  function redrawInk() {
    const r = pad.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    ctx.strokeStyle = S.css('--accent'); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of state.strokes) {
      ctx.beginPath();
      s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (s.length === 1) ctx.lineTo(s[0][0] + 0.1, s[0][1]);
      ctx.stroke();
    }
    $('pad-mark').style.opacity = state.strokes.length || state.phase !== 'write' ? 0 : '';
  }

  let current = null, readTimer = null;
  const local = e => { const r = pad.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  pad.addEventListener('pointerdown', e => {
    if (state.phase !== 'write') return;
    e.preventDefault();
    try { pad.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    clearTimeout(readTimer);
    setHint('');
    current = { id: e.pointerId, pts: [local(e)] };
    state.strokes.push(current.pts);
    redrawInk();
  });
  pad.addEventListener('pointermove', e => {
    if (!current || current.id !== e.pointerId) return;
    const events = e.getCoalescedEvents?.() || [];
    for (const ev of (events.length ? events : [e])) current.pts.push(local(ev));
    redrawInk();
  });
  const endStroke = e => {
    if (!current || current.id !== e.pointerId) return;
    current = null;
    // Read once the finger has rested a moment, so a second digit can still be added
    readTimer = setTimeout(read, 800);
  };
  pad.addEventListener('pointerup', endStroke);
  pad.addEventListener('pointercancel', endStroke);

  function setHint(text, warn) { $('hint').textContent = text; $('hint').classList.toggle('warn', !!warn); }

  function fail(message) {
    setHint(message, true);
    const area = $('area');
    area.classList.remove('shake'); void area.offsetWidth; area.classList.add('shake');
    setTimeout(() => { state.strokes = []; redrawInk(); }, 500);
  }

  function read() {
    const strokes = state.strokes.filter(s => s.length > 2);   // ignore taps
    const r = strokes.length ? recognise(strokes) : null;
    if (!r) return fail(t('unreadable'));
    if (r.value > MAX) return fail(t('outOfRange'));
    state.value = r.value;
    showNumber(strokes);
  }

  // The ink gives way to the number as it was read, in big type, where it was written
  function showNumber(strokes) {
    state.phase = 'read';
    const ys = strokes.flat().map(p => p[1]);
    const centre = (Math.min(...ys) + Math.max(...ys)) / 2;
    const big = $('big-number');
    big.innerHTML = `<span class="w">${state.value}</span><small class="w">%</small>`;
    big.style.top = `${clamp(centre - 60, 0, pad.clientHeight - 120)}px`;
    state.strokes = [];
    redrawInk();
    requestAnimationFrame(() => big.classList.add('show'));
    setTimeout(buildResult, S.reducedMotion ? 300 : 850);
  }

  // ---------------------------------------------------------------- The number leaves, the chart builds

  let g, L;
  async function buildResult() {
    state.phase = 'build';
    const view = () => `${lang} ${innerWidth}x${innerHeight}`, builtIn = view();
    // The number breaks into dots that leave evenly by the four edges of the screen
    const sources = S.textPoints($('big-number'), 2).map(([x, y]) => ({ x, y }));
    $('big-number').classList.add('gone');
    $('prompt').classList.add('out');
    pad.classList.add('gone');
    document.querySelector('.pad-unit').style.opacity = 0;
    const leaving = S.scatterToEdges(sources);
    await S.wait(650);
    // Then, without dots: the estimate, then the average and the examples step by step
    $('chart').removeAttribute('hidden');   // an SVG element has no .hidden property
    const { clip, estimate, lowest, highest } = renderResult(true);
    await S.drawIn(estimate(), 700);
    for (const layer of [L.tags, L.top]) { layer.style.opacity = ''; layer.classList.add('fade-in'); }   // named from the first step on
    await S.wait(150);
    await S.reveal({ L, g, clip, sims: SIM.sims, names: () => ({ 'user-tag': t('you') }), expected, lowest, highest });
    await leaving;
    if (state.phase !== 'build') return;
    if (view() !== builtIn) renderResult(false);   // the language or the screen size changed meanwhile
    showResultTexts();
  }

  function expected() {
    return S.escapeHTML(t('expected')[est() ? 0 : 1]).replace('{v}', `<span class="you">${S.loss(est())}</span>`);
  }

  function renderResult(animated) {
    const svg = $('chart');
    g = S.geometry(svg);
    L = S.axes(svg, g, t('months'));
    const e = est(), ye = g.Y(Math.max(e, V_MIN));
    const clip = S.sweepClip(svg, g, 'sweep');
    for (const layer of [L.sims, L.mean, L.average, L.others]) layer.setAttribute('clip-path', 'url(#sweep)');
    const { lo, hi } = S.extremes(SIM.sims);
    SIM.sims.forEach((s, k) => {
      if (k !== lo && k !== hi) S.el('path', { d: g.modelPath(s), class: 'sim' }, L.sims);
      const [x, y] = g.pt(N - 1, s.at(-1));
      S.el('circle', { cx: x, cy: y, r: 2, class: 'end' }, L.others);
    });
    const note = S.note(L.note, g);
    const estimateLine = () => S.el('path', { d: `M${g.x0} ${ye}H${g.x1}`, class: 'estimate' }, L.user);
    S.el('circle', { cx: g.x1, cy: ye, r: 5, class: 'estimate-dot' }, L.top);
    const below = S.under([e, e]);
    const average = S.averageLine(L, g, SIM.mean, [e, e]);
    S.endName(L.tags, g, t('you'), 'user-tag', !below || e < V_MIN + 4, Math.max(e, V_MIN));
    L.label = `${t('you')} ${S.loss(e)}. ${average}. ${note}`;
    if (!animated) {
      estimateLine();
      S.extremeLine(L, g, SIM.sims[lo], false);
      S.extremeLine(L, g, SIM.sims[hi], false);
      clip.full();
      return { clip };
    }
    L.grid.classList.add('fade-in');
    L.tags.style.opacity = 0; L.top.style.opacity = 0;
    return { clip, estimate: estimateLine,
      lowest: () => S.extremeLine(L, g, SIM.sims[lo], true), highest: () => S.extremeLine(L, g, SIM.sims[hi], true) };
  }

  function showResultTexts() {
    state.phase = 'result';
    $('chart').setAttribute('aria-label', L.label);
    L.extremes.querySelectorAll('.extreme').forEach(p => p.classList.replace('extreme', 'extreme-final'));
    $('prompt').classList.add('out'); $('prompt').classList.remove('gone');
    const comparison = t('resultTitle', { v: S.loss(est()), m: S.loss(SIM.mean.at(-1)) });
    $('result').innerHTML = `${comparison}<span class="result-sub">${S.escapeHTML(t('resultSub'))}</span>`;
    $('result').classList.remove('out');
    $('legend').innerHTML = [[t('you'), 'var(--accent)'], [t('meanPath'), 'var(--logo)', 'dotted'], [t('sims'), 'var(--sim-strong)']]
      .map(([label, c, style = '']) => `<span><i class="${style}" style="color:${c}"></i>${S.escapeHTML(label)}</span>`).join('');
    $('legend').classList.remove('out');
    window.TRJ_QUIZ.start();
  }

  // ---------------------------------------------------------------- Buttons, language, start

  document.querySelectorAll('.replay').forEach(button => button.addEventListener('click', () => {
    window.TRJ_QUIZ.reset();
    state.phase = 'write'; state.value = null; state.strokes = [];
    $('result').classList.add('out'); $('legend').classList.add('out');
    $('prompt').classList.remove('out');
    $('chart').setAttribute('hidden', '');
    pad.classList.remove('gone');
    document.querySelector('.pad-unit').style.opacity = '';
    const big = $('big-number'); big.classList.remove('show', 'gone'); big.textContent = '';
    setHint('');
    sizePad();
    $('prompt').focus();
  }));
  $('about').addEventListener('click', () => { $('source').showModal(); });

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
    pad.setAttribute('role', 'img');
    pad.setAttribute('aria-label', t('padLabel'));
    $('source-body').innerHTML = t('sections').map(([h, p]) => `<h3>${S.escapeHTML(h)}</h3><p>${S.escapeHTML(p)}</p>`).join('');
    S.setWords($('prompt'), t('prompt'));
  }

  $('lang').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    S.saveLanguage(lang);
    applyTexts();
    if (state.phase === 'result') { renderResult(false); showResultTexts(); }
  });
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.phase === 'write') sizePad();
      else if (state.phase === 'result') { renderResult(false); showResultTexts(); }
    }, 120);
  });
  window.addEventListener('trajectify:theme', redrawInk);

  lang = S.detectLanguage();
  applyTexts();
  sizePad();
})();
