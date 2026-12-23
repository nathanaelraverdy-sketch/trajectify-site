// Added to the site by build.mjs, as long as FEEDBACK is on.
// Three optional questions before the final one, then, after the closing message, a button that lets the reader
// copy or share their own answers. The answers live in this page's memory: nothing is sent, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc } = window.TRJ_SCENE;
  const ALONE = 2500;   // the closing message first stays alone on the screen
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
      invite: 'Donner mon avis', next: 'Continuer',
      open: 'Copier ou partager mes réponses',
      shareTitle: 'Vos réponses',
      shareIntro: 'Le site ne les a pas envoyées. Copiez-les ou partagez-les avec la personne qui vous a fait découvrir Trajectify.',
      copy: 'Copier mes réponses', share: 'Partager', close: 'Fermer',
      copied: 'Réponses copiées. Collez-les dans un message à la personne qui vous a fait découvrir Trajectify.',
      select: 'La copie n’a pas fonctionné : le texte est sélectionné, copiez-le à la main.',
      none: '(pas de réponse)',
      version: 'site public, version 2 du 23 décembre 2026', curve: 'dessin', number: 'chiffre',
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
      invite: 'Give my feedback', next: 'Continue',
      open: 'Copy or share my answers',
      shareTitle: 'Your answers',
      shareIntro: 'The site has not sent them. Copy them or share them with the person who told you about Trajectify.',
      copy: 'Copy my answers', share: 'Share', close: 'Close',
      copied: 'Answers copied. Paste them into a message to the person who told you about Trajectify.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'public site, version 2 of 23 December 2026', curve: 'drawing', number: 'number',
      privacy: 'The site does not send or keep your answers.',
    },
  };
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const answers = { kept: '', useful: null, why: '', improve: '' };
  let asked = false, timer;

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

  // Everything the reader answered, and nothing else, with the name of this version to sort the answers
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
    ].join('\n\n');
  }

  async function copy(text, shown) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* refused here: the older way */ }
    getSelection().selectAllChildren(shown);
    try { return document.execCommand('copy'); } catch (e) { return false; }
  }

  function passOn() {
    const S = STRINGS[language()], text = summary();
    return sheet(`<h2 id="avis-title" tabindex="-1">${esc(S.shareTitle)}</h2>
      <p class="avis-intro">${esc(S.shareIntro)}</p>
      <pre class="avis-text" tabindex="0">${esc(text)}</pre>
      <p class="avis-status" role="status"></p>
      <div class="avis-actions">
        <button type="button" class="act main avis-copy">${esc(S.copy)}</button>
        ${navigator.share ? `<button type="button" class="act avis-share">${esc(S.share)}</button>` : ''}
        <button type="button" class="act close">${esc(S.close)}</button>
      </div>`, dlg => {
      const copyText = async () => {
        dlg.querySelector('.avis-status').textContent = await copy(text, dlg.querySelector('.avis-text')) ? S.copied : S.select;
      };
      dlg.querySelector('.avis-copy').addEventListener('click', copyText);
      dlg.querySelector('.avis-share')?.addEventListener('click', async () => {
        try { await navigator.share({ text }); } catch (e) { if (e.name !== 'AbortError') copyText(); }   // not allowed here: copy instead
      });
    });
  }

  // Under the closing message, after a moment
  function closing() {
    const screen = document.getElementById('closing');
    clearTimeout(timer);
    screen.querySelector('.avis-open')?.remove();
    const nothing = !answers.kept.trim() && !answers.improve.trim() && answers.useful === null && window.TRJ_QUIZ.final('fr').answer === undefined;
    if (nothing) return;
    timer = setTimeout(() => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'act main avis-open fade-in';
      button.textContent = STRINGS[language()].open;
      button.addEventListener('click', passOn);
      screen.insertBefore(button, document.getElementById('learn-more'));
    }, ALONE);
  }
  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => {
    const button = document.querySelector('.avis-open');
    if (button) button.textContent = STRINGS[language()].open;
  });

  // On the screen before the feedback: what comes next, unless it has already been asked
  const invite = () => (asked ? '' : STRINGS[language()].invite);

  return { feedback, invite, closing, privacy: () => STRINGS[language()].privacy };
})();
