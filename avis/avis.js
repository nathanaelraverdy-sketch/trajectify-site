// Added to the site by build.mjs, as long as FEEDBACK is on.
// "Your experience": three optional questions, one at a time, for the readers who ask for them on the last screen; nothing
// opens by itself. The reader shares or copies the text, or opens WhatsApp with it. The public site and the test link (?test) are the same: only
// the first line of the text says where it comes from. The answers live in this page's memory: nothing is sent before a press, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc } = window.TRJ_SCENE;
  const STRINGS = {
    fr: {
      title: 'Votre expérience',
      intro: 'Trois petites questions pour nous aider à\u00a0progresser.',
      questions: ['Avec vos propres mots, que retenez\u2011vous de cette expérience\u00a0?',
        'Cette expérience vous a\u2011t\u2011elle aidé à comprendre pourquoi une moyenne ne représente pas nécessairement le résultat de chaque\u00a0personne\u00a0?',
        'Y a\u2011t\u2011il eu un moment où vous avez hésité, rencontré une difficulté ou trouvé quelque chose peu\u00a0clair\u00a0?'],
      choices: ['Oui, tout à fait', 'Oui, un peu', 'Pas vraiment', 'Pas du tout'],
      step: (n, all) => `Question ${n} sur ${all}`, pass: 'Passer cette question', back: 'Question précédente',
      hint: ['N’indiquez aucune information personnelle ou\u00a0médicale.', 'Vos réponses restent\u00a0facultatives.'], write: 'Votre réponse…',
      auto: 'Aucune réponse n’est transmise automatiquement.', close: 'Fermer', thanks: 'Merci pour votre avis',
      use: 'Vous choisissez à qui envoyer vos réponses. L’équipe Trajectify utilise celles qu’elle reçoit pour améliorer l’expérience et les supprime au plus tard le 31\u00a0mars\u00a02027.',
      warn: ['Vos réponses n’ont peut\u2011être pas encore été\u00a0envoyées.', 'Si vous recommencez, elles seront\u00a0effacées.', 'Si vous quittez cette page, elles seront\u00a0effacées.'],
      keep: 'Envoyer mes réponses', erase: ['Recommencer et effacer', 'Quitter et effacer'],
      whatsapp: 'Envoyer par WhatsApp', begin: 'Mes réponses Trajectify\u00a0:', meta: '«\u00a0Envoyer par WhatsApp\u00a0» transmet le texte à WhatsApp (Meta) dès que vous touchez ce\u00a0bouton.',
      opened: ['WhatsApp s’ouvre avec vos réponses.', 'Choisissez à qui les envoyer, puis envoyez le message. Si WhatsApp ne s’ouvre pas, copiez vos réponses et collez\u2011les dans un message ou un e\u2011mail.'],
      long: ['Votre texte est long\u00a0: il est copié.', 'Dans WhatsApp, choisissez à qui l’envoyer, puis collez\u2011le dans le message. Si WhatsApp ne s’ouvre pas, collez\u2011le dans un autre message ou un e\u2011mail.'],
      invite: ['Aidez\u2011nous à améliorer Trajectify.', 'Votre regard nous\u00a0intéresse.', '3\u00a0questions\u00a0· Facultatif', 'Donner mon avis'], next: 'Continuer',
      toShare: 'Partagez\u2011les par message ou par e\u2011mail, avec la personne qui vous a fait découvrir\u00a0Trajectify.',
      toCopy: 'Copiez vos réponses, puis collez\u2011les dans un message ou un e\u2011mail à la personne qui vous a fait découvrir\u00a0Trajectify.',
      share: 'Partager mes réponses', copy: 'Copier mes réponses',
      learned: 'Partie facultative («\u00a0Aller plus loin\u00a0») ouverte avant de donner votre avis', yes: 'oui', unread: 'oui, aucune rubrique lue', no: 'non',
      includes: 'Le texte indique aussi la version du site et du test, et les rubriques facultatives ouvertes avant de donner votre avis.',
      view: 'Voir mes réponses',
      copied: 'Réponses copiées.', paste: 'Collez\u2011les maintenant dans un message ou un e\u2011mail à la personne qui vous a fait découvrir\u00a0Trajectify.',
      shared: 'Vérifiez que votre avis est bien parti dans l’application que vous avez choisie.',
      select: 'La copie n’a pas fonctionné\u00a0: le texte est sélectionné, copiez-le à la main.',
      none: '(pas de réponse)',
      version: 'version 5.9.5 du 26 décembre 2026', test: 'lien de test', open: 'site public', curve: 'dessin', number: 'chiffre',
    },
    en: {
      title: 'Your experience',
      intro: 'Three short questions to help us\u00a0improve.',
      questions: ['In your own words, what do you take away from this\u00a0experience?',
        'Did this experience help you understand why an average does not necessarily represent each person’s\u00a0result?',
        'Was there a moment when you hesitated, had difficulty or found something\u00a0unclear?'],
      choices: ['Yes, completely', 'Yes, a little', 'Not really', 'Not at all'],
      step: (n, all) => `Question ${n} of ${all}`, pass: 'Skip this question', back: 'Previous question',
      hint: ['Do not give any personal or medical\u00a0information.', 'Your answers remain\u00a0optional.'], write: 'Your answer…',
      auto: 'No answer is sent automatically.', close: 'Close', thanks: 'Thank you for your feedback',
      use: 'You choose who to send your answers to. The Trajectify team uses those it receives to improve the experience and deletes them by 31\u00a0March\u00a02027 at the latest.',
      warn: ['Your answers may not have been sent\u00a0yet.', 'If you start again, they will be\u00a0erased.', 'If you leave this page, they will be\u00a0erased.'],
      keep: 'Send my answers', erase: ['Start again and erase', 'Leave and erase'],
      whatsapp: 'Send with WhatsApp', begin: 'My Trajectify responses:', meta: '“Send with WhatsApp” passes the text to WhatsApp (Meta) as soon as you press the\u00a0button.',
      opened: ['WhatsApp opens with your responses.', 'Choose who to send them to, then send the message. If WhatsApp does not open, copy your responses and paste them into a message or email.'],
      long: ['Your text is long, so it has been copied.', 'In WhatsApp, choose who to send it to, then paste it into the message. If WhatsApp does not open, paste it into another message or email.'],
      invite: ['Help us improve Trajectify.', 'We would like to know what you\u00a0think.', '3\u00a0questions\u00a0· Optional', 'Give my feedback'], next: 'Continue',
      toShare: 'Share them by message or email with the person who told you about\u00a0Trajectify.',
      toCopy: 'Copy your responses, then paste them into a message or email to the person who told you about\u00a0Trajectify.',
      share: 'Share my responses', copy: 'Copy my responses',
      learned: 'Optional part (“Go further”) opened before giving feedback', yes: 'yes', unread: 'yes, no topic read', no: 'no',
      includes: 'The text also gives the version of the site and of the test, and the optional topics opened before giving feedback.',
      view: 'Review my responses',
      copied: 'Responses copied.', paste: 'Now paste them into a message or email to the person who told you about\u00a0Trajectify.',
      shared: 'Please check that your feedback was sent in the app you chose.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'version 5.9.5 of 26 December 2026', test: 'test link', open: 'public site', curve: 'drawing', number: 'number',
    },
  };
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  // One place per question: a text, or the choice made in the second one
  const CHOICE = 1, NONE = ['', null, ''];
  let answers = [...NONE];
  const empty = i => (i === CHOICE ? answers[i] === null : !answers[i].trim());

  // A sheet like the others. Resolves when it is closed (Escape included)
  async function sheet(html, prepare) {
    const about = document.getElementById('source');   // being read: wait until it is closed
    if (about.open) await new Promise(ok => about.addEventListener('close', ok, { once: true }));
    const dlg = document.createElement('dialog');
    dlg.className = 'sheet quiz avis';
    dlg.setAttribute('aria-labelledby', 'avis-title');
    dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>${html}</div>`;
    document.body.appendChild(dlg);
    window.TRJ_SCENE.sheet(dlg);
    prepare(dlg);
    dlg.addEventListener('click', event => { if (event.target.closest('.close') && event.detail < 2) dlg.close(); });   // not the second half of a double click on the screen before
    dlg.showModal();
    dlg.querySelector('h2').focus();
    const leave = overKeyboard(dlg);
    return new Promise(ok => dlg.addEventListener('close', () => { leave(); dlg.remove(); ok(); }));
  }
  // The keyboard of a phone covers the bottom of the page without resizing it: the sheet then sits on top of it, as tall as what is left
  function overKeyboard(dlg) {
    const seen = window.visualViewport;
    if (!seen) return () => {};
    const place = () => {
      const open = seen.scale < 1.05 && innerHeight - seen.height > 120 && dlg.contains(document.activeElement) && document.activeElement.matches('textarea');
      const body = dlg.querySelector('.sheet-body');
      dlg.style.marginBottom = open ? `${Math.max(0, innerHeight - seen.height - seen.offsetTop)}px` : '';
      dlg.style.maxHeight = body.style.maxHeight = open ? `${seen.height}px` : '';
      return open;
    };
    const fit = () => { if (place()) document.activeElement.scrollIntoView({ block: 'nearest' }); };
    seen.addEventListener('resize', fit);
    seen.addEventListener('scroll', place);
    return () => { seen.removeEventListener('resize', fit); seen.removeEventListener('scroll', place); };
  }
  // A free text, kept as it is written; the field grows with it, borders included
  const field = label => `<textarea id="avis-text" rows="1" maxlength="1000" autocomplete="off" aria-labelledby="${label}" aria-describedby="avis-hint" placeholder="${esc(STRINGS[language()].write)}"></textarea>`;
  function follow(area, i, changed) {
    area.value = answers[i];
    const fit = () => {
      area.style.height = 'auto';
      if (area.scrollHeight) area.style.height = `${area.scrollHeight + 2}px`;
    };
    area.addEventListener('input', () => {
      answers[i] = area.value;
      fit();
      changed();
    });
    new ResizeObserver(([{ contentRect: { width } }]) => { if (width !== area.seen) { area.seen = width; fit(); } }).observe(area);   // once it is shown, with what was written before
  }

  // "Your experience", from the last screen: three questions, one at a time, each can be skipped, then the text goes to the app that the reader chooses.
  // It opens on the first question without an answer. `leaving`: opened by a press that would erase the answers, { restart } or { leave }:
  // it says so first, and the reader sends them or goes on
  async function opinion(leaving) {
    if (document.querySelector('dialog.quiz')) return;
    const S = STRINGS[language()], native = !!navigator.share, { questions } = S, last = questions.length - 1, WARN = -1;
    await sheet(`<div class="avis-head"><h2 id="avis-title" tabindex="-1">${esc(S.title)}</h2>
        <button type="button" class="close avis-x" aria-label="${esc(S.close)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>
      <div class="avis-step"></div>`, dlg => {
      const part = dlg.querySelector('.avis-step');
      const first = questions.findIndex((_, i) => empty(i));
      let step = leaving ? WARN : first < 0 ? last : first;
      const show = () => {
        if (step === WARN) {
          part.innerHTML = `<p class="avis-label" id="avis-question" tabindex="-1">${esc(S.warn[0])}</p><p class="avis-done">${esc(S.warn[leaving.restart ? 1 : 2])}</p>
            <button type="button" class="act main avis-keep">${esc(S.keep)}</button><button type="button" class="act avis-erase">${esc(S.erase[leaving.restart ? 0 : 1])}</button>`;
          return;
        }
        part.innerHTML = `${step ? '' : `<p class="avis-intro">${esc(S.intro)}</p>`}<p class="avis-label" id="avis-question" tabindex="-1"><span>${esc(S.step(step + 1, last + 1))}</span> ${esc(questions[step])}</p>
          ${step === CHOICE ? `<div class="choices" role="group" aria-labelledby="avis-question">${S.choices.map(c => `<button type="button" class="choice" aria-pressed="false">${esc(c)}<i aria-hidden="true"></i></button>`).join('')}</div>` : `${field('avis-question')}<p class="avis-hint" id="avis-hint">${(step < last ? S.hint : S.hint.slice(0, 1)).map(text => `<span class="sentence">${esc(text)}</span>`).join(' ')}</p>`}
          <button type="button" class="act main ${step < last ? 'avis-next' : 'avis-share'}">${step < last ? esc(S.next) : `${native ? SHARE : ''}${esc(native ? S.share : S.copy)}`}</button>
          ${step === last ? `<button type="button" class="act avis-whatsapp">${TALK}${esc(S.whatsapp)}</button><p class="avis-note">${esc(native ? S.toShare : S.toCopy)}</p>` : ''}
          <p class="avis-note">${step === last ? `${esc(S.meta)} ${esc(S.use)} ${window.TRJ_SCENE.privacy(language())}` : esc(S.auto)}</p>
          ${step === last ? `<details class="send-text"><summary>${esc(S.view)}</summary><pre tabindex="0"></pre><p class="avis-note">${esc(S.includes)}</p></details>` : ''}
          <div class="avis-ways">${step ? `<button type="button" class="send-link avis-back">${esc(S.back)}</button>` : ''}${native && step === last ? `<button type="button" class="send-link avis-copy">${esc(S.copy)}</button>` : ''}${step < last ? `<button type="button" class="send-link avis-pass">${esc(S.pass)}</button>` : ''}</div>`;
        if (step !== CHOICE) follow(part.querySelector('textarea'), step, () => { changed(); write(); });
        write();
      };
      const write = () => {
        part.querySelectorAll('.choice').forEach((c, i) => c.setAttribute('aria-pressed', String(i === answers[CHOICE])));
        part.querySelectorAll('.act, .avis-copy').forEach(b => { b.disabled = step < last ? empty(step) : nothing(); });
        const pass = part.querySelector('.avis-pass');
        if (pass) pass.style.visibility = step === CHOICE || empty(step) ? '' : 'hidden';   // what is written is not lost by a press
        const text = part.querySelector('pre');
        if (text) text.textContent = summary();
      };
      // From one content to the next, the sheet slides to its new height
      const glide = before => {
        const grown = dlg.offsetHeight - before;
        if (grown && !matchMedia('(prefers-reduced-motion: reduce)').matches) dlg.animate([{ transform: `translateY(${grown}px)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out' });
      };
      const go = to => {
        const before = dlg.offsetHeight;
        step = to;
        show();
        part.classList.remove('avis-in');
        glide(before);
        part.classList.add('avis-in');
        dlg.querySelector('.sheet-body').scrollTop = 0;
        part.querySelector('.avis-label').focus({ preventScroll: true });
      };
      show();
      part.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (event.detail > 1) return;   // the second half of a double click must not press what has just come under it
        if (button.matches('.choice')) { answers[CHOICE] = [...part.querySelectorAll('.choice')].indexOf(button); changed(); return write(); }
        if (button.matches('.avis-keep')) return go(last);
        if (button.matches('.avis-erase')) { dlg.addEventListener('close', leaving.restart || leaving.leave, { once: true }); return dlg.close(); }
        if (button.matches('.avis-pass') && step === CHOICE && !empty(step)) { answers[CHOICE] = null; changed(); }
        if (button.matches('.avis-next, .avis-pass')) return go(step + 1);
        if (button.matches('.avis-back')) return go(step - 1);
        if (button.matches('.avis-share')) send(deliver);
        if (button.matches('.avis-copy')) send(copy);
        if (button.matches('.avis-whatsapp')) send(whatsapp);
      });
      const send = async means => {
        if (busy) return;
        busy = true;
        const text = summary(), body = dlg.querySelector('.sheet-body');
        const way = await means(text);
        busy = false;
        if (!way) return;   // the reader closed the list of apps: the other ways are still there
        state = way;
        if (!dlg.open) return;
        const [strong, said] = { copied: [S.copied, S.paste], shared: ['', S.shared], failed: ['', S.select], opened: S.opened, long: S.long }[way], before = dlg.offsetHeight;
        body.innerHTML = `<div class="grabber"></div><h2 id="avis-title" tabindex="-1">${esc(S.thanks)}</h2>
          <p class="avis-done" role="status">${strong ? `<strong>${esc(strong)}</strong> ` : ''}${esc(said)}</p>
          ${way === 'failed' ? `<div class="send-text"><pre tabindex="0">${esc(text)}</pre></div>` : ''}
          <button type="button" class="act main close">${esc(S.close)}</button>
          ${way === 'opened' || way === 'long' ? `<button type="button" class="send-link avis-copy">${esc(S.copy)}</button>` : ''}`;
        body.querySelector('.avis-copy')?.addEventListener('click', () => send(copy));
        [...body.children].slice(1).forEach(part => part.classList.add('avis-in'));
        glide(before);
        dlg.querySelector('h2').focus();
        if (way === 'failed') getSelection().selectAllChildren(dlg.querySelector('pre'));
      };
    });
  }

  // Which optional subjects were opened before answering, which changes how the answers read, and everything the reader answered, and nothing else, with the name of this version to sort the answers
  function summary() {
    const lang = language(), S = STRINGS[lang], final = window.TRJ_QUIZ.final(lang), read = window.TRJ_RETENIR.learned(lang);
    const page = document.getElementById('number') ? S.number : S.curve;
    const parts = [
      `${final.question}\n${final.answer ?? S.none}`,
      ...S.questions.map((question, i) => `${question}\n${empty(i) ? S.none : i === CHOICE ? S.choices[answers[i]] : answers[i].trim()}`),
    ];
    return [
      `Trajectify, ${S.version} (${window.TRJ_SCENE.testing ? S.test : S.open}, ${page})`,
      ...parts.map((part, i) => `${i + 1}. ${part}`),
      `${S.learned}${lang === 'fr' ? '\u00a0' : ''}: ${read ? (read.length ? `${S.yes} (${read.join(', ')})` : S.unread) : S.no}`,
    ].join('\n\n');
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return 'copied'; } catch (e) { /* refused here: the older way */ }
    return copyNow(text);
  }
  // At once, from a field that is not seen
  function copyNow(text) {
    const area = document.createElement('textarea'), from = document.activeElement;
    area.value = text;
    area.setAttribute('aria-hidden', 'true');
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    (document.querySelector('dialog[open]') || document.body).append(area);
    area.select();
    let done = false;
    try { done = document.execCommand('copy'); } catch (e) { /* the text is then shown, to be copied by hand */ }
    area.remove();
    from?.focus({ preventScroll: true });
    return done ? 'copied' : 'failed';
  }
  // WhatsApp opens in another tab or in its app, with the text already written; the reader chooses who receives it and sends it. Nothing goes to
  // WhatsApp before this press. An address has a limited length: a very long text is copied instead, to be pasted
  function whatsapp(text) {
    const to = words => `https://wa.me/?text=${encodeURIComponent(words)}`, long = to(text).length > 6000;
    if (long && copyNow(text) === 'failed') return 'failed';
    Object.assign(document.createElement('a'), { href: to(long ? `${STRINGS[language()].begin}\n` : text), target: '_blank', rel: 'noopener noreferrer' }).click();
    return long ? 'long' : 'opened';
  }
  // By the reader's own action: 'shared', 'copied', 'failed', or nothing when the list of apps was closed
  async function deliver(text) {
    if (!navigator.share) return copy(text);
    try { await navigator.share({ text }); return 'shared'; } catch (e) { return e.name === 'AbortError' ? undefined : copy(text); }
  }

  // The question of the path is in the text to share too, and it says so
  const given = () => answers.some((_, i) => !empty(i));
  const nothing = () => !given() && !window.TRJ_QUIZ.answered();

  const SHARE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  const TALK = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  // `state`: 'ask' or 'failed' (the text is shown) until the answers have left, then the way they left
  let state = 'ask', busy = false;
  // Feedback given and not yet passed on (the question of the path alone asks for nothing): "Start again" says it before it erases them. WhatsApp does not say whether the message was sent
  const unsent = () => given() && !['shared', 'copied'].includes(state);
  // A new answer: there is something to pass on again
  const changed = () => { state = 'ask'; };
  // Two links leave the page, which would erase the answers: the logo of the number version and the way to the other version.
  // As long as there are answers not yet shared, a press says so instead
  document.addEventListener('click', event => {
    const link = event.target.closest(document.getElementById('number') ? '.brand, .other-way' : '.other-way');
    if (!link || !unsent()) return;
    event.preventDefault();
    window.TRJ_SCENE.visit('end');
    opinion({ leave: () => {
      reset();
      addEventListener('pageshow', () => location.reload(), { once: true });   // the browser's own "Back" may bring this page as it was left
      location.href = link.href;
    } });
  });

  // "Start again": nothing is left of the visit before
  function reset() {
    answers = [...NONE];
    changed();
  }

  // The card of the last screen: title, sentence, what it takes, button
  const invite = () => STRINGS[language()].invite;
  return { opinion, invite, unsent, changed, given, reset };
})();
