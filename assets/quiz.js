// "Le test de la courbe": what follows the 100 lines. What to remember (retenir.js),
// the optional feedback (avis/), a single question, sending one's answers, then "Thank you". Each answer
// gets its own explanation: no score, nobody is told they are wrong. The answer stays on this page.
window.TRJ_QUIZ = (function () {
  'use strict';

  const { GROUPS } = window.TRJ_COURBE;
  const { escapeHTML: esc } = window.TRJ_SCENE;

  // What an average is, for those who answered "Yes" or "I'm not sure"
  // (a made-up example, then the study in words: 8.7 % is its one figure on the main path)
  const explainFr = [
    'Imaginons deux personnes. L’une perd 2 % de son poids, l’autre 16 %. Leur moyenne est de 9 %. Pourtant, aucune des deux n’a perdu 9 %.',
    'Dans l’étude aussi, les résultats variaient beaucoup. Certaines personnes ont perdu beaucoup plus que la moyenne. D’autres ont perdu moins, ou ont pris du poids.',
  ];
  const explainEn = [
    'Imagine two people. One loses 2% of their body weight, the other 16%. Their average is 9%. Yet neither of them lost 9%.',
    'Results varied widely in the study too. Some people lost much more than the average. Others lost less, or gained weight.',
  ];
  const STRINGS = {
    fr: {
      groupsTitle: 'Après un an, sur 100 personnes de l’étude, environ :',
      groups: [['Moins de 5\u00a0%', 'ou prise de poids'], ['5 à 10\u00a0%'], ['10 à 15\u00a0%'], ['15 à 20\u00a0%'], ['20\u00a0% ou plus']],
      heads: ['Perte de poids', 'Personnes'],
      average: `La perte moyenne dans l’étude est de 8,7 %, mais seules ${GROUPS[1]} personnes sur 100 environ ont perdu entre 5 et 10 %.`,
      examples: 'Les cinq courbes illustratives n’indiquent pas si chaque situation est fréquente ou rare.',
      next: 'Continuer', last: 'Voir la dernière étape', finish: 'Terminer', back: 'Retour',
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
      groups: [['Less than 5%', 'or weight gain'], ['5% to 10%'], ['10% to 15%'], ['15% to 20%'], ['20% or more']],
      heads: ['Weight loss', 'People'],
      average: `The average loss in the study is 8.7%, but only about ${GROUPS[1]} people in 100 lost between 5% and 10%.`,
      examples: 'The five illustrative curves do not show how common each situation is.',
      next: 'Continue', last: 'Go to the last step', finish: 'Finish', back: 'Back',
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

  let dlg, S, asked = false, chosen = null;

  function show(html) {
    dlg.innerHTML = `<div class="sheet-body"><div class="grabber"></div>${html}</div>`;
    dlg.querySelector('h2').focus();
  }

  // The five groups of the study as bars, behind "Learn more" (retenir.js). Resolves with 'back', or 'go' for the
  // main button, whose words come from `label(lang)`
  async function groups(label) {
    await openSheet();
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.groupsTitle)}</h2>
      <p class="groups-heads" aria-hidden="true"><span>${esc(S.heads[0])}</span><span>${esc(S.heads[1])}</span></p>
      <ul class="groups" role="list">${GROUPS.map((n, i) => `<li><span>${esc(S.groups[i][0])}${S.groups[i][1] ? ` <small>${esc(S.groups[i][1])}</small>` : ''}</span> <span class="track" aria-hidden="true"><i style="width:${n / Math.max(...GROUPS) * 100}%"></i></span> <b>${n}</b></li>`).join('')}</ul>
      <p class="groups-average">${esc(S.average)}</p>
      <p class="groups-examples">${esc(S.examples)}</p>
      <div class="groups-next"><button type="button" class="act back">${esc(S.back)}</button><button type="button" class="act main close">${esc(label(document.documentElement.lang === 'fr' ? 'fr' : 'en'))}</button></div>`);
    let choice = 'back';   // Escape included
    dlg.querySelector('.back').addEventListener('click', () => dlg.close());
    dlg.querySelector('.close').addEventListener('click', () => { choice = 'go'; });
    await closed();
    return choice;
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
      <button type="button" class="act main close" hidden>${esc(window.TRJ_AVIS ? S.last : S.finish)}</button>`);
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

  // The closing screen
  const covered = document.querySelectorAll('.slot, .area, .foot');
  function closing(shown) {
    document.getElementById('closing').hidden = !shown;
    covered.forEach(e => { e.inert = shown; });
    if (!shown) return;
    document.getElementById('closing-title').focus();
    window.TRJ_AVIS?.closing();
  }

  async function run() {
    await window.TRJ_RETENIR.remember(groups);
    await window.TRJ_AVIS?.feedback();   // optional feedback, only when build.mjs adds it
    await question();
    await window.TRJ_AVIS?.send();   // the reader's own answers
    closing(true);
  }

  // Called each time the result is shown (also after a resize or a language change): the reader looks at the chart as
  // long as they like, then presses "Continue"
  const next = document.getElementById('next'), button = next.querySelector('button');
  let waiting = false, opened = false, shown;
  function start() {
    if (opened) return;
    button.textContent = STRINGS[document.documentElement.lang === 'fr' ? 'fr' : 'en'].next;
    next.classList.remove('out');
    if (waiting) return;
    waiting = true;
    shown = performance.now();
    button.addEventListener('click', press);
  }
  function press() {
    if (performance.now() - shown < 400) return;   // second half of a double click on the previous step
    button.removeEventListener('click', press);
    next.classList.add('out');
    waiting = false;
    opened = true;
    run();
  }
  // "Play again", on the closing screen
  function reset() {
    opened = false;
    closing(false);
    window.TRJ_RETENIR.leave();
  }

  // For the readers who pass on their own answers
  const final = lang => ({ question: STRINGS[lang].question, answer: STRINGS[lang].answers[chosen] });

  return { start, reset, final, asked: () => asked };
})();
