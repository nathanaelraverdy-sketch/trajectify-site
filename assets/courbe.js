// "Le test de la courbe", curve version: one full screen, no scrolling, as few words as possible.
// The visitor draws the weight curve they imagine over one year and goes on. The average of the study joins it on the
// next screen (retenir.js); "Back" leads here again, with the drawing as it was left.
// Earlier version (with the questionnaire, kept for later): archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe - Trajectify',
      metaDescription: 'Explorez les différentes évolutions du poids après le début d’un médicament pour perdre du poids. Aucune donnée de santé demandée.',
      about: 'À propos et méthode', langSwitch: 'English version', langCode: 'EN',
      welcomeTitle: 'Et si le poids n’évoluait pas de la même façon pour tout le\u00a0monde\u00a0?',
      welcomeSignature: 'Imaginer. Découvrir. Comprendre.',
      welcomeText: 'Explorez les différentes évolutions du poids après le début d’un médicament pour perdre du\u00a0poids.',
      welcomeStart: 'Découvrir',
      welcomeNote: 'Une expérience éducative.\nAucune donnée de santé demandée.',
      prompt: 'Comment imaginez-vous l’évolution de votre\u00a0poids\u00a0?',
      promptSub: 'Imaginez que vous commencez un médicament pour perdre du\u00a0poids.',
      chartLabel: 'Zone de dessin : évolution du poids, de 15 % de prise à 40 % de perte, sur un an. Partez du point, à gauche. Vous pouvez aussi indiquer un chiffre, avec le lien qui suit.',
      start: 'Tracez la courbe que vous imaginez sur un\u00a0an.', number: 'Je préfère indiquer un chiffre', startHere: 'Commencez ici', again: 'Recommencer', confirm: 'Continuer',
      keepGoing: 'Continuez votre courbe jusqu’à un\u00a0an.', goOn: 'Continuez →',
      thanks: 'Merci\u00a0!', thanksText: 'Merci d’avoir découvert Trajectify.', replay: 'Recommencer l’expérience',
      method: 'Méthode complète et sources',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne et ne dit rien de l\'efficacité d\'un traitement. Votre dessin est affiché à côté de la moyenne d\'un groupe. Il n\'est jamais comparé aux courbes simulées ni rapproché du profil d\'une personne.'],
        ['Votre dessin', 'Il reste sur votre appareil.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variation moyenne à 12 mois −8,7 %, écart-type 9,6 %. Selon l’arrêt du traitement, la perte moyenne était de 3,6 % (écart-type 8,1) après un arrêt dans les 3 premiers mois, de 6,8 % (9,1) après un arrêt entre 3 et 12 mois et de 11,9 % (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test - Trajectify',
      metaDescription: 'Explore the different ways weight can change after starting weight-loss medication. No health data requested.',
      about: 'About and method', langSwitch: 'Version française', langCode: 'FR',
      welcomeTitle: 'What if weight didn’t change the same way for\u00a0everyone?',
      welcomeSignature: 'Imagine. Discover. Understand.',
      welcomeText: 'Explore the different ways weight can change after starting weight-\u2060loss\u00a0medication.',
      welcomeStart: 'Discover',
      welcomeNote: 'An educational experience.\nNo health data requested.',
      prompt: 'How do you imagine your weight\u00a0changing?',
      promptSub: 'Imagine starting weight-\u2060loss medication.',
      chartLabel: 'Drawing area: weight change, from 15% gain to 40% loss, over one year. Start from the dot, on the left. You can also give a number, with the link that follows.',
      start: 'Draw the curve you imagine over one\u00a0year.', number: 'I’d rather give a number', startHere: 'Start here', again: 'Start over', confirm: 'Continue',
      keepGoing: 'Keep drawing, up to one\u00a0year.', goOn: 'Keep going →',
      thanks: 'Thank you!', thanksText: 'Thank you for exploring Trajectify.', replay: 'Start again',
      method: 'Full method and sources',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey and says nothing about how well a treatment works. Your drawing is shown beside a group average. It is never compared with the simulated curves or matched with a person\'s profile.'],
        ['Your drawing', 'It stays on your device.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Mean change at 12 months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3 months, 6.8% (9.1) when it stopped between 3 and 12 months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.'],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is asked. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      legal: 'Legal notice', privacy: 'Privacy', close: 'Close',
    },
  };

  const { N, STEP, V_MAX, V_MIN, clamp } = window.TRJ_COURBE;
  const S = window.TRJ_SCENE;
  const $ = id => document.getElementById(id);
  let lang = 'fr';
  const t = key => STRINGS[lang][key];

  const svg = $('chart');
  const state = { values: new Array(N).fill(null), last: -1 };
  const done = () => state.last === N - 1;
  // Lifting in the last month counts as finished: the line then stays level to one year.
  // Any earlier, nothing is added to the drawing: the visitor is asked to carry on from the dot.
  const NEARLY = Math.round(11 / STEP);
  const GRAB = 32;   // pixels around the dot where touching picks the curve up without shortening it, and to move away from the end before a whole curve changes
  const userCurve = () => [...S.smooth(state.values.slice(0, state.last + 1)), ...state.values.slice(state.last + 1)];   // as it is shown, without the trembling of the finger

  // ---------------------------------------------------------------- Drawing screen

  let g, L, userPath, endDot, goal, goOn, pulse, startName;
  function renderDraw() {
    g = S.geometry(svg);
    L = S.axes(svg, g);
    svg.setAttribute('aria-label', t('chartLabel'));
    // Only the starting point is animated: an example curve would suggest a shape and an amount
    goal = S.el('path', { class: 'goal', d: `M${g.x1} ${g.y0}V${g.y1}` }, L.end);   // where the drawing has to end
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
    userPath.setAttribute('d', g.path(userCurve(), state.last));
    const started = state.last > 0;
    pulse.style.display = startName.style.display = L.sides.style.display = started ? 'none' : '';
    $('draw-next').hidden = !started;   // the buttons take the place of the way to the other version
    $('number-link').hidden = started;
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

  // A finger often lands a little under the first point, which it would hide, or slides down before it moves on. The line leaves from the
  // point all the same, and joins the finger over the first three months instead of dropping at once. A fast loss that is drawn stays
  const JOIN = 3 / STEP;
  let gap = 0;   // how far the finger was from the starting weight when it left the first point
  const joined = (i, v) => v - gap * Math.max(0, 1 - i / JOIN) ** 2;

  function drawTo(i, v) {
    S.own = null;   // changed since it was confirmed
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

  // picked: the curve was picked up again by its 'dot' or its 'label', or is finished ('whole') and stays so until the finger moves away from `from`
  let pointer = null, picked = null, from;
  svg.addEventListener('pointerdown', e => {
    if (pointer !== null && !e.isPrimary) return;   // a second finger does not disturb the drawing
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
    picked = done() ? 'whole' : onLabel ? 'label' : onDot(e) ? 'dot' : null;
    from = [e.clientX, e.clientY];
    gap = i <= 1 / STEP ? v : 0;   // further on, the line goes straight to the finger
    if (!picked) drawTo(i, joined(i, v));
    redrawUser();
  });
  svg.addEventListener('pointermove', e => {
    if (pointer !== e.pointerId) return;
    const events = e.getCoalescedEvents?.() || [];
    for (const ev of (events.length ? events : [e])) {
      const { i, v } = toValue(ev);
      if (picked === 'whole' && (i === N - 1 || Math.hypot(ev.clientX - from[0], ev.clientY - from[1]) < GRAB)) continue;
      if (picked && picked !== 'whole' && i <= state.last && (picked === 'label' || onDot(ev))) continue;   // keep the curve whole
      picked = null;
      if (i === 0) gap = v;
      drawTo(i, joined(i, v));
      // At one year the curve is whole: a finger that slides along the edge, or draws back as it lifts, does not bend its end
      if (done()) { picked = 'whole'; from = [ev.clientX, ev.clientY]; }
    }
    redrawUser();
  });
  const endStroke = e => {
    if (pointer !== e.pointerId) return;
    pointer = null;
    if (state.last >= NEARLY && !done()) { drawTo(N - 1, state.values[state.last]); redrawUser(); }
    askForRest();
  };
  svg.addEventListener('pointerup', endStroke);
  svg.addEventListener('pointercancel', endStroke);

  // The curve can be changed or drawn again until it is confirmed
  function clear() {
    S.own = null;
    state.values.fill(null); state.last = -1;
    redrawUser();
    askForRest();
    $('prompt').focus();   // the button has just become inactive
  }
  $('draw-again').addEventListener('click', clear);
  // It comes where "Start over" was: not the second half of a double click
  $('number-link').addEventListener('click', event => { if (event.detail > 1) event.preventDefault(); });
  $('draw-done').addEventListener('click', event => {
    if (!done() || event.detail > 1) return;
    S.own = { expected: Math.round(userCurve()[N - 1]), values: userCurve() };   // what the drawing says at one year, to the nearest whole %
    S.visit('average');
  });

  function setHint(text, strong = false) { $('hint').textContent = text; $('hint').classList.toggle('strong', strong); }

  // ---------------------------------------------------------------- Buttons, language, start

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
    S.writeAbout();
    $('prompt').innerHTML = `${S.escapeHTML(t('prompt'))} <span class="prompt-sub">${S.escapeHTML(t('promptSub'))}</span>`;
  }

  $('lang').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    S.saveLanguage(lang);
    applyTexts();
    renderDraw();
  });
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(renderDraw, 120); });

  $('welcome-curves').innerHTML = S.CURVES;
  // The welcome screen covers the drawing until "Discover"; the logo leads back to it, and the drawing stays as it is
  $('welcome-start').addEventListener('click', () => S.visit('draw'));
  document.querySelector('.brand').addEventListener('click', event => { event.preventDefault(); S.visit('welcome'); });
  S.screens.welcome = ({ first }) => { if (!first) $('welcome-title').focus(); };
  S.screens.draw = ({ first }) => {
    renderDraw();
    if (!first) $('prompt').focus();
  };
  // "Start again", on the closing screen: an empty drawing
  S.restart = clear;

  lang = S.detectLanguage();
  applyTexts();
  document.fonts?.ready.then(renderDraw);   // the names on the chart, in their final font
  // #dessin: from the number version, whose reader has already started
  S.begin(location.hash === '#dessin' ? 'draw' : 'welcome');
})();
