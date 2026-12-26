// Added to the site by build.mjs, as long as FEEDBACK is on.
// "Your experience": three optional questions on one page, for the readers who ask for them on the last screen; nothing
// opens by itself. The reader shares or copies the text, or opens WhatsApp with it. The public site and the test link (?test) are the same: only
// the first line of the text says where it comes from. The answers live in this page's memory: nothing is sent before a press, nothing is stored.
window.TRJ_AVIS = (function () {
  'use strict';

  const { escapeHTML: esc, language } = window.TRJ_SCENE;
  const STRINGS = {
    fr: {
      title: 'Votre expérience',
      intro: 'Votre avis nous aide à améliorer\u00a0Trajectify.',
      questions: ['Qu’est\u2011ce qui vous a le plus marqué dans cette expérience\u00a0?',
        'Cette expérience a\u2011t\u2011elle changé votre façon de voir les résultats d’un traitement pour perdre du\u00a0poids\u00a0?',
        'Qu’aurions\u2011nous pu rendre plus clair ou plus intéressant\u00a0?'],
      choices: ['Oui, beaucoup', 'Oui, un peu', 'Non, pas vraiment', 'Non, pas du tout'],
      free: 'Toutes les réponses sont\u00a0facultatives.', hint: 'N’indiquez aucune information personnelle ou\u00a0médicale.', write: ['Quelques mots…', null, 'Votre suggestion…'],
      auto: 'Aucune réponse n’est transmise automatiquement.', close: 'Fermer', thanks: 'Merci pour votre avis',
      use: 'Vous choisissez à qui envoyer vos réponses. L’équipe Trajectify utilise celles qu’elle reçoit pour améliorer l’expérience et les supprime au plus tard le 31\u00a0mars\u00a02027.',
      warn: ['Vos réponses n’ont peut\u2011être pas encore été\u00a0envoyées.', 'Si vous recommencez, elles seront\u00a0effacées.', 'Si vous quittez cette page, elles seront\u00a0effacées.'],
      keep: 'Envoyer mes réponses', erase: ['Recommencer et effacer', 'Quitter et effacer'],
      whatsapp: 'Envoyer par WhatsApp', begin: 'Mes réponses Trajectify\u00a0:', meta: '«\u00a0Envoyer par WhatsApp\u00a0» transmet le texte à WhatsApp (Meta) dès que vous touchez ce\u00a0bouton.',
      opened: ['WhatsApp s’ouvre avec vos réponses.', 'Choisissez à qui les envoyer, puis envoyez le message. Si WhatsApp ne s’ouvre pas, copiez vos réponses et collez\u2011les dans un message ou un e\u2011mail.'],
      long: ['Votre texte est long\u00a0: il est copié.', 'Dans WhatsApp, choisissez à qui l’envoyer, puis collez\u2011le dans le message. Si WhatsApp ne s’ouvre pas, collez\u2011le dans un autre message ou un e\u2011mail.'],
      invite: ['Aidez\u2011nous à améliorer Trajectify.', 'Votre regard nous\u00a0intéresse.', '3\u00a0questions\u00a0· Facultatif', 'Donner mon avis'],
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
      version: 'version 5.9.7 du 26 décembre 2026', test: 'lien de test', open: 'site public', curve: 'dessin', number: 'chiffre',
    },
    en: {
      title: 'Your experience',
      intro: 'Your feedback helps us improve\u00a0Trajectify.',
      questions: ['What struck you most in this experience?',
        'Has this experience changed the way you see the results of weight\u2011loss\u00a0treatment?',
        'What could we have made clearer or more\u00a0interesting?'],
      choices: ['Yes, a lot', 'Yes, a little', 'No, not really', 'No, not at all'],
      free: 'All answers are\u00a0optional.', hint: 'Do not give any personal or medical\u00a0information.', write: ['A few words…', null, 'Your suggestion…'],
      auto: 'No answer is sent automatically.', close: 'Close', thanks: 'Thank you for your feedback',
      use: 'You choose who to send your answers to. The Trajectify team uses those it receives to improve the experience and deletes them by 31\u00a0March\u00a02027 at the latest.',
      warn: ['Your answers may not have been sent\u00a0yet.', 'If you start again, they will be\u00a0erased.', 'If you leave this page, they will be\u00a0erased.'],
      keep: 'Send my answers', erase: ['Start again and erase', 'Leave and erase'],
      whatsapp: 'Send with WhatsApp', begin: 'My Trajectify answers:', meta: '“Send with WhatsApp” passes the text to WhatsApp (Meta) as soon as you press the\u00a0button.',
      opened: ['WhatsApp opens with your answers.', 'Choose who to send them to, then send the message. If WhatsApp does not open, copy your answers and paste them into a message or email.'],
      long: ['Your text is long, so it has been copied.', 'In WhatsApp, choose who to send it to, then paste it into the message. If WhatsApp does not open, paste it into another message or email.'],
      invite: ['Help us improve Trajectify.', 'We would like to know what you\u00a0think.', '3\u00a0questions\u00a0· Optional', 'Give my feedback'],
      toShare: 'Share them by message or email with the person who told you about\u00a0Trajectify.',
      toCopy: 'Copy your answers, then paste them into a message or email to the person who told you about\u00a0Trajectify.',
      share: 'Share my answers', copy: 'Copy my answers',
      learned: 'Optional part (“Go further”) opened before giving feedback', yes: 'yes', unread: 'yes, no topic read', no: 'no',
      includes: 'The text also gives the version of the site and of the test, and the optional topics opened before giving feedback.',
      view: 'Review my answers',
      copied: 'Answers copied.', paste: 'Now paste them into a message or email to the person who told you about\u00a0Trajectify.',
      shared: 'Please check that your feedback was sent in the app you chose.',
      select: 'Copying did not work: the text is selected, copy it by hand.',
      none: '(no answer)',
      version: 'version 5.9.7 of 26 December 2026', test: 'test link', open: 'public site', curve: 'drawing', number: 'number',
    },
    ro: {
      title: 'Experiența dumneavoastră',
      intro: 'Părerea dumneavoastră ne ajută să îmbunătățim\u00a0Trajectify.',
      questions: ['Ce v‑a atras cel mai mult atenția în această\u00a0experiență?',
        'Această experiență v‑a schimbat felul în care vedeți rezultatele unui tratament pentru\u00a0slăbire?',
        'Ce am fi putut face mai clar sau mai\u00a0interesant?'],
      choices: ['Da, mult', 'Da, puțin', 'Nu, nu prea', 'Nu, deloc'],
      free: 'Toate răspunsurile sunt\u00a0facultative.', hint: 'Nu scrieți informații personale sau\u00a0medicale.', write: ['Câteva cuvinte…', null, 'Sugestia dumneavoastră…'],
      auto: 'Niciun răspuns nu este trimis automat.', close: 'Închideți', thanks: 'Vă mulțumim pentru părere',
      use: 'Dumneavoastră alegeți cui trimiteți răspunsurile. Echipa Trajectify le folosește pe cele pe care le primește pentru a îmbunătăți experiența și le șterge cel târziu la 31\u00a0martie\u00a02027.',
      warn: ['Este posibil ca răspunsurile dumneavoastră să nu fi fost încă\u00a0trimise.', 'Dacă reluați experiența, ele vor fi\u00a0șterse.', 'Dacă părăsiți această pagină, ele vor fi\u00a0șterse.'],
      keep: 'Trimiteți răspunsurile', erase: ['Reluați și ștergeți', 'Ieșiți și ștergeți'],
      whatsapp: 'Trimiteți prin WhatsApp', begin: 'Răspunsurile mele Trajectify:', meta: '„Trimiteți prin WhatsApp” transmite textul către WhatsApp (Meta) imediat ce atingeți acest\u00a0buton.',
      opened: ['WhatsApp se deschide cu răspunsurile dumneavoastră.', 'Alegeți cui le trimiteți, apoi trimiteți mesajul. Dacă WhatsApp nu se deschide, copiați răspunsurile și lipiți‑le într‑un mesaj sau într‑un e‑mail.'],
      long: ['Textul dumneavoastră este lung: a fost copiat.', 'În WhatsApp, alegeți cui îl trimiteți, apoi lipiți‑l în mesaj. Dacă WhatsApp nu se deschide, lipiți‑l într‑un alt mesaj sau într‑un e‑mail.'],
      invite: ['Ajutați‑ne să îmbunătățim Trajectify.', 'Ne interesează ce părere\u00a0aveți.', '3\u00a0întrebări\u00a0· Facultativ', 'Spuneți‑vă părerea'],
      toShare: 'Trimiteți‑le prin mesaj sau prin e‑mail persoanei de la care ați aflat despre\u00a0Trajectify.',
      toCopy: 'Copiați răspunsurile, apoi lipiți‑le într‑un mesaj sau într‑un e‑mail către persoana de la care ați aflat despre\u00a0Trajectify.',
      share: 'Partajați răspunsurile', copy: 'Copiați răspunsurile',
      learned: 'Partea facultativă („Aflați mai multe”) deschisă înainte de a vă spune părerea', yes: 'da', unread: 'da, nicio rubrică citită', no: 'nu',
      includes: 'Textul indică și limba, versiunea site‑ului și a testului, precum și rubricile facultative deschise înainte de a vă spune părerea.',
      view: 'Vedeți răspunsurile',
      copied: 'Răspunsurile au fost copiate.', paste: 'Lipiți‑le acum într‑un mesaj sau într‑un e‑mail către persoana de la care ați aflat despre\u00a0Trajectify.',
      shared: 'Verificați dacă părerea dumneavoastră a fost trimisă în aplicația aleasă.',
      select: 'Copierea nu a funcționat: textul este selectat, copiați‑l manual.',
      none: '(niciun răspuns)',
      version: 'în română, versiunea 5.9.7 din 26 decembrie 2026', test: 'link de test', open: 'site public', curve: 'desen', number: 'număr',
    },
  };
  // One place per question: a text, or the choice made in the second one
  const CHOICE = 1, NONE = ['', null, ''];
  let answers = [...NONE];
  const empty = i => (i === CHOICE ? answers[i] === null : !answers[i].trim());

  // A sheet like the others. Resolves when it is closed (Escape included)
  async function sheet(html, prepare) {
    const about = document.getElementById('source');   // being read: wait until it is closed
    if (about.open) await new Promise(ok => about.addEventListener('close', ok, { once: true }));
    const dlg = document.createElement('dialog');
    dlg.className = 'sheet avis';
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
      dlg.classList.toggle('typing', open);
      return open;
    };
    const fit = () => { if (place()) reveal(document.activeElement, dlg); };
    seen.addEventListener('resize', fit);
    seen.addEventListener('scroll', place);
    return () => { seen.removeEventListener('resize', fit); seen.removeEventListener('scroll', place); };
  }
  // The height under the title, and the field in it: with its question, where both fit
  const room = dlg => dlg.querySelector('.sheet-body').clientHeight - dlg.querySelector('.avis-head').offsetHeight - 24;
  const reveal = (area, dlg) => {
    const card = area.closest('.avis-card');
    (card.offsetHeight < room(dlg) ? card : area).scrollIntoView({ block: 'nearest' });
  };
  // A free text, kept as it is written; the field grows with it, borders included
  const field = i => `<textarea rows="1" maxlength="1000" autocomplete="off" aria-labelledby="avis-question-${i}" aria-describedby="avis-hint" placeholder="${esc(STRINGS[language()].write[i])}"></textarea>`;
  function follow(area, i, changed) {
    area.value = answers[i];
    const body = area.closest('.sheet-body');
    const fit = () => {
      const top = body.scrollTop;   // the page is shorter while the field is measured
      area.style.height = 'auto';
      if (area.scrollHeight) area.style.height = `${area.scrollHeight + 2}px`;
      body.scrollTop = top;
    };
    area.addEventListener('input', () => {
      answers[i] = area.value;
      fit();
      if (area.selectionEnd === area.value.length) area.scrollIntoView({ block: area.offsetHeight < room(area.closest('dialog')) ? 'nearest' : 'end' });   // the line being written stays in view as the field grows
      changed();
    });
    new ResizeObserver(([{ contentRect: { width } }]) => { if (width !== area.seen) { area.seen = width; fit(); } }).observe(area);   // once it is shown, with what was written before
  }

  // "Your experience", from the last screen: three questions on one page that scrolls, all optional, then the text goes to the app that the reader
  // chooses. What was answered is still there when it opens again. `leaving`: opened by a press that would erase the answers, { restart } or
  // { leave }: it says so first, and the reader sends them or goes on
  async function opinion(leaving) {
    if (document.querySelector('dialog.avis')) return;
    const S = STRINGS[language()], native = !!navigator.share;
    busy = false;   // a list of apps that never answered
    await sheet(`<div class="avis-head"><h2 id="avis-title" tabindex="-1">${esc(S.title)}</h2>
        <button type="button" class="close avis-x" aria-label="${esc(S.close)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>
      <div class="avis-part"></div>`, dlg => {
      const part = dlg.querySelector('.avis-part'), body = dlg.querySelector('.sheet-body');
      const warning = () => {
        part.innerHTML = `<p class="avis-warn" tabindex="-1">${esc(S.warn[0])}</p><p class="avis-done">${esc(S.warn[leaving.restart ? 1 : 2])}</p>
          <button type="button" class="act main avis-keep">${esc(S.keep)}</button><button type="button" class="act avis-erase">${esc(S.erase[leaving.restart ? 0 : 1])}</button>`;
      };
      const page = () => {
        part.innerHTML = `<p class="avis-intro">${esc(S.intro)}</p>
          ${S.questions.map((question, i) => `<div class="avis-card"><h3 id="avis-question-${i}">${esc(question)}</h3>${i === CHOICE
            ? `<div class="choices" role="group" aria-labelledby="avis-question-${i}">${S.choices.map(c => `<button type="button" class="choice" aria-pressed="false">${esc(c)}<i aria-hidden="true"></i></button>`).join('')}</div>`
            : field(i)}</div>`).join('')}
          <p class="avis-free">${esc(S.free)}</p><p class="avis-note" id="avis-hint">${esc(S.hint)}</p>
          <p class="avis-note">${esc(S.auto)} ${esc(S.use)} ${window.TRJ_SCENE.privacy(language())}</p>
          <button type="button" class="act main avis-share">${native ? SHARE : ''}${esc(native ? S.share : S.copy)}</button>
          <button type="button" class="act avis-whatsapp">${TALK}${esc(S.whatsapp)}</button>
          ${native ? `<button type="button" class="act avis-copy">${esc(S.copy)}</button>` : ''}
          <p class="avis-note">${esc(native ? S.toShare : S.toCopy)} ${esc(S.meta)}</p>
          <details class="send-text"><summary>${esc(S.view)}</summary><pre tabindex="0"></pre><p class="avis-note">${esc(S.includes)}</p></details>`;
        const areas = [...part.querySelectorAll('textarea')];
        S.questions.forEach((_, i) => { if (i !== CHOICE) follow(areas.shift(), i, () => { changed(); write(); }); });
        write();
      };
      const write = () => {
        part.querySelectorAll('.choice').forEach((c, i) => c.setAttribute('aria-pressed', String(i === answers[CHOICE])));
        part.querySelectorAll('.act').forEach(b => { b.disabled = !given(); });
        part.querySelector('pre').textContent = summary();
      };
      // From one content to the next, the sheet slides to its new height
      const glide = before => {
        const grown = dlg.offsetHeight - before;
        if (grown && !matchMedia('(prefers-reduced-motion: reduce)').matches) dlg.animate([{ transform: `translateY(${grown}px)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out' });
      };
      if (leaving) warning(); else page();
      part.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (event.detail > 1) return;   // the second half of a double click must not press what has just come under it
        if (button.matches('.choice')) {   // a second press takes the choice back
          const i = [...part.querySelectorAll('.choice')].indexOf(button);
          answers[CHOICE] = answers[CHOICE] === i ? null : i;
          changed();
          return write();
        }
        if (button.matches('.avis-keep')) {   // to the buttons, with the answers above them
          const before = dlg.offsetHeight;
          page();
          part.classList.add('avis-in');
          glide(before);
          part.querySelector('.avis-share').focus({ preventScroll: true });
          return part.querySelector('.avis-share').scrollIntoView({ block: 'center' });
        }
        if (button.matches('.avis-erase')) { dlg.addEventListener('close', leaving.restart || leaving.leave, { once: true }); return dlg.close(); }
        if (button.matches('.avis-share')) send(deliver);
        if (button.matches('.avis-copy')) send(copy);
        if (button.matches('.avis-whatsapp')) send(whatsapp);
      });
      // Where the page does not fit, it fades at its lower edge and an arrow says that it goes on, for the eyes only
      const arrow = document.createElement('button');
      Object.assign(arrow, { type: 'button', className: 'avis-below', tabIndex: -1, innerHTML: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' });
      arrow.setAttribute('aria-hidden', 'true');
      dlg.append(arrow);
      arrow.addEventListener('click', () => body.scrollBy({ top: body.clientHeight * .7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
      const more = () => {
        dlg.classList.toggle('below', body.scrollHeight - body.clientHeight - body.scrollTop > 24);
        dlg.classList.toggle('moved', body.scrollTop > 24);   // the arrow has been understood: it must not cover a button
      };
      body.addEventListener('scroll', more, { passive: true });
      new ResizeObserver(more).observe(body);
      new MutationObserver(more).observe(body, { childList: true, subtree: true, attributeFilter: ['open', 'style'] });
      const send = async means => {
        if (busy) return;
        busy = true;
        const text = summary();
        const way = await means(text);
        busy = false;
        if (!way) return;   // the reader closed the list of apps: the other ways are still there
        if (text === summary()) state = way;   // not if an answer changed in the meantime
        if (!dlg.open) return;
        const [strong, said] = { copied: [S.copied, S.paste], shared: ['', S.shared], failed: ['', S.select], opened: S.opened, long: S.long }[way], before = dlg.offsetHeight;
        body.innerHTML = `<div class="grabber"></div><h2 id="avis-title" tabindex="-1">${esc(S.thanks)}</h2>
          <p class="avis-done" role="status">${strong ? `<strong>${esc(strong)}</strong> ` : ''}${esc(said)}</p>
          ${way === 'failed' ? `<div class="send-text"><pre tabindex="0">${esc(text)}</pre></div>` : ''}
          <button type="button" class="act main close">${esc(S.close)}</button>
          ${way === 'opened' || way === 'long' ? `<button type="button" class="send-link avis-copy">${esc(S.copy)}</button>` : ''}`;
        body.querySelector('.avis-copy')?.addEventListener('click', () => send(copy));
        [...body.children].slice(1).forEach(piece => piece.classList.add('avis-in'));
        body.scrollTop = 0;
        glide(before);
        dlg.querySelector('h2').focus();
        if (way === 'failed') getSelection().selectAllChildren(dlg.querySelector('pre'));
      };
    });
  }

  // Which optional subjects were opened before answering, which changes how the answers read, and everything the reader answered, and nothing else, with the name of this version to sort the answers
  function summary() {
    const lang = language(), S = STRINGS[lang], read = window.TRJ_RETENIR.learned(lang);
    const page = document.getElementById('number') ? S.number : S.curve;
    const parts = S.questions.map((question, i) => `${question}\n${empty(i) ? S.none : i === CHOICE ? S.choices[answers[i]] : answers[i].trim()}`);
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

  const given = () => answers.some((_, i) => !empty(i));

  const SHARE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  const TALK = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  // `state`: 'ask' or 'failed' (the text is shown) until the answers have left, then the way they left
  let state = 'ask', busy = false;
  // Feedback given and not yet passed on: "Start again" says it before it erases them. WhatsApp does not say whether the message was sent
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
