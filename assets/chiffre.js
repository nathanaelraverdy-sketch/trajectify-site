// "Le test de la courbe", number version: the way in for those who would rather not draw.
// The visitor gives the weight change they imagine after one year: loss or gain, then a number typed on the keyboard.
// The next screen (retenir.js) shows it as a point at one year, beside the average of the study; "Back" leads here again,
// with the number still there. Nothing is sent or stored.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe, version chiffre - Trajectify',
      metaDescription: 'Indiquez le changement de poids que vous imaginez un an après le début d’un médicament pour perdre du poids, puis découvrez les résultats d’une étude en vie réelle.',
      about: 'À propos et méthode',
      prompt: 'Quel changement de poids imaginez-vous après un\u00a0an\u00a0?',
      promptSub: 'Imaginez que vous commencez un médicament pour perdre du\u00a0poids.',
      direction: 'Perte ou prise de poids', loss: 'Perte de poids', gain: 'Prise de poids', field: 'Votre chiffre après un an, en %',
      ask: 'Du poids de départ', notNumber: 'Indiquez un nombre, par exemple 12 ou 7,5.',
      rangeLoss: 'Pour une perte, un nombre entre 0 et\u00a040.', rangeGain: 'Pour une prise, un nombre entre 0 et\u00a015.',
      confirm: 'Continuer', draw: 'Je préfère dessiner une courbe',
      method: 'Méthode complète et sources',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne et ne dit rien de l\'efficacité d\'un traitement. Votre réponse est comparée à la moyenne d\'un groupe, jamais à une personne.'],
        ['Votre chiffre', 'Il reste sur votre appareil. Il n\'est ni envoyé, ni enregistré.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', window.TRJ_SCENE.figures.fr],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test, number version - Trajectify',
      metaDescription: 'Give the weight change you imagine one year after starting weight-loss medication, then discover the findings of a real-world study.',
      about: 'About and method',
      prompt: 'What weight change do you imagine after one\u00a0year?',
      promptSub: 'Imagine starting weight-\u2060loss medication.',
      direction: 'Weight loss or gain', loss: 'Weight loss', gain: 'Weight gain', field: 'Your number after one year, in %',
      ask: 'Of starting weight', notNumber: 'Give a number, for example 12 or 7.5.',
      rangeLoss: 'For a loss, a number between 0 and\u00a040.', rangeGain: 'For a gain, a number between 0 and\u00a015.',
      confirm: 'Continue', draw: 'I’d rather draw a curve',
      method: 'Full method and sources',
      sections: [
        ['The project', 'Trajectify is an independent health education project, based on published data. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey and says nothing about how well a treatment works. Your answer is compared with a group average, never with a person.'],
        ['Your number', 'It stays on your device. It is neither sent nor stored.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', window.TRJ_SCENE.figures.en],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is requested. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      close: 'Close',
    },
    ro: {
      metaTitle: 'Testul curbei, versiunea cu număr - Trajectify',
      metaDescription: 'Indicați schimbarea de greutate pe care v-o imaginați la un an după începerea unui tratament medicamentos pentru slăbire, apoi descoperiți rezultatele unui studiu în condiții reale.',
      about: 'Despre proiect și metodă',
      prompt: 'Ce schimbare de greutate vă imaginați după un\u00a0an?',
      promptSub: 'Imaginați‑vă că începeți un tratament medicamentos pentru\u00a0slăbire.',
      direction: 'Scădere sau creștere în greutate', loss: 'Scădere', gain: 'Creștere', field: 'Răspunsul dumneavoastră după un an, în %',
      ask: 'Din greutatea inițială', notNumber: 'Indicați un număr, de exemplu 12 sau 7,5.',
      rangeLoss: 'Pentru o scădere, un număr între 0 și\u00a040.', rangeGain: 'Pentru o creștere, un număr între 0 și\u00a015.',
      confirm: 'Continuați', draw: 'Prefer să desenez o curbă',
      method: 'Metoda completă și sursele',
      sections: [
        ['Proiectul', 'Trajectify este un proiect independent de educație pentru sănătate, bazat pe date publicate. Explorează noi moduri de a arăta variabilitatea rezultatelor unui tratament, cu vizualizări interactive. Prototip educativ gratuit și necomercial: nicio predicție individuală, niciun sfat medical.'],
        ...window.TRJ_SCENE.study.ro,
        ['Ce nu arată vizualizarea', 'Ea nu prezice parcursul unei persoane și nu spune nimic despre eficacitatea unui tratament. Răspunsul dumneavoastră este comparat cu media unui grup, niciodată cu o persoană.'],
        ['Numărul indicat', 'Rămâne pe dispozitivul dumneavoastră. Nu este nici trimis, nici înregistrat.'],
        ['Măsura', 'Variația greutății, ca procent din greutatea inițială, de la 0 la 12 luni.'],
        ['Referință', window.TRJ_SCENE.figures.ro],
      ],
      footerNote: 'Această vizualizare nu evaluează nici persoane, nici tratamente. Nu se cer date de sănătate. Ea nu înlocuiește sfatul unui specialist în sănătate: nu opriți și nu modificați tratamentul fără să vorbiți cu medicul dumneavoastră.',
      close: 'Închideți',
    },
  };

  const { V_MAX, V_MIN } = window.TRJ_COURBE;
  const S = window.TRJ_SCENE;
  const $ = id => document.getElementById(id);
  let lang = 'fr';
  const t = key => STRINGS[lang][key];

  // The same range as the drawing: from 15 % gain to 40 % loss
  let gain = false;
  const field = $('number');
  const most = () => (gain ? V_MAX : -V_MIN);
  // What is in the field, or null when it is not a number: "12", "7,5" or "7.5"
  const typed = () => (/^\d{1,3}([.,]\d)?$/.test(field.value.trim()) ? Number(field.value.trim().replace(',', '.')) : null);

  function setHint(text, warn = false) { $('hint').textContent = text; $('hint').classList.toggle('warn', warn); }

  // The button comes on with a number that the chart can show; otherwise the line under the field says what is expected
  function check() {
    const v = typed(), fits = v !== null && v <= most(), text = field.value.trim();
    const half = /^\d{1,3}[.,]$/.test(text);   // "7," on the way to "7,5" is not a mistake yet
    $('number-done').disabled = !fits;
    field.setAttribute('aria-invalid', String(!!text && !fits && !half));
    if (fits || half || !text) setHint(t('ask'));
    else setHint(t(v === null ? 'notNumber' : gain ? 'rangeGain' : 'rangeLoss'), true);
  }
  field.addEventListener('input', () => { S.own = null; check(); });   // changed since it was confirmed
  field.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat && !$('number-done').disabled) { e.preventDefault(); confirm(); } });
  const directions = [$('way-loss'), $('way-gain')];
  function setDirection(up) {
    gain = up;
    S.own = null;
    directions.forEach((button, i) => button.setAttribute('aria-pressed', String(!!i === gain)));
    check();
  }
  directions.forEach((button, i) => button.addEventListener('click', () => setDirection(!!i)));
  $('number-done').addEventListener('click', event => { if (event.detail < 2) confirm(); });

  function confirm() {
    const change = (gain ? 1 : -1) * typed();   // a loss of 15 % is a change of −15 %
    field.blur();
    S.own = { expected: change, values: [change] };
    S.visit('average');
  }

  // ---------------------------------------------------------------- Language, start

  function applyTexts() {
    document.documentElement.lang = lang;
    document.title = t('metaTitle');
    document.querySelector('meta[name=description]').content = t('metaDescription');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.aria)); e.title = t(e.dataset.aria); });
    S.writeLanguages(lang);
    document.querySelectorAll('.legal-links').forEach(place => { place.innerHTML = S.legal(lang); });
    $('source-body').innerHTML = S.about(t('sections'), lang);
    S.writeAbout();
    $('prompt').innerHTML = `${S.escapeHTML(t('prompt'))} <span class="prompt-sub">${S.escapeHTML(t('promptSub'))}</span>`;
    $('entry-ways').setAttribute('aria-label', t('direction'));
    field.setAttribute('aria-label', t('field'));
    check();
  }
  S.onLanguage(chosen => {
    lang = chosen;
    applyTexts();
  });

  S.screens.draw = ({ first }) => { if (!first) $('prompt').focus(); };
  // "Start again", on the last screen: an empty field
  S.restart = () => { field.value = ''; setDirection(false); };

  lang = S.detectLanguage();
  applyTexts();
  S.begin('draw');
})();
