// Added to the site by build.mjs, as long as FEEDBACK is on.
// A few optional questions, for the readers who choose to give their opinion on the goodbye screen, then a way
// to share their own answers. With the test link (?test), they come before the last question and the closing message, and start with what the reader took away. The answers live in this page's memory: nothing is sent, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc } = window.TRJ_SCENE;
  const STRINGS = {
    fr: {
      title: 'Votre avis compte.',
      intro: 'Votre expérience en quelques mots. Tout\u00a0est\u00a0facultatif.',
      kept: 'Qu’avez-vous retenu de cette expérience\u00a0?',
      hint: 'N’écrivez aucune information personnelle ou médicale.',
      useful: 'Avez-vous trouvé cette expérience utile\u00a0?',
      choices: ['Très utile', 'Plutôt utile', 'Peu utile', 'Pas du tout utile'],
      improve: 'Que pourrions-nous améliorer ?',
      why: 'Pourquoi ?',
      note: 'Le site n’envoie pas vos réponses. À la fin, vous pourrez les transmettre vous-même.',
      invite: 'Donner mon avis', next: 'Continuer', stop: 'Passer sans répondre',
      thankYou: 'Merci pour votre participation\u00a0!',
      thanks: 'Votre avis nous aide à rendre Trajectify plus simple, plus clair et plus utile pour\u00a0tous.',
      auto: 'Rien n’est envoyé automatiquement.',
      toShare: 'Partagez\u2011le par message ou par e\u2011mail, avec la personne qui vous a envoyé le lien.',
      toCopy: 'Copiez vos réponses, puis collez\u2011les dans un message ou un e\u2011mail à la personne qui vous a envoyé le lien.',
      share: 'Partager mon avis', copy: 'Copier mes réponses',
      learned: 'Partie facultative («\u00a0Aller plus loin\u00a0») ouverte avant de répondre', yes: 'oui', unread: 'oui, aucune rubrique lue', no: 'non',
      includes: 'Le texte indique aussi la version du site et du test, et les rubriques facultatives ouvertes avant de répondre.',
      view: 'Voir mes réponses', skip: 'Terminer sans partager',
      copied: 'Réponses copiées.', paste: 'Collez-les maintenant dans un message ou un e-mail à la personne qui vous a envoyé le lien.',
      shared: 'Vérifiez que votre avis est bien parti dans l’application que vous avez choisie.',
      select: 'La copie n’a pas fonctionné\u00a0: le texte est sélectionné, copiez-le à la main.',
      none: '(pas de réponse)',
      version: 'site public, version 5.8.5 du 25 décembre 2026', test: 'lien de test', curve: 'dessin', number: 'chiffre',
    },
    en: {
      title: 'Your feedback matters.',
      intro: 'Your experience in a few words. Everything\u00a0is\u00a0optional.',
      kept: 'What did you take away from this experience?',
      hint: 'Do not write any personal or medical information.',
      useful: 'Did you find this experience useful?',
      choices: ['Very useful', 'Fairly useful', 'Not very useful', 'Not useful at all'],
      improve: 'What could we improve?',
      why: 'Why?',
      note: 'The site does not send your answers. At the end, you can pass them on yourself.',
      invite: 'Give my feedback', next: 'Continue', stop: 'Skip without answering',
      thankYou: 'Thank you for taking\u00a0part!',
      thanks: 'Your feedback helps us make Trajectify simpler, clearer and more useful for\u00a0everyone.',
      auto: 'Nothing is sent automatically.',
      toShare: 'Share it by message or email with the person who sent you the link.',
      toCopy: 'Copy your responses, then paste them into a message or email to the person who sent you the link.',
      share: 'Share my feedback', copy: 'Copy my responses',
      learned: 'Optional part (“Go further”) opened before answering', yes: 'yes', unread: 'yes, no topic read', no: 'no',
      includes: 'The text also gives the version of the site and of the test, and the optional topics opened before answering.',
      view: 'Review my responses', skip: 'Finish without sharing',
      copied: 'Responses copied.', paste: 'Now paste them into a message or email to the person who sent you the link.',
      shared: 'Please check that your feedback was sent in the app you chose.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'public site, version 5.8.5 of 25 December 2026', test: 'test link', curve: 'drawing', number: 'number',
    },
  };
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const answers = { kept: '', useful: null, why: '', improve: '' };
  const testing = window.TRJ_SCENE.testing;

  // A sheet like the others. Resolves when it is closed (Escape included)
  function sheet(html, prepare) {
    const dlg = document.createElement('dialog');
    dlg.className = 'sheet quiz avis';
    dlg.setAttribute('aria-labelledby', 'avis-title');
    dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>${html}</div>`;
    document.body.appendChild(dlg);
    prepare(dlg);
    dlg.querySelector('.close').addEventListener('click', event => { if (event.detail < 2) dlg.close(); });   // not the second half of a double click on the previous sheet
    dlg.showModal();
    dlg.querySelector('h2').focus();
    return new Promise(ok => dlg.addEventListener('close', () => { dlg.remove(); ok(); }));
  }

  // The questions. Opened again, they show what was already answered
  async function feedback() {
    if (document.querySelector('dialog.quiz')) return;
    const about = document.getElementById('source');   // being read: wait until it is closed
    if (about.open) await new Promise(ok => about.addEventListener('close', ok, { once: true }));
    const S = STRINGS[language()];
    let way;   // how the sheet was closed: 'next', 'finish', or nothing for "Back" and Escape
    await sheet(`<h2 id="avis-title" tabindex="-1">${esc(S.title)}</h2>
      <p class="avis-intro">${esc(S.intro)}</p>
      <p class="avis-hint" id="avis-hint">${esc(S.hint)}</p>
      ${testing ? `<label class="avis-label" for="avis-kept">${esc(S.kept)}</label>
      <textarea id="avis-kept" rows="1" maxlength="1000" autocomplete="off" aria-describedby="avis-hint"></textarea>` : ''}
      <p class="avis-label" id="avis-useful">${esc(S.useful)}</p>
      <div class="quiz-options" role="group" aria-labelledby="avis-useful">${S.choices.map(c => `<button type="button" class="quiz-option" aria-pressed="false">${esc(c)}</button>`).join('')}</div>
      <div class="avis-why" hidden>
        <label class="avis-label" for="avis-why">${esc(S.why)}</label>
        <textarea id="avis-why" rows="1" maxlength="1000" autocomplete="off" aria-describedby="avis-hint"></textarea>
      </div>
      <label class="avis-label" for="avis-improve">${esc(S.improve)}</label>
      <textarea id="avis-improve" rows="1" maxlength="1000" autocomplete="off" aria-describedby="avis-hint"></textarea>
      <p class="avis-note">${esc(S.note)}</p>
      <button type="button" class="act main close avis-next">${esc(S.next)}</button>
      <button type="button" class="send-link avis-stop">${esc(S.stop)}</button>`, dlg => {
      // Both lead to the last question. This one is hidden once something has been answered
      dlg.querySelector('.avis-next').addEventListener('click', () => { way = 'next'; });
      const stop = dlg.querySelector('.avis-stop');
      stop.addEventListener('click', event => { if (event.detail < 2) { way = 'finish'; dlg.close(); } });
      dlg.addEventListener('input', event => {   // after the field's own listener
        stop.hidden = !nothing();
        event.target.style.height = 'auto';   // the field grows with the text, borders included
        event.target.style.height = `${event.target.scrollHeight + 2}px`;
      });
      for (const name of ['kept', 'why', 'improve']) {
        const field = dlg.querySelector(`#avis-${name}`);
        if (!field) continue;
        field.value = answers[name];
        field.addEventListener('input', () => { answers[name] = field.value; });
      }
      stop.hidden = !nothing();
      dlg.querySelectorAll('textarea').forEach(field => field.addEventListener('focus', () => field.scrollIntoView({ block: 'nearest' })));   // clear of the button, see avis.css
      const options = dlg.querySelectorAll('.quiz-option');
      const choose = i => options.forEach((o, k) => { o.classList.toggle('chosen', k === i); o.setAttribute('aria-pressed', String(k === i)); });
      if (answers.useful !== null) { choose(answers.useful); dlg.querySelector('.avis-why').hidden = false; }
      options.forEach((option, i) => option.addEventListener('click', event => {
        if (event.detail > 1 && answers.useful === null) return;
        answers.useful = i;
        stop.hidden = true;
        choose(i);
        const why = dlg.querySelector('.avis-why');
        if (why.hidden) { why.hidden = false; why.scrollIntoView({ block: 'nearest' }); }
      }));
    });
    if (!nothing()) state = 'ask';
    return way;
  }

  // Which optional subjects were opened before answering, which changes how the answers read, and everything the reader answered, and nothing else, with the name of this version to sort the answers
  function summary() {
    const lang = language(), S = STRINGS[lang], final = window.TRJ_QUIZ.final(lang), read = window.TRJ_RETENIR.learned(lang);
    const page = document.getElementById('number') ? S.number : S.curve;
    const parts = [
      ...(testing ? [`${S.kept}\n${answers.kept.trim() || S.none}`] : []),
      `${S.useful}\n${S.choices[answers.useful] ?? S.none}${answers.why.trim() ? `\n\n${S.why}\n${answers.why.trim()}` : ''}`,
      `${S.improve}\n${answers.improve.trim() || S.none}`,
      ...(testing ? [`${final.question}\n${final.answer ?? S.none}`] : []),
    ];
    return [
      `Trajectify, ${S.version} (${[page, ...(testing ? [S.test] : [])].join(', ')})`,
      ...parts.map((part, i) => `${i + 1}. ${part}`),
      `${S.learned}${lang === 'fr' ? '\u00a0' : ''}: ${read ? (read.length ? `${S.yes} (${read.join(', ')})` : S.unread) : S.no}`,
    ].join('\n\n');
  }

  async function copy(text, shown) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* refused here: the older way */ }
    getSelection().selectAllChildren(shown);
    try { return document.execCommand('copy'); } catch (e) { return false; }
  }

  // The last question belongs to the path: its answer is in the text to share only with the test link, and the question says so
  const nothing = () => !answers.kept.trim() && !answers.why.trim() && !answers.improve.trim() && answers.useful === null && (!testing || window.TRJ_QUIZ.final('fr').answer === undefined);

  // The closing screen has two faces: `asking`, with one's own answers to share, then the plain goodbye, which is all there is
  // for those who gave none. `state`: 'ask' or 'failed' (the text is selected), then 'copied', 'shared' or 'skipped'
  const SHARE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  const screen = document.getElementById('closing'), title = document.createElement('span'), sending = document.createElement('div'), again = document.createElement('button');
  again.type = 'button';
  again.className = 'send-link send-again';
  title.className = 'closing-ask';
  sending.className = 'send';
  screen.querySelector('h2').append(title);
  screen.querySelector('.closing-text').after(sending);
  screen.append(again);   // last on the goodbye, after "Play again"
  let state = 'ask', canceled = false, busy = false, shown = 0;
  // Two links leave the page, which would erase the answers: the logo of the number version and the way to the other version.
  // As long as there are answers not yet shared, they lead to the screen that offers to share them
  document.addEventListener('click', event => {
    const link = event.target.closest(document.getElementById('number') ? '.brand, .other-way' : '.other-way');
    if (!link || nothing() || (state !== 'ask' && state !== 'failed')) return;
    event.preventDefault();
    window.TRJ_SCENE.visit('bye');
  });
  function write() {
    const S = STRINGS[language()], native = !!navigator.share, asking = state === 'ask' || state === 'failed';
    const open = state === 'failed' || sending.querySelector('details')?.open;
    title.textContent = S.thankYou;
    screen.classList.toggle('asking', asking && !nothing());
    sending.innerHTML = nothing() ? (testing ? '' : `<button type="button" class="send-link send-opinion">${esc(S.invite)}</button>`) : asking ? `<p>${esc(S.thanks)}</p>
      <button type="button" class="act main">${native ? SHARE : ''}${esc(native ? S.share : S.copy)}</button>
      ${state === 'failed' ? `<p class="send-how" role="status" tabindex="-1">${esc(S.select)}</p>`
        : `<p class="send-how"><strong>${esc(S.auto)}</strong> ${esc(native ? S.toShare : S.toCopy)}</p>`}
      ${canceled ? `<button type="button" class="send-link send-copy">${esc(S.copy)}</button>` : ''}
      <details class="send-text"${open ? ' open' : ''}><summary>${esc(S.view)}</summary><pre tabindex="0">${esc(summary())}</pre></details>
      <p class="welcome-note">${esc(S.includes)}</p>
      <button type="button" class="send-link send-skip">${esc(S.skip)}</button>`
      : `${state === 'skipped' ? '' : `<p class="send-done" role="status" tabindex="-1">${state === 'copied' ? `<strong>${esc(S.copied)}</strong> ${esc(S.paste)}` : esc(S.shared)}</p>`}`;
    again.textContent = S.share;
    again.hidden = asking || nothing();
    screen.scrollTop = 0;
    shown = performance.now();
    if (state === 'failed') getSelection().selectAllChildren(sending.querySelector('pre'));
  }
  async function copyText() {
    busy = true;
    sending.querySelector('details').open = true;   // the older way needs the text on screen
    state = await copy(summary(), sending.querySelector('pre')) ? 'copied' : 'failed';
    sending.querySelector('details').open = false;
    busy = false;
    write();
    sending.querySelector('[role=status]').focus();
  }
  screen.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || busy || button.matches('.replay') || performance.now() - shown < 400) return;   // second click of a double click
    if (button.matches('.send-skip, .send-again')) {
      state = button.matches('.send-skip') ? 'skipped' : 'ask';
      write();
      screen.querySelector('h2').focus();
    } else if (button.matches('.send-opinion')) {
      await feedback();
      write();
      screen.querySelector('h2').focus();
    } else if (button.matches('.send-copy') || !navigator.share) await copyText();
    else {
      busy = true;
      try {
        await navigator.share({ text: summary() });
        state = 'shared';
        write();
        sending.querySelector('[role=status]').focus();
      } catch (e) {
        if (e.name !== 'AbortError') await copyText();   // not allowed here: copy instead
        else {
          canceled = true;   // offer to copy too
          write();
          sending.querySelector('.act').focus();
        }
      } finally { busy = false; }
    }
  });
  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => { if (!screen.hidden) write(); });

  // "Start again": nothing is left of the visit before
  function reset() {
    Object.assign(answers, { kept: '', useful: null, why: '', improve: '' });
    state = 'ask';
    canceled = false;
  }

  return { feedback, nothing, reset, closing: write };
})();
