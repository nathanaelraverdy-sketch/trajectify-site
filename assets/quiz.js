// One question about what an average says, between the six curves and the example of two people (texts and mock-ups of 2026-12-26).
// It is a screen of the path like the others, shown by retenir.js, and it is optional: an answer, or "Skip this question", makes way at once for
// the example, the same for everybody. No score, nobody is told they are right or wrong. The first answer stays: the example would change it. It lives in this page's memory, and is in the text that the reader may share only with the test link
// (?test); the screen says so.
window.TRJ_QUIZ = (function () {
  'use strict';

  const scene = window.TRJ_SCENE, { escapeHTML: esc } = scene;

  const STRINGS = {
    fr: {
      title: 'Une question',
      fact: 'Dans cette étude, la perte de poids moyenne était de\u00a08,7\u00a0%.', question: 'Qu’est\u2011ce que cela signifie\u00a0?',
      answers: ['La plupart des personnes ont perdu environ 8,7\u00a0% de leur\u00a0poids.', 'Les pertes de poids peuvent être très différentes d’une personne à\u00a0l’autre.', 'Je ne sais\u00a0pas.'],
      skip: 'Passer cette question', skipped: '(question passée)', later: 'question d’abord passée, puis\u00a0:',
      privacy: 'Votre réponse n’est pas transmise automatiquement.', shared: 'Elle figurera dans le texte que vous pourrez partager à la\u00a0fin.',
    },
    en: {
      title: 'One question',
      fact: 'In this study, the average weight loss was\u00a08.7%.', question: 'What does that\u00a0mean?',
      answers: ['Most people lost about 8.7% of their\u00a0weight.', 'Weight loss can differ greatly from one person to\u00a0another.', 'I don’t\u00a0know.'],
      skip: 'Skip this question', skipped: '(question skipped)', later: 'question first skipped, then:',
      privacy: 'Your answer is not sent automatically.', shared: 'It will be in the text that you can share at the\u00a0end.',
    },
  };

  let chosen = null, skipped = false;

  function html(lang) {
    const S = STRINGS[lang];
    return `<p class="quiz-title">${esc(S.title)}</p><h2 tabindex="-1" id="quiz-question"><span>${esc(S.fact)}</span> <span>${esc(S.question)}</span></h2>
      <div class="choices" role="group" aria-labelledby="quiz-question">${S.answers.map((a, i) => `<button type="button" class="choice" data-answer="${i}" aria-pressed="${i === chosen}"${answered() ? ' disabled' : ''}>${esc(a)}<i aria-hidden="true"></i></button>`).join('')}</div>
      <p class="quiz-privacy">${esc(S.privacy)}${scene.testing && window.TRJ_AVIS ? ` ${esc(S.shared)}` : ''}</p>
      <button type="button" class="quiz-skip" data-act="skip"${answered() ? ' hidden' : ''}>${esc(S.skip)}</button>`;
  }
  const answered = () => chosen !== null;
  function answer(i, root) {
    if (answered()) return;
    chosen = i;
    root.querySelectorAll('.choice').forEach((choice, n) => choice.setAttribute('aria-pressed', String(n === i)));
    window.TRJ_AVIS?.changed();
    leave();
  }
  // To the example, answered or not
  function leave() {
    if (!answered()) skipped = true;
    scene.visit('example');
  }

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

  // "Start again": nothing is left of the visit before
  function restart() {
    tested = false;
    chosen = null;
    skipped = false;
    window.TRJ_AVIS?.reset();
    window.TRJ_RETENIR.reset();
    scene.restart();
    scene.rewind();
  }

  // For the readers who pass on their own answers. A skipped question can still be answered on the way back: the text then says it
  function final(lang) {
    const S = STRINGS[lang], said = S.answers[chosen];
    return { question: `${S.fact} ${S.question}`, answer: said && skipped ? `(${S.later}) ${said}` : said ?? (skipped ? S.skipped : undefined) };
  }

  return { leavePath, leave, html, answered, answer, final, restart };
})();
