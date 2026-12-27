// "Le test de la courbe", number version: the way in for those who would rather not draw.
// The visitor types the weight they imagine, after one year, for a fictional person weighing 100 kg.
// The next screen (retenir.js) shows it as a point at one year, beside the average of the study; "Back" leads here again,
// with the number still there. Nothing is sent or stored.
(function () {
  'use strict';

  const STRINGS = {
    fr: {
      metaTitle: 'Le test de la courbe, version chiffre - Trajectify',
      metaDescription: 'Indiquez le poids que vous imaginez pour une personne fictive de 100 kg, un an après le début d’un traitement médicamenteux pour perdre du poids, puis découvrez les résultats d’une étude en vie réelle.',
      about: 'À propos et méthode', langSwitch: 'English version', langCode: 'EN',
      prompt: 'Combien pèserait cette personne après un\u00a0an, selon\u00a0vous\u00a0?', person: 'Imaginez une personne de 100\u00a0kg qui commence un traitement médicamenteux pour perdre du\u00a0poids.',
      field: 'Poids après un an, en kilos',
      ask: 'Découvrez ensuite les résultats d’une étude en vie\u00a0réelle. Il s’agit d’un exemple\u00a0fictif. Il n’y a pas de bonne ou de mauvaise\u00a0réponse.', notNumber: 'Indiquez un nombre, par exemple 88 ou 92,5.',
      range: 'Indiquez un poids entre 60 et\u00a0115\u00a0kg.',
      confirm: 'Découvrir les résultats de l’étude', draw: 'Je préfère dessiner une courbe',
      method: 'Méthode complète et sources',
      sections: [
        ['Le projet', 'Trajectify est un projet indépendant d’éducation en santé, fondé sur des données publiées. Il explore de nouvelles façons de montrer la variabilité des résultats d’un traitement, avec des visualisations interactives. Prototype éducatif gratuit et non commercial : aucune prédiction individuelle, aucun avis médical.'],
        ...window.TRJ_SCENE.study.fr,
        ['Ce que la visualisation ne montre pas', 'Elle ne prédit pas le parcours d’une personne et ne dit rien de l’efficacité d’un traitement. Votre réponse est comparée à la moyenne d’un groupe, jamais à une personne.'],
        ['Votre chiffre', 'Il reste sur votre appareil. Il n’est ni envoyé, ni enregistré.'],
        ['Mesure', 'Variation du poids en pourcentage par rapport au poids de départ, de 0 à 12 mois. Les graphiques l’affichent en kilos pour une personne fictive de 100\u00a0kg : 1\u00a0% correspond à 1\u00a0kg.'],
        ['Référence', window.TRJ_SCENE.figures.fr],
      ],
      footerNote: 'Cette visualisation n’évalue ni une personne ni un traitement. Aucune donnée de santé n’est demandée. Elle ne remplace pas l’avis d’un professionnel de santé : n’arrêtez pas et ne modifiez pas votre traitement sans en parler à votre médecin.',
      close: 'Fermer',
    },
    en: {
      metaTitle: 'The curve test, number version - Trajectify',
      metaDescription: 'Enter the weight you imagine for a fictional person who weighs 100 kg, one year after starting a weight-loss medication, then explore the results of a real-world study.',
      about: 'About and method', langSwitch: 'Version française', langCode: 'FR',
      prompt: 'How much do you think this person would weigh after one\u00a0year?', person: 'Imagine someone who weighs 100\u00a0kg and starts taking a weight-\u2060loss\u00a0medication.',
      field: 'Weight after one year, in kilos',
      ask: 'Then explore the results of a real-\u2060world\u00a0study. This is a fictional\u00a0example. There is no right or wrong\u00a0answer.', notNumber: 'Enter a number, for example 88 or 92.5.',
      range: 'Enter a weight between 60 and\u00a0115\u00a0kg.',
      confirm: 'See the study results', draw: 'I’d rather draw a line',
      method: 'Full method and sources',
      sections: [
        ['The project', 'Trajectify is an independent health education project, based on published data. It explores new ways to show how treatment outcomes vary, through interactive visualisations. Free, non-commercial educational prototype: no individual predictions, no medical advice.'],
        ...window.TRJ_SCENE.study.en,
        ['What the visualisation does not show', 'It does not predict anyone’s journey and says nothing about how well a treatment works. Your answer is compared with a group average, never with a person.'],
        ['Your number', 'It stays on your device. It is neither sent nor stored.'],
        ['Measure', 'Weight change as a percentage of starting weight, from 0 to 12 months. The charts show it in kilos for a fictional person weighing 100\u00a0kg: 1% is 1\u00a0kg.'],
        ['Reference', window.TRJ_SCENE.figures.en],
      ],
      footerNote: 'This visualisation does not assess a person or a treatment. No health data is requested. It does not replace advice from a healthcare professional: do not stop or change your treatment without talking to your doctor.',
      close: 'Close',
    },
  };

  const { V_MAX, V_MIN } = window.TRJ_COURBE;
  const S = window.TRJ_SCENE;
  const $ = id => document.getElementById(id);
  let lang = 'fr';
  const t = key => STRINGS[lang][key];

  // The same range as the drawing: from 60 to 115 kg, for a person of 100 kg
  const field = $('number');
  // What is in the field, or null when it is not a number: "88", "92,5" or "92.5"
  const typed = () => (/^\d{1,3}([.,]\d)?$/.test(field.value.trim()) ? Number(field.value.trim().replace(',', '.')) : null);

  function setHint(text, warn = false) { $('hint').textContent = text; $('hint').classList.toggle('warn', warn); }

  // The button comes on with a number that the chart can show; otherwise the line under the field says what is expected
  function check() {
    const v = typed(), fits = v !== null && v >= 100 + V_MIN && v <= 100 + V_MAX, text = field.value.trim();
    const half = /^([6-9]|1[01]?|([6-9]\d|10\d|11[0-5])[.,])$/.test(text);   // "9" on the way to "92", or "92," to "92,5", is not a mistake yet
    $('number-done').disabled = !fits;
    field.setAttribute('aria-invalid', String(!!text && !fits && !half));
    if (fits || half || !text) setHint(t('ask'));
    else setHint(t(v === null ? 'notNumber' : 'range'), true);
  }
  field.addEventListener('input', () => { S.own = null; check(); });   // changed since it was confirmed
  field.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat && !$('number-done').disabled) { e.preventDefault(); confirm(); } });
  $('number-done').addEventListener('click', event => { if (event.detail < 2) confirm(); });

  function confirm() {
    const change = Math.round((typed() - 100) * 10) / 10;   // the data are in percent of the starting weight
    field.blur();
    S.own = { expected: change, values: [change] };
    S.visit('paths');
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
    document.querySelectorAll('.legal-links').forEach(place => { place.innerHTML = S.legal(lang); });
    $('source-body').innerHTML = S.about(t('sections'), lang);
    S.writeAbout();
    $('prompt').innerHTML = `<span class="prompt-sub">${S.escapeHTML(t('person'))}</span> ${S.escapeHTML(t('prompt'))}`;
    field.setAttribute('aria-label', t('field'));
    check();
  }
  $('lang').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    S.saveLanguage(lang);
    applyTexts();
  });

  S.screens.draw = ({ first }) => { if (!first) $('prompt').focus(); };
  // "Start again", on the last screen: an empty field
  S.restart = () => { field.value = ''; check(); };

  lang = S.detectLanguage();
  applyTexts();
  S.begin('draw');
})();
