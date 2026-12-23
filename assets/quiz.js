// "Le test de la courbe": what follows the 100 lines. One sheet, two steps:
// the five groups of the study, then a single question. Every answer gets the same text:
// no score, no right or wrong. The answer stays on this page.
window.TRJ_QUIZ = (function () {
  'use strict';

  const { GROUPS } = window.TRJ_COURBE;
  const { escapeHTML: esc, population } = window.TRJ_SCENE;
  const OPEN_DELAY = 6000;   // time to look at the chart before the sheet opens

  const STRINGS = {
    fr: {
      groupsTitle: 'Après un an, dans l’étude, environ :',
      people: 'personnes sur 100',
      groups: ['ont perdu moins de 5 % de leur poids, ont gardé un poids stable ou ont pris du poids.', 'ont perdu de 5 à moins de 10 % de leur poids.', 'ont perdu de 10 à moins de 15 % de leur poids.', 'ont perdu de 15 à moins de 20 % de leur poids.', 'ont perdu 20 % ou plus de leur poids.'],
      next: 'Continuer',
      title: 'Une dernière question…',
      question: 'Dans cette étude, les personnes ont perdu en moyenne 8,7 % de leur poids après un an. Est-ce que cela veut dire que vous perdrez aussi 8,7 % ?',
      answers: ['Oui', 'Non', 'Je ne sais pas'],
      feedback: 'Ce site ne peut pas vous dire combien vous perdrez. 8,7 % est la moyenne d’un groupe : certaines personnes ont perdu plus, d’autres moins, et certaines ont pris du poids.',
      keep: 'La moyenne ne prédit pas votre résultat.',
      privacy: 'Vos réponses restent sur votre appareil : elles ne sont ni envoyées, ni conservées.',
      close: 'Fermer',
    },
    en: {
      groupsTitle: 'After one year, in the study, about:',
      people: 'people out of 100',
      groups: ['lost less than 5% of their body weight, stayed at a stable weight or gained weight.', 'lost 5% to under 10% of their body weight.', 'lost 10% to under 15% of their body weight.', 'lost 15% to under 20% of their body weight.', 'lost 20% or more of their body weight.'],
      next: 'Continue',
      title: 'One last question…',
      question: 'In this study, people lost an average of 8.7% of their body weight after one year. Does this mean you will also lose 8.7%?',
      answers: ['Yes', 'No', 'I’m not sure'],
      feedback: 'This site cannot tell you how much you will lose. 8.7% is the average for a group: some people lost more, others less, and some gained weight.',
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
      <ul class="groups">${GROUPS.map((n, i) => `<li><b>${n} ${esc(S.people)}</b> ${esc(S.groups[i])}</li>`).join('')}</ul>
      <p class="quiz-note">${esc(population[S === STRINGS.fr ? 'fr' : 'en'])}</p>
      <button type="button" class="act main close">${esc(S.next)}</button>`);
    dlg.querySelector('.close').addEventListener('click', showQuestion);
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
    // Escape on the groups goes on to the question instead of skipping it
    dlg.addEventListener('cancel', event => { if (dlg.querySelector('.groups')) { event.preventDefault(); showQuestion(); } });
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
