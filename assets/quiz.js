// One question about what an average says, between the six curves and the closing message, and the goodbye.
// It is a screen of the path like the others (Violeta, 2026-12-25), shown by retenir.js: it cannot be skipped, "I'm not sure" is always
// possible, and "Continue" waits for an answer. No score, nobody is told they are right or wrong: every answer gets the same explanation, on
// the same screen. The first answer stays: it was given before the explanation. It lives in this page's memory, and is in the text that the
// reader may share only with the test link (?test); the screen says so.
window.TRJ_QUIZ = (function () {
  'use strict';

  const scene = window.TRJ_SCENE, { escapeHTML: esc } = scene;

  const STRINGS = {
    fr: {
      title: 'Une dernière question',
      question: 'La moyenne permet\u2011elle, à\u00a0elle\u00a0seule, de prévoir la perte de poids d’une\u00a0personne\u00a0?',
      answers: ['Oui', 'Non', 'Je ne sais pas'],
      feedback: 'Pas à elle seule. Une moyenne décrit un groupe\u00a0: le résultat d’une personne peut en être proche, ou très éloigné.',
      example: ['Imaginons deux personnes.', '2\u00a0%', '16\u00a0%', 'de perte de poids', 'Leur moyenne', '9\u00a0%', 'Pourtant, aucune des deux n’a perdu\u00a09\u00a0%.', 'Exemple fictif'],
      privacy: 'Votre réponse n’est pas transmise automatiquement.', shared: 'Elle figurera dans le texte que vous pourrez partager à la\u00a0fin.',
    },
    en: {
      title: 'One last question',
      question: 'Can the average, on\u00a0its\u00a0own, predict how much weight one person will\u00a0lose?',
      answers: ['Yes', 'No', 'I’m not sure'],
      feedback: 'Not on its own. An average describes a group: one person’s result may be close to it, or far from\u00a0it.',
      example: ['Imagine two people.', '2%', '16%', 'weight loss', 'Their average', '9%', 'Yet neither lost 9%.', 'Fictional example'],
      privacy: 'Your answer is not sent automatically.', shared: 'It will be in the text that you can share at the\u00a0end.',
    },
  };

  let chosen = null;

  // What an average is, to be seen rather than read: a made-up example of two people, whose average is nobody's result
  const PERSON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
  function example(S) {
    const [title, one, other, unit, average, figure, end, made] = S.example.map(esc);
    const person = value => `<span class="example-person">${PERSON}<b>${value}</b> <span>${unit}</span></span>`;
    return `<div class="example"><p><strong>${title}</strong></p>
      <div class="example-people">${person(one)} ${person(other)}</div>
      <svg class="example-brace" viewBox="0 0 160 26" aria-hidden="true"><path d="M2 2v6q0 6 6 6h62q10 0 10 10q0-10 10-10h62q6 0 6-6V2"/></svg>
      <p class="example-average"><span>${average}</span> <b>${figure}</b></p>
      <p><strong>${end}</strong></p><p>${made}</p></div>`;
  }

  // The screen, answered or not
  function html(lang) {
    const S = STRINGS[lang], done = answered();
    return `<p class="quiz-title">${esc(S.title)}</p><h2 tabindex="-1" id="quiz-question">${esc(S.question)}</h2>
      <div class="choices${done ? ' answered' : ''}" role="group" aria-labelledby="quiz-question">${S.answers.map((a, i) => `<button type="button" class="choice" data-answer="${i}" aria-pressed="${i === chosen}"${done ? ' disabled' : ''}>${esc(a)}<i aria-hidden="true"></i></button>`).join('')}</div>
      ${done ? explanation(S)
        : `<p class="quiz-privacy">${esc(S.privacy)}${scene.testing && window.TRJ_AVIS ? ` ${esc(S.shared)}` : ''}</p>`}`;
  }
  const explanation = S => `<div class="quiz-open"><div class="quiz-feedback" tabindex="-1"><p>${esc(S.feedback)}</p>${example(S)}</div></div>`;
  // On the screen already there: the answer stays, and the explanation opens under it
  function explain(root, lang) {
    root.querySelectorAll('.choice').forEach((choice, i) => { choice.disabled = true; choice.setAttribute('aria-pressed', String(i === chosen)); });
    root.querySelector('.choices').classList.add('answered');
    root.querySelector('.quiz-privacy').outerHTML = explanation(STRINGS[lang]);
  }
  const answered = () => chosen !== null;
  const answer = i => { chosen ??= i; };

  // From the six curves to the question. With the test link, the open question comes first, once
  let tested = false;
  async function leavePath() {
    const avis = window.TRJ_AVIS;
    if (scene.testing && avis && !tested) {
      if (document.querySelector('dialog.quiz')) return;
      if (!await avis.kept()) return;   // "Back" or Escape: the reader stays where they were, their answer is kept
      tested = true;
    }
    scene.visit('question');
  }

  // The goodbye. With the test link, the reader's own answers to share come first (avis/)
  const page = document.getElementById('closing');
  scene.screens.bye = () => {
    window.TRJ_AVIS?.closing();
    page.scrollTop = 0;
    document.getElementById('closing-title').focus();
  };
  page.querySelector('.replay').addEventListener('click', event => {
    if (event.detail > 1) return;   // second half of a double click on the previous step
    tested = false;
    chosen = null;
    window.TRJ_AVIS?.reset();
    window.TRJ_RETENIR.reset();
    scene.restart();
    scene.rewind();
  });

  // For the readers who pass on their own answers
  const final = lang => ({ question: STRINGS[lang].question, answer: STRINGS[lang].answers[chosen] });

  return { leavePath, html, explain, answered, answer, final };
})();
