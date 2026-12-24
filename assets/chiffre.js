// "Le test de la courbe", number version: the way in for those who would rather not draw.
// The visitor gives the weight change they imagine after one year: loss or gain, then a number typed on the keyboard.
// The next screen (retenir.js) shows it as a point at one year, beside the average of the study; "Back" leads here again,
// with the number still there. Nothing is sent or stored.
// Earlier version: archives/courbe-v1/.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe, version chiffre - Trajectify',
      metaDescription: 'Indiquez le changement de poids que vous imaginez un an après le début d’un médicament pour perdre du poids, puis découvrez les résultats d’une étude en vie réelle.',
      about: 'À propos et méthode', langSwitch: 'English version', langCode: 'EN',
      prompt: 'Quel changement de poids imaginez-vous après un\u00a0an\u00a0?',
      promptSub: 'Imaginez que vous commencez un médicament pour perdre du\u00a0poids.',
      direction: 'Perte ou prise de poids', loss: 'Perte de poids', gain: 'Prise de poids', field: 'Votre chiffre après un an, en %',
      ask: 'Du poids de départ', notNumber: 'Indiquez un nombre, par exemple 12 ou 7,5.',
      rangeLoss: 'Pour une perte, un nombre entre 0 et\u00a040.', rangeGain: 'Pour une prise, un nombre entre 0 et\u00a015.',
      confirm: 'Continuer', draw: 'Je préfère dessiner une courbe',
      thanks: 'Merci\u00a0!', thanksText: 'Merci d’avoir découvert Trajectify.', replay: 'Recommencer l’expérience',
      method: 'Méthode complète et sources',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d\'éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d\'un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d\'une personne et ne dit rien de l\'efficacité d\'un traitement. Votre réponse est comparée à la moyenne d\'un groupe, jamais à une personne.'],
        ['Votre chiffre', 'Il reste sur votre appareil. Il n\'est ni envoyé, ni enregistré.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois.'],
        ['Référence', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variation moyenne à 12 mois −8,7 %, écart-type 9,6 %. Selon l’arrêt du traitement, la perte moyenne était de 3,6 % (écart-type 8,1) après un arrêt dans les 3 premiers mois, de 6,8 % (9,1) après un arrêt entre 3 et 12 mois et de 11,9 % (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.'],
      ],
      footerNote: 'Cette visualisation n\'évalue ni une personne ni un traitement. Aucune donnée de santé n\'est demandée. Elle ne remplace pas l\'avis d\'un professionnel de santé : n\'arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      legal: 'Mentions légales', privacy: 'Confidentialité', close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test, number version - Trajectify',
      metaDescription: 'Give the weight change you imagine one year after starting weight-loss medication, then discover the findings of a real-world study.',
      about: 'About and method', langSwitch: 'Version française', langCode: 'FR',
      prompt: 'What weight change do you imagine after one\u00a0year?',
      promptSub: 'Imagine starting weight-\u2060loss medication.',
      direction: 'Weight loss or gain', loss: 'Weight loss', gain: 'Weight gain', field: 'Your number after one year, in %',
      ask: 'Of starting weight', notNumber: 'Give a number, for example 12 or 7.5.',
      rangeLoss: 'For a loss, a number between 0 and\u00a040.', rangeGain: 'For a gain, a number between 0 and\u00a015.',
      confirm: 'Continue', draw: 'I’d rather draw a curve',
      thanks: 'Thank you!', thanksText: 'Thank you for exploring Trajectify.', replay: 'Start again',
      method: 'Full method and sources',
      sections: [
        ['The project', 'Trajectify is an independent, evidence-based health education project. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone\'s journey and says nothing about how well a treatment works. Your answer is compared with a group average, never with a person.'],
        ['Your number', 'It stays on your device. It is neither sent nor stored.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months.'],
        ['Reference', 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Mean change at 12 months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3 months, 6.8% (9.1) when it stopped between 3 and 12 months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.'],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is asked. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      legal: 'Legal notice', privacy: 'Privacy', close: 'Close',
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
    $('lang').textContent = t('langCode');
    $('lang').setAttribute('aria-label', t('langSwitch'));
    $('legal-link').href = lang === 'fr' ? 'mentions-legales.html' : 'legal-notice.html';
    $('privacy-link').href = lang === 'fr' ? 'confidentialite.html' : 'privacy.html';
    $('source-body').innerHTML = S.about(t('sections'), lang);
    S.writeAbout();
    $('prompt').innerHTML = `${S.escapeHTML(t('prompt'))} <span class="prompt-sub">${S.escapeHTML(t('promptSub'))}</span>`;
    $('entry-ways').setAttribute('aria-label', t('direction'));
    field.setAttribute('aria-label', t('field'));
    check();
  }
  $('lang').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    S.saveLanguage(lang);
    applyTexts();
  });

  S.screens.draw = ({ first }) => { if (!first) $('prompt').focus(); };
  // "Start again", on the closing screen: an empty field
  S.restart = () => { field.value = ''; setDirection(false); };

  lang = S.detectLanguage();
  applyTexts();
  S.begin('draw');
})();
