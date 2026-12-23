// "Le test de la courbe": what follows the 100 lines. The five groups of the study, what to remember
// (retenir.js), the optional feedback (avis/), a single question, then the closing message and "Learn more". Each answer
// gets its own explanation: no score, nobody is told they are wrong. The answer stays on this page.
window.TRJ_QUIZ = (function () {
  'use strict';

  const { GROUPS } = window.TRJ_COURBE;
  const { escapeHTML: esc } = window.TRJ_SCENE;
  const OPEN_DELAY = 6000;   // time to look at the chart before the sheet opens

  // What an average is, for those who answered "Yes" or "I'm not sure"
  const [few, , , more, most] = GROUPS;
  const explainFr = [
    'Imaginons deux personnes. L’une perd 2 % de son poids, l’autre 16 %. Leur moyenne est de 9 %. Pourtant, aucune des deux n’a perdu 9 %.',
    `Dans l’étude aussi, les résultats variaient beaucoup. Sur 100 personnes, environ ${few} ont perdu moins de 5 % de leur poids, sont restées stables ou ont pris du poids. Environ ${more + most} ont perdu 15 % ou plus.`,
  ];
  const explainEn = [
    'Imagine two people. One loses 2% of their body weight, the other 16%. Their average is 9%. Yet neither of them lost 9%.',
    `Results varied widely in the study too. Out of 100 people, about ${few} lost less than 5% of their body weight, stayed stable or gained weight. About ${more + most} lost 15% or more.`,
  ];
  const STRINGS = {
    fr: {
      groupsTitle: 'Après un an, sur 100 personnes de l’étude, environ :',
      groups: ['ont perdu moins de 5 % de leur poids, sont restées stables ou ont pris du poids', 'ont perdu de 5 à moins de 10 %', 'ont perdu de 10 à moins de 15 %', 'ont perdu de 15 à moins de 20 %', 'ont perdu 20 % ou plus'],
      base: 'Les pourcentages sont calculés sur le poids de départ.',
      moreGroups: [['Moins de 5\u00a0%', 'ou prise de poids'], ['5 à 10\u00a0%'], ['10 à 15\u00a0%'], ['15 à 20\u00a0%'], ['20\u00a0% ou plus']],
      heads: ['Perte de poids', 'Personnes'],
      average: `La perte moyenne dans l’étude est de 8,7 %, mais seules ${GROUPS[1]} personnes sur 100 environ ont perdu entre 5 et 10 %.`,
      next: 'Continuer', back: 'Retour',
      title: 'Une dernière question…',
      question: 'Dans cette étude, les personnes ont perdu en moyenne 8,7 % de leur poids après un an. Est‑ce que cela veut dire que vous perdrez aussi 8,7 % ?',
      answers: ['Oui', 'Non', 'Je ne sais pas'],
      // In the order of the answers
      feedback: [
        ['Pas forcément : 8,7 % est la moyenne des personnes de l’étude, pas le résultat de chacun.', ...explainFr],
        ['C’est bien cela : 8,7 % est la moyenne des personnes de l’étude, pas le résultat de chacun.', 'C’est ce que Trajectify voulait vous montrer : derrière une même moyenne, il y a des résultats très différents. Certaines personnes ont perdu plus, d’autres moins, et certaines ont pris du poids.'],
        ['C’est normal d’hésiter : une moyenne parle d’un groupe, pas d’une personne.', ...explainFr],
      ],
      keep: 'Une moyenne ne peut pas vous dire quel sera votre propre résultat.',
      privacy: 'Vos réponses restent sur votre appareil : elles ne sont ni envoyées, ni conservées.',
    },
    en: {
      groupsTitle: 'After one year, out of 100 people in the study, about:',
      groups: ['lost less than 5% of their body weight, stayed stable or gained weight', 'lost 5% to under 10%', 'lost 10% to under 15%', 'lost 15% to under 20%', 'lost 20% or more'],
      base: 'Percentages are based on starting body weight.',
      moreGroups: [['Less than 5%', 'or weight gain'], ['5% to 10%'], ['10% to 15%'], ['15% to 20%'], ['20% or more']],
      heads: ['Weight loss', 'People'],
      average: `The average loss in the study is 8.7%, but only about ${GROUPS[1]} people in 100 lost between 5% and 10%.`,
      next: 'Continue', back: 'Back',
      title: 'One last question…',
      question: 'In this study, people lost an average of 8.7% of their body weight after one year. Does this mean you will also lose 8.7%?',
      answers: ['Yes', 'No', 'I’m not sure'],
      feedback: [
        ['Not necessarily: 8.7% is the average for the people in the study, not everyone’s result.', ...explainEn],
        ['That’s right: 8.7% is the average for the people in the study, not everyone’s result.', 'This is what Trajectify set out to show you: behind a single average, there are very different results. Some people lost more, others less, and some gained weight.'],
        ['It’s normal to hesitate: an average describes a group, not one person.', ...explainEn],
      ],
      keep: 'An average cannot tell you what your own result will be.',
      privacy: 'Your answers stay on your device: they are neither sent nor kept.',
    },
  };

  let dlg, S, timer, opened = false, asked = false, chosen = null;

  function show(html) {
    dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>${html}</div>`;
    dlg.querySelector('h2').focus();
  }

  // Resolves when the reader goes on (Escape included)
  async function groups() {
    await openSheet();
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.groupsTitle)}</h2>
      <ul class="groups">${GROUPS.map((n, i) => `<li><b>${n}</b> <span>${esc(S.groups[i])}</span><span class="track" aria-hidden="true"><i style="width:${n}%"></i></span></li>`).join('')}</ul>
      <p class="quiz-note">${esc(S.base)}</p>
      <button type="button" class="act main close">${esc(S.next)}</button>`);
    return closed();
  }

  // The same groups as bars, behind "Learn more" (retenir.js). Resolves when the reader goes back
  async function moreGroups() {
    await openSheet();
    dlg.classList.add('more-groups');
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.groupsTitle)}</h2>
      <p class="groups-heads" aria-hidden="true"><span>${esc(S.heads[0])}</span><span>${esc(S.heads[1])}</span></p>
      <ul class="groups" role="list">${GROUPS.map((n, i) => `<li><span>${esc(S.moreGroups[i][0])}${S.moreGroups[i][1] ? ` <small>${esc(S.moreGroups[i][1])}</small>` : ''}</span> <span class="track" aria-hidden="true"><i style="width:${n / Math.max(...GROUPS) * 100}%"></i></span> <b>${n}</b></li>`).join('')}</ul>
      <p class="groups-average">${esc(S.average)}</p>
      <button type="button" class="act main close">${esc(S.back)}</button>`);
    return closed();
  }

  // Asked once per visit. Resolves when the sheet is closed
  async function question() {
    if (asked) return;
    asked = true;
    await openSheet();
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.title)}</h2>
      <p class="quiz-q" id="quiz-question">${esc(S.question)}</p>
      <div class="quiz-options" role="group" aria-labelledby="quiz-question">${S.answers.map(a => `<button type="button" class="quiz-option" aria-pressed="false">${esc(a)}</button>`).join('')}</div>
      <div class="quiz-feedback" tabindex="-1"></div>
      <p class="quiz-privacy">${esc(window.TRJ_AVIS?.privacy() ?? S.privacy)}</p>
      <button type="button" class="act main close" hidden>${esc(S.next)}</button>`);
    const options = dlg.querySelectorAll('.quiz-option');
    options.forEach((option, i) => option.addEventListener('click', event => {
      if (event.detail > 1) return;   // second half of a double click on the previous step
      chosen = i;
      option.classList.add('chosen');
      option.setAttribute('aria-pressed', 'true');
      options.forEach(o => { o.disabled = true; });
      const feedback = dlg.querySelector('.quiz-feedback');
      feedback.innerHTML = `${S.feedback[i].map(text => `<p>${esc(text)}</p>`).join('')}<p class="quiz-keep">${esc(S.keep)}</p>`;
      dlg.querySelector('.close').hidden = false;
      feedback.focus({ preventScroll: true });   // read aloud; not the button, so a held Enter key cannot close the sheet
      feedback.scrollIntoView({ block: 'nearest' });
    }));
    return closed();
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

  // The closing message, alone on the screen
  const covered = document.querySelectorAll('.slot, .area, .foot');
  function closing(shown) {
    document.getElementById('closing').hidden = !shown;
    covered.forEach(e => { e.inert = shown; });
    if (!shown) return;
    document.getElementById('closing-title').focus();
    window.TRJ_AVIS?.closing();
    window.TRJ_RETENIR.offer(moreGroups);
  }

  async function run() {
    // "About" is being read: wait until it is closed
    const about = document.getElementById('source');
    if (about.open) { about.addEventListener('close', openAfterReveal, { once: true }); return; }
    opened = true;
    await groups();
    await window.TRJ_RETENIR.remember();
    await window.TRJ_AVIS?.feedback();   // optional feedback, only when build.mjs adds it
    await question();
    closing(true);
  }

  // Called each time the result is shown (also after a resize or a language change): opens once per result.
  function openAfterReveal() {
    if (opened) return;
    clearTimeout(timer);
    timer = setTimeout(run, OPEN_DELAY);
  }
  // "Play again"
  function reset() {
    clearTimeout(timer);
    opened = false;
    closing(false);
    window.TRJ_RETENIR.leave();
  }

  // For the readers who pass on their own answers
  const final = lang => ({ question: STRINGS[lang].question, answer: STRINGS[lang].answers[chosen] });

  return { openAfterReveal, reset, final };
})();
