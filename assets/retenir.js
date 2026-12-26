// "Le test de la courbe": the screens after the drawing or the number. The path is a line: the average,
// six example journeys on the same chart, an example of two people, then the message to remember. Each screen has one button
// to go on and one to go back, and a link to a few lines about what it shows (the sheet of scene.js).
// Then only, on the last screen, "Going further" opens five optional subjects, away from the path.
window.TRJ_RETENIR = (function () {
  'use strict';

  const S = window.TRJ_SCENE, { escapeHTML, language } = S;
  // Mean loss at 12 months by treatment status, observed in the study (Gasoyan et al., 2025; n = 6,477).
  // Away from the simulated lines: none of those shows who stopped treatment. Three cards, each with its unit: a bar would read
  // as a share of the people. One year after the START of treatment, no cause, no prediction
  const STATUS = [3.6, 6.8, 11.9];
  const statusText = {
    fr: { title: 'Poursuite ou arrêt du\u00a0traitement', sub: 'Qu’a\u2011t\u2011on observé après un\u00a0an\u00a0?',
      labels: ['Arrêt dans les 3\u00a0premiers mois', 'Arrêt entre 3 et 12\u00a0mois', 'Sans arrêt du\u00a0traitement'], unit: 'de perte de poids\u00a0moyenne',
      found: 'Les personnes ayant arrêté leur traitement avaient, en moyenne, perdu moins de poids à un\u00a0an.',
      cause: 'Cette observation ne prouve pas un lien de cause à effet et ne prédit pas votre résultat\u00a0individuel.',
      doctor: 'Ne modifiez pas votre traitement sans en parler à votre\u00a0médecin.', about: 'À propos de ces résultats' },
    en: { title: 'Continuing or stopping\u00a0treatment', sub: 'What was observed after one\u00a0year?',
      labels: ['Stopped within the first 3\u00a0months', 'Stopped between 3 and 12\u00a0months', 'Did not stop\u00a0treatment'], unit: 'average weight\u00a0loss',
      found: 'People who had stopped treatment had, on average, lost less weight at one\u00a0year.',
      cause: 'This observation does not prove cause and effect, and does not predict your own\u00a0result.',
      doctor: 'Do not change your treatment without talking to your\u00a0doctor.', about: 'About these results' },
    ro: { title: 'Tratament continuat sau\u00a0oprit', sub: 'Ce s‑a observat după un\u00a0an?',
      labels: ['Oprire în primele 3\u00a0luni', 'Oprire între 3 și 12\u00a0luni', 'Fără oprirea\u00a0tratamentului'], unit: 'scădere medie în\u00a0greutate',
      found: 'Persoanele care opriseră tratamentul slăbiseră, în medie, mai puțin la un\u00a0an.',
      cause: 'Această observație nu dovedește o relație de cauză și efect și nu prezice rezultatul\u00a0dumneavoastră.',
      doctor: 'Nu modificați tratamentul fără să vorbiți cu medicul\u00a0dumneavoastră.', about: 'Despre aceste rezultate' },
  };
  // The page `why`. Two lists that must not be confused: what results varied with in the study
  // (associations, not causes), then general factors, which it did not weigh. Biology and health come before habits, so that nobody feels blamed
  const reasons = {
    fr: { title: 'Pourquoi les résultats diffèrent\u2011ils\u00a0?', sub: 'Plusieurs facteurs peuvent influencer l’évolution du\u00a0poids.',
      studied: ['Ce que l’étude a\u00a0observé', [['pill', 'Le médicament et sa\u00a0dose'], ['calendar', 'La poursuite ou l’arrêt du\u00a0traitement']], 'Des associations observées, pas des liens de cause à effet\u00a0démontrés.'],
      general: ['D’autres facteurs peuvent\u00a0intervenir', [['dna', 'Notre biologie'], ['heart', 'Notre état de\u00a0santé'], ['food', 'Notre alimentation'], ['steps', 'Notre activité\u00a0physique']], 'L’alimentation et l’activité physique n’ont pas été mesurées dans cette\u00a0étude.'],
      end: 'La perte de poids ne reflète pas, à elle seule, les efforts d’une\u00a0personne.', about: 'Sources et limites de l’étude' },
    en: { title: 'Why do results\u00a0differ?', sub: 'Several factors can influence how weight\u00a0changes.',
      studied: ['What the study\u00a0observed', [['pill', 'The medication and its\u00a0dose'], ['calendar', 'Continuing or stopping\u00a0treatment']], 'Observed associations, not proven cause and\u00a0effect.'],
      general: ['Other factors may play a\u00a0part', [['dna', 'Our biology'], ['heart', 'Our\u00a0health'], ['food', 'Our eating\u00a0habits'], ['steps', 'Our physical\u00a0activity']], 'Eating habits and physical activity were not measured in this\u00a0study.'],
      end: 'On its own, weight loss does not reflect the effort a person puts\u00a0in.', about: 'Sources and limits of the study' },
    ro: { title: 'De ce diferă\u00a0rezultatele?', sub: 'Mai mulți factori pot influența evoluția\u00a0greutății.',
      studied: ['Ce a observat\u00a0studiul', [['pill', 'Medicamentul și doza\u00a0lui'], ['calendar', 'Continuarea sau oprirea\u00a0tratamentului']], 'Asocieri observate, nu relații dovedite de cauză și\u00a0efect.'],
      general: ['Pot interveni și alți\u00a0factori', [['dna', 'Biologia\u00a0noastră'], ['heart', 'Starea noastră de\u00a0sănătate'], ['food', 'Alimentația\u00a0noastră'], ['steps', 'Activitatea noastră\u00a0fizică']], 'Alimentația și activitatea fizică nu au fost măsurate în acest\u00a0studiu.'],
      end: 'Scăderea în greutate nu reflectă, în sine, eforturile unei\u00a0persoane.', about: 'Sursele și limitele studiului' },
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
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
    steps: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
    dna: '<path d="m10 16 1.5 1.5"/><path d="m14 8-1.5-1.5"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m16.5 10.5 1 1"/><path d="m17 6-2.891-2.891"/><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="m20 9 .891.891"/><path d="M3.109 14.109 4 15"/><path d="m6.5 12.5 1 1"/><path d="m7 18 2.891 2.891"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/>',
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
    fr: { title: 'Comprendre la\u00a0moyenne', lead: 'Perte de poids moyenne à un\u00a0an', figure: '8,7\u00a0%', unit: 'du poids de\u00a0départ', head: 'Concrètement',
      example: [['100\u00a0kg', 'Au départ'], ['91,3\u00a0kg', 'Après une perte de 8,7\u00a0%']], made: 'Exemple illustratif, pas une\u00a0prédiction.',
      but: 'Une moyenne, pas un résultat\u00a0individuel.', others: 'Certaines personnes ont perdu davantage de poids, d’autres moins. La moyenne ne dit pas quel résultat vous\u00a0obtiendrez.', about: 'À propos de l’étude' },
    en: { title: 'Understanding the\u00a0average', lead: 'Average weight loss at one\u00a0year', figure: '8.7%', unit: 'of starting\u00a0weight', head: 'In practice',
      example: [['100\u00a0kg', 'At the start'], ['91.3\u00a0kg', 'After losing 8.7%']], made: 'An illustration, not a\u00a0prediction.',
      but: 'An average, not an individual\u00a0result.', others: 'Some people lost more weight, others less. The average does not say which result you will\u00a0have.', about: 'About the study' },
    ro: { title: 'Să înțelegem\u00a0media', lead: 'Scăderea medie în greutate la un\u00a0an', figure: '8,7%', unit: 'din greutatea\u00a0inițială', head: 'Concret',
      example: [['100\u00a0kg', 'La început'], ['91,3\u00a0kg', 'După o scădere de 8,7%']], made: 'Exemplu ilustrativ, nu o\u00a0predicție.',
      but: 'O medie, nu un rezultat\u00a0individual.', others: 'Unele persoane au slăbit mai mult, altele mai puțin. Media nu spune ce rezultat veți obține\u00a0dumneavoastră.', about: 'Despre studiu' },
  };
  // "Behind the data": where the figures come from in ten seconds, then six subjects to open, and all the method
  // in them. The results at one year and the publications have pages of their own; the texts are those of scene.js and sources.js
  const dataText = {
    fr: { title: 'Derrière les\u00a0données.', sub: 'Comprendre les sources scientifiques et la construction des\u00a0simulations.',
      study: 'L’étude de\u00a0référence', adults: '6\u00a0477\u00a0adultes', real: 'Une étude en vie réelle sur les traitements médicamenteux de l’obésité.', facts: [['1\u00a0an', 'Suivi du poids'], ['8,7\u00a0%', 'Perte de poids moyenne']], source: 'Gasoyan et\u00a0al. · Obesity · 2025',
      seen: 'Comprendre les\u00a0visualisations', kinds: [['observed', 'Observé', 'Les résultats publiés dans l’étude.'], ['simulated', 'Simulé', 'Les 100\u00a0résultats à un an, construits à partir des statistiques publiées.'], ['illustrative', 'Illustratif', 'La forme des parcours entre le départ et un\u00a0an.']],
      explore: 'Explorer en\u00a0détail', parts: { study: ['L’étude de référence', 'Population, traitements étudiés et résultats à un\u00a0an.'], built: ['Comment les parcours sont construits', 'Méthodologie des simulations.'], people: ['Les résultats à un\u00a0an', 'Répartition des pertes de\u00a0poids.'],
        limits: ['Les limites scientifiques', 'Ce que ces données ne permettent pas de\u00a0conclure.'], studies: ['Les publications scientifiques', '6\u00a0références et leur\u00a0contribution.'], rights: ['Sources et droits d’utilisation', 'Transparence, licences et\u00a0indépendance.'] },
      basis: 'Les fondements scientifiques', count: '6\u00a0publications scientifiques', given: 'Contribution à Trajectify', read: 'Consulter la publication' },
    en: { title: 'Behind the\u00a0data.', sub: 'Understand the scientific sources and how the simulations were\u00a0built.',
      study: 'The reference\u00a0study', adults: '6,477\u00a0adults', real: 'A real-world study of medication for obesity.', facts: [['1\u00a0year', 'Weight follow-up'], ['8.7%', 'Average weight loss']], source: 'Gasoyan et\u00a0al. · Obesity · 2025',
      seen: 'Understanding the\u00a0visualisations', kinds: [['observed', 'Observed', 'The results published in the study.'], ['simulated', 'Simulated', 'The 100\u00a0results at one year, built from the published statistics.'], ['illustrative', 'Illustrative', 'The shape of the journeys between the start and one\u00a0year.']],
      explore: 'Explore in\u00a0detail', parts: { study: ['The reference study', 'Population, treatments studied and results at one\u00a0year.'], built: ['How the journeys are built', 'How the simulations were made.'], people: ['Results at one\u00a0year', 'How weight loss was\u00a0spread.'],
        limits: ['The scientific limits', 'What these data do not allow us to\u00a0conclude.'], studies: ['The scientific publications', '6\u00a0references and what they\u00a0contributed.'], rights: ['Sources and rights of use', 'Transparency, licences and\u00a0independence.'] },
      basis: 'The scientific basis', count: '6\u00a0scientific publications', given: 'What it gives Trajectify', read: 'Read the publication' },
    ro: { title: 'În spatele\u00a0datelor.', sub: 'Să înțelegem sursele științifice și modul în care au fost construite\u00a0simulările.',
      study: 'Studiul de\u00a0referință', adults: '6.477\u00a0de\u00a0adulți', real: 'Un studiu în condiții reale despre tratamentele medicamentoase ale obezității.', facts: [['1\u00a0an', 'Urmărirea greutății'], ['8,7%', 'Scădere medie în greutate']], source: 'Gasoyan et\u00a0al. · Obesity · 2025',
      seen: 'Să înțelegem\u00a0vizualizările', kinds: [['observed', 'Observat', 'Rezultatele publicate în studiu.'], ['simulated', 'Simulat', 'Cele 100\u00a0de\u00a0rezultate la un an, construite pornind de la statisticile publicate.'], ['illustrative', 'Ilustrativ', 'Forma parcursurilor între început și un\u00a0an.']],
      explore: 'Explorați în\u00a0detaliu', parts: { study: ['Studiul de referință', 'Participanți, tratamente studiate și rezultate la un\u00a0an.'], built: ['Cum sunt construite parcursurile', 'Metodologia simulărilor.'], people: ['Rezultatele la un\u00a0an', 'Distribuția scăderilor în\u00a0greutate.'],
        limits: ['Limitele științifice', 'Ce nu putem concluziona din aceste\u00a0date.'], studies: ['Publicațiile științifice', '6\u00a0referințe și contribuția\u00a0lor.'], rights: ['Surse și drepturi de utilizare', 'Transparență, licențe și\u00a0independență.'] },
      basis: 'Bazele științifice', count: '6\u00a0publicații științifice', given: 'Contribuția la Trajectify', read: 'Consultați publicația' },
  };
  // The space "Going further", away from the path: five independent subjects, in any order, from the results to the data. It holds all the science
  // that the path leaves out: simple in front, rich behind
  const moreText = {
    fr: { title: 'Aller plus loin', text: 'Mieux comprendre les différentes réponses aux traitements de\u00a0l’obésité.', cards: [
      ['people', 'bars', 'Les résultats à un\u00a0an', 'Explorer la diversité des pertes de\u00a0poids.'], ['mean', 'average', 'Comprendre la\u00a0moyenne', 'Ce que dit le chiffre de 8,7\u00a0%, et ce qu’il ne dit\u00a0pas.'],
      ['why', 'branch', 'Pourquoi les résultats diffèrent\u2011ils\u00a0?', 'Ce que l’étude a observé, et d’autres facteurs\u00a0possibles.'], ['status', 'pill', 'Poursuite ou arrêt du\u00a0traitement', 'Les pertes de poids moyennes observées à un\u00a0an.'],
      ['data', 'book', 'Derrière les\u00a0données', 'Études, références et\u00a0simulations.']] },
    en: { title: 'Go further', text: 'Better understand the different responses to obesity\u00a0treatments.', cards: [
      ['people', 'bars', 'Results at one\u00a0year', 'Explore how much weight loss\u00a0varied.'], ['mean', 'average', 'Understanding the\u00a0average', 'What the 8.7% figure says, and what it does\u00a0not.'],
      ['why', 'branch', 'Why do results\u00a0differ?', 'What the study observed, and other possible\u00a0factors.'], ['status', 'pill', 'Continuing or stopping\u00a0treatment', 'The average weight losses observed at one\u00a0year.'],
      ['data', 'book', 'Behind the\u00a0data', 'Studies, references and\u00a0simulations.']] },
    ro: { title: 'Aflați mai multe', text: 'Pentru a înțelege mai bine răspunsurile diferite la tratamentele\u00a0obezității.', cards: [
      ['people', 'bars', 'Rezultatele la un\u00a0an', 'Explorați diversitatea scăderilor în\u00a0greutate.'], ['mean', 'average', 'Să înțelegem\u00a0media', 'Ce spune cifra de 8,7% și ce nu\u00a0spune.'],
      ['why', 'branch', 'De ce diferă\u00a0rezultatele?', 'Ce a observat studiul și alți factori\u00a0posibili.'], ['status', 'pill', 'Tratament continuat sau\u00a0oprit', 'Scăderile medii în greutate observate la un\u00a0an.'],
      ['data', 'book', 'În spatele\u00a0datelor', 'Studii, referințe și\u00a0simulări.']] },
  };
  // The screens of the path. The first two share one chart (`drawPaths`): the reader's expectation, dashed, and the
  // average, a point; then six simulated journeys, as the expectation fades, and the 94 other lines, on request
  const pathText = {
    fr: { back: 'Retour', toMenu: 'Retour au menu', toData: 'Retour aux données', toEnd: 'Retour à la conclusion',
      real: 'Et dans la réalité\u00a0?', after: 'Une étude en vie réelle auprès de 6\u00a0477\u00a0adultes, un\u00a0an après le début d’un traitement médicamenteux pour perdre du poids, qu’ils l’aient poursuivi ou\u00a0arrêté.', unit: 'Variation du poids initial (%)', study: 'À propos de l’étude',
      ask: 'Que se cache\u2011t\u2011il derrière cette\u00a0moyenne\u00a0?', go: 'Découvrir les parcours',
      sum: ['Une moyenne.', 'Des parcours différents.'],
      start: 'Départ', end: '1\u00a0an', from: ['Poids', 'de départ'], gain: 'Prise de poids', loss: 'Perte de poids',
      own: ['Votre', 'attente'], average: ['Moyenne', 'observée'], lost: ['de perte', 'de poids'], gained: ['de prise', 'de poids'], same: 'Poids stable',
      note: ['Exemples simulés\u00a0:', 'ni de vrais patients, ni la fréquence des\u00a0résultats.'], count: ['100\u00a0parcours simulés', 'Résultats à un an simulés à partir des statistiques\u00a0publiées. Trajectoires intermédiaires\u00a0hypothétiques.'],
      spoken: 'Les six parcours sont différents\u00a0: l’un finit au-dessus du poids de départ, un autre reste stable, un autre remonte en partie après une baisse, et trois descendent plus ou moins. Ce sont des exemples\u00a0: ils ne disent pas si ces résultats sont fréquents.', others: ['Afficher tous les parcours', 'Afficher moins de parcours'], next: 'Continuer',
      tells: 'Une moyenne ne raconte pas chaque\u00a0parcours.', two: ['Imaginons deux personnes.', '2\u00a0%', '16\u00a0%', 'de perte de poids', 'Leur moyenne', '9\u00a0%', 'Pourtant, aucune des deux n’a perdu\u00a09\u00a0%.', 'Exemple fictif'],
      shown: 'Parcours simulés à titre\u00a0illustratif.', dot: 'Moyenne\u00a0observée', keep: ['La moyenne décrit un groupe.', 'Elle ne définit pas votre\u00a0parcours.'],
      again: 'Recommencer l’expérience', more: 'Aller plus loin' },
    en: { back: 'Back', toMenu: 'Back to the menu', toData: 'Back to the data', toEnd: 'Back to the conclusion',
      real: 'And in real\u00a0life?', after: 'A real-world study of 6,477\u00a0adults, one\u00a0year after starting medication to lose weight, whether they had continued or stopped\u00a0it.', unit: 'Change from starting weight (%)', study: 'About the study',
      ask: 'What lies behind this\u00a0average?', go: 'Discover the journeys',
      sum: ['One average.', 'Many journeys.'],
      start: 'Start', end: '1\u00a0year', from: ['Starting', 'weight'], gain: 'Weight gain', loss: 'Weight loss',
      own: ['You', 'expected'], average: ['Observed', 'average'], lost: ['weight', 'loss'], gained: ['weight', 'gain'], same: 'Stable weight',
      note: ['Simulated examples:', 'not real patients, nor how common each result\u00a0is.'], count: ['100\u00a0simulated journeys', 'One-year results simulated from the published\u00a0statistics. Paths in between are\u00a0hypothetical.'],
      spoken: 'The six journeys differ: one ends above the starting weight, one stays level, one goes partly back up after a loss, and three go down by different amounts. They are examples: they do not say how common these results are.', others: ['Show all journeys', 'Show fewer journeys'], next: 'Continue',
      tells: 'An average does not show every\u00a0journey.', two: ['Imagine two people.', '2%', '16%', 'weight loss', 'Their average', '9%', 'Yet neither lost 9%.', 'Fictional example'],
      shown: 'Simulated journeys, for illustration\u00a0only.', dot: 'Observed\u00a0average', keep: ['An average describes a group.', 'It does not define your\u00a0journey.'],
      again: 'Start again', more: 'Go further' },
    ro: { back: 'Înapoi', toMenu: 'Înapoi la meniu', toData: 'Înapoi la date', toEnd: 'Înapoi la concluzie',
      real: 'Și în\u00a0realitate?', after: 'Un studiu în condiții reale pe 6.477\u00a0de\u00a0adulți, la un\u00a0an după începerea unui tratament medicamentos pentru slăbire, fie că l‑au continuat, fie că l‑au\u00a0oprit.', unit: 'Variație față de greutatea inițială (%)', study: 'Despre studiu',
      ask: 'Ce se ascunde în spatele acestei\u00a0medii?', go: 'Descoperiți parcursurile',
      sum: ['O medie.', 'Atâtea parcursuri diferite.'],
      start: 'Început', end: '1\u00a0an', from: ['Greutate', 'inițială'], gain: 'Creștere în greutate', loss: 'Scădere în greutate',
      own: ['V‑ați', 'imaginat'], average: ['Media', 'observată'], lost: ['scădere', 'în greutate'], gained: ['creștere', 'în greutate'], same: 'Greutate stabilă',
      note: ['Exemple simulate:', 'nu sunt pacienți reali și nu arată cât de frecvente sunt\u00a0rezultatele.'], count: ['100\u00a0de\u00a0parcursuri simulate', 'Rezultate la un an simulate pe baza statisticilor\u00a0publicate. Traiectorii intermediare\u00a0ipotetice.'],
      spoken: 'Cele șase parcursuri sunt diferite: unul se încheie deasupra greutății inițiale, altul rămâne stabil, altul crește din nou, parțial, după o scădere, iar trei coboară mai mult sau mai puțin. Sunt exemple: ele nu arată dacă aceste rezultate sunt frecvente.', others: ['Afișați toate parcursurile', 'Afișați mai puține parcursuri'], next: 'Continuați',
      tells: 'O medie nu arată fiecare parcurs în\u00a0parte.', two: ['Să ne imaginăm două persoane.', '2%', '16%', 'scădere în greutate', 'Media lor', '9%', 'Totuși, niciuna nu a pierdut\u00a09%.', 'Exemplu fictiv'],
      shown: 'Parcursuri simulate, cu titlu\u00a0ilustrativ.', dot: 'Media\u00a0observată', keep: ['Media descrie un grup.', 'Ea nu vă definește\u00a0parcursul.'],
      again: 'Reluați experiența', more: 'Aflați mai multe' },
  };
  // The 100 people at one year, one of the optional subjects: one figure, one sentence, 100 shapes, four levels.
  // All the shapes are full, a darker and a paler blue: full and empty would read as success and failure. It opens on the first level, the lowest:
  // a higher one would read as a target. The whole spread is in a part that opens under them.
  // Shares of Gasoyan et al., Table S3, all patients together: 60.7, 40.4, 24.5 (1,586 of 6,477, so 24.49) and 13.2 %, that is 61, 40, 24 and 13 people,
  // the sums of the groups of the engine
  const GROUPS = window.TRJ_COURBE.GROUPS, LEVELS = [5, 10, 15, 20], REACHED = LEVELS.map((_, i) => GROUPS.slice(i + 1).reduce((a, b) => a + b));
  const peopleText = {
    fr: { title: 'Les résultats à un\u00a0an', of: 'personnes sur\u00a0100', said: 'avaient perdu au moins {v} de leur poids de\u00a0départ.', rest: 'Les autres avaient perdu moins de\u00a0{v}, gardé un poids stable ou pris du\u00a0poids.',
      ask: 'Explorer les niveaux de perte de poids', least: 'Au moins {v}', note: 'Résultats de l’étude, ramenés à 100\u00a0personnes. Aucun niveau n’est un\u00a0objectif.', about: 'À propos de ces résultats',
      whole: 'Voir la répartition complète', axis: 'Nombre de personnes sur\u00a0100, selon leur perte de\u00a0poids.', star: '* Inclut le poids stable et la prise de\u00a0poids.',
      ranges: ['Moins de 5\u00a0%*', '5 à moins de\u00a010\u00a0%', '10 à moins de\u00a015\u00a0%', '15 à moins de\u00a020\u00a0%', '20\u00a0% ou\u00a0plus'] },
    en: { title: 'Results at one\u00a0year', of: 'people in\u00a0100', said: 'had lost at least {v} of their starting\u00a0weight.', rest: 'The others had lost less than\u00a0{v}, kept a stable weight or gained\u00a0weight.',
      ask: 'Explore the levels of weight loss', least: 'At least {v}', note: 'Study results, scaled to 100\u00a0people. No level is a\u00a0target.', about: 'About these results',
      whole: 'See the full spread', axis: 'Number of people in\u00a0100, by weight\u00a0loss.', star: '* Includes stable weight and weight\u00a0gain.',
      ranges: ['Less than 5%*', '5 to under 10%', '10 to under 15%', '15 to under 20%', '20% or\u00a0more'] },
    ro: { title: 'Rezultatele la un\u00a0an', of: 'din 100\u00a0de\u00a0persoane', said: 'pierduseră cel puțin {v} din greutatea\u00a0inițială.', rest: 'Celelalte pierduseră mai puțin de\u00a0{v}, își păstraseră greutatea sau crescuseră în\u00a0greutate.',
      ask: 'Explorați nivelurile de scădere în greutate', least: 'Cel puțin {v}', note: 'Rezultatele studiului, raportate la 100\u00a0de\u00a0persoane. Niciun nivel nu este un\u00a0obiectiv.', about: 'Despre aceste rezultate',
      whole: 'Vedeți distribuția completă', axis: 'Numărul de persoane din\u00a0100, în funcție de scăderea în\u00a0greutate.', star: '* Include greutatea stabilă și creșterea în\u00a0greutate.',
      ranges: ['Sub\u00a05%*', '5% – sub\u00a010%', '10% – sub\u00a015%', '15% – sub\u00a020%', '20% sau mai\u00a0mult'] },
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
  // The last screen: the same six journeys and the average, without scale or figure
  const JOURNEYS = (() => {
    const ends = SIX.flat(), top = Math.max(...ends), low = Math.min(...ends), Y = v => (8 + (top - v) / (top - low) * 154).toFixed(2);
    return `<svg class="journeys" viewBox="0 0 360 170" aria-hidden="true">${SIX.map(values => `<path d="${drawn(values.map(v => Number(Y(v))), 6, 348)}"/><circle cx="348" cy="${Y(values[4])}" r="2.75"/>`).join('')}<circle class="journeys-mean" cx="348" cy="${Y(MEAN)}" r="5.5"/></svg>`;
  })();
  const FADE = 900, STEP = 420;   // ms: the expectation fades; between two lines
  let step = 1, addLines;   // addLines: draws the lines of the step on the chart already there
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
    const x0 = 66, x1 = w - (large ? 24 : wide ? 140 : 88), y1 = h - 44, name = x1 + 18;
    const Y = v => 4 + (TOP - v) / (TOP - LOW) * (y1 - 4);
    const layer = cls => el('g', { class: cls }, svg);
    const write = (parent, x, y, text, attrs = {}) => { el('text', { x, y, ...attrs }, parent).textContent = text; };
    const curve = values => drawn(values.map(Y), x0, x1);
    // Scale. The three landmarks are words of the scale, away from the lines: weight gain, starting weight, weight loss
    const grid = layer('grid'), space = language() === 'fr' ? '\u00a0' : '';
    for (const v of [10, 0, -10, -20, -30, -40]) {
      el('line', { x1: x0, x2: x1, y1: Y(v), y2: Y(v), class: v ? 'gridline' : 'zero' }, grid);
      write(grid, x0 - 8, Y(v) + 4, `${v > 0 ? '+' : v ? '−' : ''}${Math.abs(v)}${space}%`, { 'text-anchor': 'end' });
      // The starting weight is named above its 0 %, where the lines of the scale leave the room
      if (!v && Y(-10) - Y(0) >= 42) words.from.forEach((word, i) => write(grid, x0 - 8, Y(0) - (wide ? 30 : 25) + i * (wide ? 15 : 13), word, { 'text-anchor': 'end', class: 'landmark' }));
    }
    write(grid, x0 + 4, Y(10) - 6, words.gain, { class: 'landmark' });
    write(grid, x0 + 4, Y(-40) - 8, words.loss, { class: 'landmark' });
    write(grid, x0, y1 + 19, words.start);
    write(grid, wide ? x1 : x1 + 6, y1 + 19, words.end, { 'text-anchor': wide ? 'middle' : 'end' });   // clear of the names beside it
    write(grid, (x0 + x1) / 2, y1 + 38, words.unit, { 'text-anchor': 'middle' });
    const others = layer('others'), mine = layer('own'), six = layer('six'), mean = layer('mean');
    // A name and its figure, then what it measures, beside the end of a line, centred on `y`. The two figures are what the eye meets first
    const long = Math.max(S.loss(MEAN).length, own?.expected ? S.loss(own.expected).length : 0) > 5;
    const line = h < 250 ? 12 : wide ? 19 : 14, size = h < 250 ? (long ? 19 : 21) : wide ? 36 : (long ? 22 : 28);
    const label = (parent, y, names, figure, unit) => {
      if (large) return;   // large texts: the names are under the chart, in full size
      const rows = [...names.map(text => [text, line]), [figure, size, 'figure'], ...unit.map((text, i) => [text, i ? line : line + 3])];
      let at = y - rows.reduce((sum, row) => sum + row[1], 0) / 2 - 3;
      for (const [text, height, cls = ''] of rows) write(parent, name, at += height, text, { class: `name ${cls}${h < 250 ? ' small' : ''}`, ...(cls ? { style: `font-size: ${size}px` } : {}) });
    };
    const tall = lines => lines * line + size + 3;
    // Under both figures, what they measure. The names may go down to the last line of the chart, beside "1 year"
    const names = wide ? 1 : 2, between = h < 250 ? 5 : 8, rows = parts => (wide ? [parts.join(' ')] : parts), said = rows(words.lost), floor = y1 + 30;
    const unit = own?.expected > 0 ? rows(words.gained) : said, height = own?.expected ? tall(names * 2) : (wide ? 2 : 4) * line, side = own?.expected > MEAN ? -1 : 1;
    // The name of the average is beside its point, a little lower where the reader's own name needs the room above it
    const half = tall(names * 2) / 2, middle = Math.max(Y(MEAN), own && side < 0 ? height + between + half : 0);
    label(mean, middle, wide ? [words.average.join(' ')] : words.average, S.loss(MEAN), said);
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
      if (own.expected) label(mine, at, wide ? [words.own.join(' ')] : words.own, S.loss(own.expected), unit);
      else if (!large) [...(wide ? [words.own.join(' '), words.same] : [...words.own, ...words.same.split(' ')])].forEach((text, i, all) => write(mine, name, at + 4.5 + (i - (all.length - 1) / 2) * line, text, { class: 'name' }));
    }
    addLines = () => {
      if (step > 1 && !six.firstChild) SIX.forEach((values, i) => {
        const group = el('g', { class: 'path', style: `--at:${FADE + i * STEP}ms` }, six);
        el('path', { d: curve(values), pathLength: 1 }, group);
        el('circle', { cx: x1, cy: Y(values[4]), r: h < 250 ? 2 : 3.5 }, el('g', {}, group));
      });
      if (step > 2 && !others.firstChild) for (const values of OTHERS) el('path', { d: curve(values) }, others);
    };
    addLines();
  }
  // What the step says around the chart, which stays where it is
  function writeStep() {
    const words = pathText[language()], names = [words.gain, words.from.join(' '), words.loss].join(', ');
    const mean = `${words.average.join(' ')} ${S.loss(MEAN)} ${words.lost.join(' ')}`, own = S.own;
    const mine = own && `${words.own.join(' ')} ${own.expected ? `${S.loss(own.expected)} ${(own.expected < 0 ? words.lost : words.gained).join(' ')}` : words.same}`;
    for (const n of [1, 2, 3]) status.classList.toggle(`step-${n}`, n === step);
    status.querySelector('.paths-chart').setAttribute('aria-label', `${words.unit}. ${step === 1 ? [mine, mean].filter(Boolean).join('. ') : `${words.note.join(' ')} ${step > 2 ? `${words.count.join('. ')} ` : ''}${names}. ${words.spoken} ${mean}`}`);
    status.querySelector('.paths-legend').innerHTML = [step === 1 && own && [words.own, own.expected ? S.loss(own.expected) : words.same, own.expected ? (own.expected < 0 ? words.lost : words.gained) : [], 'mine'], [words.average, S.loss(MEAN), words.lost, 'theirs']]
      .filter(Boolean).map(([name, figure, unit, cls]) => `<p class="${cls}">${escapeHTML(name.join(' '))} <b>${escapeHTML(figure)}</b> ${escapeHTML(unit.join(' '))}</p>`).join('');
    status.querySelector('.others-link').innerHTML = `${escapeHTML(words.others[step > 2 ? 1 : 0])}${icon('down')}`;
  }

  const sentences = list => list.map(text => `<span class="sentence">${escapeHTML(text)}</span>`).join(' ');
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  const aboutRow = (name, words) => `<button type="button" class="about-row" data-info="${name}">${icon('info')}<span>${escapeHTML(words)}</span>${icon('next')}</button>`;
  const menu = ({ title, text, cards }) => `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(text)}</p>
        ${cards.map(([name, picture, heading, line]) => `<button type="button" class="card" data-panel="${name}"><span class="card-icon">${icon(picture)}</span><span><b>${escapeHTML(heading)}</b> ${escapeHTML(line)}</span>${icon('next')}</button>`).join('')}`;
  const PANELS = {
    mean(lang) {
      const { title, lead, figure, unit, head, example, made, but, others, about } = averageText[lang];
      const [before, after] = example.map(([weight, name]) => `<span class="fact"><strong>${escapeHTML(weight)}</strong> <span>${escapeHTML(name)}</span></span>`);
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2>
        <div class="tile"><p>${escapeHTML(lead)}</p><p class="giant">${escapeHTML(figure)}</p><p class="plain">${escapeHTML(unit)}</p></div>
        <div class="tile"><h3>${escapeHTML(head)}</h3><p class="kilos">${before} ${icon('next')} ${after}</p><p>${escapeHTML(made)}</p></div>
        <p class="lesson">${escapeHTML(but)}</p><p class="plain">${escapeHTML(others)}</p>${aboutRow('mean', about)}`;
    },
    chart(lang) {
      const { real, after, study, ask, sum, note, count } = pathText[lang];
      return `<div class="paths-head"><div class="first"><h2 tabindex="-1">${escapeHTML(real)}</h2><p class="paths-text">${escapeHTML(after)}</p></div>
          <h2 class="then" tabindex="-1">${sentences(sum)}</h2></div>
        <svg class="chart paths-chart" role="img"></svg><div class="paths-legend" aria-hidden="true"></div>
        <div class="paths-feet"><div class="paths-foot first"><button type="button" class="learn-link about-study" data-info="average">${icon('info')}${escapeHTML(study)}</button><p class="paths-sum">${escapeHTML(ask)}</p></div>
        <div class="paths-foot then"><div class="paths-notes"><p class="paths-note">${sentences(note)}</p><p class="paths-count"><strong>${escapeHTML(count[0])}</strong> ${escapeHTML(count[1])}</p></div><button type="button" class="learn-link others-link"></button></div></div>`;
    },
    people(lang) {
      const { title, ask, least, note, about, whole, axis, star, ranges } = peopleText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><div class="people-said" aria-live="polite"></div>
        <div class="people-shapes" aria-hidden="true">${'<i></i>'.repeat(100)}</div><p class="people-rest"></p>
        <p class="people-ask" id="people-question">${escapeHTML(ask)}</p>
        <div class="levels" role="group" aria-labelledby="people-question">${LEVELS.map((v, i) => `<button type="button" class="level" data-level="${i}" aria-label="${escapeHTML(least.replace('{v}', S.loss(v)))}">${S.loss(v)}</button>`).join('')}</div>
        <p class="people-note">${escapeHTML(note)}</p>
        <details class="people-whole"><summary>${escapeHTML(whole)}${icon('down')}</summary>
          <ul class="people-chart" role="list">${GROUPS.map((n, i) => `<li style="--n:${n}"><b>${n}</b><i aria-hidden="true"></i><span>${escapeHTML(ranges[i])}</span></li>`).join('')}</ul>
          <p class="people-star"><span>${escapeHTML(axis)}</span> ${escapeHTML(star)}</p></details>
        <button type="button" class="learn-link about-study" data-info="people">${icon('info')}${escapeHTML(about)}</button>`;
    },
    // What an average is, to be seen rather than read: a made-up example of two people, whose average is nobody's result
    example(lang) {
      const { tells, two } = pathText[lang], [title, one, other, unit, average, figure, end, made] = two.map(escapeHTML);
      const person = value => `<span class="example-person">${icon('person')}<b>${value}</b> <span>${unit}</span></span>`;
      return `<h2 tabindex="-1">${escapeHTML(tells)}</h2>
        <div class="example"><p>${title}</p>
          <div class="example-people">${person(one)} ${person(other)}</div>
          <svg class="example-brace" viewBox="2 0 156 26" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 2v6q0 6 6 6h62q10 0 10 10q0-10 10-10h62q6 0 6-6V2"/></svg>
          <p class="example-average"><span>${average}</span> <b>${figure}</b></p>
          <p><strong>${end}</strong></p><p class="example-made">${made}</p></div>`;
    },
    end(lang) {
      const { sum, shown, dot, keep, more, again } = pathText[lang], [title, said, time, act] = window.TRJ_AVIS?.invite() || [];   // avis/ can be left out of the site
      return `<div class="end-said"><h2 tabindex="-1">${sentences(sum)}</h2>${JOURNEYS}<p class="end-note"><span class="sentence">${escapeHTML(shown)}</span> <span class="sentence"><i aria-hidden="true"></i>${escapeHTML(dot)}</span></p><p class="end-keep">${sentences(keep)}</p></div>
        <div class="end-next">${title ? `<div class="end-ask"><h3>${escapeHTML(title)}</h3><p>${escapeHTML(said)}</p><p class="end-time">${escapeHTML(time)}</p><button type="button" class="end-give" data-act="opinion">${escapeHTML(act)}${icon('next')}</button></div>` : ''}
          <div class="end-links"><button type="button" data-panel="more">${escapeHTML(more)}${icon('next')}</button><button type="button" class="end-again" data-act="again">${escapeHTML(again)}</button></div>
          <p class="legal-links">${S.legal(lang)}</p></div>`;
    },
    more: lang => menu(moreText[lang]),
    why(lang) {
      const { title, sub, studied, general, end, about } = reasons[lang];
      const list = ([name, items, said]) => `<h3>${escapeHTML(name)}</h3><div class="tile rows" role="list">${items.map(([picture, item]) => `<div class="row" role="listitem">${icon(picture)}<span>${escapeHTML(item)}</span></div>`).join('')}</div><p class="small">${escapeHTML(said)}</p>`;
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>${list(studied)}${list(general)}<p class="lesson">${escapeHTML(end)}</p>${aboutRow('why', about)}`;
    },
    status(lang) {
      const { title, sub, labels, unit, found, cause, doctor, about } = statusText[lang];
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>
        <div role="list">${STATUS.map((v, i) => `<div class="tile average-of" role="listitem"><p>${escapeHTML(labels[i])}</p><p class="plain"><strong>${v.toLocaleString(lang)}${lang === 'fr' ? '\u00a0' : ''}%</strong> <span>${escapeHTML(unit)}</span></p></div>`).join('')}</div>
        <p class="said">${escapeHTML(found)}</p><p>${escapeHTML(cause)}</p><p>${escapeHTML(doctor)}</p>${aboutRow('status', about)}`;
    },
    data(lang) {
      const { title, sub, study, adults, real, facts, source, seen, kinds, explore, parts } = dataText[lang], [, kindsOf, limits, differ] = S.study[lang];
      const paragraphs = lines => lines.map(line => `<p>${escapeHTML(line).replace(S.KIND, '<strong>$1</strong>')}</p>`).join('');
      const head = (picture, [name, line]) => `${icon(picture)}<span><strong>${escapeHTML(name)}</strong> ${escapeHTML(line)}</span>`;
      const fold = (picture, part, text) => `<details><summary class="row">${head(picture, parts[part])}${icon('down')}</summary><div class="row-text">${text}</div></details>`;
      const page = (picture, part) => `<button type="button" class="row" data-panel="${part}">${head(picture, parts[part])}${icon('next')}</button>`;
      return `<h2 tabindex="-1">${escapeHTML(title)}</h2><p>${escapeHTML(sub)}</p>
        <div class="tile"><p class="label">${escapeHTML(study)}</p><p class="big">${escapeHTML(adults)}</p><p class="plain">${escapeHTML(real)}</p>
          <p class="facts">${facts.map(([figure, name]) => `<span class="fact"><strong>${escapeHTML(figure)}</strong> <span>${escapeHTML(name)}</span></span>`).join(' ')}</p><p class="small">${escapeHTML(source)}</p></div>
        <h3>${escapeHTML(seen)}</h3><div class="tile rows" role="list">${kinds.map(([picture, ...texts]) => `<div class="row" role="listitem">${head(picture, texts)}</div>`).join('')}</div>
        <h3>${escapeHTML(explore)}</h3><div class="tile rows">
          ${fold('book', 'study', paragraphs([...S.contexts[lang].average[1].slice(0, -1), S.figures[lang]]) + `<h4>${escapeHTML(differ[0])}</h4>${paragraphs([differ[1]])}`)}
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
  let panel = '';   // what is on screen; the average and the journeys are two steps of the same one, 'chart'
  const opened = new Set();   // the menu and the optional subjects opened before any answer

  // The main button of each screen of the path, and where it leads. The optional subjects only have "Back"
  const onward = {
    average: [lang => pathText[lang].go, () => S.visit('paths')],
    paths: [lang => pathText[lang].next, () => S.visit('example')],
    example: [lang => pathText[lang].next, () => S.visit('end')],
  };

  const CLASSES = { chart: 'paths', people: 'people', example: 'two', end: 'end', more: 'explore', mean: 'mean', why: 'why', status: 'stopping', data: 'data', studies: 'publications' };
  const PAGES = ['mean', 'why', 'status', 'data', 'studies'];
  function write(glide) {
    const lang = language();
    panel = ['average', 'paths'].includes(S.screen()) ? 'chart' : S.screen();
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
    back.querySelector('span').textContent = pathText[lang][main ? 'back' : name === 'more' ? 'toEnd' : name === 'studies' || name === 'people' && nested ? 'toData' : 'toMenu'];
    next.classList.toggle('alone', !main);
  }

  let shown = 0;   // when the screen came: a press just after is the second half of a double click on the one before
  next.addEventListener('click', event => {
    const pressed = event.target.closest('button');
    if (!pressed || event.detail > 1 || performance.now() - shown < 700) return;   // a slow double tap included: the same place holds another button
    if (pressed === back) S.back(); else onward[S.screen()][1]();
  });
  status.addEventListener('click', event => {
    const pressed = event.target.closest('button');
    if (!pressed || event.detail > 1 && !pressed.matches('.level')) return;
    const { info: about, panel: subject } = pressed.dataset;
    if (pressed.matches('.level')) { level = Number(pressed.dataset.level); writeLevel(); }
    else if (pressed.matches('.others-link')) {   // the 94 other lines, on request, on the same chart
      step = step > 2 ? 2 : 3;
      addLines();
      writeStep();
      status.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });   // back to the chart, to see them come or go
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
    status.querySelector('.people-said').innerHTML = `<p class="people-figure"><b>${REACHED[level]}</b> ${escapeHTML(words.of)}</p> <p>${escapeHTML(words.said).replace('{v}', v)}</p>`;
    status.querySelector('.people-rest').textContent = words.rest.replace('{v}', v);
  }

  // The parts of a page that the reader has opened
  const parts = () => [...status.querySelectorAll('details')].map(part => part.open);
  const unfold = open => status.querySelectorAll('details').forEach((part, i) => { part.open = !!open[i]; });
  // After the page's own listener: the language is already changed
  S.onLanguage(() => {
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
  let turn = 0, nested = false, unfolded = [];
  async function show(move) {
    status.classList.remove('arrive');
    const mine = ++turn, name = S.screen(), chart = name === 'average' || name === 'paths';
    shown = performance.now();
    if (move.from === 'data' && panel === 'data') unfolded = parts();
    if (name === 'people' && !move.back) nested = move.from === 'data';
    if ((name === 'more' || ['people', 'mean', 'why', 'status', 'data'].includes(name)) && window.TRJ_AVIS && !window.TRJ_AVIS.given()) opened.add(name);
    // From the average to the journeys, and back: the same chart, only its lines change
    if (chart && panel === 'chart' && ['average', 'paths'].includes(move.from)) {
      step = name === 'average' ? 1 : 2;
      status.classList.toggle('still', !!move.back);
      status.classList.remove('out');
      status.scrollTop = 0;
      if (step === 1) status.querySelectorAll('.six, .others').forEach(layer => { layer.textContent = ''; });
      addLines();
      writeStep();
      writeButtons();
      return status.querySelector(step === 1 ? '.first h2' : 'h2.then').focus({ preventScroll: true });
    }
    if (['average', 'paths', 'people', 'example', 'end', 'more', 'mean', 'why', 'status', 'data', 'studies'].includes(move.from)) {
      status.classList.add('out');
      await wait(250);
      if (mine !== turn) return;
    }
    // Back from the example or the end: the chart as it was left, the 94 other lines included
    if (chart && !(name === 'paths' && move.back && step > 1)) step = name === 'average' ? 1 : 2;
    if (name === 'people' && !move.back) level = 0;
    // From the drawing: its line glides to its place on the new chart, then the average appears. From elsewhere, the screen fades in
    const arriving = name === 'average' && move.from === 'draw' && !move.back && !reducedMotion;
    status.classList.toggle('arrive', arriving);
    write(arriving && S.own?.values.length > 1 ? S.geometry(document.getElementById('chart')) : undefined);
    if (name === 'data' && move.back) unfold(unfolded);
    if (!arriving && ['draw', 'welcome'].includes(move.from)) screen.animate([{ opacity: 0 }, { opacity: 1 }], 350);
    status.classList.toggle('still', !!move.back);
    status.scrollTop = 0;
    status.classList.remove('out');
    next.classList.remove('out');
    const target = () => (move.back && status.querySelector(`[data-panel="${move.from}"]`)) || status.querySelector(name === 'paths' ? 'h2.then' : 'h2');
    for (let i = 0; i < 10 && mine === turn && !status.contains(document.activeElement); i++) {   // it can only take the focus once visible
      target().focus({ preventScroll: !move.back });
      await new Promise(ok => setTimeout(ok, 50));
    }
  }
  for (const name of ['average', 'paths', 'people', 'example', 'end', 'more', 'mean', 'why', 'status', 'data', 'studies']) S.screens[name] = show;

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
