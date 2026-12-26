// "Scientific sources and reuse". Shown on the page "Behind the data"
// (retenir.js). The title of the article names two medicines: only there (build.mjs)
window.TRJ_SOURCES = (function () {
  'use strict';
  const STUDY = { article: 'Changes in weight and glycemic control following obesity treatment with semaglutide or tirzepatide by discontinuation status' };
  const cited = `Gasoyan H, Butsch WS, Schulte R, et al. <cite lang="en">${STUDY.article}</cite>. Obesity. 2025;33:1657–1667. doi:10.1002/oby.24331`;
  const link = address => `<a href="${address}" target="_blank" rel="noopener">${address}</a>`;
  const ARTICLE = link('https://doi.org/10.1002/oby.24331'), LICENCE = link('https://creativecommons.org/licenses/by-nc/4.0/');
  const TEXTS = {
    fr: { title: 'Sources scientifiques et droits d’utilisation', lines: [
      'Trajectify est une expérience éducative indépendante destinée à illustrer la variabilité des réponses pondérales aux traitements de l’obésité.',
      `Trajectify utilise des résultats statistiques agrégés issus de publications scientifiques, notamment\u00a0: ${cited}.`,
      'Cette publication de Gasoyan et\u00a0al. est disponible en libre accès sous licence Creative Commons Attribution-NonCommercial (CC\u00a0BY-NC).',
      'Les visualisations, les simulations et les contenus pédagogiques sont des créations indépendantes développées à partir de ces résultats. Les proportions ont été arrondies et les trajectoires sont synthétiques. Aucune donnée individuelle de patient ni figure originale de l’étude n’est reproduite.',
      'Trajectify n’a pas accédé aux données individuelles de l’étude originale.',
      'La citation de cette publication n’implique aucune affiliation, approbation ou validation de Trajectify par les auteurs, la Cleveland Clinic, The Obesity Society ou Wiley.',
      `Article original\u00a0: ${ARTICLE}`,
      `Licence\u00a0: ${LICENCE}`,
    ] },
    en: { title: 'Scientific sources and reuse of published information', lines: [
      'Trajectify is an independent educational experience designed to illustrate variability in weight responses to obesity treatments.',
      `Trajectify uses aggregate statistical results from scientific publications, in particular: ${cited}.`,
      'This article by Gasoyan et\u00a0al. is available under a Creative Commons Attribution-NonCommercial (CC\u00a0BY-NC) licence.',
      'The visualisations, simulations and educational content are independent creations developed from these results. Proportions have been rounded and the trajectories are synthetic. No individual patient data and no original figure from the study are reproduced.',
      'Trajectify has not accessed individual-level data from the original study.',
      'Citation of this publication does not imply affiliation with, endorsement by, or validation from the study authors, Cleveland Clinic, The Obesity Society or Wiley.',
      `Original article: ${ARTICLE}`,
      `Licence: ${LICENCE}`,
    ] },
    ro: { title: 'Surse științifice și drepturi de utilizare', lines: [
      'Trajectify este o experiență educativă independentă, menită să ilustreze variabilitatea răspunsurilor la tratamentele obezității.',
      `Trajectify folosește rezultate statistice agregate din publicații științifice, în special: ${cited}.`,
      'Această publicație, semnată de Gasoyan et\u00a0al., este disponibilă în acces liber, sub licență Creative Commons Attribution-NonCommercial (CC\u00a0BY-NC).',
      'Vizualizările, simulările și conținutul educativ sunt creații independente, dezvoltate pornind de la aceste rezultate. Proporțiile au fost rotunjite, iar traiectoriile sunt sintetice. Nu este reprodusă nicio dată individuală a vreunui pacient și nicio figură originală din studiu.',
      'Trajectify nu a avut acces la datele individuale din studiul original.',
      'Citarea acestei publicații nu implică nicio afiliere, aprobare sau validare a Trajectify de către autori, Cleveland Clinic, The Obesity Society sau Wiley.',
      `Articolul original: ${ARTICLE}`,
      `Licența: ${LICENCE}`,
    ] },
  };
  const html = lang => `<h4>${TEXTS[lang].title}</h4>\n${TEXTS[lang].lines.map(line => `<p>${line}</p>`).join('\n')}`;
  return { html };
})();
