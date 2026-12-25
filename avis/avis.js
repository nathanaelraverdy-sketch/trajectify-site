// Added to the site by build.mjs, as long as FEEDBACK is on.
// "Your experience" (Violeta, 2026-12-25): one question and an optional comment, for the readers who ask for it on the conclusion; nothing opens
// by itself. The reader shares or copies the text. With the test link (?test) only, an open question comes before the last question, and the
// goodbye offers to share what has not been shared yet. The answers live in this page's memory: nothing is sent, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc } = window.TRJ_SCENE;
  const STRINGS = {
    fr: {
      title: 'Votre expérience',
      useful: 'Cette expérience vous a\u2011t\u2011elle été utile\u00a0?',
      choices: ['Très utile', 'Plutôt utile', 'Peu utile', 'Pas du tout utile'],
      add: 'Ajouter un commentaire', optional: 'Facultatif', comment: 'Que pourrions-nous améliorer\u00a0?',
      hint: 'N’écrivez aucune information personnelle ou médicale.',
      auto: 'Aucune réponse n’est transmise automatiquement.', later: 'Plus tard', close: 'Fermer', thanks: 'Merci pour votre avis',
      kept: 'Qu’avez-vous retenu de cette expérience\u00a0?',
      note: 'Le site n’envoie pas votre réponse. À la fin, vous pourrez la transmettre vous-même.',
      invite: 'Donner mon avis', next: 'Continuer', stop: 'Passer sans répondre',
      thankYou: 'Merci pour votre participation\u00a0!',
      toShare: 'Partagez\u2011les par message ou par e\u2011mail, avec la personne qui vous a envoyé le lien.',
      toCopy: 'Copiez vos réponses, puis collez\u2011les dans un message ou un e\u2011mail à la personne qui vous a envoyé le lien.',
      share: 'Partager mon avis', copyOne: 'Copier mon avis', shareAll: 'Partager mes réponses', copy: 'Copier mes réponses',
      learned: 'Partie facultative («\u00a0Aller plus loin\u00a0») ouverte avant de donner votre avis', yes: 'oui', unread: 'oui, aucune rubrique lue', no: 'non',
      includes: 'Le texte indique aussi la version du site et du test, et les rubriques facultatives ouvertes avant de donner votre avis.',
      view: 'Voir mes réponses', skip: 'Terminer sans partager',
      copied: 'Réponses copiées.', paste: 'Collez-les maintenant dans un message ou un e-mail à la personne qui vous a envoyé le lien.',
      shared: 'Vérifiez que votre avis est bien parti dans l’application que vous avez choisie.',
      select: 'La copie n’a pas fonctionné\u00a0: le texte est sélectionné, copiez-le à la main.',
      none: '(pas de réponse)',
      version: 'aperçu privé, version 5.9 en préparation', test: 'lien de test', curve: 'dessin', number: 'chiffre',
    },
    en: {
      title: 'Your experience',
      useful: 'Was this experience useful to\u00a0you?',
      choices: ['Very useful', 'Fairly useful', 'Not very useful', 'Not useful at all'],
      add: 'Add a comment', optional: 'Optional', comment: 'What could we\u00a0improve?',
      hint: 'Do not write any personal or medical information.',
      auto: 'No answer is sent automatically.', later: 'Later', close: 'Close', thanks: 'Thank you for your feedback',
      kept: 'What did you take away from this\u00a0experience?',
      note: 'The site does not send your answer. At the end, you can pass it on yourself.',
      invite: 'Give my feedback', next: 'Continue', stop: 'Skip without answering',
      thankYou: 'Thank you for taking\u00a0part!',
      toShare: 'Share them by message or email with the person who sent you the link.',
      toCopy: 'Copy your responses, then paste them into a message or email to the person who sent you the link.',
      share: 'Share my feedback', copyOne: 'Copy my feedback', shareAll: 'Share my responses', copy: 'Copy my responses',
      learned: 'Optional part (“Go further”) opened before giving feedback', yes: 'yes', unread: 'yes, no topic read', no: 'no',
      includes: 'The text also gives the version of the site and of the test, and the optional topics opened before giving feedback.',
      view: 'Review my responses', skip: 'Finish without sharing',
      copied: 'Responses copied.', paste: 'Now paste them into a message or email to the person who sent you the link.',
      shared: 'Please check that your feedback was sent in the app you chose.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'private preview, version 5.9 in preparation', test: 'test link', curve: 'drawing', number: 'number',
    },
  };
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const answers = { kept: '', useful: null, comment: '' };
  const testing = window.TRJ_SCENE.testing;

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
    return new Promise(ok => dlg.addEventListener('close', () => { dlg.remove(); ok(); }));
  }
  // A free text, kept as it is written; the field grows with it, borders included
  const field = name => `<textarea id="avis-${name}" rows="1" maxlength="1000" autocomplete="off" aria-labelledby="avis-${name}-label" aria-describedby="avis-hint"></textarea>`;
  function follow(dlg, name, changed) {
    const area = dlg.querySelector(`#avis-${name}`);
    area.value = answers[name];
    const fit = () => {
      area.style.height = 'auto';
      if (area.scrollHeight) area.style.height = `${area.scrollHeight + 2}px`;
    };
    area.addEventListener('input', () => {
      answers[name] = area.value;
      fit();
      changed();
    });
    new ResizeObserver(([{ contentRect: { width } }]) => { if (width !== area.seen) { area.seen = width; fit(); } }).observe(area);   // once it is shown, with what was written before
    return area;
  }

  // With the test link, before the last question, which would influence the answer. False for "Back" and Escape
  async function kept() {
    if (document.querySelector('dialog.quiz')) return false;
    const S = STRINGS[language()];
    let done = false;
    await sheet(`<h2 id="avis-title" tabindex="-1"><span id="avis-kept-label">${esc(S.kept)}</span></h2>
      <p class="avis-hint" id="avis-hint">${esc(S.hint)}</p>
      ${field('kept')}
      <p class="avis-note">${esc(S.note)}</p>
      <button type="button" class="act main close avis-next">${esc(S.next)}</button>
      <button type="button" class="send-link close avis-stop">${esc(S.stop)}</button>`, dlg => {
      const stop = dlg.querySelector('.avis-stop'), write = () => { stop.hidden = !!answers.kept.trim(); };
      follow(dlg, 'kept', write);
      write();
      dlg.addEventListener('click', event => { if (event.target.closest('.close')) done = true; }, true);
    });
    if (answers.kept.trim()) state = 'ask';
    return done;
  }

  // "Your experience", from the conclusion: one question, a comment if one wishes, and the text goes to the app that the reader chooses
  async function opinion() {
    if (document.querySelector('dialog.quiz')) return;
    const S = STRINGS[language()], native = !!navigator.share;
    await sheet(`<div class="avis-head"><h2 id="avis-title" tabindex="-1">${esc(S.title)}</h2>
        <button type="button" class="close avis-x" aria-label="${esc(S.close)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>
      <p class="avis-label" id="avis-useful">${esc(S.useful)}</p>
      <div class="choices" role="group" aria-labelledby="avis-useful">${S.choices.map(c => `<button type="button" class="choice" aria-pressed="false">${esc(c)}<i aria-hidden="true"></i></button>`).join('')}</div>
      <button type="button" class="avis-add" aria-expanded="false">${PLUS}${esc(S.add)}<span>${esc(S.optional)}</span></button>
      <div class="avis-comment" hidden><p class="avis-label" id="avis-comment-label">${esc(S.comment)}</p>
        ${field('comment')}<p class="avis-hint" id="avis-hint">${esc(S.hint)}</p></div>
      <button type="button" class="act main avis-share">${native ? SHARE : ''}${esc(native ? S.share : S.copyOne)}</button>
      <p class="avis-note">${esc(S.auto)}</p>
      <button type="button" class="send-link close avis-stop">${esc(S.later)}</button>`, dlg => {
      const share = dlg.querySelector('.avis-share'), add = dlg.querySelector('.avis-add'), part = dlg.querySelector('.avis-comment');
      const choices = [...dlg.querySelectorAll('.choice')];
      const write = () => {
        choices.forEach((c, i) => c.setAttribute('aria-pressed', String(i === answers.useful)));
        share.disabled = answers.useful === null && !answers.comment.trim();
      };
      const area = follow(dlg, 'comment', () => { state = 'ask'; write(); });
      const open = () => { part.hidden = false; add.hidden = true; add.setAttribute('aria-expanded', 'true'); };
      if (answers.comment) open();
      add.addEventListener('click', () => { open(); area.focus(); part.scrollIntoView({ block: 'nearest' }); });
      choices.forEach((choice, i) => choice.addEventListener('click', () => { answers.useful = i; state = 'ask'; write(); }));
      write();
      share.addEventListener('click', async () => {
        if (busy) return;
        busy = true;
        const text = summary(), body = dlg.querySelector('.sheet-body');
        const way = await deliver(text);
        busy = false;
        if (!way || !dlg.open) return;   // the reader closed the list of apps: the sheet stays as it was
        state = way;
        body.innerHTML = `<div class="grabber"></div><h2 id="avis-title" tabindex="-1">${esc(S.thanks)}</h2>
          <p class="avis-done" role="status">${way === 'copied' ? `<strong>${esc(S.copied)}</strong> ${esc(S.paste)}` : esc(way === 'shared' ? S.shared : S.select)}</p>
          ${way === 'failed' ? `<div class="send-text"><pre tabindex="0">${esc(text)}</pre></div>` : ''}
          <button type="button" class="act main close">${esc(S.close)}</button>`;
        dlg.querySelector('h2').focus();
        if (way === 'failed') getSelection().selectAllChildren(dlg.querySelector('pre'));
      });
    });
  }

  // Which optional subjects were opened before answering, which changes how the answers read, and everything the reader answered, and nothing else, with the name of this version to sort the answers
  function summary() {
    const lang = language(), S = STRINGS[lang], final = window.TRJ_QUIZ.final(lang), read = window.TRJ_RETENIR.learned(lang);
    const page = document.getElementById('number') ? S.number : S.curve;
    const parts = [
      ...(testing ? [`${S.kept}\n${answers.kept.trim() || S.none}`, `${final.question}\n${final.answer ?? S.none}`] : []),
      `${S.useful}\n${S.choices[answers.useful] ?? S.none}`,
      `${S.comment}\n${answers.comment.trim() || S.none}`,
    ];
    return [
      `Trajectify, ${S.version} (${[page, ...(testing ? [S.test] : [])].join(', ')})`,
      ...parts.map((part, i) => `${i + 1}. ${part}`),
      `${S.learned}${lang === 'fr' ? '\u00a0' : ''}: ${read ? (read.length ? `${S.yes} (${read.join(', ')})` : S.unread) : S.no}`,
    ].join('\n\n');
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return 'copied'; } catch (e) { /* refused here: the older way, from a field that is not seen */ }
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
  // By the reader's own action: 'shared', 'copied', 'failed', or nothing when the list of apps was closed
  async function deliver(text) {
    if (!navigator.share) return copy(text);
    try { await navigator.share({ text }); return 'shared'; } catch (e) { return e.name === 'AbortError' ? undefined : copy(text); }
  }

  // The last question belongs to the path: its answer is in the text to share only with the test link, and the question says so
  const given = () => answers.useful !== null || !!answers.comment.trim();
  const nothing = () => !answers.kept.trim() && !answers.comment.trim() && answers.useful === null && (!testing || window.TRJ_QUIZ.final('fr').answer === undefined);

  // With the test link, the goodbye has two faces: `asking`, with one's own answers to share, then the plain goodbye, which is all there is for
  // everybody else. `state`: 'ask' or 'failed' (the text is shown), then 'copied', 'shared' or 'skipped'
  const SHARE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  const PLUS = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>';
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
    if (!testing || !link || nothing() || (state !== 'ask' && state !== 'failed')) return;
    event.preventDefault();
    window.TRJ_SCENE.visit('bye');
  });
  function write() {
    const S = STRINGS[language()], native = !!navigator.share, asking = state === 'ask' || state === 'failed', none = !testing || nothing();
    const open = state === 'failed' || sending.querySelector('details')?.open;
    title.textContent = S.thankYou;
    screen.classList.toggle('asking', asking && !none);
    sending.innerHTML = none ? '' : asking ? `<button type="button" class="act main">${native ? SHARE : ''}${esc(native ? S.shareAll : S.copy)}</button>
      ${state === 'failed' ? `<p class="send-how" role="status" tabindex="-1">${esc(S.select)}</p>`
        : `<p class="send-how"><strong>${esc(S.auto)}</strong> ${esc(native ? S.toShare : S.toCopy)}</p>`}
      ${canceled ? `<button type="button" class="send-link send-copy">${esc(S.copy)}</button>` : ''}
      <details class="send-text"${open ? ' open' : ''}><summary>${esc(S.view)}</summary><pre tabindex="0">${esc(summary())}</pre></details>
      <p class="welcome-note">${esc(S.includes)}</p>
      <button type="button" class="send-link send-skip">${esc(S.skip)}</button>`
      : `${state === 'skipped' ? '' : `<p class="send-done" role="status" tabindex="-1">${state === 'copied' ? `<strong>${esc(S.copied)}</strong> ${esc(S.paste)}` : esc(S.shared)}</p>`}`;
    again.textContent = S.shareAll;
    again.hidden = asking || none;
    screen.scrollTop = 0;
    shown = performance.now();
    if (state === 'failed' && !none) getSelection().selectAllChildren(sending.querySelector('pre'));
  }
  screen.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || busy || button.matches('.replay') || performance.now() - shown < 400) return;   // second click of a double click
    if (button.matches('.send-skip, .send-again')) {
      state = button.matches('.send-skip') ? 'skipped' : 'ask';
      write();
      return screen.querySelector('h2').focus();
    }
    busy = true;
    const way = await (button.matches('.send-copy') ? copy : deliver)(summary());
    busy = false;
    if (way) state = way; else canceled = true;   // the list of apps was closed: offer to copy too
    write();
    sending.querySelector(way ? '[role=status]' : '.act').focus();
  });
  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => { if (!screen.hidden) write(); });

  // "Start again": nothing is left of the visit before
  function reset() {
    Object.assign(answers, { kept: '', useful: null, comment: '' });
    state = 'ask';
    canceled = false;
  }

  const invite = () => STRINGS[language()].invite;
  return { kept, opinion, invite, given, reset, closing: write };
})();
