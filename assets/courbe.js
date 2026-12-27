// "Le test de la courbe", curve version: one full screen, no scrolling, as few words as possible.
// The visitor draws the weight curve they imagine over one year and goes on. The average of the study joins it on the
// next screen (retenir.js); "Back" leads here again, with the drawing as it was left.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe - Trajectify',
      metaDescription: 'Découvrez les différents parcours au cours de l’année qui suit le début d’un traitement pour perdre du poids. Aucune donnée personnelle de santé demandée.',
      about: 'À propos et méthode', langSwitch: 'English version', langCode: 'EN',
      welcomeTitle: 'Une moyenne n’est pas une\u00a0promesse.',
      welcomeSignature: 'Imaginer. Découvrir. Comprendre.',
      welcomeText: 'Combien de poids les personnes perdent\u2011elles avec un\u00a0traitement\u00a0?', welcomeAsk: 'Que nous disent vraiment les chiffres\u00a0annoncés\u00a0?',
      welcomeStart: 'Commencer', welcomeAim: 'À partir de données scientifiques, Trajectify vous propose une nouvelle façon de découvrir et de comprendre les résultats des traitements pour perdre du\u00a0poids.',
      welcomeLimit: 'Aucune prédiction individuelle.', welcomeNote: 'Aucune donnée personnelle de santé demandée.',
      prompt: 'Comment son\u00a0poids pourrait\u2011il\u00a0évoluer\u00a0?', person: 'Imaginez une personne de 100\u00a0kg qui commence un traitement médicamenteux pour perdre du\u00a0poids.', then: 'Découvrez ensuite les résultats d’une étude en vie\u00a0réelle.', free: 'Il n’y a pas de bonne ou de mauvaise\u00a0réponse.', made: 'Il s’agit d’un exemple\u00a0fictif.',
      chartLabel: 'Zone de dessin : évolution du poids d’une personne fictive de 100 kg qui commence un traitement médicamenteux, de 115 à 60 kg, sur un an. Partez du point, à gauche. Vous pouvez aussi indiquer un poids, avec le lien qui suit.',
      start: 'Tracez l’évolution du poids que vous\u00a0imaginez.', number: 'Je préfère indiquer un poids', startHere: 'Commencez ici', again: 'Retracer', confirm: 'Découvrir les résultats de l’étude',
      imagined: 'Vous avez imaginé un poids\u00a0de', lost: ['{k}\u00a0kg perdu en un\u00a0an', '{k}\u00a0kg perdus en un\u00a0an'], gained: '{k}\u00a0kg pris en un\u00a0an', same: 'Poids inchangé en un\u00a0an',
      keepGoing: 'Continuez votre courbe jusqu’à un\u00a0an.', goOn: 'Continuez →',
      method: 'Méthode complète et sources',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d’éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d’un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d’une personne et ne dit rien de l’efficacité d’un traitement. Votre dessin est affiché à côté de la moyenne d’un groupe. Il n’est jamais comparé aux courbes simulées ni rapproché du profil d’une personne.'],
        ['Votre dessin', 'Il reste sur votre appareil.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois. Les graphiques l’affichent en kilos pour une personne fictive de 100\u00a0kg : 1\u00a0% correspond à 1\u00a0kg.'],
        ['Référence', window.TRJ_SCENE.figures.fr],
      ],
      footerNote: 'Cette visualisation n’évalue ni une personne ni un traitement. Aucune donnée de santé n’est demandée. Elle ne remplace pas l’avis d’un professionnel de santé : n’arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test - Trajectify',
      metaDescription: 'Discover the different journeys over the year after starting weight-loss treatment. No personal health data requested.',
      about: 'About and method', langSwitch: 'Version française', langCode: 'FR',
      welcomeTitle: 'An average is not a\u00a0promise.',
      welcomeSignature: 'Imagine. Discover. Understand.',
      welcomeText: 'How much weight do people really lose with\u00a0treatment?', welcomeAsk: 'And what do those numbers actually\u00a0mean?',
      welcomeStart: 'Get started', welcomeAim: 'Using scientific data, Trajectify offers a new way to explore weight\u2011loss outcomes and understand what the results tell\u00a0us.',
      welcomeLimit: 'No personal prediction.', welcomeNote: 'No personal health data requested.',
      prompt: 'How might their weight change over\u00a0time?', person: 'Imagine someone who weighs 100\u00a0kg and starts taking a weight-\u2060loss\u00a0medication.', then: 'Then explore the results of a real-\u2060world\u00a0study.', free: 'There is no right or wrong\u00a0answer.', made: 'This is a fictional\u00a0example.',
      chartLabel: 'Drawing area: weight of a fictional person who weighs 100 kg and starts taking a medication, from 115 to 60 kg, over one year. Start from the dot, on the left. You can also enter a number, with the link that follows.',
      start: 'Draw a line to show how you think their weight might\u00a0change.', number: 'I’d rather enter a number', startHere: 'Start here', again: 'Redraw', confirm: 'See the study results',
      imagined: 'You imagined a weight\u00a0of', lost: ['{k}\u00a0kg lost over one\u00a0year', '{k}\u00a0kg lost over one\u00a0year'], gained: '{k}\u00a0kg gained over one\u00a0year', same: 'No change over one\u00a0year',
      keepGoing: 'Keep drawing, up to one\u00a0year.', goOn: 'Keep going →',
      method: 'Full method and sources',
      sections: [
        ['The project', 'Trajectify is an independent health education project, based on published data. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone’s journey and says nothing about how well a treatment works. Your drawing is shown beside a group average. It is never compared with the simulated curves or matched with a person’s profile.'],
        ['Your drawing', 'It stays on your device.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months. The charts show it in kilos for a fictional person weighing 100\u00a0kg: 1% is 1\u00a0kg.'],
        ['Reference', window.TRJ_SCENE.figures.en],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is requested. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      close: 'Close',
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

  let g, L, userPath, endDot, goal, goOn, pulse, startName, result;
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
    pulse.style.display = startName.style.display = started ? 'none' : '';
    $('draw-next').hidden = !started;   // the buttons take the place of the way to the other version
    $('number-link').hidden = started;
    $('draw-again').disabled = !started;
    $('draw-done').disabled = !done();
    if (done()) writeResult();
    else if ($('hint').classList.contains('imagined')) setHint(t('start'));   // a finger bends the end of a finished curve
    if (started && !done()) {
      const [x, y] = g.pt(state.last, state.values[state.last]);
      endDot.setAttribute('cx', x); endDot.setAttribute('cy', y); endDot.setAttribute('opacity', 1);
    } else endDot.setAttribute('opacity', 0);
  }

  // A finished curve: the weight it says at one year, under the chart. The same whole number as on the next screen
  const imagined = () => Math.round(userCurve()[N - 1]);
  function writeResult() {
    const change = imagined(), k = Math.abs(change), said = change < 0 ? t('lost')[k > 1 ? 1 : 0] : change ? t('gained') : t('same');
    const html = `<span>${S.escapeHTML(t('imagined'))} <b>${S.kilos(change)}</b> <span class="sentence">${S.escapeHTML(said.replace('{k}', k))}</span></span>`;
    if (result === html && $('hint').classList.contains('imagined')) return;   // read aloud once
    result = html;
    $('hint').innerHTML = html;
    $('hint').className = 'prompt-do imagined';
  }

  // Between two strokes: how to start, or that the curve is not finished and where to pick it up
  function askForRest() {
    const unfinished = state.last > 0 && !done();
    if (done()) writeResult();
    else setHint(t(unfinished ? 'keepGoing' : 'start'), unfinished);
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
    if (!done()) setHint(t('start'));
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
    if (done()) $('draw-next').scrollIntoView({ block: 'nearest' });   // in a very low window, the button is further down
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
  // It comes where "Redraw" was: not the second half of a double click
  $('number-link').addEventListener('click', event => { if (event.detail > 1) event.preventDefault(); });
  $('draw-done').addEventListener('click', event => {
    if (!done() || event.detail > 1) return;
    S.own = { expected: imagined(), values: userCurve() };   // what the drawing says at one year, to the nearest whole %
    S.visit('paths');
  });

  function setHint(text, strong = false) { $('hint').innerHTML = `<span>${S.escapeHTML(text)}${text === t('start') ? `<small>${['then', 'made', 'free'].map(key => `<span class="sentence">${S.escapeHTML(t(key))}</span>`).join(' ')}</small>` : ''}</span>`; $('hint').classList.toggle('strong', strong); $('hint').classList.remove('imagined'); }

  // ---------------------------------------------------------------- Buttons, language, start

  function applyTexts() {
    document.documentElement.lang = lang;
    document.title = t('metaTitle');
    document.querySelector('meta[name=description]').content = t('metaDescription');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.aria)); e.title = t(e.dataset.aria); });
    $('lang').textContent = t('langCode');
    $('lang').setAttribute('aria-label', t('langSwitch'));
    document.querySelectorAll('.legal-links').forEach(place => { place.innerHTML = S.legal(lang); });
    $('source-body').innerHTML = S.about(t('sections'), lang);
    S.writeAbout();
    $('prompt').innerHTML = `<span class="prompt-sub">${S.escapeHTML(t('person'))}</span> ${S.escapeHTML(t('prompt'))}`;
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
  // The welcome screen covers the drawing until its button; the logo leads back to it, and the drawing stays as it is
  $('welcome-start').addEventListener('click', () => S.visit('draw'));
  document.querySelector('.brand').addEventListener('click', event => { event.preventDefault(); S.visit('welcome'); });
  S.screens.welcome = ({ first }) => { if (!first) $('welcome-title').focus(); };
  S.screens.draw = ({ first }) => {
    renderDraw();
    if (!first) $('prompt').focus();
  };
  // "Start again", on the last screen: an empty drawing
  S.restart = clear;

  lang = S.detectLanguage();
  applyTexts();
  document.fonts?.ready.then(renderDraw);   // the names on the chart, in their final font
  // #dessin: from the number version, whose reader has already started
  S.begin(location.hash === '#dessin' ? 'draw' : 'welcome');
})();
