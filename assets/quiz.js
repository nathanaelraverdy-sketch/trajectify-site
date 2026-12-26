// One question about what an average says, between the six curves and the example of two people (texts and mock-ups of 2026-12-26).
// It is a screen of the path like the others, shown by retenir.js, and it is optional: an answer, or "Skip this question", makes way at once for
// the example of two people. It opens with a few words that suit the answer, then the picture is the same for everybody: no score, no colour for
// right or wrong. The first answer stays: the example would change it. It lives in this page's memory, and is in the text that the reader may share;
// the screen says so.
window.TRJ_QUIZ = (function () {
  'use strict';

  const scene = window.TRJ_SCENE, { escapeHTML: esc } = scene;

  const STRINGS = {
    fr: {
      title: 'Une question',
      fact: 'Dans cette étude, la perte de poids moyenne était de\u00a08,7\u00a0%.', question: 'Qu’est\u2011ce que cela signifie\u00a0?',
      answers: ['La plupart des personnes ont perdu environ 8,7\u00a0% de leur\u00a0poids.', 'Certaines personnes peuvent avoir perdu beaucoup plus, d’autres beaucoup\u00a0moins.', 'Je ne sais\u00a0pas.'],
      replies: [['Pas nécessairement.', 'Une moyenne ne signifie pas que la plupart des personnes ont obtenu ce\u00a0résultat.'],
        ['Exactement.', 'Une même moyenne peut cacher des résultats très\u00a0différents.'],
        ['Prenons un exemple.', 'Deux personnes peuvent obtenir des résultats très différents, même si leur moyenne est proche de celle de\u00a0l’étude.']],
      skip: 'Passer cette question', skipped: '(question passée)', later: 'question d’abord passée, puis\u00a0:',
      privacy: 'Votre réponse n’est pas transmise automatiquement.', shared: 'Elle figurera dans le texte que vous pourrez partager à la\u00a0fin.',
    },
    en: {
      title: 'One question',
      fact: 'In this study, the average weight loss was\u00a08.7%.', question: 'What does that\u00a0mean?',
      answers: ['Most people lost about 8.7% of their\u00a0weight.', 'Some people may have lost much more, others much\u00a0less.', 'I don’t\u00a0know.'],
      replies: [['Not necessarily.', 'An average does not mean that most people had that\u00a0result.'],
        ['Exactly.', 'The same average can hide very different\u00a0results.'],
        ['Let’s take an example.', 'Two people can have very different results, even if their average is close to that of the\u00a0study.']],
      skip: 'Skip this question', skipped: '(question skipped)', later: 'question first skipped, then:',
      privacy: 'Your answer is not sent automatically.', shared: 'It will be in the text that you can share at the\u00a0end.',
    },
  };

  let chosen = null, skipped = false;

  function html(lang) {
    const S = STRINGS[lang];
    return `<p class="quiz-title">${esc(S.title)}</p><h2 tabindex="-1" id="quiz-question"><span>${esc(S.fact)}</span> <span>${esc(S.question)}</span></h2>
      <div class="choices" role="group" aria-labelledby="quiz-question">${S.answers.map((a, i) => `<button type="button" class="choice" data-answer="${i}" aria-pressed="${i === chosen}"${answered() ? ' disabled' : ''}>${esc(a)}<i aria-hidden="true"></i></button>`).join('')}</div>
      <p class="quiz-privacy">${esc(S.privacy)}${window.TRJ_AVIS ? ` ${esc(S.shared)}` : ''}</p>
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
  // The words above the example. Without an answer, those of "I don't know"
  const reply = lang => STRINGS[lang].replies[chosen ?? 2];
  // To the example, answered or not
  function leave() {
    if (!answered()) skipped = true;
    scene.visit('example');
  }

  // "Start again": nothing is left of the visit before
  function restart() {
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

  return { leave, html, reply, answered, answer, final, restart };
})();
