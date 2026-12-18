// "Le test de la courbe": short comprehension quiz, opened from the result screen (button #quiz-open).
// Quiz answers and score stay on this page.
window.TRJ_QUIZ = (function () {
  'use strict';
  const AGGREGATE_ANSWERS = false;
  const STRINGS = {
    fr: {
      title: 'Avez-vous bien lu le graphique ?', button: 'Quiz',
      intro: '5 situations, une correction après chaque réponse.',
      next: 'Question suivante', finish: 'Voir le résultat', close: 'Fermer', again: 'Recommencer',
      right: 'Exact.', wrong: 'Pas tout à fait.',
      score: 'Compréhension du graphique : {n} sur {total}.',
      keep: 'La moyenne résume un groupe. Une moyenne ne peut pas vous dire ce qui va vous arriver. Pour toute question sur votre traitement, parlez-en à votre médecin.',
      privacy: 'Vos réponses restent sur votre appareil : elles ne sont ni envoyées, ni conservées.',
      questions: [
        { q: 'Après 3 mois, Lina a perdu moins de poids que la moyenne du graphique. Est-ce forcément un échec ?',
          a: ['Oui, la moyenne est le minimum à atteindre.', 'Non, la perte de poids peut s’accentuer plus tard.', 'Oui, seul le début du parcours compte.'],
          ok: 1, why: 'Sur le graphique, certaines courbes descendent peu au début, puis beaucoup plus par la suite. Lina peut en parler à son médecin.' },
        { q: 'Malik a perdu beaucoup moins de poids que son amie Zoé en un an, avec le même traitement. Comment comprendre cet écart ?',
          a: ['Le résultat de Zoé est la référence pour Malik.', 'Un tel écart indique une erreur de mesure.', 'Deux personnes peuvent avoir des résultats très différents.'],
          ok: 2, why: 'À droite du graphique, les lignes sont très espacées. Pour un même traitement, les résultats peuvent varier beaucoup d’une personne à l’autre.' },
        { q: 'Après 6 mois, le poids de Sofia remonte un peu. Que montre le graphique à ce sujet ?',
          a: ['Certaines courbes remontent aussi par moments.', 'Toutes les courbes remontent après 6 mois.', 'La courbe indique la raison de cette remontée.'],
          ok: 0, why: "Certaines lignes remontent un peu, sans que le graphique en indique la raison. N'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin." },
        { q: 'Hugo veut connaître son poids dans un an. Que peut-il lire au bout de la ligne « Moyenne » ?',
          a: ['Le poids qu’il doit viser.', 'La variation moyenne du poids du groupe.', 'Sa perte de poids minimale.'],
          ok: 1, why: 'Sur le graphique, les lignes se terminent à des niveaux différents. Une moyenne ne peut pas vous dire ce qui va vous arriver.' },
        { q: 'Aïcha croit que les 100 lignes retracent le poids de 100 vrais patients. Comment lui expliquer ces lignes ?',
          a: ['Ce sont les parcours de patients dont on a retiré les noms.', 'Ce sont les 100 parcours les plus fréquents de l’étude.', 'Ce sont des exemples construits à partir de résultats publiés.'],
          ok: 2, why: 'Les 100 lignes du graphique sont des exemples créés à partir de résultats publiés. Aucune ne retrace le parcours réel d’un patient.' },
      ],
    },
    en: {
      title: 'Did you read the chart right?', button: 'Quiz',
      intro: '5 situations, with feedback after each answer.',
      next: 'Next question', finish: 'See my result', close: 'Close', again: 'Start again',
      right: 'Correct.', wrong: 'Not quite.',
      score: 'Understanding the chart: {n} out of {total}.',
      keep: 'The average sums up a group. An average cannot tell you what will happen to you. If you have questions about your treatment, talk to your doctor.',
      privacy: 'Your answers stay on your device: they are neither sent nor kept.',
      questions: [
        { q: 'After 3 months, Lina has lost less weight than the average shown on the chart. Does that necessarily mean failure?',
          a: ['Yes, the average is the minimum to reach.', 'No, weight loss can pick up later.', 'Yes, only the start matters.'],
          ok: 1, why: 'On the chart, some lines dip only slightly at first, then drop much more later on. Lina can talk to her doctor about it.' },
        { q: 'Over a year, Malik lost much less weight than his friend Zoé on the same treatment. How can we make sense of the difference?',
          a: ['Zoé’s result is the benchmark for Malik.', 'A gap like this means there was a measurement error.', 'Two people can have very different results.'],
          ok: 2, why: 'The lines are far apart on the right of the chart. With the same treatment, results can vary widely from person to person.' },
        { q: 'After 6 months, Sofia’s weight goes back up a little. What does the chart show about this?',
          a: ['Some lines also go back up at times.', 'All the lines go back up after 6 months.', 'The line shows the reason for the rise.'],
          ok: 0, why: 'Some lines go back up a little, but the chart doesn’t tell us why. Do not stop or change your treatment without talking to your doctor.' },
        { q: 'Hugo wants to know what he’ll weigh in a year. What can he read at the end of the “Average” line?',
          a: ['The weight he should aim for.', 'The average weight change for the group.', 'The minimum amount of weight he’ll lose.'],
          ok: 1, why: 'On the chart, the lines end at different levels. An average cannot tell you what will happen to you.' },
        { q: 'Aïcha thinks the 100 lines track the weight of 100 real patients. How would you explain these lines to her?',
          a: ['They show real patients’ journeys with the names removed.', 'They show the 100 most common journeys in the study.', 'They are examples based on published results.'],
          ok: 2, why: 'The 100 lines on the chart are examples based on published results. None of them tracks a real patient’s journey.' },
      ],
    },
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function mount() {
    const btn = document.getElementById('quiz-open');
    if (!btn) return;
    const dlg = document.createElement('dialog');
    dlg.className = 'sheet quiz';
    dlg.setAttribute('aria-labelledby', 'quiz-title');
    document.body.appendChild(dlg);
    let S, i, score, answered;
    const lang = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
    const label = () => { btn.querySelector('span').textContent = STRINGS[lang()].button; };
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    label();

    function render() {
      const Q = S.questions[i];
      dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>
        <h2 id="quiz-title">${esc(S.title)}</h2>
        <p class="quiz-step">${i + 1} / ${S.questions.length}${i === 0 ? ' · ' + esc(S.intro) : ''}</p>
        <p class="quiz-q">${esc(Q.q)}</p>
        <div class="quiz-options" role="group">${Q.a.map((a, k) => `<button type="button" class="quiz-option" data-k="${k}">${esc(a)}</button>`).join('')}</div>
        <div class="quiz-feedback" aria-live="polite"></div>
        <button type="button" class="act main close quiz-next" hidden>${esc(i + 1 < S.questions.length ? S.next : S.finish)}</button>
      </div>`;
      answered = false;
      dlg.querySelectorAll('.quiz-option').forEach(b => b.addEventListener('click', () => choose(Number(b.dataset.k))));
      dlg.querySelector('.quiz-next').addEventListener('click', () => { i += 1; i < S.questions.length ? render() : end(); });
    }
    function choose(k) {
      if (answered) return;
      answered = true;
      const Q = S.questions[i];
      if (k === Q.ok) score += 1;
      dlg.querySelectorAll('.quiz-option').forEach(b => {
        const n = Number(b.dataset.k);
        b.disabled = true;
        if (n === Q.ok) b.classList.add('ok');
        else if (n === k) b.classList.add('no');
      });
      dlg.querySelector('.quiz-feedback').innerHTML = `<p><b>${esc(k === Q.ok ? S.right : S.wrong)}</b> ${esc(Q.why)}</p>`;
      const next = dlg.querySelector('.quiz-next');
      next.hidden = false;
      next.focus();
    }
    function end() {
      dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>
        <h2 id="quiz-title">${esc(S.title)}</h2>
        <p class="quiz-score">${esc(S.score.replace('{n}', score).replace('{total}', S.questions.length))}</p>
        <p class="quiz-keep">${esc(S.keep)}</p>
        <p class="quiz-privacy">${esc(S.privacy)}</p>
        <div class="quiz-end"><button type="button" class="act quiz-again">${esc(S.again)}</button>
        <button type="button" class="act main quiz-close">${esc(S.close)}</button></div></div>`;
      dlg.querySelector('.quiz-again').addEventListener('click', start);
      dlg.querySelector('.quiz-close').addEventListener('click', () => dlg.close());
    }
    function start() { S = STRINGS[lang()]; i = 0; score = 0; render(); }
    btn.addEventListener('click', () => {
      start();
      dlg.showModal();
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
  return { mount };
})();
