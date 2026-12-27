// "Le test de la courbe": the screens after the drawing or the number. The path is a line: the average,
// then six and 100 simulated journeys on the same chart, an example of two people, then the message to remember. Each screen has one button
// to go on and one to go back, and a link to a few lines about what it shows (the sheet of scene.js).
// Then only, on the last screen, "Going further" opens five optional subjects, away from the path.
window.TRJ_RETENIR = (function () {
  'use strict';

  const S = window.TRJ_SCENE, { escapeHTML } = S;
  // Mean loss at 12 months by treatment status, observed in the study (Gasoyan et al., 2025; n = 6,477).
  // Away from the simulated lines: none of those shows who stopped treatment. Three cards, each with its unit: a bar would read
  // as a share of the people. One year after the START of treatment, no cause, no prediction
  const STATUS = [3.6, 6.8, 11.9];
  const statusText = {
    fr: { title: 'Poursuite ou arrêt du\u00a0traitement', sub: 'Perte de poids un\u00a0an après le début du\u00a0traitement', kilos: 'Soit {k} pour un poids de départ de\u00a0100\u00a0kg.',
      labels: ['Arrêt dans les 3\u00a0premiers mois', 'Arrêt entre 3 et 12\u00a0mois', 'Sans arrêt du\u00a0traitement'], unit: 'perte de poids\u00a0moyenne',
      found: 'À un\u00a0an, les personnes ayant arrêté leur traitement avaient, en moyenne, perdu moins de poids que celles l’ayant\u00a0poursuivi.',
      cause: 'Ces résultats ne permettent ni d’établir un lien de cause à effet ni de prédire un résultat\u00a0individuel.',
      doctor: 'Parlez toujours à votre médecin avant de modifier votre\u00a0traitement.', about: 'À propos de ces résultats' },
    en: { title: 'Continuing or stopping\u00a0treatment', sub: 'Weight loss one\u00a0year after starting\u00a0treatment', kilos: 'Equivalent to {k} for a starting weight of\u00a0100\u00a0kg.',
      labels: ['Stopped within the first 3\u00a0months', 'Stopped between 3 and 12\u00a0months', 'Did not stop\u00a0treatment'], unit: 'average weight\u00a0loss',
      found: 'On average, people who stopped treatment lost less weight at one\u00a0year than those who\u00a0continued.',
      cause: 'These findings do not establish cause and effect or predict individual\u00a0outcomes.',
      doctor: 'Always talk to your doctor before making any changes to your\u00a0treatment.', about: 'About these results' },
  };
  // The page `why`. Two cards that must not be confused, each under its level of evidence: what results varied with in the study
  // (associations, not causes), then general knowledge, which is not a result of the study. Nobody should feel blamed
  const reasons = {
    fr: { title: 'Pourquoi les résultats diffèrent\u2011ils\u00a0?', sub: 'Même avec le même médicament, les personnes peuvent répondre\u00a0différemment.',
      studied: ['Observé dans l’étude', [['pill', 'Le traitement', 'Les résultats variaient selon le médicament, sa dose et la poursuite ou l’arrêt du traitement. Ce sont des associations, pas des causes\u00a0démontrées.']]],
      general: ['Connaissances scientifiques\u00a0générales', [['dna', 'Notre biologie', 'Nos organismes peuvent répondre différemment à un même médicament. La faim et la satiété varient aussi d’une personne à\u00a0l’autre.'],
        ['heart', 'Notre santé', 'Certains problèmes de santé et d’autres médicaments peuvent aussi influencer l’évolution du\u00a0poids.'],
        ['steps', 'Notre vie quotidienne', 'L’alimentation, l’activité physique, le sommeil et les conditions de vie peuvent aussi jouer un rôle. La perte de poids ne reflète pas, à elle seule, les efforts d’une\u00a0personne.']], 'Ces trois points ne sont pas des résultats de cette\u00a0étude.'],
      end: ['Il y a rarement une seule\u00a0explication.', 'Plusieurs facteurs peuvent intervenir en même temps. Même avec les connaissances scientifiques actuelles, il n’est pas toujours possible d’expliquer pourquoi une personne perd plus de poids qu’une\u00a0autre.'], about: 'Qu’a réellement observé l’étude\u00a0?' },
    en: { title: 'Why do results\u00a0differ?', sub: 'Even with the same medication, people can respond\u00a0differently.',
      studied: ['Observed in the\u00a0study', [['pill', 'The treatment', 'Results varied with the medication, its dose and whether treatment was continued or stopped. These are associations, not proven\u00a0causes.']]],
      general: ['General scientific\u00a0knowledge', [['dna', 'Our biology', 'Our bodies can respond differently to the same medication. Hunger and fullness also vary from one person to\u00a0another.'],
        ['heart', 'Our health', 'Health conditions and other medications may also influence how weight\u00a0changes.'],
        ['steps', 'Our daily lives', 'Eating habits, physical activity, sleep and living circumstances may also play a role. On its own, weight loss does not reflect the effort a person puts\u00a0in.']], 'These three points are not findings of this\u00a0study.'],
      end: ['There is rarely just one\u00a0explanation.', 'Several factors can play a role at the same time. Even with current scientific knowledge, we cannot always explain why one person loses more weight than\u00a0another.'], about: 'What did the study actually\u00a0observe?' },
  };
  /* Icons: Lucide (lucide.dev). ISC License. Copyright (c) 2026 Lucide Icons and Contributors.
     Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby
     granted, provided that the above copyright notice and this permission notice appear in all copies.
     THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL
     IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
     INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN
     AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
     PERFORMANCE OF THIS SOFTWARE. */
  const ICONS = {
    replay: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    person: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bars: '<rect x="3" y="11" width="6" height="10" rx="1"/><rect x="9" y="3" width="6" height="18" rx="1"/><rect x="15" y="8" width="6" height="13" rx="1"/>',
    branch: '<path d="M15 6a9 9 0 0 0-9 9V3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    average: '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7"/><path d="m8.5 8.5 7 7"/>',
    calendar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 2v3"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-8h6v8"/>',
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
    steps: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
    dna: '<path d="m10 16 1.5 1.5"/><path d="m14 8-1.5-1.5"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m16.5 10.5 1 1"/><path d="m17 6-2.891-2.891"/><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="m20 9 .891.891"/><path d="M3.109 14.109 4 15"/><path d="m6.5 12.5 1 1"/><path d="m7 18 2.891 2.891"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/>',
    speech: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    line: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2z"/><path d="M8 13h8"/><path d="M8 17h8"/>',
    out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    observed: '<circle cx="12" cy="12" r="5" fill="currentColor"/>',
    simulated: '<g fill="currentColor" stroke="none"><circle cx="3" cy="7" r="2.4"/><circle cx="9" cy="10" r="2.4"/><circle cx="15" cy="13" r="2.4"/><circle cx="21" cy="16" r="2.4"/></g>',
    illustrative: '<path d="M2 5c5 0 4 7 9 8s5 6 11 6"/>',
    heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  };
  // "Understanding the average": the figure, then what it means for a made-up weight, always 100 kg. Never the reader's own weight:
  // it would read as a personal prediction
  const averageText = {
    fr: { title: 'Comprendre la\u00a0moyenne', lead: 'Perte de poids moyenne à un\u00a0an', figure: '8,7\u00a0%', unit: 'du poids de\u00a0départ', head: 'À quoi cela correspond\u2011il en\u00a0kilos\u00a0?',
      example: [['100\u00a0kg', 'Poids de départ'], ['91,3\u00a0kg', 'Après une perte de 8,7\u00a0%']], made: 'Un exemple, pas une\u00a0prédiction.',
      but: 'Une moyenne n’est pas une prédiction\u00a0individuelle.', others: 'Certaines personnes ont perdu davantage de poids, d’autres moins. La moyenne seule ne permet pas de savoir combien de poids vous pourriez\u00a0perdre.',
      why: 'Pourquoi est\u2011ce\u00a0important\u00a0?', matters: 'Perdre moins de poids que la moyenne ne signifie pas nécessairement que le traitement a échoué. Une moyenne n’est pas un objectif individuel. L’efficacité d’un traitement ne s’évalue pas uniquement sur la perte de\u00a0poids.', general: 'Information générale, qui ne vient pas de\u00a0l’étude.', about: 'À propos de l’étude et\u00a0sources' },
    en: { title: 'Understanding the\u00a0average', lead: 'Average weight loss at one\u00a0year', figure: '8.7%', unit: 'of starting\u00a0weight', head: 'What does this mean in\u00a0kilograms?',
      example: [['100\u00a0kg', 'Starting weight'], ['91.3\u00a0kg', 'After an 8.7% weight loss']], made: 'An illustration, not a\u00a0prediction.',
      but: 'An average is not a personal\u00a0prediction.', others: 'Some people lost more weight, others less. The average alone cannot tell you how much weight you might\u00a0lose.',
      why: 'Why does this\u00a0matter?', matters: 'Losing less weight than the average does not necessarily mean a treatment has failed. An average is not a personal target. A treatment’s effectiveness cannot be assessed from weight loss\u00a0alone.', general: 'General information, not a finding of the\u00a0study.', about: 'About the study and\u00a0sources' },
  };
  // "Behind the data": where the figures come from in ten seconds, then six subjects to open, and all the method
  // in them. The results at one year and the publications have pages of their own; the texts are those of scene.js and sources.js
  const dataText = {
    fr: { title: 'Derrière les\u00a0chiffres', sub: 'Explorez les bases scientifiques de Trajectify et la façon dont les simulations ont été\u00a0créées.',
      study: 'L’étude\u00a0principale', adults: '6\u00a0477\u00a0adultes', real: 'Une étude en vie réelle sur des médicaments pour perdre du\u00a0poids.', facts: [['1\u00a0an', 'Suivi'], ['8,7\u00a0%', 'Perte de poids moyenne']], source: 'Gasoyan et\u00a0al. · Obesity · 2025',
      seen: 'Comprendre les\u00a0visualisations', kinds: [['observed', 'Données observées', 'Résultats rapportés dans l’étude\u00a0d’origine.'], ['simulated', 'Résultats simulés', '100\u00a0résultats simulés à un an, à partir de statistiques\u00a0publiées.'], ['illustrative', 'Parcours illustratifs', 'Évolutions hypothétiques du poids au cours de\u00a0l’année.']],
      explore: 'Explorer les données\u00a0scientifiques', parts: { study: ['L’étude principale', 'Qui a participé, quels traitements ont été étudiés et ce que l’étude a\u00a0montré.'], built: ['Comment les parcours ont été construits', 'Des statistiques publiées aux parcours\u00a0simulés.'], people: ['Les résultats à un\u00a0an', 'Comment la perte de poids variait d’un participant à\u00a0l’autre.'],
        limits: ['Limites des données scientifiques', 'Ce que les données permettent ou non de\u00a0conclure.'], studies: ['Références scientifiques', 'Six études et leur contribution à\u00a0Trajectify.'], rights: ['Sources et licences d’utilisation', 'Origine des données, licences et\u00a0indépendance.'] },
      basis: 'Références\u00a0scientifiques', count: '6\u00a0publications scientifiques', given: 'Contribution à Trajectify', read: 'Consulter la publication' },
    en: { title: 'Behind the\u00a0data', sub: 'Explore the scientific evidence behind Trajectify and how the simulations were\u00a0created.',
      study: 'The main\u00a0study', adults: '6,477\u00a0adults', real: 'A real-world study of weight\u2011loss\u00a0medications.', facts: [['1\u00a0year', 'Follow-up'], ['8.7%', 'Average weight loss']], source: 'Gasoyan et\u00a0al. · Obesity · 2025',
      seen: 'Understanding the\u00a0visualisations', kinds: [['observed', 'Observed data', 'Results reported in the original\u00a0study.'], ['simulated', 'Simulated outcomes', '100\u00a0simulated one\u2011year outcomes based on published\u00a0statistics.'], ['illustrative', 'Illustrative journeys', 'Hypothetical weight changes over the course of the\u00a0year.']],
      explore: 'Explore the\u00a0evidence', parts: { study: ['The main study', 'Who took part, which treatments were studied and what the study\u00a0found.'], built: ['How the journeys were created', 'From published statistics to simulated\u00a0journeys.'], people: ['Results at one\u00a0year', 'How weight loss varied across\u00a0participants.'],
        limits: ['Limitations of the evidence', 'What the data can and cannot tell\u00a0us.'], studies: ['Scientific references', 'Six studies and their contribution to\u00a0Trajectify.'], rights: ['Sources and licensing', 'Data sources, licensing and\u00a0independence.'] },
      basis: 'Scientific\u00a0references', count: '6\u00a0scientific publications', given: 'What it gives Trajectify', read: 'Read the publication' },
  };
  // The space "Going further", away from the path: five independent subjects, in any order, from the results to the data. It holds all the science
  // that the path leaves out: simple in front, rich behind
  const moreText = {
    fr: { title: 'Aller plus loin', text: 'Comprendre la science derrière des résultats\u00a0différents.', cards: [
      ['people', 'bars', 'Les résultats à un\u00a0an', 'À quel point la perte de poids a\u2011t\u2011elle\u00a0varié\u00a0?'], ['mean', 'average', 'Comprendre la\u00a0moyenne', 'Que signifie vraiment 8,7\u00a0%\u00a0?'],
      ['why', 'branch', 'Pourquoi les résultats diffèrent\u2011ils\u00a0?', 'Les facteurs qui peuvent influencer la perte de\u00a0poids.'], ['status', 'pill', 'Poursuite ou arrêt du\u00a0traitement', 'Ce que montre\u00a0l’étude.'],
      ['data', 'book', 'Derrière les\u00a0chiffres', 'La science derrière\u00a0Trajectify.']] },
    en: { title: 'Explore further', text: 'Understand the science behind different treatment\u00a0outcomes.', cards: [
      ['people', 'bars', 'Results at one\u00a0year', 'How much did weight loss\u00a0vary?'], ['mean', 'average', 'Understanding the\u00a0average', 'What does 8.7% really\u00a0mean?'],
      ['why', 'branch', 'Why do results\u00a0differ?', 'Factors that may influence weight\u00a0loss.'], ['status', 'pill', 'Continuing or stopping\u00a0treatment', 'What the study\u00a0found.'],
      ['data', 'book', 'Behind the\u00a0data', 'The science behind\u00a0Trajectify.']] },
  };
  // "About Trajectify", from a quiet link on the last screen: what the project is for, an aim and not a result. The signature stays in English in both languages
  const identityText = {
    fr: { page: 'À propos de Trajectify', lines: ['Des données cliniques complexes sont souvent communiquées par des chiffres\u00a0simplifiés.', 'Trajectify crée des expériences scientifiques interactives qui visent à rendre compréhensibles les données derrière ces\u00a0chiffres.',
      'Premier domaine d’application\u00a0: la diversité des résultats des traitements pour perdre du\u00a0poids.', 'Notre vision\u00a0: une nouvelle façon de communiquer les données cliniques, dans tous les domaines de la\u00a0santé.'] },
    en: { page: 'About Trajectify', lines: ['Complex clinical evidence is often communicated through simplified\u00a0numbers.', 'Trajectify creates interactive scientific experiences that aim to make the evidence behind those numbers\u00a0understandable.',
      'The first application: understanding the diversity of weight\u2011loss treatment\u00a0outcomes.', 'Our vision: a new way to communicate clinical evidence across\u00a0healthcare.'] },
  };
  // The screens of the path. The first is one chart that unfolds where it stands (`drawPaths`): the reader's expectation, dashed, and the
  // average, a point; then six simulated journeys, as the expectation fades; then the 94 other lines, a few at a time, and what to keep of them
  const pathText = {
    fr: { back: 'Retour', toMenu: 'Retour au menu', toData: 'Retour aux chiffres', toEnd: 'Retour au résumé',
      after: 'Une étude en vie réelle auprès de 6\u00a0477\u00a0adultes', real: 'Et dans la réalité\u00a0?', loss: ['de perte de poids moyenne observée à un\u00a0an.', '*Pour une personne de 100\u00a0kg\u00a0: {k}\u00a0perdus, soit un\u00a0poids de\u00a0{w}.', 'Traitement poursuivi ou\u00a0arrêté.'], ask: 'Mais que se cache\u2011t\u2011il derrière cette\u00a0moyenne\u00a0?', discover: 'Découvrir les parcours', from: 'pour 100\u00a0kg au départ', scale: 'Poids d’une personne fictive de 100 kg', study: 'À propos de l’étude',
      names: ['Six parcours\u00a0différents', 'Une même moyenne peut cacher des résultats très\u00a0différents.'], replay: 'Revoir',
      sum: ['Une moyenne.', 'Des parcours différents.'],
      start: 'Départ', end: '1\u00a0an',
      own: ['Vous', 'imaginiez'], average: ['Moyenne', 'observée'],
      base: '*Équivaut à la perte de poids moyenne observée de 8,7\u00a0%, pour un poids de départ de\u00a0100\u00a0kg.', basis: ['Des données scientifiques\u00a0réelles.', 'Des parcours individuels simulés en s’appuyant sur plusieurs études\u00a0scientifiques.'], note: ['Ces exemples illustrent la diversité des réponses à un traitement, sans indiquer la fréquence de chaque\u00a0résultat.'], count: ['Les 100\u00a0résultats à un\u00a0an reproduisent les principales statistiques de l’étude de\u00a0référence.', 'La forme des trajectoires est simulée en s’appuyant sur d’autres études\u00a0scientifiques.'],
      spoken: 'Les six parcours sont différents\u00a0: l’un finit au-dessus du poids de départ, un autre reste stable, un autre remonte en partie après une baisse, et trois descendent plus ou moins. Ce sont des exemples\u00a0: ils ne disent pas si ces résultats sont fréquents.', others: 'Découvrir d’autres parcours', next: 'Continuer',
      means: ['Les résultats d’un traitement peuvent être très différents d’une personne à\u00a0l’autre.', 'La moyenne nous dit ce qui s’est passé dans un groupe, mais pas ce qui se passera pour\u00a0chacun.'], two: ['Deux personnes ont le même poids de\u00a0départ.', '100\u00a0kg\u00a0chacune', '2\u00a0kg', '16\u00a0kg', 'perdus', 'Perte de poids\u00a0moyenne', '9\u00a0kg', 'Pourtant, aucune des deux personnes n’a perdu\u00a09\u00a0kg.', 'Exemple fictif'],
      again: 'Recommencer', reasons: 'Traitement, biologie, santé et vie\u00a0quotidienne.', more: ['Aller plus loin', 'Les résultats, la moyenne et l’étude en\u00a0détail.'] },
    en: { back: 'Back', toMenu: 'Back to menu', toData: 'Back to the data', toEnd: 'Back to the summary',
      after: 'A real-\u2060world study of 6,477\u00a0adults', real: 'What happens in real\u00a0life?', loss: ['observed average weight loss at one\u00a0year.', '*For a person starting at 100\u00a0kg: {k} lost, leaving\u00a0{w}.', 'Treatment continued or\u00a0stopped.'], ask: 'But what lies behind this\u00a0average?', discover: 'Explore the journeys', from: 'from 100\u00a0kg at the start', scale: 'Weight of a fictional person weighing 100 kg', study: 'About the study',
      names: ['Six different\u00a0journeys', 'The same average can hide very different\u00a0results.'], replay: 'Replay',
      sum: ['One average.', 'Many journeys.'],
      start: 'Start', end: '1\u00a0year',
      own: ['You', 'imagined'], average: ['Observed', 'average'],
      base: '*Equivalent to the observed 8.7% average weight loss for a starting weight of\u00a0100\u00a0kg.', basis: ['Real scientific\u00a0data.', 'Individual journeys simulated, informed by several scientific\u00a0studies.'], note: ['These examples illustrate how differently people may respond to treatment, without showing how common each outcome\u00a0is.'], count: ['Together, the 100\u00a0one\u2011year outcomes reproduce the main statistics of the reference\u00a0study.', 'The shape of the trajectories is simulated, informed by other scientific\u00a0studies.'],
      spoken: 'The six journeys differ: one ends above the starting weight, one stays level, one goes partly back up after a loss, and three go down by different amounts. They are examples: they do not say how common these results are.', others: 'Explore more journeys', next: 'Continue',
      means: ['Responses to treatment can differ greatly from one person to\u00a0another.', 'An average describes what happened across a group, but it doesn’t tell us what any one person can\u00a0expect.'], two: ['Two people start at the same\u00a0weight.', '100\u00a0kg\u00a0each', '2\u00a0kg', '16\u00a0kg', 'lost', 'Average weight\u00a0loss', '9\u00a0kg', 'Yet neither person lost 9\u00a0kg.', 'Fictional example'],
      again: 'Start again', reasons: 'Treatment, biology, health and daily\u00a0life.', more: ['Explore further', 'The results, the average and the study in\u00a0detail.'] },
  };
  // The 100 people at one year, one of the optional subjects: one figure, one sentence, 100 shapes, four levels.
  // All the shapes are full, a darker and a paler blue: full and empty would read as success and failure. It opens on the first level, the lowest:
  // a higher one would read as a target. The whole spread is in a part that opens under them.
  // Shares of Gasoyan et al., Table S3, all patients together: 60.7, 40.4, 24.5 (1,586 of 6,477, so 24.49) and 13.2 %, that is 61, 40, 24 and 13 people,
  // the sums of the groups of the engine
  const GROUPS = window.TRJ_COURBE.GROUPS, LEVELS = [5, 10, 15, 20], REACHED = LEVELS.map((_, i) => GROUPS.slice(i + 1).reduce((a, b) => a + b));
  const peopleText = {
    fr: { title: 'Les résultats à un\u00a0an', of: 'personnes sur\u00a0100', said: 'ont perdu au moins {v} de leur poids de\u00a0départ.', kilos: 'Soit au moins {k} pour une personne pesant 100\u00a0kg au\u00a0départ.', rest: 'Les {n}\u00a0autres ont perdu moins de\u00a0{v}, ont conservé leur poids ou ont pris du\u00a0poids.',
      ask: 'Explorez différents niveaux de perte de\u00a0poids', least: 'Au moins {v}', notes: ['Les kilos sont calculés pour un poids de départ de\u00a0100\u00a0kg.', 'Les résultats sont présentés pour 100\u00a0personnes.', 'Ce ne sont pas des objectifs personnels de perte de\u00a0poids.'], about: 'À propos de ces résultats',
      whole: 'Voir la répartition complète', axis: 'Nombre de personnes sur\u00a0100 dans chaque tranche de perte de\u00a0poids.', star: '*Inclut les personnes ayant conservé leur poids ou pris du\u00a0poids.',
      ranges: ['Moins de 5\u00a0%*', '5–10\u00a0%', '10–15\u00a0%', '15–20\u00a0%', '20\u00a0% et\u00a0plus'], read: ['Moins de 5\u00a0%', 'De 5 à 10\u00a0%', 'De 10 à 15\u00a0%', 'De 15 à 20\u00a0%', '20\u00a0% et plus'] },
    en: { title: 'Results at one\u00a0year', of: 'out of 100\u00a0people', said: 'lost at least {v} of their starting\u00a0weight.', kilos: 'That’s at least {k} for someone starting at\u00a0100\u00a0kg.', rest: 'The remaining {n} lost less than\u00a0{v}, maintained their weight or gained\u00a0weight.',
      ask: 'Explore different levels of weight\u00a0loss', least: 'At least {v}', notes: ['Kilogram equivalents are based on a starting weight of\u00a0100\u00a0kg.', 'Results are presented per 100\u00a0people.', 'These figures are not personal weight\u2011loss\u00a0targets.'], about: 'About these results',
      whole: 'See the full distribution', axis: 'Number of people out of\u00a0100 in each weight\u2011loss\u00a0range.', star: '*Includes people who maintained or gained\u00a0weight.',
      ranges: ['Under 5%*', '5–10%', '10–15%', '15–20%', '20%+'], read: ['Under 5%', '5 to 10%', '10 to 15%', '15 to 20%', '20% or more'] },
  };
  // One chart in three steps. The scale, the axes and the average never move: a step only adds to
  // the drawing or fades a part of it. The six journeys are lines of the engine, unchanged, chosen for paths that differ; one ends close
  // to the average, as some people do, without touching its point: it would read as the path of the average. All the lines keep the engine's values at the start and every three months, joined smoothly: only the drawing is softer
  const quarters = line => [0, 1, 2, 3, 4].map(k => line[k * (line.length - 1) / 4]);
  const PICKED = [82, 20, 63, 37, 4, 94], SIX = PICKED.map(i => quarters(S.chartData.sims[i])), OTHERS = S.chartData.sims.filter((_, i) => !PICKED.includes(i)).map(quarters);
  const MEAN = -window.TRJ_COURBE.MEAN_12, TOP = 15, LOW = -40;
  // A soft line through the five values of a journey, from x0 to x1
  const drawn = (y, x0, x1) => {
    const n = y.length - 1, dx = (x1 - x0) / n;
    const slope = y.map((_, k) => (y[Math.min(k + 1, n)] - y[Math.max(k - 1, 0)]) / (Math.min(k + 1, n) - Math.max(k - 1, 0)) / 3);
    return y.slice(1).reduce((path, end, k) => `${path}C${[x0 + (k + 1 / 3) * dx, y[k] + slope[k], x0 + (k + 2 / 3) * dx, end - slope[k + 1], x0 + (k + 1) * dx, end].map(v => v.toFixed(2)).join(' ')}`, `M${x0} ${y[0].toFixed(2)}`);
  };
  // One card, on the last screen and in the menu: a picture, a title and a line, the whole card can be pressed
  const card = (does, picture, title, line) => `<button type="button" class="card" ${does}><span class="card-icon">${icon(picture)}</span><span><b>${escapeHTML(title)}</b> <span class="card-line">${escapeHTML(line)}</span></span>${icon('next')}</button>`;
  const LEAD = 1200, FADE = 800, STEP = 420, SPREAD = 42;   // ms: the words come alone (retenir.css too); the expectation fades; between two of the six lines; between two of the others
  const kilos = text => text.replace('{k}', S.kilos(-MEAN - 100)).replace('{w}', S.kilos(MEAN));   // the average for a person of 100 kg: 8.7 kg lost, 91.3 kg left
  let step = 1, addLines;   // addLines: draws the lines of the step on the chart already there
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  // `glide`: the reader's line comes from where it was drawn, in the geometry of that screen, and its dashes open on the way
  const GLIDE = 750;
  let gliding = 0;
  function drawPaths(glide) {
    cancelAnimationFrame(gliding);
    const svg = status.querySelector('.paths-chart');
    if (!svg) return;
    svg.textContent = '';
    const words = pathText[language()], { el } = S, own = S.own;
    const { width: w, height: h, left, top } = svg.getBoundingClientRect(), large = document.documentElement.classList.contains('large'), wide = w > 480;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    // As wide as the names at its sides allow: they stay out of it, so that they never hide a line
    const x0 = 46, x1 = w - (large ? 24 : wide ? 140 : 94), y1 = h - 24, name = x1 + 18;
    const Y = v => 4 + (TOP - v) / (TOP - LOW) * (y1 - 4);
    const layer = cls => el('g', { class: cls }, svg);
    const write = (parent, x, y, text, attrs = {}) => { el('text', { x, y, ...attrs }, parent).textContent = text; };
    const curve = values => drawn(values.map(Y), x0, x1);
    // Scale: the kilos, as on the screen of the drawing, with the unit once, above them
    const grid = layer('grid');
    for (const v of [10, 0, -10, -20, -30, -40]) {
      el('line', { x1: x0, x2: x1, y1: Y(v), y2: Y(v), class: v ? 'gridline' : 'zero' }, grid);
      write(grid, x0 - 10, Y(v) + 5, 100 + v, { 'text-anchor': 'end', class: v ? 'axis-text' : 'axis-text from-here' });
    }
    write(grid, x0 - 10, Y(10) - (h < 250 ? 11 : 14), 'kg', { 'text-anchor': 'end' });
    write(grid, x0, y1 + 19, words.start);
    write(grid, wide ? x1 : x1 + 6, y1 + 19, words.end, { 'text-anchor': wide ? 'middle' : 'end' });   // clear of the names beside it
    const others = layer('others'), mine = layer('own'), six = layer('six'), mean = layer('mean');
    // A name and its figure, beside the end of a line, centred on `y`. The two figures are what the eye meets first
    const line = h < 250 ? 12 : wide ? 19 : 14, size = h < 250 ? 19 : wide ? 36 : 22;
    const label = (parent, y, names, figure) => {
      if (large) return;   // large texts: the names are under the chart, in full size
      const rows = [...names.map(text => [text, line]), [figure, size, 'figure']];
      let at = y - rows.reduce((sum, row) => sum + row[1], 0) / 2 - 3;
      for (const [text, height, cls = ''] of rows) write(parent, name, at += height, text, { class: `name ${cls}${h < 250 ? ' small' : ''}`, ...(cls === 'figure' ? { style: `font-size: ${size}px` } : {}) });
    };
    const tall = lines => lines * line + size + 3;
    // The names may go down to the last line of the chart, beside "1 year"
    const names = wide ? 1 : 2, between = h < 250 ? 9 : 10, floor = y1 + 20;
    const height = tall(names), side = own?.expected > MEAN ? -1 : 1;
    // The name of the average is beside its point, a little lower where the reader's own name needs the room above it
    const average = wide ? [words.average.join(' ')] : words.average, half = tall(average.length) / 2, middle = Math.max(Y(MEAN), own && side < 0 ? height + between + half : 0);
    label(mean, middle, average, `${S.kilos(MEAN)}*`);   // the note under the chart says what it stands for
    el('circle', { cx: x1, cy: Y(MEAN), r: h < 250 ? 5 : 7, class: 'mean-dot' }, mean);
    const tie = (parent, y, at, r = 7) => el('path', { d: `M${x1 + r} ${y}h${Math.max(2, 11 - r)}V${at}h${Math.min(4, 15 - r)}`, class: 'tie' }, parent);
    if (!large && middle - Y(MEAN) > half - 4) tie(mean, Y(MEAN), middle);
    // The reader's drawing, or a single point at one year for a number: it says nothing about the way there. Its name keeps clear of the average's, which does not move
    if (own) {
      const values = own.values.map(v => Math.max(LOW, Math.min(TOP, v))), end = values.at(-1), y = Y(end), last = values.length - 1, r = Math.abs(y - Y(MEAN)) < 9 ? 11 : 6;
      if (last) {
        const to = values.map((v, i) => [x0 + i / last * (x1 - x0), Y(v)]), line = points => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
        const path = el('path', { d: line(to), class: 'user told' }, mine);
        if (glide?.w) {
          const from = own.values.map((v, i) => { const [x, y] = glide.pt(i, v); return [x + glide.left - left, y + glide.top - top]; });
          let start;
          const move = now => {
            const t = Math.min(1, (now - (start ??= now)) / GLIDE), at = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
            path.setAttribute('d', line(to.map(([x, y], i) => [from[i][0] + (x - from[i][0]) * at, from[i][1] + (y - from[i][1]) * at])));
            path.style.strokeDasharray = t < 1 ? `6 ${9 * at}` : '';
            if (t < 1) gliding = requestAnimationFrame(move);
          };
          move(performance.now());
          start = undefined;
        }
      }
      el('circle', { cx: x1, cy: y, r, class: 'hollow' }, mine);
      const apart = half + between + height / 2;
      const at = Math.max(height / 2, Math.min(side * (y - middle) < apart ? middle + side * apart : y, floor - height / 2));
      if (!large && Math.abs(at - y) > height / 2 - 4) tie(mine, y, at, r + 1);
      label(mine, at, wide ? [words.own.join(' ')] : words.own, S.kilos(own.expected));
    }
    addLines = () => {
      if (step > 1 && !six.firstChild) SIX.forEach((values, i) => {
        const group = el('g', { class: 'path', style: `--at:${LEAD + FADE + i * STEP}ms` }, six);
        el('path', { d: curve(values), pathLength: 1 }, group);
        el('circle', { cx: x1, cy: Y(values[4]), r: h < 250 ? 2 : 3.5 }, el('g', {}, group));
      });
      if (step > 2 && !others.firstChild) OTHERS.forEach((values, i) => el('path', { d: curve(values), style: `--at:${LEAD + i * SPREAD}ms` }, others));
    };
    addLines();
  }
  // What the step says around the chart, which stays where it is
  function writeStep() {
    const words = pathText[language()];
    const mean = `${words.average.join(' ')} ${S.kilos(MEAN)} ${words.from}`, own = S.own;
    const mine = own && `${words.own.join(' ')} ${S.kilos(own.expected)}`;
    for (const n of [1, 2, 3]) status.classList.toggle(`step-${n}`, n === step);
    status.querySelector('.paths-chart').setAttribute('aria-label', `${words.scale}. ${step === 1 ? [mine, mean].filter(Boolean).join('. ') : `${words.names[0]}. ${words.basis.join(' ')} ${words.note.join(' ')} ${step > 2 ? `${words.count.join(' ')} ` : ''}${words.spoken} ${mean}`}`);
    status.querySelector('.paths-said').textContent = [`${S.loss(MEAN)} ${kilos(words.loss.join(' ')).replace('*', '')} ${words.ask}`, `${words.names[0]}. ${words.basis.join(' ')} ${words.note.join(' ')} ${mean}. ${words.base.slice(1)}`, `${words.names[1]} ${words.count.join(' ')} ${mean}. ${words.base.slice(1)}`][step - 1];
    status.querySelector('.paths-legend').innerHTML = [step === 1 && own && [words.own, S.kilos(own.expected), '', 'mine'], [words.average, `${S.kilos(MEAN)}*`, words.from, 'theirs']]
      .filter(Boolean).map(([name, figure, unit, cls]) => `<p class="${cls}">${escapeHTML(name.join(' '))} <b>${escapeHTML(figure)}</b> ${escapeHTML(unit)}</p>`).join('');
  }

  const sentences = list => list.map(text => `<span class="sentence">${escapeHTML(text)}</span>`).join(' ');
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  const aboutRow = (name, words) => `<button type="button" class="about-row" data-info="${name}">${icon('info')}<span>${escapeHTML(words)}</span>${icon('next')}</button>`;
  const menu = ({ title, text, cards }) => `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(text)}</p>
        ${cards.map(([name, picture, heading, line]) => card(`data-panel="${name}"`, picture, heading, line)).join('')}`;
  const PANELS = {
    mean(lang) {
      const { title, lead, figure, unit, head, example, made, but, others, why, matters, general, about } = averageText[lang];
      const [before, after] = example.map(([weight, name]) => `<span class="fact"><strong>${escapeHTML(weight)}</strong> <span>${escapeHTML(name)}</span></span>`);
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2>
        <div class="tile"><p>${escapeHTML(lead)}</p><p class="giant">${escapeHTML(figure)}</p><p class="plain">${escapeHTML(unit)}</p></div>
        <div class="tile"><h3>${escapeHTML(head)}</h3><p class="kilos">${before} ${icon('next')} ${after}</p><p>${escapeHTML(made)}</p></div>
        <p class="lesson">${escapeHTML(but)}</p><p class="plain">${escapeHTML(others)}</p>
        <h3>${escapeHTML(why)}</h3><p class="plain">${escapeHTML(matters)}</p><p>${escapeHTML(general)}</p>${aboutRow('mean', about)}`;
    },
    chart(lang) {
      const { after, study, real, loss, ask, sum, names, base, basis, note, count, replay } = pathText[lang];
      const at = (steps, html, cls) => `<p class="${cls} ${steps.map(n => `on-${n}`).join(' ')}">${html}</p>`;
      return `<div class="paths-head"><h2 tabindex="-1"><span class="on-1">${escapeHTML(real)}</span> <span class="on-2 on-3">${sentences(sum)}</span></h2>
          <button type="button" class="learn-link about-study paths-text" data-info="average" aria-label="${escapeHTML(`${after}. ${study}`)}">${escapeHTML(after)}${icon('info')}</button></div>
        <button type="button" class="learn-link replay on-3" data-act="replay">${icon('replay')}${escapeHTML(replay)}</button><svg class="chart paths-chart" role="img"></svg><div class="paths-legend" aria-hidden="true"></div>
        <div class="paths-feet"><div class="paths-card on-1" aria-hidden="true"><div><p class="paths-loss">${S.loss(MEAN)}</p>${loss.map(line => `<p>${escapeHTML(kilos(line))}</p>`).join('')}</div><p class="paths-ask">${escapeHTML(ask)}</p></div>
          <div><div class="paths-words"><div aria-hidden="true">${names.map((name, i) => at([i + 2], escapeHTML(name), 'paths-name')).join('')}</div>
          <div aria-hidden="true"><div class="on-2"><p class="paths-basis">${sentences(basis)}</p><p class="paths-note">${sentences(note)}</p></div>${at([3], sentences(count), 'paths-count')}</div></div>
          <p class="paths-base on-2 on-3" aria-hidden="true">${escapeHTML(base)}</p></div></div>
        <p class="spoken paths-said" aria-live="polite"></p>`;
    },
    people(lang) {
      const { title, ask, least, notes, about, whole, axis, star, ranges, read } = peopleText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><div class="people-said" aria-live="polite"></div>
        <div class="people-shapes" aria-hidden="true">${'<i></i>'.repeat(100)}</div><p class="people-rest"></p>
        <p class="people-ask" id="people-question">${escapeHTML(ask)}</p>
        <div class="levels" role="group" aria-labelledby="people-question">${LEVELS.map((v, i) => `<button type="button" class="level" data-level="${i}" aria-label="${escapeHTML(`${least.replace('{v}', S.loss(v))}, ${v}\u00a0kg`)}">${S.loss(v)} <small>${v}\u00a0kg</small></button>`).join('')}</div>
        <p class="people-note">${sentences(notes)}</p>
        <details class="people-whole"><summary>${escapeHTML(whole)}${icon('down')}</summary>
          <ul class="people-chart" role="list">${GROUPS.map((n, i) => `<li style="--n:${n}"><b>${n}</b><i aria-hidden="true"></i><span aria-hidden="true">${escapeHTML(ranges[i])}</span><span class="spoken">${escapeHTML(read[i])}</span></li>`).join('')}</ul>
          <p class="people-star"><span>${escapeHTML(axis)}</span> ${escapeHTML(star)}</p></details>
        <button type="button" class="learn-link about-study" data-info="people">${icon('info')}${escapeHTML(about)}</button>`;
    },
    // What an average is, to be seen rather than read: a made-up example of two people, whose average is nobody's result
    example(lang) {
      const [title, start, one, other, lost, average, figure, end, made] = pathText[lang].two.map(escapeHTML);
      const person = value => `<span class="example-person">${icon('person')}<b>${value}</b> <span>${lost}</span></span>`;
      return `<div><h2 tabindex="-1">${title}</h2><p class="example-start">${start}</p></div>
        <div class="example"><p class="example-made">${made}</p>
          <div class="example-people">${person(one)} ${person(other)}</div>
          <svg class="example-brace" viewBox="2 0 156 26" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 2v6q0 6 6 6h62q10 0 10 10q0-10 10-10h62q6 0 6-6V2"/></svg>
          <p class="example-average"><span>${average}</span> <b>${figure}</b></p>
          <p><strong>${end}</strong></p></div>`;
    },
    end(lang) {
      const { sum, means, reasons: factors, more, again } = pathText[lang], [title, time] = window.TRJ_AVIS?.invite() || [];   // avis/ can be left out of the site
      return `<div class="end-said"><h2 tabindex="-1">${sentences(sum)}</h2><div class="journeys">${S.CURVES}</div>
          ${means.map(text => `<p class="end-means">${escapeHTML(text)}</p>`).join('')}</div>
        <div class="end-next">${card('data-panel="why"', 'branch', reasons[lang].title, factors)}
          ${card('data-panel="more"', 'library', ...more)}
          ${title ? card('data-act="opinion"', 'speech', title, time) : ''}
          <button type="button" class="end-again" data-act="again">${escapeHTML(again)}</button>
          <div class="end-links"><button type="button" data-panel="identity">${escapeHTML(identityText[lang].page)}</button><span aria-hidden="true">·</span><p class="legal-links">${S.legal(lang)}</p></div></div>`;
    },
    identity(lang) {
      const { page, lines } = identityText[lang];
      return `<p class="label">${escapeHTML(page)}</p><h2 tabindex="-1">Trajectify</h2><p class="signature" lang="en">Turning evidence into\u00a0understanding.</p><div class="journeys">${S.CURVES}</div>${lines.map(line => `<p class="plain">${escapeHTML(line)}</p>`).join('')}`;
    },
    more: lang => menu(moreText[lang]),
    why(lang) {
      const { title, sub, studied, general, end: [end, several], about } = reasons[lang];
      const list = ([name, items, said]) => `<h3>${escapeHTML(name)}</h3><div class="tile rows" role="list">${items.map(([picture, item, words]) => `<div class="row" role="listitem">${icon(picture)}<span><strong>${escapeHTML(item)}</strong> ${escapeHTML(words)}</span></div>`).join('')}</div>${said ? `<p class="small">${escapeHTML(said)}</p>` : ''}`;
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>${list(studied)}${list(general)}<p class="lesson">${escapeHTML(end)}</p><p class="plain">${escapeHTML(several)}</p>${aboutRow('why', about)}`;
    },
    status(lang) {
      const { title, sub, kilos, labels, unit, found, cause, doctor, about } = statusText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>
        <div role="list">${STATUS.map((v, i) => `<div class="tile average-of" role="listitem"><p>${escapeHTML(labels[i])}</p><p class="plain"><strong>${v.toLocaleString(lang)}${lang === 'fr' ? '\u00a0' : ''}%</strong> <span>${escapeHTML(unit)}</span></p><p>${escapeHTML(kilos.replace('{k}', `${v.toLocaleString(lang)}\u00a0kg`))}</p></div>`).join('')}</div>
        <p class="said">${escapeHTML(found)}</p><p>${escapeHTML(cause)}</p><p>${escapeHTML(doctor)}</p>${aboutRow('status', about)}`;
    },
    data(lang) {
      const { title, sub, study, adults, real, facts, source, seen, kinds, explore, parts } = dataText[lang], [, kindsOf, limits, differ] = S.study[lang];
      const paragraphs = lines => lines.map(line => `<p>${escapeHTML(line).replace(/^(Observé|Simulé|Illustratif|Observed|Simulated|Illustrative)/, '<strong>$1</strong>')}</p>`).join('');
      const head = (picture, [name, line]) => `${icon(picture)}<span><strong>${escapeHTML(name)}</strong> ${escapeHTML(line)}</span>`;
      const fold = (picture, part, text) => `<details><summary class="row">${head(picture, parts[part])}${icon('down')}</summary><div class="row-text">${text}</div></details>`;
      const page = (picture, part) => `<button type="button" class="row" data-panel="${part}">${head(picture, parts[part])}${icon('next')}</button>`;
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>
        <div class="tile"><p class="label">${escapeHTML(study)}</p><p class="big">${escapeHTML(adults)}</p><p class="plain">${escapeHTML(real)}</p>
          <p class="facts">${facts.map(([figure, name]) => `<span class="fact"><strong>${escapeHTML(figure)}</strong> <span>${escapeHTML(name)}</span></span>`).join(' ')}</p><p class="small">${escapeHTML(source)}</p></div>
        <h3>${escapeHTML(seen)}</h3><div class="tile rows" role="list">${kinds.map(([picture, ...texts]) => `<div class="row" role="listitem">${head(picture, texts)}</div>`).join('')}</div>
        <h3>${escapeHTML(explore)}</h3><div class="tile rows">
          ${fold('book', 'study', paragraphs([...S.contexts[lang].average[1].slice(0, -1), S.figures[lang]]) + `<h4>${escapeHTML(differ[0])}</h4>${paragraphs(differ[1].split('\n'))}`)}
          ${fold('line', 'built', paragraphs([...kindsOf[1].split('\n'), S.sources[lang].note]))}${page('bars', 'people')}
          ${fold('shield', 'limits', paragraphs(limits[1].split('\n')))}${page('library', 'studies')}
          ${fold('file', 'rights', window.TRJ_SOURCES.html(lang))}</div>`;
    },
    // One card per publication: the reference study open, the others on request
    studies(lang) {
      const { basis, count, given, read } = dataText[lang], { levels, intro, note } = S.sources[lang];
      const name = ({ journal, year, by }) => `<span class="label">${escapeHTML(journal)} · ${year}</span> <strong>${escapeHTML(by)}</strong>`;
      const rest = ({ article, reference, doi, [lang]: { who, use } }) => `<p><cite lang="en">${escapeHTML(article)}</cite></p><p>${escapeHTML(who)}</p><p class="label">${escapeHTML(given)}</p><p class="plain">${escapeHTML(use)}</p>
        <p>${escapeHTML(reference)}</p><p><a href="https://doi.org/${doi}" target="_blank" rel="noopener">${escapeHTML(read)}${icon('out')}</a></p>`;
      const [first, ...others] = S.studies;
      const list = some => `<div class="tile rows">${some.map(study => `<details><summary class="row"><span>${name(study)} ${escapeHTML(study[lang].line)}</span>${icon('down')}</summary><div class="row-text">${rest(study)}</div></details>`).join('')}</div>`;
      return `<h2 tabindex="-1">${escapeHTML(basis)}</h2><p>${escapeHTML(count)}</p>
        <h3>${escapeHTML(levels[0])}</h3><div class="tile"><p>${name(first)}</p><p class="big">${escapeHTML(dataText[lang].adults)}</p><p class="plain">${escapeHTML(first[lang].line)}</p>${rest(first)}</div>
        <h3>${escapeHTML(levels[1])}</h3>${list(others.slice(0, 3))}<h3>${escapeHTML(levels[2])}</h3>${list(others.slice(3))}
        <p class="small">${escapeHTML(intro)} ${escapeHTML(note)}</p>`;
    },
  };

  const screen = document.getElementById('remember');
  const status = screen.querySelector('.status'), next = screen.querySelector('.next'), button = next.querySelector('.main'), back = next.querySelector('.back');
  const reducedMotion = S.reducedMotion;
  const wait = ms => new Promise(ok => setTimeout(ok, reducedMotion ? 0 : ms));
  let panel = '';   // what is on screen; 'chart' for the path's own
  const opened = new Set();   // the menu and the optional subjects opened before any answer

  // The main button of each screen of the path, and where it leads. The optional subjects only have "Back"
  const onward = {
    paths: [lang => pathText[lang][['discover', 'others'][step - 1] || 'next'], () => (step < 3 ? unfoldChart() : S.visit('example'))],
    example: [lang => pathText[lang].next, () => S.visit('end')],
  };

  const CLASSES = { chart: 'paths', people: 'people', example: 'two', end: 'end', more: 'explore', mean: 'mean', why: 'why', status: 'stopping', data: 'data', studies: 'publications', identity: 'identity' };
  const PAGES = ['mean', 'why', 'status', 'data', 'studies', 'identity'];
  function write(glide) {
    const lang = language();
    panel = S.screen() === 'paths' ? 'chart' : S.screen();
    for (const name in CLASSES) status.classList.toggle(CLASSES[name], name === panel);
    status.classList.toggle('page', PAGES.includes(panel));
    status.innerHTML = PANELS[panel](lang);
    if (panel === 'chart') { writeStep(); drawPaths(glide); }   // the words first: the chart takes the room they leave
    else for (const n of [1, 2, 3]) status.classList.remove(`step-${n}`);
    if (panel === 'people') writeLevel();
    writeButtons();
  }
  function writeButtons() {
    const lang = language(), name = S.screen(), last = name === 'end', main = onward[name];
    next.hidden = last;   // its buttons are on the page
    screen.classList.toggle('whole', next.hidden);   // the page takes the room of the buttons
    button.hidden = !main;
    if (main) button.textContent = main[0](lang);
    back.querySelector('span').textContent = pathText[lang][main ? 'back' : ['more', 'identity'].includes(name) || name === 'why' && direct ? 'toEnd' : name === 'studies' || name === 'people' && nested ? 'toData' : 'toMenu'];
    next.classList.toggle('alone', !main);
  }

  let shown = 0, stepped = 0;   // when the screen came, and the last step of the chart: a press just after is the second half of a double click on the one before
  next.addEventListener('click', event => {
    const pressed = event.target.closest('button');
    if (!pressed || event.detail > 1 || performance.now() - shown < 700) return;   // a slow double tap included: the same place holds another button
    if (pressed === back) S.back(); else if (performance.now() - stepped > 700) onward[S.screen()][1]();
  });
  status.addEventListener('click', event => {
    const pressed = event.target.closest('button');
    if (!pressed || event.detail > 1 && !pressed.matches('.level')) return;
    const { info: about, panel: subject } = pressed.dataset;
    if (pressed.matches('.level')) { level = Number(pressed.dataset.level); writeLevel(); }
    else if (pressed.dataset.act === 'replay') {
      step = 0;
      status.querySelectorAll('.six, .others').forEach(layer => { layer.textContent = ''; });
      unfoldChart();
      status.scrollTop = 0;
      status.querySelector('h2').focus({ preventScroll: true });
    } else if (about) S.openAbout(about);
    else if (performance.now() - shown < 400) return;
    else if (subject) S.visit(subject);
    else if (pressed.dataset.act === 'again') { if (window.TRJ_AVIS?.unsent()) window.TRJ_AVIS.opinion({ restart }).then(() => pressed.isConnected && pressed.focus()); else restart(); }
    else if (pressed.dataset.act === 'opinion') window.TRJ_AVIS.opinion().then(() => pressed.isConnected && pressed.focus());
  });
  // A held Enter key does not open again what it has just closed
  screen.addEventListener('keydown', event => { if (event.repeat && event.key === 'Enter') event.preventDefault(); });

  // The 100 people: the level chosen, by its place in LEVELS
  let level = 0;
  function writeLevel() {
    const words = peopleText[language()], v = S.loss(LEVELS[level]);
    status.querySelectorAll('.level').forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === level)));
    status.querySelectorAll('.people-shapes i').forEach((shape, i) => shape.classList.toggle('counted', i < REACHED[level]));
    status.querySelector('.people-said').innerHTML = `<p class="people-figure"><b>${REACHED[level]}</b> ${escapeHTML(words.of)}</p> <p>${escapeHTML(words.said).replace('{v}', v)}</p> <p>${escapeHTML(words.kilos).replace('{k}', `${LEVELS[level]}\u00a0kg`)}</p>`;
    status.querySelector('.people-rest').textContent = words.rest.replace('{n}', 100 - REACHED[level]).replace('{v}', v);
  }

  // The next step of the chart, always on a press of "Continue". The words change first, on a soft ground that fades, while the chart
  // holds still (`LEAD`): two things that move at once, and only the chart is seen
  function unfoldChart() {
    step += 1;
    stepped = performance.now();
    // Lines already there do not come a second time once the animations are back
    if (status.classList.contains('still')) status.querySelectorAll('.path, .others path').forEach(line => line.classList.add('drawn'));
    status.classList.remove('arrive', 'still');
    addLines();
    writeStep();
    writeButtons();
    if (!reducedMotion && step > 1) status.querySelector('.paths-words').animate([{ backgroundColor: 'var(--band)' }, { backgroundColor: 'var(--band)', offset: .6 }, { backgroundColor: 'transparent' }], { duration: 2600, easing: 'ease-out' });
  }

  // The parts of a page that the reader has opened
  const parts = () => [...status.querySelectorAll('details')].map(part => part.open);
  const unfold = open => status.querySelectorAll('details').forEach((part, i) => { part.open = !!open[i]; });
  // After the page's own listener: the language is already changed
  document.getElementById('lang').addEventListener('click', () => {
    if (screen.hidden) return;
    status.classList.remove('arrive');
    status.classList.add('still');
    const open = parts(), top = status.scrollTop;
    write();
    unfold(open);
    status.scrollTop = top;
  });
  // Where a page does not fit, an arrow says that it goes on, until its end is reached. It is only a sign for the eyes:
  // the keyboard and screen readers go through the page itself
  const arrow = document.createElement('button');
  arrow.type = 'button'; arrow.className = 'below-arrow'; arrow.tabIndex = -1; arrow.hidden = true;
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = icon('next');
  screen.append(arrow);
  arrow.addEventListener('click', () => status.scrollBy({ top: status.clientHeight * .8, behavior: reducedMotion ? 'auto' : 'smooth' }));
  function overflow() {
    const below = !status.classList.contains('out') && status.scrollHeight - status.clientHeight - status.scrollTop > 2;
    status.classList.toggle('below', below);
    arrow.hidden = !below;
    next.classList.toggle('long', status.scrollHeight - status.clientHeight > 2);   // keeps the arrow's place beside "Back", even once it is gone
  }
  status.addEventListener('scroll', overflow, { passive: true });
  new ResizeObserver(overflow).observe(status);
  new MutationObserver(overflow).observe(status, { childList: true, subtree: true, attributeFilter: ['class', 'open'] });

  // A phone's address bar that comes or goes does not change the drawing: the animation goes on
  const resized = () => { const svg = status.querySelector('.paths-chart'), { width, height } = svg.getBoundingClientRect(); return svg.getAttribute('viewBox') !== `0 0 ${width} ${height}` || !!svg.querySelector('.mean .name') === document.documentElement.classList.contains('large'); };
  let resizing;
  addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(() => {
    if (!screen.hidden && panel === 'chart' && resized()) { status.classList.remove('arrive'); status.classList.add('still'); drawPaths(); }
  }, 120); });

  // Shows a screen. `move.from`: the one before; `move.back`: reached with "Back"
  // `nested`: the results at one year, opened from the data. `unfolded`: what was open there, for the way back
  let turn = 0, nested = false, direct = false, unfolded = [];
  async function show(move) {
    status.classList.remove('arrive');
    const mine = ++turn, name = S.screen(), chart = name === 'paths';
    shown = performance.now();
    if (move.from === 'data' && panel === 'data') unfolded = parts();
    if (name === 'people' && !move.back) nested = move.from === 'data';
    if (name === 'why' && !move.back) direct = move.from === 'end';
    if ((name === 'more' || ['people', 'mean', 'why', 'status', 'data'].includes(name)) && window.TRJ_AVIS && !window.TRJ_AVIS.given()) opened.add(name);
    if (['paths', 'people', 'example', 'end', 'more', 'mean', 'why', 'status', 'data', 'studies', 'identity'].includes(move.from)) {
      status.classList.add('out');
      await wait(250);
      if (mine !== turn) return;
    }
    if (chart && !move.back) step = 1;   // on the way back, the chart as it was left
    if (name === 'people' && !move.back) level = 0;
    // From the drawing: its line glides to its place on the new chart, then the average appears. From elsewhere, the screen fades in
    const arriving = chart && move.from === 'draw' && !move.back && !reducedMotion;
    status.classList.toggle('arrive', arriving);
    write(arriving && S.own?.values.length > 1 ? S.geometry(document.getElementById('chart')) : undefined);
    if (name === 'data' && move.back) unfold(unfolded);
    if (!arriving && ['draw', 'welcome'].includes(move.from)) screen.animate([{ opacity: 0 }, { opacity: 1 }], 350);
    status.classList.toggle('still', !!move.back);
    status.scrollTop = 0;
    status.classList.remove('out');
    next.classList.remove('out');
    const target = () => (move.back && status.querySelector(`[data-panel="${move.from}"]`)) || status.querySelector('h2');
    for (let i = 0; i < 10 && mine === turn && !status.contains(document.activeElement); i++) {   // it can only take the focus once visible
      target().focus({ preventScroll: !move.back });
      await new Promise(ok => setTimeout(ok, 50));
    }
  }
  for (const name of ['paths', 'people', 'example', 'end', 'more', 'mean', 'why', 'status', 'data', 'studies', 'identity']) S.screens[name] = show;

  // "Start again": nothing is left of the visit before
  function restart() {
    window.TRJ_AVIS?.reset();
    opened.clear();
    level = 0;
    panel = '';
    status.innerHTML = '';
    S.restart();
    S.rewind();
  }
  return { learned: lang => opened.size > 0 && moreText[lang].cards.filter(([name]) => opened.has(name)).map(card => card[2]) };
})();
