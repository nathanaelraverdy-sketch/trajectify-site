// Added to the site by build.mjs, as long as FEEDBACK is on.
// Three optional questions before the final one, then, after it, a screen that lets the reader
// send their own answers. The answers live in this page's memory: nothing is sent, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc } = window.TRJ_SCENE;
  const STRINGS = {
    fr: {
      title: 'Votre avis compte.',
      intro: 'Trois petites questions pour nous aider à améliorer Trajectify. Elles sont toutes facultatives.',
      kept: 'Qu’avez-vous retenu de cette expérience ?',
      hint: 'N’écrivez aucune information personnelle ou médicale.',
      useful: 'Avez-vous trouvé cette expérience utile ?',
      choices: ['Très utile', 'Plutôt utile', 'Peu utile', 'Pas du tout utile'],
      improve: 'Que pourrions-nous améliorer ?',
      why: 'Pourquoi ?',
      note: 'Le site n’envoie pas vos réponses. À la fin, vous pourrez les transmettre vous-même.',
      invite: 'Donner mon avis', next: 'Dernière question', finish: 'Terminer',
      step: 'Dernière étape', send: 'Envoyez vos réponses',
      toShare: 'Choisissez un message ou un e-mail, puis la personne qui vous a envoyé le lien.',
      toCopy: 'Copiez-les, puis collez-les dans un message à la personne qui vous a envoyé le lien.',
      share: 'Envoyer mes réponses', copy: 'Copier mes réponses',
      learned: '« Explorer les résultats de l’étude » ouvert avant de répondre', yes: 'oui', no: 'non',
      includes: 'Vos réponses indiquent aussi si vous avez ouvert « Explorer les résultats de l’étude ».',
      view: 'Voir mes réponses', skip: 'Passer cette étape',
      copied: 'Réponses copiées', paste: 'Collez-les maintenant dans un message à la personne qui vous a envoyé le lien.',
      select: 'La copie n’a pas fonctionné : le texte est sélectionné, copiez-le à la main.',
      none: '(pas de réponse)',
      version: 'site public, version 5.3 du 24 décembre 2026', curve: 'dessin', number: 'chiffre',
      privacy: 'Le site n’envoie pas vos réponses et ne les conserve pas.',
    },
    en: {
      title: 'Your feedback matters.',
      intro: 'Three short questions to help us improve Trajectify. They are all optional.',
      kept: 'What did you take away from this experience?',
      hint: 'Do not write any personal or medical information.',
      useful: 'Did you find this experience useful?',
      choices: ['Very useful', 'Fairly useful', 'Not very useful', 'Not useful at all'],
      improve: 'What could we improve?',
      why: 'Why?',
      note: 'The site does not send your answers. At the end, you can pass them on yourself.',
      invite: 'Give my feedback', next: 'Last question', finish: 'Finish',
      step: 'Last step', send: 'Send your answers',
      toShare: 'Choose a message or an email, then the person who sent you the link.',
      toCopy: 'Copy them, then paste them into a message to the person who sent you the link.',
      share: 'Send my answers', copy: 'Copy my answers',
      learned: '“Explore the study results” opened before answering', yes: 'yes', no: 'no',
      includes: 'Your answers also say whether you opened “Explore the study results”.',
      view: 'See my answers', skip: 'Skip this step',
      copied: 'Answers copied', paste: 'Now paste them into a message to the person who sent you the link.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'public site, version 5.3 of 24 December 2026', curve: 'drawing', number: 'number',
      privacy: 'The site does not send or keep your answers.',
    },
  };
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const answers = { kept: '', useful: null, why: '', improve: '' };
  let asked = false;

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

  // The three questions, once per visit
  async function feedback() {
    if (asked) return;
    asked = true;
    const about = document.getElementById('source');   // being read: wait until it is closed
    if (about.open) await new Promise(ok => about.addEventListener('close', ok, { once: true }));
    const S = STRINGS[language()];
    return sheet(`<h2 id="avis-title" tabindex="-1">${esc(S.title)}</h2>
      <p class="avis-intro">${esc(S.intro)}</p>
      <p class="avis-hint" id="avis-hint">${esc(S.hint)}</p>
      <label class="avis-label" for="avis-kept">1. ${esc(S.kept)}</label>
      <textarea id="avis-kept" rows="3" maxlength="1000" autocomplete="off" aria-describedby="avis-hint"></textarea>
      <p class="avis-label" id="avis-useful">2. ${esc(S.useful)}</p>
      <div class="quiz-options" role="group" aria-labelledby="avis-useful">${S.choices.map(c => `<button type="button" class="quiz-option" aria-pressed="false">${esc(c)}</button>`).join('')}</div>
      <div class="avis-why" hidden>
        <label class="avis-label" for="avis-why">${esc(S.why)}</label>
        <textarea id="avis-why" rows="2" maxlength="1000" autocomplete="off" aria-describedby="avis-hint"></textarea>
      </div>
      <label class="avis-label" for="avis-improve">3. ${esc(S.improve)}</label>
      <textarea id="avis-improve" rows="2" maxlength="1000" autocomplete="off" aria-describedby="avis-hint"></textarea>
      <p class="avis-note">${esc(S.note)}</p>
      <button type="button" class="act main close avis-next">${esc(S.next)}</button>`, dlg => {
      dlg.querySelector('#avis-kept').addEventListener('input', event => { answers.kept = event.target.value; });
      dlg.querySelector('#avis-why').addEventListener('input', event => { answers.why = event.target.value; });
      dlg.querySelector('#avis-improve').addEventListener('input', event => { answers.improve = event.target.value; });
      dlg.querySelectorAll('textarea').forEach(field => field.addEventListener('focus', () => field.scrollIntoView({ block: 'nearest' })));   // clear of the button, see avis.css
      const options = dlg.querySelectorAll('.quiz-option');
      options.forEach((option, i) => option.addEventListener('click', event => {
        if (event.detail > 1 && answers.useful === null) return;
        answers.useful = i;
        options.forEach((o, k) => { o.classList.toggle('chosen', k === i); o.setAttribute('aria-pressed', String(k === i)); });
        const why = dlg.querySelector('.avis-why');
        if (why.hidden) { why.hidden = false; why.scrollIntoView({ block: 'nearest' }); }
      }));
    });
  }

  // Whether "Learn more" was opened before answering, which changes how the answers read, and everything the reader answered, and nothing else, with the name of this version to sort the answers
  function summary() {
    const lang = language(), S = STRINGS[lang], final = window.TRJ_QUIZ.final(lang);
    const page = document.getElementById('pad') ? S.number : S.curve;
    return [
      `Trajectify, ${S.version} (${page})`,
      `1. ${S.kept}\n${answers.kept.trim() || S.none}`,
      `2. ${S.useful}\n${S.choices[answers.useful] ?? S.none}`,
      ...(answers.why.trim() ? [`${S.why}\n${answers.why.trim()}`] : []),
      `3. ${S.improve}\n${answers.improve.trim() || S.none}`,
      `4. ${final.question}\n${final.answer ?? S.none}`,
      `${S.learned}${lang === 'fr' ? '\u00a0' : ''}: ${window.TRJ_RETENIR.learned() ? S.yes : S.no}`,
    ].join('\n\n');
  }

  async function copy(text, shown) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* refused here: the older way */ }
    getSelection().selectAllChildren(shown);
    try { return document.execCommand('copy'); } catch (e) { return false; }
  }

  const nothing = () => !answers.kept.trim() && !answers.improve.trim() && answers.useful === null && window.TRJ_QUIZ.final('fr').answer === undefined;

  // A screen of its own after the last question: one thing to do, sending one's own answers. `write` rewrites it when the
  // language changes. Once per visit, unless `again`. Resolves when the answers are passed on, or the step is skipped
  let offered = false, skipped = false, write = () => {};
  function send(again) {
    if (nothing() || (offered && !again)) return;
    offered = true;
    const screen = document.createElement('section');
    screen.className = 'welcome send';
    screen.setAttribute('aria-labelledby', 'send-title');
    document.getElementById('closing').before(screen);
    return new Promise(ok => {
      let copied = false, failed = false, canceled = false, busy = false, shown;
      const leave = sent => {
        skipped = !sent;
        write = () => {};
        screen.inert = true;
        setTimeout(() => { screen.remove(); ok(); }, 400);   // a second click does not reach the next screen
      };
      // A second click of a double click does not press the button that has just come
      const on = (selector, action) => screen.querySelector(selector)?.addEventListener('click', () => { if (performance.now() - shown > 400) action(); });
      write = () => {
        const S = STRINGS[language()], text = summary(), open = failed || screen.querySelector('details')?.open;
        screen.innerHTML = `<p class="welcome-kicker">${esc(S.step)}</p>
          <h2 id="send-title" tabindex="-1">${esc(copied ? S.copied : S.send)}</h2>
          <p role="status">${esc(copied ? S.paste : failed ? S.select : navigator.share ? S.toShare : S.toCopy)}</p>
          <button type="button" class="act main">${esc(copied || failed ? S.finish : navigator.share ? S.share : S.copy)}</button>
          ${canceled && !copied && !failed ? `<button type="button" class="send-link send-copy">${esc(S.copy)}</button>` : ''}
          <details class="send-text"${open ? ' open' : ''}><summary>${esc(S.view)}</summary><pre tabindex="0">${esc(text)}</pre></details>
          ${copied ? '' : `<p class="welcome-note">${esc(S.includes)}</p>`}
          ${copied || failed ? '' : `<button type="button" class="send-link send-skip">${esc(S.skip)}</button>`}`;
        const copyText = async () => {
          const shownText = screen.querySelector('pre');
          screen.querySelector('details').open = true;   // the older way needs the text on screen
          copied = await copy(text, shownText);
          failed = !copied;
          if (copied) screen.querySelector('details').open = false;
          write();
        };
        on('.main', async () => {
          if (busy) return;   // the system's own sheet is open
          if (copied || failed) return leave(copied);
          if (!navigator.share) return copyText();
          busy = true;
          try {
            await navigator.share({ text });
            leave(true);
          } catch (e) {
            if (e.name !== 'AbortError') return copyText();   // not allowed here: copy instead
            canceled = true;   // offer to copy too
            write();
          } finally { busy = false; }
        });
        on('.send-copy', copyText);
        on('.send-skip', () => leave(false));
        shown = performance.now();
        screen.querySelector('h2').focus();
        if (failed) getSelection().selectAllChildren(screen.querySelector('pre'));
      };
      write();
    });
  }

  // On the closing screen, a way back for those who skipped that step
  function closing() {
    const screen = document.getElementById('closing');
    screen.querySelector('.send-link')?.remove();
    if (!skipped) return;
    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'send-link';
    link.textContent = STRINGS[language()].share;
    link.addEventListener('click', async () => {
      screen.hidden = true;
      await send(true);
      screen.hidden = false;
      closing();
      document.getElementById('closing-title').focus();
    });
    screen.querySelector('p').after(link);
  }
  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => {
    write();
    const link = document.querySelector('#closing .send-link');
    if (link) link.textContent = STRINGS[language()].share;
  });

  // On the screen before the feedback: what comes next, unless it has already been asked
  const invite = () => (asked ? '' : STRINGS[language()].invite);

  return { feedback, invite, send, closing, privacy: () => STRINGS[language()].privacy };
})();
