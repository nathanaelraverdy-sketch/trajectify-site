// "Le test de la courbe": what follows the average. What to remember (retenir.js),
// the optional feedback (avis/), a single question, then the closing screen, where one's own answers can be shared. Each answer
// gets its own explanation: no score, nobody is told they are wrong. The answer stays on this page.
window.TRJ_QUIZ = (function () {
  'use strict';

  const { GROUPS } = window.TRJ_COURBE;
  const { escapeHTML: esc } = window.TRJ_SCENE;

  const STRINGS = {
    fr: {
      groupsTitle: 'Après un an, sur 100 personnes de l’étude, environ :',
      groups: [['Moins de 5\u00a0%', 'ou prise de poids'], ['5 à 10\u00a0%'], ['10 à 15\u00a0%'], ['15 à 20\u00a0%'], ['20\u00a0% ou plus']],
      heads: ['Perte de poids', 'Personnes'],
      average: `La perte moyenne dans l’étude est de 8,7 %, mais seules ${GROUPS[1]} personnes sur 100 environ ont perdu entre 5 et 10 %.`,
      examples: 'Les cinq courbes illustratives n’indiquent pas si chaque situation est fréquente ou rare.',
      last: 'Dernière étape', finish: 'Terminer', back: 'Retour',
      title: 'Une dernière question…',
      question: ['Dans cette étude, la perte de poids moyenne était de 8,7\u00a0%.', 'Cela signifie-t-il que la plupart des personnes ont perdu environ 8,7\u00a0% de leur\u00a0poids\u00a0?'],
      answers: ['Oui', 'Non', 'Je ne sais pas'],
      // In the order of the answers
      feedback: ['Non, pas nécessairement.', 'C’est bien cela\u00a0: pas nécessairement.', 'Pas nécessairement. C’est normal d’hésiter.'],
      example: ['Imaginons deux personnes.', '2\u00a0% de perte', '16\u00a0% de perte', 'Leur moyenne\u00a0:', '9\u00a0%', 'Pourtant, aucune des deux n’a perdu 9\u00a0%.'],
      keep: 'La moyenne décrit un groupe. Elle ne prédit pas votre résultat.',
      privacy: 'Vos réponses restent sur votre appareil : elles ne sont ni envoyées, ni conservées.',
    },
    en: {
      groupsTitle: 'After one year, out of 100 people in the study, about:',
      groups: [['Less than 5%', 'or weight gain'], ['5% to 10%'], ['10% to 15%'], ['15% to 20%'], ['20% or more']],
      heads: ['Weight loss', 'People'],
      average: `The average loss in the study is 8.7%, but only about ${GROUPS[1]} people in 100 lost between 5% and 10%.`,
      examples: 'The five illustrative curves do not show how common each situation is.',
      last: 'Last step', finish: 'Finish', back: 'Back',
      title: 'One last question…',
      question: ['In this study, the average weight loss was 8.7%.', 'Does this mean that most people lost about 8.7% of their body\u00a0weight?'],
      answers: ['Yes', 'No', 'I’m not sure'],
      feedback: ['No, not necessarily.', 'That’s right: not necessarily.', 'Not necessarily. It’s normal to hesitate.'],
      example: ['Imagine two people.', '2% loss', '16% loss', 'Their average:', '9%', 'Yet neither lost 9%.'],
      keep: 'An average describes a group. It cannot predict your own result.',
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

  // What an average is, to be seen rather than read: a made-up example of two people, whose average is nobody's result
  const PERSON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
  function example() {
    const [title, one, other, average, figure, end] = S.example, scale = 18;   // the whole width, in %
    const person = (value, words) => `<span class="example-person">${PERSON}<span class="example-track"><i style="width:${value / scale * 100}%"></i></span><b>${esc(words)}</b></span>`;
    return `<div class="example"><p>${esc(title)}</p>
      <div class="example-chart" style="--average:${9 / scale}">${person(2, one)} ${person(16, other)} <span class="example-average"><span>${esc(average)} <b>${esc(figure)}</b></span></span></div>
      <p>${esc(end)}</p></div>`;
  }

  // Asked once per visit. Resolves when the sheet is closed
  async function question() {
    if (asked) return;
    asked = true;
    await openSheet();
    show(`<h2 id="quiz-title" tabindex="-1">${esc(S.title)}</h2>
      <p class="quiz-q" id="quiz-question">${esc(S.question[0])} <strong>${esc(S.question[1])}</strong></p>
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
      feedback.innerHTML = `<p>${esc(S.feedback[i])}</p>${example()}<p class="quiz-keep">${esc(S.keep)}</p>`;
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
    // Optional feedback, only when build.mjs adds it. It can end the visit, without the last question
    if (await window.TRJ_AVIS?.feedback() === 'finish') return closing(true);
    await question();
    closing(true);
  }

  // Called once the two figures have been seen
  let opened = false;
  function start() {
    if (opened) return;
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
  const final = lang => ({ question: STRINGS[lang].question.join(' '), answer: STRINGS[lang].answers[chosen] });

  return { start, reset, final, asked: () => asked };
})();
