// "Le test de la courbe": what follows the average. One sheet, three steps: the five
// groups of the study, why results differ, then a single question. Every answer gets the same text:
// no score, no right or wrong. The answer stays on this page.
window.TRJ_QUIZ = (function () {
  'use strict';

  const { GROUPS } = window.TRJ_COURBE;
  const { escapeHTML: esc } = window.TRJ_SCENE;
  const OPEN_DELAY = 700;

  const STRINGS = {
    fr: {
      groupsTitle: 'Après un an, sur 100 personnes de l’étude, environ :',
      groups: ['ont perdu moins de 5 % de leur poids, sont restées stables ou ont pris du poids', 'ont perdu de 5 à moins de 10 %', 'ont perdu de 10 à moins de 15 %', 'ont perdu de 15 à moins de 20 %', 'ont perdu 20 % ou plus'],
      base: 'Les pourcentages sont calculés sur le poids de départ.',
      next: 'Continuer',
      whyTitle: 'Pourquoi les résultats sont-\u2060ils différents ?',
      why: ['Le traitement reçu', 'La durée du traitement', 'Les différences entre les personnes'],
      whyNote: 'Plusieurs facteurs peuvent contribuer à ces différences. Les courbes illustratives ne permettent pas d’identifier ces facteurs pour chaque personne.',
      title: 'Une dernière question…',
      question: 'Dans cette étude, les personnes ont perdu en moyenne 8,7 % de leur poids après un an. Est-ce que cela veut dire que vous perdrez aussi 8,7 % ?',
      answers: ['Oui', 'Non', 'Je ne sais pas'],
      feedback: '8,7 % est la moyenne d’un groupe : certaines personnes ont perdu plus, d’autres moins, et certaines ont pris du poids.',
      keep: 'La moyenne ne prédit pas votre résultat.',
      privacy: 'Vos réponses restent sur votre appareil : elles ne sont ni envoyées, ni conservées.',
      close: 'Fermer',
    },
    en: {
      groupsTitle: 'After one year, out of 100 people in the study, about:',
      groups: ['lost less than 5% of their body weight, stayed stable or gained weight', 'lost 5% to under 10%', 'lost 10% to under 15%', 'lost 15% to under 20%', 'lost 20% or more'],
      base: 'Percentages are based on starting body weight.',
      next: 'Continue',
      whyTitle: 'Why are the results different?',
      why: ['The treatment received', 'How long treatment lasts', 'Differences between people'],
      whyNote: 'Several factors may contribute to these differences. The illustrative curves cannot identify these factors for each person.',
      title: 'One last question…',
      question: 'In this study, people lost an average of 8.7% of their body weight after one year. Does this mean you will also lose 8.7%?',
      answers: ['Yes', 'No', 'I’m not sure'],
      feedback: '8.7% is the average for a group: some people lost more, others less, and some gained weight.',
      keep: 'The average does not predict your result.',
      privacy: 'Your answers stay on your device: they are neither sent nor kept.',
      close: 'Close',
    },
  };
  const SIGNATURE = 'One average. Many realities.';   // the same line in both languages

  let dlg, S, timer, opened = false;

  function show(html) {
    dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>${html}</div>`;
    dlg.querySelector('h2').focus();
  }

  function showGroups() {
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.groupsTitle)}</h2>
      <ul class="groups">${GROUPS.map((n, i) => `<li><b>${n}</b> <span>${esc(S.groups[i])}</span><span class="track" aria-hidden="true"><i style="width:${n}%"></i></span></li>`).join('')}</ul>
      <p class="quiz-note">${esc(S.base)}</p>
      <button type="button" class="act main close">${esc(S.next)}</button>`);
    dlg.querySelector('.close').addEventListener('click', showWhy);
  }

  function showWhy() {
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.whyTitle)}</h2>
      <ul class="why">${S.why.map(factor => `<li>${esc(factor)}</li>`).join('')}</ul>
      <p class="why-note">${esc(S.whyNote)}</p>
      <button type="button" class="act main close">${esc(S.next)}</button>`);
    dlg.querySelector('.close').addEventListener('click', event => { if (event.detail <= 1) showQuestion(); });   // not the second half of a double click
  }

  function showQuestion() {
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.title)}</h2>
      <p class="quiz-q" id="quiz-question">${esc(S.question)}</p>
      <div class="quiz-options" role="group" aria-labelledby="quiz-question">${S.answers.map(a => `<button type="button" class="quiz-option" aria-pressed="false">${esc(a)}</button>`).join('')}</div>
      <div class="quiz-feedback" tabindex="-1"></div>
      <p class="quiz-privacy">${esc(S.privacy)}</p>
      <button type="button" class="act main close" hidden>${esc(S.close)}</button>`);
    const options = dlg.querySelectorAll('.quiz-option');
    options.forEach(option => option.addEventListener('click', event => {
      if (event.detail > 1) return;   // second half of a double click on the previous step
      option.classList.add('chosen');
      option.setAttribute('aria-pressed', 'true');
      options.forEach(o => { o.disabled = true; });
      const feedback = dlg.querySelector('.quiz-feedback');
      feedback.innerHTML = `<p>${esc(S.feedback)}</p><p class="quiz-keep">${esc(S.keep)}</p><p class="quiz-line" lang="en">${SIGNATURE}</p>`;
      dlg.querySelector('.close').hidden = false;
      feedback.focus({ preventScroll: true });   // read aloud; not the button, so a held Enter key cannot close the sheet
      feedback.scrollIntoView({ block: 'nearest' });
    }));
    dlg.querySelector('.close').addEventListener('click', () => dlg.close());
  }

  function open() {
    // "About" is being read: wait until it is closed
    const about = document.getElementById('source');
    if (about.open) { about.addEventListener('close', openAfterReveal, { once: true }); return; }
    opened = true;
    S = STRINGS[document.documentElement.lang === 'fr' ? 'fr' : 'en'];
    dlg = document.createElement('dialog');
    dlg.className = 'sheet quiz';
    dlg.setAttribute('aria-labelledby', 'quiz-title');
    // Escape goes on to the next step instead of skipping the question
    dlg.addEventListener('cancel', event => {
      const next = dlg.querySelector('.groups') ? showWhy : dlg.querySelector('.why') ? showQuestion : null;
      if (next) { event.preventDefault(); next(); }
    });
    document.body.appendChild(dlg);
    dlg.showModal();
    showGroups();
  }

  // Called each time the result is shown (also after a resize or a language change): opens once per visit.
  function openAfterReveal() {
    if (opened) return;
    cancel();
    timer = setTimeout(open, OPEN_DELAY);
  }
  function cancel() { clearTimeout(timer); }

  return { openAfterReveal, cancel };
})();
