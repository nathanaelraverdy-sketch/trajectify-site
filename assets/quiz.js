// "Le test de la courbe": one optional question about what an average says, offered on the last screen, and the goodbye.
// No score, nobody is told they are right or wrong: every answer gets the same explanation. The answer stays on this page.
// With the test link (?test), the questions of the user test come before the closing message, which would influence them:
// the feedback, what the reader took away first, then this question (audit of 5.7.1, 2026-12-24).
window.TRJ_QUIZ = (function () {
  'use strict';

  const scene = window.TRJ_SCENE, { escapeHTML: esc } = scene;

  const STRINGS = {
    fr: {
      close: 'Continuer', skip: 'Passer cette question',
      title: 'Une dernière question…',
      question: ['La perte de poids moyenne était de 8,7\u00a0%.', 'Ce chiffre permet-il de prévoir la perte de poids d’une\u00a0personne\u00a0?'],
      answers: ['Oui', 'Non', 'Je ne sais pas'],
      feedback: 'Non. Une moyenne décrit un groupe\u00a0: le résultat d’une personne peut en être proche, ou très éloigné.',
      example: ['Imaginons deux personnes.', '2\u00a0%', '16\u00a0%', 'de perte de poids', 'Leur moyenne', '9\u00a0%', 'Pourtant, aucune des deux n’a perdu\u00a09\u00a0%.', 'Exemple fictif'],
      privacy: 'Vos réponses restent sur votre appareil : elles ne sont ni envoyées, ni conservées.',
    },
    en: {
      close: 'Continue', skip: 'Skip this question',
      title: 'One last question…',
      question: ['The average weight loss was 8.7%.', 'Can this figure predict how much weight one person will\u00a0lose?'],
      answers: ['Yes', 'No', 'I’m not sure'],
      feedback: 'No. An average describes a group: one person’s result may be close to it, or far from\u00a0it.',
      example: ['Imagine two people.', '2%', '16%', 'weight loss', 'Their average', '9%', 'Yet neither lost 9%.', 'Fictional example'],
      privacy: 'Your answers stay on your device: they are neither sent nor kept.',
    },
  };

  let dlg, S, asked = false, chosen = null;

  function show(html) {
    dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>${html}</div>`;
    dlg.querySelector('h2').focus();
  }

  // What an average is, to be seen rather than read: a made-up example of two people, whose average is nobody's result
  const PERSON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
  function example() {
    const [title, one, other, unit, average, figure, end, made] = S.example.map(esc);
    const person = value => `<span class="example-person">${PERSON}<b>${value}</b> <span>${unit}</span></span>`;
    return `<div class="example"><p><strong>${title}</strong></p>
      <div class="example-people">${person(one)} ${person(other)}</div>
      <svg class="example-brace" viewBox="0 0 160 26" aria-hidden="true"><path d="M2 2v6q0 6 6 6h62q10 0 10 10q0-10 10-10h62q6 0 6-6V2"/></svg>
      <p class="example-average"><span>${average}</span> <b>${figure}</b></p>
      <p><strong>${end}</strong></p><p>${made}</p></div>`;
  }

  // Resolves when the sheet is closed: true when it was answered or skipped, false for "Back" or Escape. Without an answer, it can be opened again
  async function question() {
    if (asked) return true;
    if (document.querySelector('dialog.quiz')) return false;
    let skipped = false;
    await openSheet();
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.title)}</h2>
      <p class="quiz-q" id="quiz-question"><span>${esc(S.question[0])}</span> <strong>${esc(S.question[1])}</strong></p>
      <div class="quiz-options" role="group" aria-labelledby="quiz-question">${S.answers.map(a => `<button type="button" class="quiz-option" aria-pressed="false">${esc(a)}</button>`).join('')}</div>
      <div class="quiz-feedback" tabindex="-1"></div>
      <p class="quiz-privacy">${esc(S.privacy)}</p>
      <button type="button" class="act main close" hidden>${esc(S.close)}</button>
      <button type="button" class="quiz-skip">${esc(S.skip)}</button>`);
    const sheet = dlg, skip = dlg.querySelector('.quiz-skip');
    skip.addEventListener('click', event => { if (event.detail < 2) { skipped = true; sheet.close(); } });
    const options = dlg.querySelectorAll('.quiz-option');
    options.forEach((option, i) => option.addEventListener('click', event => {
      if (event.detail > 1) return;   // second half of a double click on the previous step
      chosen = i;
      asked = true;
      option.classList.add('chosen');
      option.setAttribute('aria-pressed', 'true');
      options.forEach(o => { o.disabled = true; });
      const feedback = dlg.querySelector('.quiz-feedback');
      feedback.innerHTML = `<p>${esc(S.feedback)}</p>${example()}`;
      dlg.querySelector('.close').hidden = false;
      skip.hidden = true;
      feedback.focus({ preventScroll: true });   // read aloud; not the button, so a held Enter key cannot close the sheet
      feedback.scrollIntoView({ block: 'nearest' });
    }));
    await closed();
    return asked || skipped;
  }

  // An empty sheet in the page's language, for `show` to fill
  async function openSheet() {
    // "About" is being read: wait until it is closed
    const about = document.getElementById('source');
    if (about.open) await new Promise(ok => about.addEventListener('close', ok, { once: true }));
    S = STRINGS[document.documentElement.lang === 'fr' ? 'fr' : 'en'];
    dlg = document.createElement('dialog');
    dlg.className = 'sheet quiz';
    dlg.setAttribute('aria-labelledby', 'quiz-title');
    document.body.appendChild(dlg);
    dlg.showModal();
  }
  // Resolves when the sheet is closed, by its button or by Escape
  function closed() {
    dlg.querySelector('.close').addEventListener('click', () => dlg.close());
    return new Promise(ok => dlg.addEventListener('close', () => { dlg.remove(); ok(); }));
  }

  // From the 100 people to the last screen. With the test link, its questions come in between, once
  let tested = false;
  async function leavePath() {
    const avis = window.TRJ_AVIS;
    if (scene.testing && avis && !tested) {
      if (document.querySelector('dialog.quiz')) return;
      const way = await avis.feedback();   // "Back" or Escape: the reader stays where they were, their answers are kept
      if (!way || way === 'next' && !await question()) return;
      tested = true;
    }
    scene.visit('end');
  }
  // The feedback, for those who ask for it on the last screen; then their answers, to share if they wish
  async function opinion() {
    if (await window.TRJ_AVIS.feedback() === 'next' && !window.TRJ_AVIS.nothing()) scene.visit('bye');
  }

  // The goodbye, or, for those who gave their opinion, their own answers to share first (avis/)
  const page = document.getElementById('closing');
  scene.screens.bye = () => {
    window.TRJ_AVIS?.closing();
    page.scrollTop = 0;
    document.getElementById('closing-title').focus();
  };
  page.querySelector('.replay').addEventListener('click', event => {
    if (event.detail > 1) return;   // second half of a double click on the previous step
    asked = tested = false;
    chosen = null;
    window.TRJ_AVIS?.reset();
    window.TRJ_RETENIR.reset();
    scene.restart();
    scene.rewind();
  });

  // For the readers who pass on their own answers
  const final = lang => ({ question: STRINGS[lang].question.join(' '), answer: STRINGS[lang].answers[chosen] });

  return { question, opinion, leavePath, final, asked: () => asked };
})();
