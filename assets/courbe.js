// "Le test de la courbe", curve version: one full screen, no scrolling, as few words as possible.
// The visitor draws the weight curve they imagine over 12 months; as soon as it reaches 12 months,
// the chart builds around the drawing: the lowest trajectory, the highest, then the rest from left
// to right (the other 98 and the estimated average).
// Earlier version (with the questionnaire, kept for later): archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe - Trajectify',
      metaDescription: 'Dessinez la perte de poids que vous imaginez sous traitement, puis découvrez ce qu\'une moyenne ne montre pas. Aucune donnée de santé demandée.',
      versions: 'Version du test', versionCurve: 'Dessiner une courbe', versionNumber: 'Écrire un chiffre', langSwitch: 'English version', langCode: 'EN',
      prompt: 'Dessinez la perte de poids que vous imaginez sous traitement.',
      challenged: 'Défi reçu',
      chartLabel: 'Zone de dessin : variation du poids en %, de +15 % à −40 %, sur 12 mois. Partez du point, à gauche.',
      keepGoing: 'Continuez jusqu\'à 12 mois →',
      months: 'mois',
      resultTitle: '<b>Une moyenne.</b> 100 parcours très différents.',
      resultSub: 'Exemples illustratifs, pas de vrais parcours de patients. Gasoyan et al., 2025.',
      you: 'Votre intuition', them: 'Votre proche', mean: 'Moyenne', sims: '100 exemples',
      beta: "S'inscrire à la bêta",
      betaLabel: 'Bêta',
      sourceTitle: 'À propos et méthode',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne, ne compare jamais votre dessin aux simulations et ne dit rien de l\'efficacité d\'un traitement.'],
        ['Votre dessin', 'Il reste sur votre téléphone.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Adultes sans diabète de type 2 (n = 6 477 avec un poids à 1 an) : variation moyenne à 12 mois −8,7 %, écart-type 9,6 %.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test - Trajectify',
      metaDescription: 'Draw the weight loss you imagine under treatment, then see what an average does not show. No health data asked.',
      versions: 'Test version', versionCurve: 'Draw a curve', versionNumber: 'Write a number', langSwitch: 'Version française', langCode: 'FR',
      prompt: 'Draw the weight loss you imagine under treatment.',
      challenged: 'Challenge received',
      chartLabel: 'Drawing area: weight change in %, from +15% to −40%, over 12 months. Start from the dot, on the left.',
      keepGoing: 'Keep going to 12 months →',
      months: 'months',
      resultTitle: '<b>One average.</b> 100 very different journeys.',
      resultSub: 'Illustrative examples, not real patient journeys. Gasoyan et al., 2025.',
      you: 'Your guess', them: 'Your friend', mean: 'Average', sims: '100 examples',
      beta: 'Join the beta',
      betaLabel: 'Beta',
      sourceTitle: 'About and method',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey, never compares your drawing with the simulations, and says nothing about how well a treatment works.'],
        ['Your drawing', 'It stays on your phone.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Adults without type 2 diabetes (n = 6,477 with a 1-year weight): mean change at 12 months −8.7%, SD 9.6%.'],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is asked. It does not replace advice from a healthcare professional.',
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
  const actions = $('actions');
  const betaLink = $('beta');
  actions.classList.add('out');
  actions.inert = true;
  $('quiz-open').hidden = false;
  const state = { phase: 'draw', values: new Array(N).fill(null), last: -1, friend: null };
  const done = () => state.last === N - 1;
  const userCurve = () => state.values.map(v => (v == null ? 0 : v));

  // ---------------------------------------------------------------- Drawing screen

  let g, L, userPath, ghost, endDot, pulse;
  function renderDraw() {
    g = S.geometry(svg);
    L = S.axes(svg, g, t('months'));
    svg.setAttribute('aria-label', t('chartLabel'));
    // A ghost stroke, drawn again and again from the dot, says "draw from here" without words
    const ghostVals = Array.from({ length: N }, (_, i) => -13 * (1 - Math.exp(-3 * i / (N - 1))));
    ghost = S.el('path', { class: 'ghost', d: g.path(ghostVals) }, L.others);
    const len = ghost.getTotalLength();
    ghost.style.setProperty('--len', len);
    ghost.style.strokeDasharray = len;
    userPath = S.el('path', { class: 'user', d: '' }, L.user);
    pulse = S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'pulse' }, L.top);
    S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 6, class: 'start' }, L.top);
    endDot = S.el('circle', { r: 5, class: 'end-dot', opacity: 0 }, L.top);
    redrawUser();
  }

  function redrawUser() {
    userPath.setAttribute('d', g.path(state.values, state.last));
    const started = state.last > 0;
    ghost.style.display = started ? 'none' : '';
    pulse.style.display = started ? 'none' : '';
    if (started && !done()) {
      const [x, y] = g.pt(state.last, state.values[state.last]);
      endDot.setAttribute('cx', x); endDot.setAttribute('cy', y); endDot.setAttribute('opacity', 1);
    } else endDot.setAttribute('opacity', 0);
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

  let pointer = null, goTimer = null;
  svg.addEventListener('pointerdown', e => {
    if (state.phase !== 'draw') return;
    e.preventDefault();
    pointer = e.pointerId;
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    clearTimeout(goTimer);
    setHint('');
    endDot.classList.remove('wait');
    const { i, v } = toValue(e);
    drawTo(i, v);
    redrawUser();
  });
  svg.addEventListener('pointermove', e => {
    if (pointer !== e.pointerId || state.phase !== 'draw') return;
    const events = e.getCoalescedEvents?.() || [];
    for (const ev of (events.length ? events : [e])) { const { i, v } = toValue(ev); drawTo(i, v); }
    redrawUser();
  });
  const endStroke = e => {
    if (pointer !== e.pointerId) return;
    pointer = null;
    if (state.phase !== 'draw') return;
    if (done()) goTimer = setTimeout(buildResult, 380);   // no confirmation screen: the curve is the answer
    else if (state.last > 0) { setHint(t('keepGoing')); endDot.classList.add('wait'); }
  };
  svg.addEventListener('pointerup', endStroke);
  svg.addEventListener('pointercancel', endStroke);

  function setHint(text) { $('hint').textContent = text; }

  // ---------------------------------------------------------------- Building the chart
  // No dots here: the drawing stays, then the lowest trajectory is drawn, then the highest,
  // then the rest of the chart uncovers from left to right.

  async function buildResult() {
    state.phase = 'build';
    setHint('');
    $('prompt').classList.add('out');
    const { clip, lowest, highest } = renderResult(true);
    await S.wait(300);
    await S.drawIn(lowest(), 1000);
    await S.wait(150);
    await S.drawIn(highest(), 1000);
    await S.wait(150);
    await Promise.all([S.sweep(clip, g, 1500), S.drawSimulations(L.sims)]);
    if (state.phase === 'build') showResultTexts();
  }

  // The result chart. With `animated`, the extremes are drawn later and the simulations wait for their staggered starts.
  function renderResult(animated) {
    g = S.geometry(svg);
    L = S.axes(svg, g, t('months'));
    const user = userCurve();
    const clip = S.sweepClip(svg, g, 'sweep');
    for (const layer of [L.sims, L.mean]) layer.setAttribute('clip-path', 'url(#sweep)');
    const { lo, hi } = S.extremes(SIM.sims);
    SIM.sims.forEach((s, k) => { if (k !== lo && k !== hi) S.el('path', { d: g.modelPath(s), class: 'sim' }, L.sims); });
    S.el('path', { d: g.modelPath(SIM.mean), class: 'mean' }, L.mean);
    if (state.friend) S.el('path', { d: g.path(state.friend), class: 'friend' }, L.user);
    S.el('path', { d: g.path(user), class: 'user' }, L.user);
    S.el('circle', { cx: g.X(0), cy: g.Y(0), r: 4, class: 'start' }, L.top);
    // Labels at the right end, kept apart
    const below = user[N - 1] < SIM.mean.at(-1);
    S.tag(L.tags, g, t('mean') + ' · ' + S.signed(SIM.mean.at(-1)) + ' %', SIM.mean.at(-1), 'mean-tag', below ? -8 : 15);
    S.tag(L.tags, g, t('you'), user[N - 1], 'user-tag', below ? 15 : -8);
    if (state.friend) S.tag(L.tags, g, t('them'), state.friend[N - 1], 'friend-tag', state.friend[N - 1] < user[N - 1] ? 15 : -8);
    svg.setAttribute('aria-label', `${t('mean')} ${S.signed(SIM.mean.at(-1))} %, ${t('sims')}, ${t('you')}`);
    if (!animated) {
      S.extremeLine(L, g, SIM.sims[lo], true, false);
      S.extremeLine(L, g, SIM.sims[hi], false, false);
      clip.full();
      return { clip };
    }
    L.tags.style.opacity = 0;
    return { clip, lowest: () => S.extremeLine(L, g, SIM.sims[lo], true, true), highest: () => S.extremeLine(L, g, SIM.sims[hi], false, true) };
  }

  function showResultTexts() {
    state.phase = 'result';
    L.tags.style.opacity = ''; L.tags.classList.add('fade-in');
    L.extremes.querySelectorAll('.extreme').forEach(p => p.classList.replace('extreme', 'extreme-final'));
    $('prompt').classList.add('out');
    const sub = t('resultSub');
    $('result').innerHTML = `${t('resultTitle')}<span class="result-sub">${S.escapeHTML(sub)}</span>`;
    $('result').classList.remove('out');
    $('legend').innerHTML = [
      [t('you'), 'var(--accent)'], ...(state.friend ? [[t('them'), 'var(--primary)']] : []),
      [t('mean'), 'var(--logo)'], [t('sims'), 'var(--sim-strong)'],
    ].map(([label, c]) => `<span><i style="background:${c}"></i>${S.escapeHTML(label)}</span>`).join('');
    $('legend').classList.remove('out');
    actions.classList.remove('out');
    actions.inert = false;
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

  const betaTransition = $('beta-transition');
  const betaCanvas = betaTransition.querySelector('canvas');
  const app = document.querySelector('.app');
  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function animateBeta(ctx, linkRect, destination) {
    const width = window.innerWidth, height = window.innerHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    betaCanvas.width = width * dpr;
    betaCanvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const x = linkRect.left + linkRect.width / 2;
    const y = linkRect.top + linkRect.height / 2;
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    const waveColor = S.css('--wave');
    const blue = S.css('--sim-strong');
    const accent = S.css('--accent');
    const paths = [...SIM.sims, userCurve()].map(values => values.map((value, i) => {
      const [px, py] = g.pt(i * (N - 1) / (values.length - 1), value);
      return [g.sx(px) - x, g.sy(py) - y];
    }));

    betaTransition.hidden = false;
    app.classList.add('beta-departing');
    app.inert = true;

    const duration = 1850;
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      // Pull the tips first, then the rest of each line follows in an arc towards the button.
      paths.forEach((points, index) => {
        const delay = (index % 9) * 11;
        if (elapsed >= 690 + delay) return;
        const isUser = index === paths.length - 1;
        const bend = .14 + (index % 7) * .04;
        ctx.beginPath();
        points.forEach(([dx, dy], point) => {
          const progress = clamp((elapsed - delay - (1 - point / (points.length - 1)) * 210) / 480, 0, 1);
          const angle = Math.sin(progress * Math.PI) * bend;
          const trail = Math.pow(1 - progress, 1.15);
          const px = x + (dx * Math.cos(angle) - dy * Math.sin(angle)) * trail;
          const py = y + (dx * Math.sin(angle) + dy * Math.cos(angle)) * trail;
          if (point === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.strokeStyle = isUser ? accent : blue;
        ctx.lineWidth = isUser ? 3 : 1.2;
        ctx.globalAlpha = isUser ? 1 : .25;
        ctx.stroke();
      });

      // An orange rim travels with the blue wave and fades once it fills the screen.
      if (elapsed >= 590) {
        const progress = clamp((elapsed - 590) / 690, 0, 1);
        const wave = 12 + radius * progress * progress * (3 - 2 * progress);
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x, y, wave, 0, 2 * Math.PI);
        ctx.fillStyle = waveColor;
        ctx.fill();
        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = '#ff8a6b';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (elapsed >= 1020) betaTransition.classList.add('show-brand');
      }

      frameId = requestAnimationFrame(frame);
    }
    let frameId = requestAnimationFrame(frame);
    setTimeout(() => {
      cancelAnimationFrame(frameId);
      location.assign(destination);
    }, duration);
  }

  betaLink.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    if (state.phase !== 'result' || prefersReducedMotion.matches ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const ctx = betaCanvas.getContext('2d');
    if (!ctx) return;
    event.preventDefault();
    const destination = new URL(betaLink.href);
    destination.searchParams.set('transition', 'beta');
    animateBeta(ctx, betaLink.getBoundingClientRect(), destination.href);
  });
  addEventListener('pageshow', event => {
    if (!event.persisted || betaTransition.hidden) return;
    betaTransition.hidden = true;
    betaTransition.classList.remove('show-brand');
    app.classList.remove('beta-departing');
    app.inert = false;
  });

  $('about').addEventListener('click', () => { $('source').showModal(); });

  function setPrompt() {
    S.setWords($('prompt'), t('prompt'));
    if (state.friend && state.phase === 'draw') $('prompt').insertAdjacentHTML('afterbegin', `<span class="chip">${S.escapeHTML(t('challenged'))}</span><br>`);
  }

  function applyTexts() {
    document.documentElement.lang = lang;
    document.title = t('metaTitle');
    document.querySelector('meta[name=description]').content = t('metaDescription');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.aria)); e.title = t(e.dataset.aria); });
    betaLink.href = `beta.html?lang=${lang}`;
    $('lang').textContent = t('langCode');
    $('lang').setAttribute('aria-label', t('langSwitch'));
    $('legal-link').href = lang === 'fr' ? 'mentions-legales.html' : 'legal-notice.html';
    $('privacy-link').href = lang === 'fr' ? 'confidentialite.html' : 'privacy.html';
    $('source-body').innerHTML = t('sections').map(([h, p]) => `<h3>${S.escapeHTML(h)}</h3><p>${S.escapeHTML(p)}</p>`).join('');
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
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(rerender, 120); });

  // #defi=… (current links) or ?defi=… (older links)
  state.friend = decode(new URLSearchParams(location.hash.slice(1)).get('defi') || new URLSearchParams(location.search).get('defi'));
  lang = S.detectLanguage();
  applyTexts();
  // Wait for the font, so the question breaks into dots exactly where its letters are
  (document.fonts?.ready || Promise.resolve()).then(renderDraw);
  renderDraw();
})();
