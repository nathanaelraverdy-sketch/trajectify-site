// Added to the site by build.mjs, as long as FEEDBACK is on.
// "Your experience" (Violeta, 2026-12-25): two optional questions, one at a time and no free text, for the readers who ask for it on the
// conclusion; nothing opens by itself. The reader shares or copies the text. With the test link (?test) only, an open question comes before the last question, and the
// last screen has a button to pass on the answers. The answers live in this page's memory: nothing is sent, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc } = window.TRJ_SCENE;
  const STRINGS = {
    fr: {
      title: 'Votre expérience',
      questions: ['Cette expérience a\u2011t\u2011elle changé votre façon de comprendre les résultats d’un\u00a0traitement\u00a0?',
        'Aimeriez\u2011vous disposer de ce type de visualisation avant de commencer un\u00a0traitement\u00a0?'],
      choices: [['Beaucoup', 'Un peu', 'Pas du tout', 'Je ne sais pas'],
        ['Certainement', 'Probablement', 'Probablement pas', 'Certainement pas', 'Je ne sais pas']],
      step: (n, all) => `Question ${n} sur ${all}`, pass: 'Passer cette question', back: 'Question précédente',
      hint: 'N’écrivez aucune information personnelle ou médicale.',
      auto: 'Aucune réponse n’est transmise automatiquement.', close: 'Fermer', thanks: 'Merci pour votre avis',
      use: 'Vous choisissez à qui envoyer vos réponses. L’équipe Trajectify s’en sert pour améliorer l’expérience et les supprime au plus tard le 31\u00a0mars\u00a02027.',
      kept: 'Qu’avez-vous retenu de cette expérience\u00a0?',
      note: 'Le site n’envoie pas votre réponse. À la fin, vous pourrez la transmettre vous-même.',
      invite: 'Donner mon avis', next: 'Continuer', stop: 'Passer sans répondre',
      toShare: 'Partagez\u2011les par message ou par e\u2011mail, avec la personne qui vous a envoyé le lien.',
      toCopy: 'Copiez vos réponses, puis collez\u2011les dans un message ou un e\u2011mail à la personne qui vous a envoyé le lien.',
      share: 'Partager mon avis', copyOne: 'Copier mon avis', shareAll: 'Partager mes réponses', copy: 'Copier mes réponses',
      learned: 'Partie facultative («\u00a0Aller plus loin\u00a0») ouverte avant de donner votre avis', yes: 'oui', unread: 'oui, aucune rubrique lue', no: 'non',
      includes: 'Le texte indique aussi la version du site et du test, et les rubriques facultatives ouvertes avant de donner votre avis.',
      view: 'Voir mes réponses',
      copied: 'Réponses copiées.', paste: 'Collez-les maintenant dans un message ou un e\u2011mail à la personne qui vous a envoyé le\u00a0lien.',
      shared: 'Vérifiez que votre avis est bien parti dans l’application que vous avez choisie.',
      select: 'La copie n’a pas fonctionné\u00a0: le texte est sélectionné, copiez-le à la main.',
      none: '(pas de réponse)',
      version: 'site public, version 5.9.1 du 25 décembre 2026', test: 'lien de test', curve: 'dessin', number: 'chiffre',
    },
    en: {
      title: 'Your experience',
      questions: ['Has this experience changed the way you understand the results of a\u00a0treatment?',
        'Would you like to have this kind of visualization before starting a\u00a0treatment?'],
      choices: [['A lot', 'A little', 'Not at all', 'I don’t know'],
        ['Definitely', 'Probably', 'Probably not', 'Definitely not', 'I don’t know']],
      step: (n, all) => `Question ${n} of ${all}`, pass: 'Skip this question', back: 'Previous question',
      hint: 'Do not write any personal or medical information.',
      auto: 'No answer is sent automatically.', close: 'Close', thanks: 'Thank you for your feedback',
      use: 'You choose who to send your answers to. The Trajectify team uses them to improve the experience and deletes them by 31\u00a0March\u00a02027 at the latest.',
      kept: 'What did you take away from this\u00a0experience?',
      note: 'The site does not send your answer. At the end, you can pass it on yourself.',
      invite: 'Give my feedback', next: 'Continue', stop: 'Skip without answering',
      toShare: 'Share them by message or email with the person who sent you the link.',
      toCopy: 'Copy your responses, then paste them into a message or email to the person who sent you the link.',
      share: 'Share my feedback', copyOne: 'Copy my feedback', shareAll: 'Share my responses', copy: 'Copy my responses',
      learned: 'Optional part (“Go further”) opened before giving feedback', yes: 'yes', unread: 'yes, no topic read', no: 'no',
      includes: 'The text also gives the version of the site and of the test, and the optional topics opened before giving feedback.',
      view: 'Review my responses',
      copied: 'Responses copied.', paste: 'Now paste them into a message or email to the person who sent you the link.',
      shared: 'Please check that your feedback was sent in the app you chose.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'public site, version 5.9.1 of 25 December 2026', test: 'test link', curve: 'drawing', number: 'number',
    },
  };
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const answers = { kept: '', opinion: [null, null] };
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
    if (answers.kept.trim()) changed();
    return done;
  }

  // "Your experience", from the conclusion: two questions, one at a time, each can be skipped, then the text goes to the app that the reader chooses
  async function opinion() {
    if (document.querySelector('dialog.quiz')) return;
    const S = STRINGS[language()], native = !!navigator.share, last = S.questions.length - 1;
    await sheet(`<div class="avis-head"><h2 id="avis-title" tabindex="-1">${esc(S.title)}</h2>
        <button type="button" class="close avis-x" aria-label="${esc(S.close)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>
      <div class="avis-step"></div>`, dlg => {
      const part = dlg.querySelector('.avis-step');
      let step = testing && given() ? last : 0, canceled = false;
      const show = () => {
        part.innerHTML = `<p class="avis-label" id="avis-question" tabindex="-1"><span>${esc(S.step(step + 1, last + 1))}</span> ${esc(S.questions[step])}</p>
          <div class="choices" role="group" aria-labelledby="avis-question">${S.choices[step].map(c => `<button type="button" class="choice" aria-pressed="false">${esc(c)}<i aria-hidden="true"></i></button>`).join('')}</div>
          <button type="button" class="act main ${step < last ? 'avis-next' : 'avis-share'}">${step < last ? esc(S.next) : `${native ? SHARE : ''}${esc(testing ? label() : native ? S.share : S.copyOne)}`}</button>
          ${testing && step === last ? `<p class="avis-note">${esc(native ? S.toShare : S.toCopy)}</p>` : ''}
          <p class="avis-note">${step === last ? `${esc(S.use)} ${window.TRJ_SCENE.privacy(language())}` : esc(S.auto)}</p>
          ${canceled && step === last ? `<button type="button" class="send-link avis-copy">${esc(testing ? S.copy : S.copyOne)}</button>` : ''}
          ${testing && step === last ? `<details class="send-text"><summary>${esc(S.view)}</summary><pre tabindex="0"></pre><p class="avis-note">${esc(S.includes)}</p></details>` : ''}
          <button type="button" class="send-link ${step < last ? 'avis-pass' : 'avis-back'}">${esc(step < last ? S.pass : S.back)}</button>`;
        write();
      };
      const write = () => {
        part.querySelectorAll('.choice').forEach((c, i) => c.setAttribute('aria-pressed', String(i === answers.opinion[step])));
        part.querySelector('.act').disabled = step < last ? answers.opinion[step] === null : answers.opinion.every(a => a === null) && (!testing || nothing());
        const text = part.querySelector('pre');
        if (text) text.textContent = summary();
      };
      const go = to => {
        const before = dlg.offsetHeight;
        step = to;
        show();
        part.classList.remove('avis-in');
        const grown = dlg.offsetHeight - before;
        part.classList.add('avis-in');
        if (grown && !matchMedia('(prefers-reduced-motion: reduce)').matches) dlg.animate([{ transform: `translateY(${grown}px)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out' });   // the sheet rises to its new height
        dlg.querySelector('.sheet-body').scrollTop = 0;
        part.querySelector('.avis-label').focus({ preventScroll: true });
      };
      show();
      part.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (event.detail > 1) return;   // the second half of a double click must not press what has just come under it
        if (button.matches('.choice')) { answers.opinion[step] = [...part.querySelectorAll('.choice')].indexOf(button); changed(); return write(); }
        if (button.matches('.avis-pass') && answers.opinion[step] !== null) { answers.opinion[step] = null; changed(); }
        if (button.matches('.avis-next, .avis-pass')) return go(step + 1);
        if (button.matches('.avis-back')) return go(step - 1);
        if (button.matches('.avis-share')) send(deliver);
        if (button.matches('.avis-copy')) send(copy);
      });
      const send = async means => {
        if (busy) return;
        busy = true;
        const text = summary(), body = dlg.querySelector('.sheet-body');
        const way = await means(text);
        busy = false;
        if (!way) { canceled = true; if (dlg.open) { show(); part.querySelector('.avis-share').focus(); } return; }   // the reader closed the list of apps: offer to copy too
        state = way;
        if (!dlg.open) return;
        body.innerHTML = `<div class="grabber"></div><h2 id="avis-title" tabindex="-1">${esc(S.thanks)}</h2>
          <p class="avis-done" role="status">${way === 'copied' ? `<strong>${esc(S.copied)}</strong> ${esc(S.paste)}` : esc(way === 'shared' ? S.shared : S.select)}</p>
          ${way === 'failed' ? `<div class="send-text"><pre tabindex="0">${esc(text)}</pre></div>` : ''}
          <button type="button" class="act main close">${esc(S.close)}</button>`;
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
      ...(testing ? [`${S.kept}\n${answers.kept.trim() || S.none}`, `${final.question}\n${final.answer ?? S.none}`] : []),
      ...S.questions.map((question, i) => `${question}\n${S.choices[i][answers.opinion[i]] ?? S.none}`),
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
  const given = () => answers.opinion.some(answer => answer !== null);
  const nothing = () => !answers.kept.trim() && !given() && (!testing || window.TRJ_QUIZ.final('fr').answer === undefined);

  const SHARE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  // `state`: 'ask' or 'failed' (the text is shown) until the answers have left, then 'copied' or 'shared'
  let state = 'ask', busy = false, warned = false;
  // With the test link, answers not yet passed on: "Start again" shows them once more before it erases them
  const unsent = () => testing && !nothing() && (state === 'ask' || state === 'failed');
  function waiting() {
    if (!unsent() || warned) return false;
    return warned = true;
  }
  // A new answer: there is something to pass on again
  const changed = () => { state = 'ask'; warned = false; };
  // Two links leave the page, which would erase the answers: the logo of the number version and the way to the other version.
  // As long as there are answers not yet shared, they lead to where they can be
  document.addEventListener('click', event => {
    const link = event.target.closest(document.getElementById('number') ? '.brand, .other-way' : '.other-way');
    if (!link || !unsent()) return;
    event.preventDefault();
    if (window.TRJ_SCENE.screen() === 'end') opinion(); else window.TRJ_SCENE.visit('end');
  });

  // "Start again": nothing is left of the visit before
  function reset() {
    Object.assign(answers, { kept: '', opinion: [null, null] });
    changed();
  }

  const label = () => STRINGS[language()][navigator.share ? 'shareAll' : 'copy'];   // the button of the last screen, with the test link
  const invite = () => STRINGS[language()].invite;
  return { kept, opinion, invite, label, waiting, changed, given, reset };
})();
