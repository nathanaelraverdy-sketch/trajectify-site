// "Le test de la courbe", number version: one full screen, no scrolling, as few words as possible.
// The visitor gives the weight change they would expect after one year: loss or gain, then a number, typed on the
// keyboard or written with a finger (read in the browser, chiffres-reco.js, then shown in the field to be checked).
// Nothing moves on until it is confirmed. The number then breaks into dots and the chart shows it as a line, then the
// average of the study beside it. Nothing is sent or stored.
// Earlier version: archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe, version chiffre - Trajectify',
      metaDescription: 'Indiquez l’évolution du poids que vous attendriez un an après le début d’un médicament pour perdre du poids, puis découvrez les résultats d’une étude en vie réelle.',
      versions: 'Version du test', versionCurve: 'Dessiner une courbe', versionNumber: 'Indiquer un chiffre', langSwitch: 'English version', langCode: 'EN',
      prompt: 'Comment imaginez-vous l’évolution du poids sur un\u00a0an\u00a0?',
      promptSub: 'Imaginez que vous commencez un médicament pour perdre du\u00a0poids.',
      direction: 'Prise ou perte de poids', loss: 'Perte de poids', gain: 'Prise de poids', field: 'Votre chiffre après un an, en %',
      orWrite: 'ou écrivez-le ici au doigt', padLabel: 'Zone d\'écriture : écrivez un nombre au doigt.',
      ask: 'Votre chiffre après un\u00a0an, en\u00a0% du poids de\u00a0départ.', check: 'Nous avons lu {n}\u00a0%. Corrigez si besoin.',
      unreadable: 'Pas réussi à lire. Réessayez, plus grand.', notNumber: 'Indiquez un nombre, par exemple 12 ou 7,5.',
      rangeLoss: 'Pour une perte, un nombre entre 0 et\u00a040.', rangeGain: 'Pour une prise, un nombre entre 0 et\u00a015.',
      confirm: 'Valider mon chiffre', draw: 'Je préfère dessiner une courbe',
      thanks: 'Merci\u00a0!', thanksSum: 'Une\u00a0moyenne.\nDes\u00a0parcours\u00a0différents.', thanksText: 'Merci d’avoir découvert Trajectify.',
      you: 'Votre attente',
      replay: 'Rejouer',
      sourceTitle: 'À propos et méthode',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne et ne dit rien de l\'efficacité d\'un traitement. Votre réponse est comparée à la moyenne d\'un groupe, jamais à une personne.'],
        ['Votre chiffre', 'Au clavier ou au doigt, il est lu directement sur votre appareil. Ni votre écriture ni votre réponse ne sont envoyées ou enregistrées.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variation moyenne à 12 mois −8,7 %, écart-type 9,6 %. Selon l’arrêt du traitement, la perte moyenne était de 3,6 % (écart-type 8,1) après un arrêt dans les 3 premiers mois, de 6,8 % (9,1) après un arrêt entre 3 et 12 mois et de 11,9 % (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test, number version - Trajectify',
      metaDescription: 'Give the weight change you would expect one year after starting weight-loss medication, then discover the findings of a real-world study.',
      versions: 'Test version', versionCurve: 'Draw a curve', versionNumber: 'Give a number', langSwitch: 'Version française', langCode: 'FR',
      prompt: 'How do you imagine weight changing over one\u00a0year?',
      promptSub: 'Imagine starting weight-\u2060loss medication.',
      direction: 'Weight gain or loss', loss: 'Weight loss', gain: 'Weight gain', field: 'Your number after one year, in %',
      orWrite: 'or write it here with your finger', padLabel: 'Writing area: write a number with your finger.',
      ask: 'Your number after one\u00a0year, in\u00a0% of starting\u00a0weight.', check: 'We read {n}%. Correct it if needed.',
      unreadable: 'Could not read that. Try again, bigger.', notNumber: 'Give a number, for example 12 or 7.5.',
      rangeLoss: 'For a loss, a number between 0 and\u00a040.', rangeGain: 'For a gain, a number between 0 and\u00a015.',
      confirm: 'Confirm my number', draw: 'I’d rather draw a curve',
      thanks: 'Thank you!', thanksSum: 'One\u00a0average.\nMany\u00a0journeys.', thanksText: 'Thank you for exploring Trajectify.',
      you: 'Your expectation',
      replay: 'Play again',
      sourceTitle: 'About and method',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey and says nothing about how well a treatment works. Your answer is compared with a group average, never with a person.'],
        ['Your number', 'Typed or written, it is read on your device. Neither your handwriting nor your answer is sent or stored.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Mean change at 12 months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3 months, 6.8% (9.1) when it stopped between 3 and 12 months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.'],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is asked. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      legal: 'Legal notice', privacy: 'Privacy', close: 'Close',
    },
  };

  const { V_MAX, V_MIN } = window.TRJ_COURBE;
  const S = window.TRJ_SCENE;
  const { recognise } = window.TRJ_DIGITS;
  const $ = id => document.getElementById(id);
  let lang = 'fr';
  const t = (key, vars) => {
    let s = STRINGS[lang][key];
    if (typeof s === 'string' && vars) for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
    return s;
  };

  // The same range as the drawing: from 15 % gain to 40 % loss
  const state = { phase: 'write', strokes: [], gain: false };
  const field = $('number');
  const most = () => (state.gain ? V_MAX : -V_MIN);
  // What is in the field, or null when it is not a number: "12", "7,5" or "7.5"
  const typed = () => (/^\d{1,3}([.,]\d)?$/.test(field.value.trim()) ? Number(field.value.trim().replace(',', '.')) : null);
  const est = () => (state.gain ? 1 : -1) * typed();   // a loss of 15 % is a change of −15 %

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
    $('pad-mark').style.opacity = state.strokes.length ? 0 : '';
  }

  let current = null, readTimer = null;
  const local = e => { const r = pad.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  pad.addEventListener('pointerdown', e => {
    if (state.phase !== 'write') return;
    e.preventDefault();
    try { pad.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    clearTimeout(readTimer);
    if (state.read) { state.strokes = []; state.read = false; }   // a new number, not one more digit
    field.value = '';   // the number before cannot be confirmed by mistake
    field.blur();
    check();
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

  function read() {
    const strokes = state.strokes.filter(s => s.length > 2);   // ignore taps
    const r = strokes.length ? recognise(strokes) : null;
    if (!r) { state.strokes = []; redrawInk(); return setHint(t('unreadable'), true); }
    state.read = true;
    field.value = r.value;
    check(t('check', { n: r.value }));
  }

  // The button comes on with a number that the chart can show; otherwise the line under the field says what is expected
  function check(text = t('ask')) {
    const v = typed(), fits = v !== null && v <= most();
    $('number-done').disabled = !fits;
    field.setAttribute('aria-invalid', String(!!field.value.trim() && !fits));
    if (fits || !field.value.trim()) setHint(text);
    else setHint(v === null ? t('notNumber') : t(state.gain ? 'rangeGain' : 'rangeLoss'), true);
  }
  field.addEventListener('input', () => {
    clearTimeout(readTimer);
    state.strokes = []; state.read = false;   // the field and the writing never show two numbers
    redrawInk();
    // "7," on the way to "7,5" is not a mistake yet
    if (/^\d{1,3}[.,]$/.test(field.value.trim())) { $('number-done').disabled = true; setHint(t('ask')); } else check();
  });
  field.addEventListener('keydown', e => { if (e.key === 'Enter' && !$('number-done').disabled) { e.preventDefault(); confirm(); } });
  const directions = [$('way-loss'), $('way-gain')];
  function setDirection(gain) {
    state.gain = gain;
    directions.forEach((button, i) => button.setAttribute('aria-pressed', String(!!i === gain)));
    check();
  }
  directions.forEach((button, i) => button.addEventListener('click', () => setDirection(!!i)));
  $('number-done').addEventListener('click', confirm);

  function confirm() {
    if (state.phase !== 'write') return;
    clearTimeout(readTimer);
    state.phase = 'read';
    S.own = [est(), est()];   // drawn again among the examples (parcours.js)
    field.blur();
    const big = $('big-number');
    big.innerHTML = `<span class="w">${S.escapeHTML(S.loss(typed()).replace(/\s?%/, ''))}</span><small class="w">%</small>`;
    for (const id of ['prompt', 'number-foot']) $(id).classList.add('out');
    $('entry').classList.add('gone');
    $('entry').inert = true;
    requestAnimationFrame(() => big.classList.add('show'));
    setTimeout(buildResult, S.reducedMotion ? 300 : 500);
  }

  // ---------------------------------------------------------------- The number leaves, the chart builds

  let g, L;
  async function buildResult() {
    state.phase = 'build';
    // The number breaks into dots that leave by the edges of the screen, while the chart is already coming
    const sources = S.textPoints($('big-number'), 3).map(([x, y]) => ({ x, y }));
    $('big-number').classList.add('gone');
    const leaving = S.scatterToEdges(sources);
    await S.wait(250);
    // Then, without dots: what the number says at one year, and the average beside it (`reveal`, in scene.js)
    $('chart').removeAttribute('hidden');   // an SVG element has no .hidden property
    renderResult();
    L.grid.classList.add('fade-in');
    for (const layer of [L.tags, L.end]) layer.style.opacity = 0;
    await S.drawIn(L.user.firstChild, 700);
    for (const layer of [L.tags, L.end]) { layer.style.opacity = ''; layer.classList.add('fade-in'); }
    await S.wait(400);
    await S.reveal({ draw: renderResult, expected: est() });
    await leaving;
    state.phase = 'result';
    window.TRJ_QUIZ.start();
  }

  function renderResult() {
    const svg = $('chart');
    g = S.geometry(svg);
    L = S.axes(svg, g);
    const e = est(), ye = g.Y(e);
    S.el('path', { d: `M${g.x0} ${ye}H${g.x1}`, class: 'estimate' }, L.user);
    S.el('circle', { cx: g.x1, cy: ye, r: 6, class: 'estimate-dot' }, L.end);
    S.averagePoint(L, g, [e, e]);
    L.average.style.opacity = 0;   // it comes on the second page
    S.endName(L.tags, g, t('you'), 'user-tag', e <= 8 && (!S.under([e, e]) || e < V_MIN + 4), e);
    svg.setAttribute('aria-label', t('you'));   // the captions say the rest
    return L;
  }

  // ---------------------------------------------------------------- Buttons, language, start

  document.querySelectorAll('.replay').forEach(button => button.addEventListener('click', event => {
    if (event.detail > 1) return;   // second half of a double click on the previous step
    window.TRJ_QUIZ.reset();
    state.phase = 'write'; state.strokes = []; state.read = false;
    field.value = '';
    for (const id of ['prompt', 'number-foot']) $(id).classList.remove('out');
    $('chart').setAttribute('hidden', '');
    $('entry').classList.remove('gone');
    $('entry').inert = false;
    const big = $('big-number'); big.classList.remove('show', 'gone'); big.textContent = '';
    setDirection(false);
    sizePad();
    focusPrompt();
  }));
  async function focusPrompt() {   // it can only take the focus once visible
    for (let i = 0; i < 10 && document.activeElement !== $('prompt'); i++) {
      $('prompt').focus();
      await new Promise(ok => setTimeout(ok, 50));
    }
  }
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
    $('source-body').innerHTML = S.about(t('sections'), lang);
    S.setWords($('prompt'), t('prompt'));
    $('prompt').insertAdjacentHTML('beforeend', ` <span class="prompt-sub">${S.escapeHTML(t('promptSub'))}</span>`);
    $('entry-ways').setAttribute('aria-label', t('direction'));
    field.setAttribute('aria-label', t('field'));
    if (state.phase === 'write') check();
  }

  $('lang').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    S.saveLanguage(lang);
    applyTexts();
  });
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.phase === 'write') sizePad();
    }, 120);
  });
  window.addEventListener('trajectify:theme', redrawInk);

  lang = S.detectLanguage();
  applyTexts();
  sizePad();
})();
