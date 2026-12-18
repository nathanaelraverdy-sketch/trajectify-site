// Language (detected from the device, switchable, remembered) and beta sign-up form.
(function () {
  const STRINGS = window.TRJ_STRINGS;
  // V0: French and English only. Spanish and Portuguese texts stay in i18n.js for a later phase:
  // to bring them back, add 'es' and 'pt' here and their <option> in beta.html.
  const LANGS = ['fr', 'en'];
  const STORAGE_KEY = 'trajectify-lang';
  const CONTACT_EMAIL = 'contact@trajectify.org';

  // Sign-ups go to the Google script (google/Code.gs), which records them in a Google Sheet and
  // sends the confirmation e-mail. Its address is in assets/config.js. Setup: emails/LISEZMOI.md.
  const SIGNUP_URL = (window.TRJ_CONFIG || {}).signupUrl;
  // Sign-ups are real everywhere, including the local preview.

  const mailLink = `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`;
  const escapeHTML = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

  let lang = 'en';
  let submittedEmail = null;
  let faqTopic = 0;
  const faq = document.getElementById('faq');
  const faqTopics = document.querySelector('.faq-topics');
  // Remembered in this browser once a sign-up is sent:
  // the header button then thanks the visitor instead of inviting them to join.
  const JOINED_KEY = 'trajectify-joined';
  let joined = false;
  try { joined = localStorage.getItem(JOINED_KEY) === '1'; } catch (e) { /* storage unavailable */ }
  const t = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), STRINGS[lang]);
  const privacyPage = () => lang === 'fr' ? 'confidentialite.html' : 'privacy.html';
  const withMail = s => s.replaceAll('{mail}', mailLink)
    .replaceAll('{privacy}', `<a href="${privacyPage()}">${escapeHTML(t('beta.privacyLink'))}</a>`);
  // Bump when the wording of the consent boxes changes, so each sign-up records what was agreed to.
  const CONSENT_VERSION = '2026-11-08';

  function detectLanguage() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
      const current = sessionStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(current)) return current;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* storage unavailable */ }
    for (const l of navigator.languages || [navigator.language]) {
      const code = (l || '').slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return 'en';
  }

  // Keep the explicit selection across language changes. No location inference.
  const emergencySelect = document.getElementById('emergency-country');
  const results = document.getElementById('emergency-results');
  const callLink = ({ n, tel, note }) =>
    `<a class="emergency-num" href="tel:${tel || n.replace(/\D/g, '')}"><span class="emergency-digits">${escapeHTML(n)}</span><span class="emergency-name">${escapeHTML(note)}</span></a>`;
  const extLink = ({ text, url, note }) =>
    `<a href="${url}" target="_blank" rel="noopener">${escapeHTML(text)}<span class="sr-only"> ${escapeHTML(t('limits.newTab'))}</span></a>${note ? ` (${escapeHTML(note)})` : ''}`;

  function renderEmergency() {
    const data = t('limits.emergency');
    const country = emergencySelect.value;
    const options = [{ id: '', name: data.choose }, ...data.countries];
    emergencySelect.innerHTML = options.map(({ id, name }) =>
      `<option value="${id}"${id === country ? ' selected' : ''}>${escapeHTML(name)}</option>`).join('');
    renderContacts();
  }

  function renderContacts() {
    const country = emergencySelect.value;
    if (!country) {
      results.replaceChildren();
      return;
    }
    const data = t('limits.emergency');
    const life = data.life.numbers[country];
    const sites = t('limits.sites').links.filter(link => link.countries.includes(country));
    const lifeText = ['be', 'fr', 'lu', 'eu'].includes(country) ? data.eu : '';
    const poison = data.poison.by[country];
    const danger = poison && data.poison.danger.replace('{n}', life.map(l => l.n).join(` ${data.or} `));
    function card(key, { text, numbers = [], links = [] }, warning) {
      const [primary, ...others] = numbers;
      const more = others.length || links.length;
      const context = text ? `<p>${escapeHTML(text)}</p>` : '';
      // Keep territorial restrictions next to, and before, the regional number.
      const regional = (country === 'ch' && key === 'doctor') || (country === 'fr' && key === 'poison');
      return `<li class="emergency-row" data-situation="${key}">
        <h3>${escapeHTML(data[key].title)}</h3>
        ${regional ? context : ''}
        ${primary ? callLink(primary) : ''}
        ${regional ? '' : context}
        ${warning ? `<p class="emergency-danger">${escapeHTML(warning)}</p>` : ''}
        ${more ? `<details><summary>${escapeHTML(data.more)}</summary>
          ${others.map(number => `<div class="emergency-call">${escapeHTML(data.or)} ${callLink(number)}</div>`).join('')}
          ${links.map(link => `<p class="emergency-links">${extLink(link)}</p>`).join('')}
        </details>` : ''}
      </li>`;
    }
    results.innerHTML = `<ul class="emergency-rows" role="list">
      ${card('life', { numbers: life, text: life ? lifeText : data.local, links: sites })}
      ${card('doctor', data.doctor.by[country] || { text: data.doctor.other })}
      ${card('poison', poison || { text: data.local }, danger)}
    </ul><p class="emergency-note">${escapeHTML(t('limits.urgentNote'))}</p>`;
  }
  emergencySelect.addEventListener('change', renderContacts);

  function render() {
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    document.querySelector('meta[name=description]').content = t('meta.description');
    document.getElementById('curve-link').href = `index.html`;
    document.getElementById('footer-curve-link').href = `index.html`;
    document.getElementById('legal-link').href = lang === 'fr' ? 'mentions-legales.html' : 'legal-notice.html';
    document.getElementById('privacy-link').href = privacyPage();
    const navCtaLink = document.getElementById('nav-cta');
    navCtaLink.classList.toggle('joined', joined);
    navCtaLink.querySelector('span').dataset.t = joined ? 'nav.joined' : 'nav.cta';
    navCtaLink.querySelector('use').setAttribute('href', joined ? '#i-check' : '#i-arrow');
    navCtaLink.title = joined ? t('nav.joined') : '';
    button.dataset.t = button.disabled ? 'beta.sending' : 'beta.submit';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll('[data-th]').forEach(el => { el.innerHTML = withMail(t(el.dataset.th)); });
    document.querySelectorAll('[data-placeholder]').forEach(el => { el.placeholder = t(el.dataset.placeholder); });
    document.querySelectorAll('[data-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.aria)); });
    document.querySelectorAll('[data-alt]').forEach(el => { el.alt = t(el.dataset.alt); });
    document.querySelectorAll('[data-list]').forEach(el => {
      const itemIcon = el.dataset.icons ? el.dataset.icons.split(',') : null;
      const mobileCheck = el.dataset.list === 'beta.facts' ? icon('i-check') : '';
      el.innerHTML = t(el.dataset.list)
        .map((item, i) => `<li>${itemIcon ? icon(itemIcon[i]) : ''}${mobileCheck}<span>${escapeHTML(item)}</span></li>`).join('');
    });
    renderEmergency();

    const groups = t('faq.groups');
    const openQuestions = [...faq.children].map(panel => [...panel.children].map(detail => detail.open));
    faqTopics.innerHTML = groups.map((group, index) => `
      <button type="button" aria-controls="faq-topic-${index}" aria-pressed="${index === faqTopic}">
        ${escapeHTML(group.title)}
      </button>`).join('');
    faq.innerHTML = groups.map((group, index) => `
      <div class="faq" id="faq-topic-${index}" ${index === faqTopic ? '' : 'hidden'}>${group.items.map((item, question) => `
        <details ${(openQuestions[index]?.[question] ?? (index === 0 && question === 0)) ? 'open' : ''}>
          <summary>${escapeHTML(item.q)}</summary>
          <p>${withMail(escapeHTML(item.a.join('\n')))}</p>
        </details>`).join('')}
      </div>`).join('');

    if (submittedEmail) {
      document.getElementById('done-text').innerHTML =
        escapeHTML(t('beta.done')).replace('{email}', () => `<strong>${escapeHTML(submittedEmail)}</strong>`);
    }
    // Re-translate any error already shown
    for (const check of checks) {
      if (check.input.getAttribute('aria-invalid') === 'true') {
        document.getElementById(check.error).textContent = check.message(check.input);
      }
    }
    document.getElementById('lang').value = lang;
    window.dispatchEvent(new Event('trajectify:lang'));
  }

  faqTopics.addEventListener('click', event => {
    const buttons = [...faqTopics.querySelectorAll('button')];
    const next = buttons.indexOf(event.target.closest('button'));
    if (next < 0 || next === faqTopic) return;
    faqTopic = next;
    buttons.forEach((button, index) => {
      const selected = index === faqTopic;
      button.setAttribute('aria-pressed', String(selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    });
  });

  function setLanguage(next, remember) {
    lang = next;
    if (remember) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage unavailable */ }
      try { sessionStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage unavailable */ }
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next);
        history.replaceState(history.state, '', url);
      }
    }
    render();
  }

  // ---- Form
  const form = document.getElementById('signup-form');
  const done = document.getElementById('signup-done');
  const formError = document.getElementById('form-error');
  const button = form.querySelector('button[type=submit]');

  const checks = [
    { input: form.email, error: 'email-error',
      message: i => t(i.validity.valueMissing ? 'beta.errors.emailMissing' : 'beta.errors.emailInvalid') },
    { input: form.device, error: 'device-error', message: () => t('beta.errors.device') },
    { input: form.consent, error: 'consent-error', message: () => t('beta.errors.consent') },
  ];

  function validate() {
    let firstInvalid = null;
    for (const { input, error, message } of checks) {
      const valid = input.checkValidity();
      input.setAttribute('aria-invalid', String(!valid));
      document.getElementById(error).textContent = valid ? '' : message(input);
      if (!valid && !firstInvalid) firstInvalid = input;
    }
    firstInvalid?.focus();
    return !firstInvalid;
  }

  for (const { input } of checks) {
    input.addEventListener('change', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
  }

  function showDone(email) {
    submittedEmail = email;
    joined = true;
    try { localStorage.setItem(JOINED_KEY, '1'); } catch (e) { /* storage unavailable */ }
    render();
    form.hidden = true;
    done.hidden = false;
    done.focus();
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    formError.textContent = '';
    if (!validate()) return;

    const email = form.email.value.trim();
    if (form.website.value) { showDone(email); return; }   // honeypot: bots fill the hidden field

    // The device box is required, so it is not sent. The sheet records when the address is confirmed.
    const payload = {
      email,
      firstName: form.firstName.value.trim(),
      lang,
      news: form.news.checked,
      consentVersion: CONSENT_VERSION,
    };
    button.disabled = true;
    button.textContent = t('beta.sending');
    form.setAttribute('aria-busy', 'true');
    const sending = new Promise(resolve => setTimeout(resolve, 1000));

    try {
      if (!SIGNUP_URL) throw new Error('No sign-up address in assets/config.js');
      // Sent as plain text so the browser makes a simple request that Google accepts from another site
      const res = await fetch(SIGNUP_URL, { method: 'POST', body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok !== true) throw new Error(json.error || res.status);
      await sending; // Keep the sending state for at least one second, and only confirm a successful response.
      showDone(email);
    } catch (err) {
      console.error('Sign-up failed:', err);
      formError.innerHTML = withMail(escapeHTML(t('beta.errors.send')));
    } finally {
      form.removeAttribute('aria-busy');
      button.disabled = false;
      button.textContent = t('beta.submit');
    }
  });

  const hero = document.querySelector('.hero');
  if (['3d', '3d+video'].includes(hero.dataset.hero)) {
    const molecule = document.getElementById('molecule');
    const mount = () => import('./molecule.js').then(({ mountMolecule }) => {
      mountMolecule(molecule);
      document.getElementById('molecule-credit').hidden = !molecule.querySelector('canvas');
    }).catch(() => { /* Keep the CSS background if the optional 3D illustration cannot load. */ });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        mount();
      }, { rootMargin: '200px 0px' });
      observer.observe(molecule);
    } else {
      mount();
    }
  }
  // The demo clock drives the app screens rebuilt in code (assets/demo.js), the timeline,
  // the counter and the callouts. Times are in seconds on the 42 s loop.
  const phone = hero.querySelector('.iphone');
  const screen = phone.querySelector('.iphone-screen');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const steps = [...hero.querySelectorAll('.hero-steps button')];
  const preview = document.querySelector('.phone-preview img');
  function syncPreview() {
    const appearance = document.documentElement.dataset.theme === 'dark' ? 'sombre' : 'clair';
    preview.src = `assets/iphone/fr-${appearance}-pdf-804.webp`;
  }
  syncPreview();
  window.addEventListener('trajectify:theme', syncPreview);

  const demo = window.TrajectifyDemo.create(screen, { lang, onFrame: syncFrame });
  const { starts, finals, duration } = demo;
  const timeline = hero.querySelector('.hero-steps');
  const layer = hero.querySelector('.hero-pops');
  const popups = steps.map((_, i) => {
    const popup = document.createElement('button');
    popup.type = 'button';
    popup.className = 'pop';
    popup.setAttribute('aria-expanded', 'true');
    popup.innerHTML = `
      <span class="leader" aria-hidden="true"></span>
      <span class="pop-card"><span class="pop-body">
        <span class="message">
          <strong data-t="hero.notices.${i}.title"></strong>
          <span data-t="hero.notices.${i}.detail"></span>
        </span>
      </span></span>`;
    popup.addEventListener('click', () => {
      popup.setAttribute('aria-expanded', String(popup.getAttribute('aria-expanded') !== 'true'));
    });
    layer.append(popup);
    return popup;
  });

  let clock = 0;
  let active = -1;
  const details = popups.map(popup => popup.querySelector('.message > span'));
  function syncFrame({ t: time, active: next, step, phase }) {
    clock = time;
    popups.forEach((popup, i) => {
      const on = i === step;
      popup.classList.toggle('visible', on);
      if (popup.inert !== !on) popup.inert = !on;
      details[i].classList.toggle('waiting', on && phase < 2);
      if (!on && popup.getAttribute('aria-expanded') === 'false') popup.setAttribute('aria-expanded', 'true');
    });
    if (active !== next) {
      active = next;
      hero.style.setProperty('--step', next);
      hero.dataset.step = next + 1;
      steps.forEach((step, index) => {
        if (index === next) step.setAttribute('aria-current', 'step');
        else step.removeAttribute('aria-current');
        step.classList.toggle('past', index < next);
      });
    }
    const end = starts[next + 1] ?? duration;
    steps[next].style.setProperty('--progress', (time - starts[next]) / (end - starts[next]));
  }

  // One frame for playback and tilt. Anchor elapsed time on the first frame after
  // a seek or resume, so a long frame advances fully but a suspension costs nothing.
  let wantsPlay = !reduced.matches;
  let inView = false;
  let running = false;
  let frame = null;
  let origin = null;
  let position = 0;
  let tiltLast = null;
  function schedule() {
    const needed = !document.hidden && (running || tiltLast !== null);
    if (needed && frame === null) frame = requestAnimationFrame(tick);
    if (!needed && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }
  function tick(now) {
    frame = null;
    if (document.hidden) return;
    if (running) {
      if (origin === null) {
        origin = now;
        position = clock * 1000;
      }
      demo.render(((position + (now - origin)) % (duration * 1000)) / 1000);
    }
    if (tiltLast !== null) tiltTick(now);
    schedule();
  }
  function seek(time) {
    origin = null;
    demo.render(time);
  }
  // The phone itself is the pause control (click, tap, Enter or Space).
  function labelPhone() {
    const key = wantsPlay ? 'hero.pause' : 'hero.play';
    phone.dataset.aria = key;
    phone.setAttribute('aria-label', t(key));
  }
  function updatePlayback() {
    const play = wantsPlay && inView && !document.hidden;
    if (play !== running) {
      running = play;
      origin = null;
    }
    schedule();
    labelPhone();
  }
  function togglePlayback() {
    wantsPlay = !wantsPlay;
    updatePlayback();
  }
  const visibleParts = new Set();
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .5) visibleParts.add(entry.target);
      else visibleParts.delete(entry.target);
    }
    inView = visibleParts.size > 0;
    updatePlayback();
  }, { threshold: [0, 0.5] });
  visibility.observe(phone);
  visibility.observe(timeline);
  document.addEventListener('visibilitychange', updatePlayback);

  function chooseStep(i) {
    seek(wantsPlay ? starts[i] : finals[i]);
  }
  steps.forEach((step, i) => step.addEventListener('click', () => chooseStep(i)));
  let drag;
  let dragged = false;
  phone.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x: event.clientX, y: event.clientY };
    dragged = false;
    phone.setPointerCapture(event.pointerId);
  });
  phone.addEventListener('pointercancel', () => { drag = null; });
  phone.addEventListener('pointerup', event => {
    if (!drag || !event.isPrimary) return;
    dragged = Math.hypot(event.clientX - drag.x, event.clientY - drag.y) >= 30;
    drag = null;
    if (dragged) chooseStep((active + 1) % steps.length);
  });
  phone.addEventListener('click', event => {
    if (!dragged || event.detail === 0) togglePlayback();
    dragged = false;
  });

  // Tilt: the phone (frame and screen, not the callouts) turns slightly towards the mouse, or with the
  // device's orientation on a phone. Only transform and opacity change, on requestAnimationFrame.
  // Nothing is sent or stored; without permission or sensor, the phone simply stays flat.
  const TILT_MAX = 7;
  const glare = document.createElement('span');
  glare.className = 'iphone-glare';
  screen.append(glare);
  const goal = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  function paintTilt() {
    const resting = !tilt.x && !tilt.y;
    phone.style.transform = resting ? '' : `perspective(1200px) rotateX(${(-tilt.y * TILT_MAX).toFixed(3)}deg) rotateY(${(tilt.x * TILT_MAX).toFixed(3)}deg)`;
    const strength = Math.min(1, Math.hypot(tilt.x, tilt.y));
    glare.style.transform = `translate(${(tilt.x * 22).toFixed(2)}%,${(tilt.y * 14).toFixed(2)}%)`;
    glare.style.opacity = strength.toFixed(3);
  }
  function tiltTick(now) {
    const k = 1 - Math.exp(-Math.min(Math.max(0, now - tiltLast) / 1000, .05) * 7);
    tiltLast = now;
    tilt.x += (goal.x - tilt.x) * k;
    tilt.y += (goal.y - tilt.y) * k;
    if (Math.abs(goal.x - tilt.x) + Math.abs(goal.y - tilt.y) < .002) {
      tilt.x = goal.x;
      tilt.y = goal.y;
      tiltLast = null;
    }
    paintTilt();
  }
  function aim(x, y) {
    if (reduced.matches) {
      goal.x = goal.y = tilt.x = tilt.y = 0;
      tiltLast = null;
      schedule();
      paintTilt();
      return;
    }
    goal.x = Math.max(-1, Math.min(1, x));
    goal.y = Math.max(-1, Math.min(1, y));
    if (tiltLast === null) {
      tiltLast = performance.now();
      schedule();
    }
  }
  // Mouse (and pen): the phone faces the pointer while it is over the hero.
  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const box = phone.getBoundingClientRect();
    aim((event.clientX - box.left - box.width / 2) / 520, (event.clientY - box.top - box.height / 2) / 420);
  });
  hero.addEventListener('pointerleave', () => aim(0, 0));
  // Device orientation: beta/gamma relative to how the phone is held, smoothed and bounded. iOS asks
  // for permission, and only after a tap on the phone; a refusal or a missing sensor changes nothing.
  const base = { x: null, y: null, at: 0 };
  function onOrientation(event) {
    if (reduced.matches || event.beta == null || event.gamma == null) return;
    const turn = ((window.screen.orientation && window.screen.orientation.angle) || 0) % 360;
    const [x, y] = turn === 90 ? [event.beta, -event.gamma] : turn === 270 ? [-event.beta, event.gamma]
      : turn === 180 ? [-event.gamma, -event.beta] : [event.gamma, event.beta];
    const now = performance.now();
    if (base.x == null) Object.assign(base, { x, y });
    const drift = 1 - Math.exp(-(now - base.at) / 4000);
    base.at = now;
    base.x += (x - base.x) * drift;
    base.y += (y - base.y) * drift;
    aim((x - base.x) / 25, (y - base.y) / 25);
  }
  let orientationAsked = false;
  function listenOrientation() {
    window.addEventListener('deviceorientation', onOrientation);
  }
  function askOrientation() {
    if (orientationAsked || reduced.matches || typeof DeviceOrientationEvent === 'undefined') return;
    if (typeof DeviceOrientationEvent.requestPermission !== 'function') return;
    orientationAsked = true;
    try {
      DeviceOrientationEvent.requestPermission()
        .then(answer => { if (answer === 'granted') listenOrientation(); })
        .catch(() => { /* No permission: the phone stays flat. */ });
    } catch { /* Not callable here: same. */ }
  }
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function'
    && matchMedia('(pointer: coarse)').matches) listenOrientation();
  phone.addEventListener('click', askOrientation);

  reduced.addEventListener('change', () => {
    wantsPlay = !reduced.matches;
    updatePlayback();
    if (reduced.matches) {
      seek(finals[Math.max(active, 0)]);
      aim(0, 0);
    }
  });
  seek(reduced.matches ? finals[2] : 0);
  window.addEventListener('trajectify:lang', () => demo.setLang(lang));

  document.getElementById('lang').addEventListener('change', e => setLanguage(e.target.value, true));
  document.querySelectorAll('[data-lang]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setLanguage(link.dataset.lang, true);
  }));
  setLanguage(detectLanguage(), false);
  form.hidden = false;
  if (new URLSearchParams(location.search).get('transition') === 'beta') {
    document.body.classList.add('beta-arrival');
  }
})();
