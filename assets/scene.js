// Shared by index.html (the curve test) and chiffre.html: the study and its method, the sheet behind "i", the chart
// geometry, and the way from one screen to another.
window.TRJ_SCENE = (function () {
  'use strict';

  const { N, V_MAX, V_MIN, monthOf, clamp, GROUPS, SHOWN_SET, displaySet } = window.TRJ_COURBE;
  // The 100 lines without week-to-week variations: the study does not observe them.
  // The monthly points and the 12-month values are the model's, unchanged.
  const chartData = { ...window.TRJ_COURBE.chartData, sims: displaySet(SHOWN_SET, false).map(row => row.map(loss => -loss)) };
  const [a, b, c, d, e] = GROUPS;
  // The languages of the site. Every text exists in each of them, with the same screens, figures and questions
  const LANGS = ['fr', 'en', 'ro'];
  const language = () => (LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en');
  // The word that opens a paragraph of the method
  const KIND = /^(Observé|Simulé|Illustratif|Observed|Simulated|Illustrative|Observat|Simulat|Ilustrativ)(?=\s?[,:])/;
  // Who was studied
  const population = {
    fr: 'Une étude en vie réelle portant sur 6 477 adultes sans diabète de type 2 qui avaient commencé un médicament pour perdre du poids et dont le poids a été réévalué environ un an plus tard, y compris les participants qui avaient arrêté le traitement.',
    en: 'A real-world study involving 6,477 adults without type 2 diabetes who started weight-loss medication and had their weight reassessed approximately one year later, including participants who had discontinued treatment.',
    ro: 'Un studiu în condiții reale, pe 6.477 de adulți fără diabet de tip 2 care începuseră un tratament medicamentos pentru scăderea în greutate și a căror greutate a fost măsurată din nou după aproximativ un an, inclusiv în cazul participanților care opriseră tratamentul.',
  };
  const study = {
    fr: [
      ['L’étude', population.fr],
      ['Observé, simulé ou illustratif\u00a0?', 'Observé\u00a0: la perte de poids moyenne à un an (8,7\u00a0%), les moyennes selon l’arrêt ou la poursuite du traitement et la répartition des résultats à un an. Ces chiffres viennent de l’étude.\nSimulé, à partir de ces résultats\u00a0: les points d’arrivée des 100\u00a0trajectoires. Ils reproduisent, à la précision des arrondis près, la moyenne, la dispersion et les proportions de perte de poids rapportées dans l’étude. Ces proportions ne disent pas combien de personnes ont pris du poids\u00a0: les 18\u00a0prises de poids parmi les 100\u00a0lignes et les valeurs les plus extrêmes sont des hypothèses de simulation.\nIllustratif\u00a0: la forme de ces lignes avant un an, leurs écarts en cours de route et les reprises de poids éventuelles. Ce sont des hypothèses. La correspondance avec les statistiques à un an ne constitue pas une validation des trajets intermédiaires. Une position à 3 ou 6\u00a0mois n’est pas un résultat attendu. Le trajet de la moyenne a été relevé approximativement sur un graphique de l’étude. Il a servi à régler le niveau général des lignes à six mois\u00a0; il n’est pas affiché.\nCes 100\u00a0lignes sont un ensemble d’exemples parmi plusieurs possibles. Elles ne reconstituent pas les parcours des patients de l’étude.\nLes six courbes montrées après la moyenne sont choisies parmi ces 100\u00a0lignes pour montrer des parcours différents, dont un qui finit près de la moyenne\u00a0; les 94\u00a0autres s’affichent sur demande, derrière elles. Sur ce graphique, leur dessin est adouci\u00a0: seules leurs valeurs au départ et à 3, 6, 9 et 12\u00a0mois sont gardées, reliées par une courbe. Elles ne représentent pas des catégories de l’étude et n’indiquent pas la fréquence des résultats.'],
      ['Les limites', 'Étude d’observation dans un seul réseau de soins, en Ohio et en Floride, avec deux médicaments\u00a0: les résultats peuvent être différents ailleurs ou avec un autre traitement.\nL’étude porte sur 7\u00a0881\u00a0personnes ayant commencé un traitement et pesées au moins une fois dans l’année qui a suivi. Parmi elles, 6\u00a0477 avaient un poids mesuré à environ un an\u00a0: la moyenne de 8,7\u00a0% porte sur ces dernières.\nL’étude décrit des différences entre des groupes, sans prouver leur cause. Ces données ne permettent pas, à elles seules, de prédire un résultat individuel.'],
      ['Pourquoi les résultats diffèrent', 'Dans l’étude, une perte d’au moins 10\u00a0% du poids en un an était plus fréquente avec l’un des deux médicaments étudiés, avec une dose élevée et chez les personnes qui n’avaient pas arrêté le traitement, ou l’avaient arrêté plus tard. Elle était aussi plus fréquente chez les femmes. Un traitement y est compté comme arrêté après plus de 90\u00a0jours sans médicament\u00a0: dans les 3 premiers mois, ou entre 3 et 12 mois. Sinon, il est compté comme poursuivi, même avec une interruption plus courte ou un changement de médicament. Ce sont des associations, pas des causes prouvées. Les données de l’étude ne disent pas qui suivait aussi un programme d’alimentation ou d’activité physique, ou voyait un diététicien\u00a0: elle ne permet donc pas d’évaluer le rôle de l’alimentation ou de l’activité physique. Les autres facteurs affichés sont généraux\u00a0: ils ne sont pas des résultats de cette étude.'],
      ['Perte de poids à un an sur 100 personnes', `Moins de 5 % (poids stable ou en hausse compris)\u00a0: ${a}\nDe 5 à moins de 10 %\u00a0: ${b}\nDe 10 à moins de 15 %\u00a0: ${c}\nDe 15 à moins de 20 %\u00a0: ${d}\nAu moins 20 %\u00a0: ${e}`],
    ],
    en: [
      ['The study', population.en],
      ['Observed, simulated or illustrative?', 'Observed: the average weight loss at one year (8.7%), the averages for people who stopped or continued treatment, and the spread of results at one year. These figures come from the study.\nSimulated, from those results: the end points of the 100\u00a0trajectories. They reproduce, within rounding, the average, the spread and the proportions of weight loss reported in the study. These proportions do not say how many people gained weight: the 18\u00a0weight gains among the 100\u00a0lines and the most extreme values are simulation assumptions.\nIllustrative: the shape of these lines before one year, the gaps between them along the way and any weight regain. These are assumptions. Matching the one-year statistics does not validate the paths in between. A position at 3 or 6\u00a0months is not an expected result. The path of the average was read approximately from a chart in the study. It was used to set the general level of the lines at six months; it is not shown.\nThese 100\u00a0lines are one set of examples among several possible ones. They do not reconstruct the journeys of the patients in the study.\nThe six curves shown after the average are chosen from these 100\u00a0lines to show different journeys, one of which ends close to the average; the 94\u00a0others appear on request, behind them. On this chart, their drawing is softened: only their values at the start and at 3, 6, 9 and 12\u00a0months are kept, joined by a curve. They do not stand for categories from the study and do not show how common each result is.'],
      ['Limitations', 'An observational study in one health system, in Ohio and Florida, with two medications: results may differ elsewhere or with another treatment.\nThe study covers 7,881\u00a0people who started treatment and were weighed at least once in the following year. Of these, 6,477 had their weight measured at about one year: the 8.7% average is about them.\nThe study describes differences between groups, without proving their cause. On their own, these data cannot predict an individual result.'],
      ['Why results differ', 'In the study, losing at least 10% of body weight in one year was more common with one of the two medications studied, with a high dose, and among people who had not stopped treatment or had stopped later. It was also more common among women. Treatment is counted there as stopped after more than 90\u00a0days without medication: within the first 3 months, or between 3 and 12 months. Otherwise it is counted as continued, even with a shorter break or a change of medication. These are associations, not proven causes. The study’s data do not say who was also following a diet or exercise programme, or seeing a dietitian, so it cannot assess the role of eating habits or physical activity. The other factors shown are general: they are not findings of this study.'],
      ['Weight loss at one year per 100 people', `Less than 5% (including stable weight or weight gain): ${a}\n5% to under 10%: ${b}\n10% to under 15%: ${c}\n15% to under 20%: ${d}\nAt least 20%: ${e}`],
    ],
    ro: [
      ['Studiul', population.ro],
      ['Observat, simulat sau ilustrativ?', 'Observat: scăderea medie în greutate la un an (8,7%), mediile în funcție de oprirea sau continuarea tratamentului și distribuția rezultatelor la un an. Aceste cifre provin din studiu.\nSimulat, pornind de la aceste rezultate: punctele finale ale celor 100\u00a0de\u00a0traiectorii. Ele reproduc, în limita rotunjirilor, media, dispersia și proporțiile de scădere în greutate raportate în studiu. Aceste proporții nu arată câte persoane au crescut în greutate: cele 18\u00a0creșteri în greutate dintre cele 100\u00a0de\u00a0linii și valorile cele mai îndepărtate sunt ipoteze de simulare.\nIlustrativ: forma acestor linii înainte de un an, diferențele dintre ele pe parcurs și eventualele creșteri în greutate după o scădere. Acestea sunt ipoteze. Concordanța cu statisticile la un an nu validează traseele intermediare. O poziție la 3 sau 6\u00a0luni nu este un rezultat așteptat. Traseul mediei a fost citit aproximativ de pe un grafic din studiu. El a servit la stabilirea nivelului general al liniilor la șase luni; nu este afișat.\nAceste 100\u00a0de\u00a0linii sunt un ansamblu de exemple dintre mai multe posibile. Ele nu reconstituie parcursurile pacienților din studiu.\nCele șase curbe prezentate după medie sunt alese dintre aceste 100\u00a0de\u00a0linii pentru a arăta parcursuri diferite, dintre care unul se încheie aproape de medie; celelalte\u00a094 apar la cerere, în spatele lor. Pe acest grafic, desenul lor este mai lin: sunt păstrate numai valorile de la început și de la 3, 6, 9 și 12\u00a0luni, unite printr‑o curbă. Ele nu reprezintă categorii din studiu și nu arată cât de frecvente sunt rezultatele.'],
      ['Limitele', 'Studiu observațional într‑o singură rețea medicală, din Ohio și Florida, cu două medicamente: rezultatele pot fi diferite în alte locuri sau cu un alt tratament.\nStudiul cuprinde 7.881\u00a0de\u00a0persoane care au început un tratament și au fost cântărite cel puțin o dată în anul următor. Dintre ele, 6.477 au fost cântărite la aproximativ un an: media de 8,7% se referă la acestea din urmă.\nStudiul descrie diferențe între grupuri, fără să le dovedească cauza. Numai pe baza acestor date nu se poate prezice un rezultat individual.'],
      ['De ce diferă rezultatele', 'În studiu, o scădere de cel puțin 10% din greutate într‑un an era mai frecventă cu unul dintre cele două medicamente studiate, cu o doză mare și la persoanele care nu opriseră tratamentul sau îl opriseră mai târziu. Era, de asemenea, mai frecventă la femei. În studiu, un tratament este considerat oprit după mai mult de 90\u00a0de\u00a0zile fără medicament: în primele 3\u00a0luni sau între 3 și 12\u00a0luni. Altfel, este considerat continuat, chiar și cu o pauză mai scurtă sau cu o schimbare de medicament. Acestea sunt asocieri, nu cauze dovedite. Datele studiului nu arată cine urma și un program de alimentație sau de activitate fizică ori consulta un dietetician: studiul nu permite, așadar, evaluarea rolului alimentației sau al activității fizice. Ceilalți factori prezentați sunt generali: nu sunt rezultate ale acestui studiu.'],
      ['Scăderea în greutate la un an, din 100 de persoane', `Mai puțin de 5% (inclusiv greutate stabilă sau în creștere): ${a}\nDe la 5% la mai puțin de 10%: ${b}\nDe la 10% la mai puțin de 15%: ${c}\nDe la 15% la mai puțin de 20%: ${d}\nCel puțin 20%: ${e}`],
    ],
  };
  // The six published studies behind the simulated lines, on three levels, each with what it was used for. The titles are
  // the published ones and may name medicines: build.mjs lets `article` through, nothing else.
  const studies = [
    { article: 'Changes in weight and glycemic control following obesity treatment with semaglutide or tirzepatide by discontinuation status.',
      by: 'Gasoyan et\u00a0al.', journal: 'Obesity', year: 2025, reference: 'Gasoyan H, et al. Obesity, 2025;33:1657‑1667.', doi: '10.1002/oby.24331',
      fr: { line: 'Distribution des résultats pondéraux à un\u00a0an.', who: '6\u00a0477\u00a0adultes pesés à un\u00a0an, États‑Unis.', use: 'Moyenne, dispersion et proportions utilisées pour construire les 100\u00a0résultats simulés à un\u00a0an. Un graphique de l’étude a aussi servi à estimer le niveau moyen à six\u00a0mois.' },
      en: { line: 'How results were spread at one\u00a0year.', who: '6,477\u00a0adults weighed at one\u00a0year, United\u00a0States.', use: 'Average, spread and proportions used to build the 100\u00a0simulated results at one\u00a0year. A chart in the study was also used to estimate the average level at six\u00a0months.' },
      ro: { line: 'Distribuția rezultatelor privind greutatea la\u00a0un\u00a0an.', who: '6.477\u00a0de\u00a0adulți cântăriți la un\u00a0an, Statele\u00a0Unite.', use: 'Media, dispersia și proporțiile folosite pentru a construi cele 100\u00a0de\u00a0rezultate simulate la un\u00a0an. Un grafic din studiu a servit și la estimarea nivelului mediu la șase\u00a0luni.' } },
    { article: 'Real-world, digital-first delivery of GLP-1 receptor agonist therapy in women.',
      by: 'Deanfield et\u00a0al.', journal: 'Nature Medicine', year: 2026, reference: 'Deanfield J, et al. Nature Medicine, 2026;32:4319‑4329.', doi: '10.1038/s41591-026-04687-x',
      fr: { line: 'Évolution du poids pendant les six premiers\u00a0mois.', who: '8\u00a0127\u00a0femmes, Royaume‑Uni.', use: 'Rythme de la perte de poids pendant les six premiers mois.' },
      en: { line: 'How weight changed during the first six\u00a0months.', who: '8,127\u00a0women, United\u00a0Kingdom.', use: 'Pace of weight loss during the first six months.' },
      ro: { line: 'Evoluția greutății în primele șase\u00a0luni.', who: '8.127\u00a0de\u00a0femei, Regatul\u00a0Unit.', use: 'Ritmul scăderii în greutate în primele șase luni.' } },
    { article: '12-month weight-loss trajectories and predictors of response to tirzepatide under individualized dosing: A multicenter real-world study.',
      by: 'Angelopoulos et\u00a0al.', journal: 'Obesity Pillars', year: 2026, reference: 'Angelopoulos N, et al. Obesity Pillars, 2026;20:100344.', doi: '10.1016/j.obpill.2026.100344',
      fr: { line: 'Diversité des évolutions entre six et douze\u00a0mois.', who: '249\u00a0adultes, Grèce.', use: 'Évolution entre six mois et un an\u00a0: le poids peut encore baisser, se stabiliser ou remonter, et les six premiers mois ne permettent guère de le prévoir.' },
      en: { line: 'How differently weight changed between six and twelve\u00a0months.', who: '249\u00a0adults, Greece.', use: 'Change between six months and one year: weight may keep falling, level off or go back up, and the first six months say little about which.' },
      ro: { line: 'Diversitatea evoluțiilor între șase și douăsprezece\u00a0luni.', who: '249\u00a0de\u00a0adulți, Grecia.', use: 'Evoluția între șase luni și un an: greutatea poate continua să scadă, se poate stabiliza sau poate crește din nou, iar primele șase luni spun prea puțin despre ce va urma.' } },
    { article: 'Weight trajectories after last tirzepatide or semaglutide prescription across a federated health network.',
      by: 'Murugadoss et\u00a0al.', journal: 'Biology Methods and Protocols', year: 2026, reference: 'Murugadoss K, et al. Biology Methods and Protocols, 2026;11(1):bpag020.', doi: '10.1093/biomethods/bpag020',
      fr: { line: 'Évolution après la dernière\u00a0prescription.', who: '4\u00a0182\u00a0personnes suivies six mois après leur dernière ordonnance, ce qui ne veut pas toujours dire un arrêt du traitement.', use: 'Allure d’une reprise de poids. Dans cette étude, environ deux personnes sur trois n’avaient pas repris de poids pendant ces six mois.' },
      en: { line: 'How weight changed after the last\u00a0prescription.', who: '4,182\u00a0people followed for six months after their last prescription, which does not always mean that treatment stopped.', use: 'Shape of a weight regain. In this study, about two people in three had not regained weight during these six months.' },
      ro: { line: 'Evoluția după ultima\u00a0prescripție.', who: '4.182\u00a0de\u00a0persoane urmărite timp de șase luni după ultima lor rețetă, ceea ce nu înseamnă întotdeauna oprirea tratamentului.', use: 'Forma unei creșteri în greutate după o scădere. În acest studiu, aproximativ două persoane din trei nu crescuseră din nou în greutate în aceste șase luni.' } },
    { article: 'Weight-loss dynamics with tirzepatide versus semaglutide.',
      by: 'Venkatakrishnan et\u00a0al.', journal: 'PNAS Nexus', year: 2026, reference: 'Venkatakrishnan AJ, et al. PNAS Nexus, 2026;5(6):pgag171.', doi: '10.1093/pnasnexus/pgag171',
      fr: { line: 'Variabilité des réponses\u00a0pondérales.', who: '20\u00a0678\u00a0personnes, dossiers médicaux, États‑Unis.', use: 'Diversité des résultats et de la vitesse de perte de poids. Ses proportions n’ont pas été reprises.' },
      en: { line: 'How much weight responses\u00a0vary.', who: '20,678\u00a0people, health records, United\u00a0States.', use: 'Variety of results and of the pace of weight loss. Its proportions were not used.' },
      ro: { line: 'Variabilitatea răspunsurilor la\u00a0tratament.', who: '20.678\u00a0de\u00a0persoane, dosare medicale, Statele\u00a0Unite.', use: 'Diversitatea rezultatelor și a ritmului scăderii în greutate. Proporțiile sale nu au fost preluate.' } },
    { article: 'Tirzepatide Once Weekly for the Treatment of Obesity.',
      by: 'Jastreboff et\u00a0al.', journal: 'New England Journal of Medicine', year: 2022, reference: 'Jastreboff AM, et al. New England Journal of Medicine, 2022;387:205‑216.', doi: '10.1056/NEJMoa2206038',
      fr: { line: 'Dynamique pondérale dans un essai\u00a0randomisé.', who: '2\u00a0539\u00a0participants, essai randomisé.', use: 'Documentation scientifique des formes illustratives\u00a0: une perte de poids qui ralentit avec le temps. Il n’a pas servi à fixer les résultats à un an, et il ne valide pas les parcours simulés.' },
      en: { line: 'How weight changed in a randomised\u00a0trial.', who: '2,539\u00a0participants, randomised trial.', use: 'Scientific documentation for the illustrative shapes: weight loss that slows over time. It was not used to set the one-year results, and it does not validate the simulated journeys.' },
      ro: { line: 'Dinamica greutății într‑un studiu\u00a0randomizat.', who: '2.539\u00a0de\u00a0participanți, studiu randomizat.', use: 'Documentare științifică pentru formele ilustrative: o scădere în greutate care încetinește în timp. Nu a servit la stabilirea rezultatelor la un an și nu validează parcursurile simulate.' } },
  ];
  // General factors, which the reference study did not weigh: reviews read in full, for the page "Why results differ"
  const general = [
    { article: 'Joint international consensus statement for ending stigma of obesity.', reference: 'Rubino F, et al. Nature Medicine, 2020;26:485‑497.', doi: '10.1038/s41591-020-0803-x',
      fr: { who: 'Notre biologie, les efforts.', use: 'Consensus international\u00a0: le poids n’est pas entièrement sous le contrôle de la volonté. La génétique, la biologie et l’environnement y contribuent.' },
      en: { who: 'Our biology, effort.', use: 'International consensus: weight is not entirely under a person’s control. Genetics, biology and the environment all contribute.' },
      ro: { who: 'Biologia noastră, eforturile.', use: 'Consens internațional: greutatea nu depinde în întregime de voință. Genetica, biologia și mediul contribuie și ele.' } },
    { article: 'Maintenance of Lost Weight and Long-Term Management of Obesity.', reference: 'Hall KD, Kahan S. Medical Clinics of North America, 2018;102:183‑197.', doi: '10.1016/j.mcna.2017.08.012',
      fr: { who: 'Notre biologie, l’alimentation, l’activité physique.', use: 'Synthèse\u00a0: pendant une perte de poids, le corps dépense moins et l’appétit augmente. Avec une même alimentation, les résultats varient beaucoup d’une personne à l’autre.' },
      en: { who: 'Our biology, eating habits, physical activity.', use: 'Review: during weight loss, the body uses less energy and appetite increases. With the same diet, results vary widely from one person to another.' },
      ro: { who: 'Biologia noastră, alimentația, activitatea fizică.', use: 'Sinteză: în timpul scăderii în greutate, corpul consumă mai puțină energie, iar pofta de mâncare crește. Cu aceeași alimentație, rezultatele variază mult de la o persoană la alta.' } },
    { article: '12-month weight-loss trajectories and predictors of response to tirzepatide under individualized dosing: A multicenter real-world study.', reference: 'Angelopoulos N, et al. Obesity Pillars, 2026;20:100344.', doi: '10.1016/j.obpill.2026.100344',
      fr: { who: 'Notre état de santé.', use: 'Dans cette étude, les personnes avec un diabète de type\u00a02 (34\u00a0sur\u00a0249, un petit nombre) atteignaient moins souvent une forte perte de poids (au moins 20\u00a0%) à un\u00a0an.' },
      en: { who: 'Our health.', use: 'In this study, people with type\u00a02 diabetes (34\u00a0of\u00a0249, a small number) less often reached a large weight loss (at least 20%) at one\u00a0year.' },
      ro: { who: 'Starea noastră de sănătate.', use: 'În acest studiu, persoanele cu diabet de tip\u00a02 (34\u00a0din\u00a0249, un număr mic) atingeau mai rar o scădere mare în greutate (cel puțin 20%) la un\u00a0an.' } },
  ];
  // The figures of the reference study by treatment status, for the method and for the page about them
  const figures = {
    fr: 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variation moyenne à 12\u00a0mois −8,7\u00a0%, écart-type 9,6\u00a0%. Selon l’arrêt du traitement, la perte moyenne était de 3,6\u00a0% (écart-type 8,1) après un arrêt dans les 3\u00a0premiers mois, de 6,8\u00a0% (9,1) après un arrêt entre 3 et 12\u00a0mois et de 11,9\u00a0% (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.',
    en: 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Mean change at 12\u00a0months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3\u00a0months, 6.8% (9.1) when it stopped between 3 and 12\u00a0months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.',
    ro: 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variație medie la 12\u00a0luni −8,7%, abatere standard 9,6%. În funcție de oprirea tratamentului, scăderea medie era de 3,6% (abatere standard 8,1) după o oprire în primele 3\u00a0luni, de 6,8% (9,1) după o oprire între 3 și 12\u00a0luni și de 11,9% (9,2) fără oprire. Studiu observațional: nu permite să se afirme că oprirea este cauza acestor diferențe.',
  };
  const sources = {
    fr: { title: 'Les fondements scientifiques des simulations', intro: 'Six publications scientifiques\u00a0: cinq études observationnelles et un essai randomisé.',
      levels: ['Source des résultats à un\u00a0an', 'Sources informant les formes des\u00a0parcours', 'Références complémentaires'],
      note: 'Ces études portent sur des groupes différents. Les lignes restent des simulations, et une partie des écarts entre elles avant un an est une hypothèse. Aucune ligne ne représente un arrêt du traitement.' },
    en: { title: 'The scientific basis of the simulations', intro: 'Six scientific publications: five observational studies and one randomised trial.',
      levels: ['Source of the one-year\u00a0results', 'Sources that inform the shape of the\u00a0journeys', 'Additional references'],
      note: 'These studies looked at different groups. The lines remain simulations, and part of the spread between them before one year is an assumption. No line represents stopping treatment.' },
    ro: { title: 'Bazele științifice ale simulărilor', intro: 'Șase publicații științifice: cinci studii observaționale și un studiu randomizat.',
      levels: ['Sursa rezultatelor la un\u00a0an', 'Surse care au orientat forma\u00a0parcursurilor', 'Referințe\u00a0suplimentare'],
      note: 'Aceste studii se referă la grupuri diferite. Liniile rămân simulări, iar o parte din diferențele dintre ele înainte de un an este o ipoteză. Nicio linie nu reprezintă oprirea tratamentului.' },
  };
  const link = doi => `<a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi:${doi}</a>`;
  const cited = ({ article, reference, doi, ...texts }, lang) => {
    const { who, use } = texts[lang];
    return `<li><cite lang="en">${escapeHTML(article)}</cite><span>${escapeHTML(reference)} ${link(doi)}</span><span>${escapeHTML(who)} ${escapeHTML(use)}</span></li>`;
  };
  // "About and method": the sections of a version, then the studies
  function about(sections, lang) {
    const { title, intro, levels, note } = sources[lang];
    return sections.map(([h, p]) => `<h3>${escapeHTML(h)}</h3>${p.split('\n').map(line => `<p>${escapeHTML(line).replace(KIND, '<strong>$1</strong>')}</p>`).join('')}`).join('')
      + `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(intro)}</p>`
      + [[0, 1], [1, 4], [4, 6]].map(([from, to], i) => `<h4>${escapeHTML(levels[i])}</h4><ol class="studies" start="${from + 1}">${studies.slice(from, to).map(study => cited(study, lang)).join('')}</ol>`).join('')
      + `<p>${escapeHTML(note)}</p>`;
  }
  // What the sheet says first, for the screen it is opened from: a few lines, without leaving the path. The whole method waits below,
  // in a closed panel: the science stays at hand, in the background
  const contexts = {
    fr: {
      welcome: ['À propos de Trajectify', ['Trajectify est un projet indépendant d’éducation en santé, gratuit et non commercial, fondé sur des données publiées.', 'Il ne prédit aucun résultat individuel et ne donne aucun conseil médical.']],
      draw: ['À propos de votre dessin', ['Il n’y a ni bonne ni mauvaise réponse\u00a0: tracez ce que vous imaginez.', 'La ligne «\u00a0Poids de départ\u00a0» est le point de départ. En dessous, une perte de poids\u00a0; au-dessus, une prise de poids, en pourcentage du poids de départ.', 'Votre dessin reste sur votre appareil.']],
      number: ['À propos de votre chiffre', ['Il n’y a ni bonne ni mauvaise réponse\u00a0: indiquez ce que vous imaginez.', 'Le pourcentage se rapporte au poids de départ. Par exemple, 10\u00a0% de 80\u00a0kg représentent 8\u00a0kg.', 'Votre chiffre reste sur votre appareil.']],
      average: ['À propos de l’étude', ['Étude américaine en vie réelle auprès de 6\u00a0477\u00a0adultes avec obésité, ou surpoids et problème de santé associé, sans diabète de type\u00a02.', 'Ils avaient commencé un médicament pour perdre du poids et ont été pesés environ un an plus tard. Environ la moitié avaient arrêté leur médicament\u00a0: leurs résultats comptent aussi dans la moyenne.', 'Parmi les 7\u00a0881\u00a0personnes incluses au départ, environ quatre sur cinq recevaient une dose d’entretien classée comme faible dans l’étude. Selon les auteurs, les doses utilisées et les arrêts de traitement pourraient contribuer à expliquer les pertes de poids moyennes inférieures à celles observées dans les grands essais cliniques.', 'L’étude porte sur deux médicaments, le sémaglutide et le tirzépatide\u00a0: cette moyenne ne vaut pas pour tous les traitements de l’obésité.', 'Étude d’observation dans un seul réseau de soins, en Ohio et en Floride\u00a0: les résultats peuvent être différents ailleurs, et elle ne dit pas pourquoi une personne a perdu plus ou moins de poids.', 'En kilos, une perte de 8,7\u00a0% ferait passer une personne de 100\u00a0kg à 91,3\u00a0kg. C’est un exemple fictif, pas une prédiction.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['À propos de ces courbes', ['Observé\u00a0: la moyenne à un an.', 'Simulé, à partir des chiffres de l’étude\u00a0: le résultat à un an de chaque courbe.', 'Illustratif\u00a0: la forme des courbes avant un an.', 'Les six premières courbes ont été choisies parmi les 100 pour montrer des parcours différents. L’une d’elles finit près de la moyenne, comme certaines personnes\u00a0: ce n’est pas le trajet de la moyenne. Les six courbes n’indiquent pas la fréquence des résultats et ne correspondent pas à des types de patients.']],
      example: ['À propos de cet exemple', ['Ces deux personnes sont imaginaires\u00a0: leurs résultats montrent ce qu’est une moyenne, ils ne viennent pas de l’étude.', 'Dans l’étude, la perte de poids moyenne était de 8,7\u00a0%.']],
      people: ['À propos de ces résultats', ['Les proportions viennent d’une étude auprès de 6\u00a0477\u00a0adultes. Elles sont arrondies pour représenter 100\u00a0personnes.', `Moins de 5\u00a0% de perte, poids stable ou prise de poids\u00a0: ${a}. De 5 à moins de 10\u00a0%\u00a0: ${b}. De 10 à moins de 15\u00a0%\u00a0: ${c}. De 15 à moins de 20\u00a0%\u00a0: ${d}. 20\u00a0% ou plus\u00a0: ${e}.`, 'Aucun de ces niveaux n’est un objectif à atteindre. Ces chiffres ne prédisent pas le résultat d’une personne et ne disent pas pourquoi les résultats diffèrent.', 'Gasoyan et\u00a0al., Obesity, 2025, tableau\u00a0S3.']],
    },
    en: {
      welcome: ['About Trajectify', ['Trajectify is an independent health education project, free and non-commercial, based on published data.', 'It does not predict individual results and gives no medical advice.']],
      draw: ['About your drawing', ['There is no right or wrong answer: draw what you imagine.', 'The “Starting weight” line is where you begin. Below it, weight loss; above it, weight gain, as a percentage of starting weight.', 'Your drawing stays on your device.']],
      number: ['About your number', ['There is no right or wrong answer: give the number you imagine.', 'The percentage refers to starting weight. For example, 10% of 80\u00a0kg is 8\u00a0kg.', 'Your number stays on your device.']],
      average: ['About the study', ['A US real-world study of 6,477\u00a0adults with obesity, or overweight and a related health condition, without type\u00a02 diabetes.', 'They had started weight-loss medication and were weighed about one year later. About half had stopped their medication: their results count in the average too.', 'Of the 7,881\u00a0people included at the start, about four in five received a maintenance dose classed as low in the study. According to the authors, the doses used and people stopping treatment could help to explain why average weight loss was lower than in the large clinical trials.', 'The study covers two medications, semaglutide and tirzepatide: this average does not apply to every obesity treatment.', 'An observational study in one health system, in Ohio and Florida: results may differ elsewhere, and it does not say why a person lost more or less weight.', 'In kilos, a loss of 8.7% would take a person from 100\u00a0kg to 91.3\u00a0kg. This is a fictional example, not a prediction.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['About these curves', ['Observed: the average at one year.', 'Simulated, from the study’s figures: the one-year result of each curve.', 'Illustrative: the shape of the curves before one year.', 'The first six curves were chosen from the 100 to show different journeys. One of them ends close to the average, as some people do: it is not the path of the average. The six curves do not show how common each result is and do not stand for types of patients.']],
      example: ['About this example', ['These two people are imaginary: their results show what an average is, they do not come from the study.', 'In the study, the average weight loss was 8.7%.']],
      people: ['About these results', ['The proportions come from a study of 6,477\u00a0adults. They are rounded to represent 100\u00a0people.', `Less than 5% loss, stable weight or weight gain: ${a}. 5% to under 10%: ${b}. 10% to under 15%: ${c}. 15% to under 20%: ${d}. 20% or more: ${e}.`, 'None of these levels is a target. These figures do not predict anyone’s result and do not say why results differ.', 'Gasoyan et\u00a0al., Obesity, 2025, Table\u00a0S3.']],
    },
    ro: {
      welcome: ['Despre Trajectify', ['Trajectify este un proiect independent de educație pentru sănătate, gratuit și necomercial, bazat pe date publicate.', 'Nu prezice niciun rezultat individual și nu oferă sfaturi medicale.']],
      draw: ['Despre desenul dumneavoastră', ['Nu există răspuns corect sau greșit: desenați ceea ce vă imaginați.', 'Linia „Greutate inițială” este punctul de plecare. Sub ea, o scădere în greutate; deasupra ei, o creștere în greutate, ca procent din greutatea inițială.', 'Desenul rămâne pe dispozitivul dumneavoastră.']],
      number: ['Despre numărul indicat', ['Nu există răspuns corect sau greșit: indicați ceea ce vă imaginați.', 'Procentul se raportează la greutatea inițială. De exemplu, 10% din 80\u00a0kg înseamnă 8\u00a0kg.', 'Numărul rămâne pe dispozitivul dumneavoastră.']],
      average: ['Despre studiu', ['Studiu american în condiții reale, pe 6.477\u00a0de\u00a0adulți cu obezitate sau cu supraponderalitate și o problemă de sănătate asociată, fără diabet de tip\u00a02.', 'Începuseră un tratament medicamentos pentru scăderea în greutate și au fost cântăriți după aproximativ un an. Aproximativ jumătate opriseră medicamentul: rezultatele lor intră și ele în medie.', 'Dintre cele 7.881\u00a0de\u00a0persoane incluse la început, aproximativ patru din cinci primeau o doză de întreținere clasificată în studiu ca fiind mică. Potrivit autorilor, dozele folosite și oprirea tratamentului ar putea explica, în parte, de ce scăderile medii în greutate au fost mai mici decât cele din marile studii clinice.', 'Studiul se referă la două medicamente, semaglutida și tirzepatida: această medie nu este valabilă pentru toate tratamentele obezității.', 'Studiu observațional într‑o singură rețea medicală, din Ohio și Florida: rezultatele pot fi diferite în alte locuri, iar studiul nu arată de ce o persoană a slăbit mai mult sau mai puțin.', 'În kilograme, cu o scădere de 8,7%, o persoană de 100\u00a0kg ar ajunge la 91,3\u00a0kg. Este un exemplu fictiv, nu o predicție.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['Despre aceste curbe', ['Observat: media la un an.', 'Simulat, pornind de la cifrele studiului: rezultatul la un an al fiecărei curbe.', 'Ilustrativ: forma curbelor înainte de un an.', 'Primele șase curbe au fost alese dintre cele 100 pentru a arăta parcursuri diferite. Una dintre ele se încheie aproape de medie, așa cum li se întâmplă unor persoane: nu este traseul mediei. Cele șase curbe nu arată cât de frecvente sunt rezultatele și nu corespund unor tipuri de pacienți.']],
      example: ['Despre acest exemplu', ['Aceste două persoane sunt imaginare: rezultatele lor arată ce este o medie, nu provin din studiu.', 'În studiu, scăderea medie în greutate era de 8,7%.']],
      people: ['Despre aceste rezultate', ['Proporțiile provin dintr‑un studiu pe 6.477\u00a0de\u00a0adulți. Sunt rotunjite pentru a reprezenta 100\u00a0de\u00a0persoane.', `Scădere sub 5%, greutate stabilă sau creștere în greutate: ${a}. De la 5% la mai puțin de 10%: ${b}. De la 10% la mai puțin de 15%: ${c}. De la 15% la mai puțin de 20%: ${d}. 20% sau mai mult: ${e}.`, 'Niciunul dintre aceste niveluri nu este un obiectiv de atins. Aceste cifre nu prezic rezultatul unei persoane și nu arată de ce diferă rezultatele.', 'Gasoyan et\u00a0al., Obesity, 2025, tabelul\u00a0S3.']],
    },
  };
  // The optional subjects: what their pages leave out is one press away
  const more = {
    fr: {
      mean: ['À propos de l’étude', [...contexts.fr.average[1], 'La moyenne ne signifie pas que chaque personne a perdu 8,7\u00a0% de son poids, ni que la plupart ont obtenu ce\u00a0résultat.']],
      status: ['À propos de ces résultats', ['Ces pourcentages sont des pertes de poids moyennes dans chaque groupe, un an après le début du traitement. Ce ne sont pas des proportions de\u00a0personnes.', 'Un traitement est compté comme arrêté après plus de 90\u00a0jours sans médicament. Sinon, il est compté comme poursuivi, même avec une interruption plus courte ou un changement de\u00a0médicament.',
        'Les résultats variaient aussi beaucoup au sein de chaque\u00a0groupe.', 'D’autres facteurs que l’arrêt peuvent expliquer ces\u00a0différences.', 'Ces résultats décrivent les variations de poids observées pendant la première année suivant le début du traitement. Ils ne permettent pas de prédire l’évolution du poids d’une personne après un arrêt, ni de connaître son évolution au-delà de cette première\u00a0année.', figures.fr]],
      why: ['Sources et limites de l’étude', [study.fr[3][1], 'L’étude ne permet pas de savoir pourquoi une personne a perdu plus ou moins de poids qu’une\u00a0autre.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
    },
    en: {
      mean: ['About the study', [...contexts.en.average[1], 'The average does not mean that each person lost 8.7% of their weight, or that most people had this\u00a0result.']],
      status: ['About these results', ['These percentages are the average weight loss in each group, one year after starting treatment. They are not shares of\u00a0people.', 'Treatment is counted as stopped after more than 90\u00a0days without medication. Otherwise it is counted as continued, even with a shorter break or a change of\u00a0medication.',
        'Results also varied widely within each\u00a0group.', 'Factors other than stopping may explain these\u00a0differences.', 'These results describe the weight changes observed during the first year after starting treatment. They cannot predict how a person’s weight would change after stopping, or say how it changed beyond that first\u00a0year.', figures.en]],
      why: ['Sources and limits of the study', [study.en[3][1], 'The study cannot tell us why one person lost more or less weight than\u00a0another.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
    },
    ro: {
      mean: ['Despre studiu', [...contexts.ro.average[1], 'Media nu înseamnă că fiecare persoană a pierdut 8,7% din greutate și nici că majoritatea au obținut acest\u00a0rezultat.']],
      status: ['Despre aceste rezultate', ['Aceste procente sunt scăderi medii în greutate în fiecare grup, la un an după începerea tratamentului. Nu sunt proporții de\u00a0persoane.', 'Un tratament este considerat oprit după mai mult de 90\u00a0de\u00a0zile fără medicament. Altfel, este considerat continuat, chiar și cu o pauză mai scurtă sau cu o schimbare de\u00a0medicament.',
        'Rezultatele variau mult și în interiorul fiecărui\u00a0grup.', 'Alți factori decât oprirea tratamentului pot explica aceste\u00a0diferențe.', 'Aceste rezultate descriu variațiile de greutate observate în primul an după începerea tratamentului. Pe baza lor nu se poate prezice evoluția greutății unei persoane după oprire și nici nu se poate ști cum a evoluat greutatea după acest prim\u00a0an.', figures.ro]],
      why: ['Sursele și limitele studiului', [study.ro[3][1], 'Studiul nu ne poate spune de ce o persoană a slăbit mai mult sau mai puțin decât\u00a0alta.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
    },
  };
  for (const lang of LANGS) Object.assign(contexts[lang], more[lang]);
  const source = document.getElementById('source'), method = document.getElementById('source-method');
  let context = 'method';
  // `name`: a screen, or 'method' for the whole text, already open
  function writeAbout() {
    const [title, lines] = contexts[language()][context] || [{ fr: 'À propos et méthode', en: 'About and method', ro: 'Despre proiect și metodă' }[language()], []];
    document.getElementById('source-title').textContent = title;
    document.getElementById('source-context').innerHTML = lines.map(line => `<p>${escapeHTML(line)}</p>`).join('')
      + (context === 'why' ? `<h3>${{ fr: 'Pour les autres facteurs', en: 'For the other factors', ro: 'Pentru ceilalți factori' }[language()]}</h3><ul class="studies">${general.map(work => cited(work, language())).join('')}</ul>` : '');
  }
  function openAbout(name = screenName) {
    context = name === 'draw' && document.getElementById('number') ? 'number' : name;
    writeAbout();
    method.open = !contexts.fr[context];
    source.showModal();
    source.querySelector('.sheet-body').scrollTop = 0;
  }
  document.getElementById('about').addEventListener('click', () => openAbout());
  // A sheet goes down as it came up, whatever closes it, and follows the finger that pulls its grey bar
  function sheet(dlg) {
    let start = null, left = false;
    dlg.close = () => {
      if (left || !dlg.open) return;
      left = true;
      dlg.classList.add('leaving');
      setTimeout(() => {
        left = false;
        dlg.classList.remove('leaving');
        dlg.style.translate = '';
        HTMLDialogElement.prototype.close.call(dlg);
      }, 240);
    };
    dlg.addEventListener('cancel', event => { event.preventDefault(); dlg.close(); });
    dlg.addEventListener('submit', event => { event.preventDefault(); dlg.close(); });
    dlg.addEventListener('pointerdown', event => {
      if (!event.target.closest('.grabber')) return;
      start = event.clientY;
      event.target.setPointerCapture(event.pointerId);
    });
    const pulled = event => Math.max(0, event.clientY - start);
    dlg.addEventListener('pointermove', event => { if (start !== null) dlg.style.translate = `0 ${pulled(event)}px`; });
    dlg.addEventListener('pointerup', event => {
      if (start === null) return;
      if (pulled(event) > 70) dlg.close(); else dlg.style.translate = '';
      start = null;
    });
    dlg.addEventListener('pointercancel', () => { start = null; dlg.style.translate = ''; });
  }
  sheet(source);
  // The study sheet also closes with a press outside it, not with a text selection that ends there
  let pressed = false;
  source.addEventListener('pointerdown', event => { pressed = event.target === source; });
  source.addEventListener('click', event => { if (pressed && event.detail < 2 && event.target === source) source.close(); });   // not the second half of a double click on the button

  // ---------------------------------------------------------------- From one screen to another

  // One entry of the browser's history per screen: "Back", on the page, on the phone or in the browser, leads to the screen
  // before instead of leaving the site, and what was drawn is still there. Nothing is stored but the name of the screen.
  const screens = {};   // name → function that shows it, called with { back, from }
  const covered = document.querySelectorAll('.slot, .area, .foot');
  let screenName = 'draw', historyWorks = true;
  let at = 0, drawAt = null;   // the place of the screen in the history, and that of the first drawing
  const stack = [];     // where the browser's history cannot be used
  function display(name, move = {}) {
    const from = screenName;
    screenName = name;
    if (name === 'draw') drawAt ??= at;
    const start = name === 'welcome' || name === 'draw';
    const welcome = document.getElementById('welcome');
    if (welcome) welcome.hidden = name !== 'welcome';
    document.getElementById('remember').hidden = start;
    covered.forEach(e => { e.inert = name !== 'draw'; e.classList.toggle('away', name !== 'draw'); });   // never seen behind another screen
    screens[name]({ ...move, from });
  }
  function record(way, name) {
    try { history[way]({ screen: name, at }, ''); } catch (e) { historyWorks = false; }
  }
  function visit(name) {
    if (name === screenName) return;
    stack.push(name);
    at++;
    record('pushState', name);
    display(name);
  }
  // "Start again": to the entry of the first drawing, so that "Back" does not go through the visit before
  function rewind() {
    if (historyWorks && drawAt !== null && drawAt < at) history.go(drawAt - at); else visit('draw');
  }
  function back() {
    if (historyWorks) return history.back();
    stack.pop();
    display(stack.at(-1), { back: true });
  }
  addEventListener('popstate', event => {
    const wanted = event.state?.screen;
    if (!wanted || !screens[wanted]) return;
    document.querySelectorAll('dialog.leaving').forEach(dlg => HTMLDialogElement.prototype.close.call(dlg));   // already on its way out
    const sheet = [...document.querySelectorAll('dialog[open]')].at(-1);
    if (sheet) {   // "back" on a sheet closes the sheet, and the screen under it stays
      record('pushState', screenName);
      return sheet.close();
    }
    at = event.state.at ?? 0;
    // Without a drawing or a number (erased, changed since, or the page loaded again), the screens after it have nothing to show
    const name = scene.own || wanted === 'welcome' ? wanted : 'draw';
    if (name !== wanted) record('replaceState', name);
    display(name, { back: true });
  });
  // The first screen; after a reload, the one the reader was on, or the drawing
  function begin(first) {
    const last = history.state?.screen;
    const name = last && screens.welcome ? (last === 'welcome' ? 'welcome' : 'draw') : first;
    at = history.state?.at ?? 0;
    stack.push(name);
    record('replaceState', name);
    display(name, { first: true });
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // A loss as people say it, without a minus sign: 8,7 % or 8.7%
  const loss = v => Math.abs(v).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 }) + (document.documentElement.lang === 'fr' ? '\u00a0%' : '%');

  // ---------------------------------------------------------------- Chart geometry, sized to the screen

  // Plot inside an element (CSS pixels). The plot is never taller than 1.7 × its width, and stays close to the text above it.
  function geometry(svg) {
    const r = svg.getBoundingClientRect();
    const w = r.width, h = r.height;
    const m = { l: w < 310 ? 68 : w < 480 ? 74 : 80, r: 8, t: 6, b: 28 };
    const plotW = w - m.l - m.r;
    const plotH = Math.min(h - m.t - m.b, plotW * 1.7);
    const y0 = m.t + (h - m.t - m.b - plotH) / 4;
    const g = { w, h, left: r.left, top: r.top, x0: m.l, x1: m.l + plotW, y0, y1: y0 + plotH };
    g.X = mo => g.x0 + (mo / 12) * (g.x1 - g.x0);
    g.Y = v => g.y0 + ((V_MAX - v) / (V_MAX - V_MIN)) * (g.y1 - g.y0);
    g.pt = (i, v) => [g.X(monthOf(i)), g.Y(clamp(v, V_MIN - 2, V_MAX))];
    // Keep the original stroke for the drawing and its preview.
    g.path = (vals, upto = vals.length - 1) => {
      const stride = (N - 1) / (vals.length - 1);
      let d = '';
      for (let i = 0; i <= upto; i++) {
        if (vals[i] == null || Number.isNaN(vals[i])) continue;
        const [x, y] = g.pt(i * stride, vals[i]);
        d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      return d;
    };
    return g;
  }

  // A finger trembles and moves by small steps: each point becomes the weighted mean of its neighbours, a week and a half around it.
  // The two ends stay where they are, so the value at one year is the one that was drawn
  const NEAR = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => [k, Math.exp(-(k * k) / (2 * 1.5 ** 2))]), WEIGHT = NEAR.reduce((sum, [, w]) => sum + w, 0);
  function smooth(values) {
    const end = values.length - 1;
    const at = i => (i < 0 ? 2 * values[0] - values[Math.min(-i, end)] : i > end ? 2 * values[end] - values[Math.max(2 * end - i, 0)] : values[i]);
    return values.map((_, i) => NEAR.reduce((sum, [k, w]) => sum + w * at(i + k), 0) / WEIGHT);
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // Axes: a few light lines, in percent of the starting weight. Returns the layers to draw in.
  // The starting weight is named, not numbered
  const AXIS = {
    fr: { percent: '\u00a0%', start: ['Poids', 'de départ'], months: ['Départ', '6\u00a0mois', '1\u00a0an'], gain: 'Prise de poids', loss: 'Perte de poids' },
    en: { percent: '%', start: ['Starting', 'weight'], months: ['Start', '6\u00a0months', '1\u00a0year'], gain: 'Weight gain', loss: 'Weight loss' },
    ro: { percent: '%', start: ['Greutate', 'inițială'], months: ['Început', '6\u00a0luni', '1\u00a0an'], gain: 'Creștere în greutate', loss: 'Scădere în greutate' },
  };
  function axes(svg, g) {
    const names = AXIS[language()];
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
    const L = {};
    for (const name of ['grid', 'sides', 'user', 'end', 'top']) L[name] = el('g', {}, svg);
    L.grid.setAttribute('class', 'grid');
    const write = (x, y, anchor, words, cls = 'axis-text') => { el('text', { x, y, 'text-anchor': anchor, class: cls }, cls === 'zone-name' ? L.sides : L.grid).textContent = words; };
    const low = g.Y(0) - g.Y(10) < 18;   // a phone held sideways: every other line is named, so that the words stay apart
    for (const v of [10, 0, -10, -20, -30, -40]) {
      const y = g.Y(v);
      el('line', { x1: g.x0, x2: g.x1, y1: y, y2: y, class: v === 0 ? 'zero' : 'gridline' }, L.grid);
      if (low && v % 20) continue;
      if (v === 0) names.start.forEach((word, i) => write(g.x0 - 16, y - 3 + i * 14, 'end', word));   // clear of the ring around the first point
      else write(g.x0 - 10, y + 4, 'end', `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}${names.percent}`);
    }
    [0, 6, 12].forEach((mo, i) => {
      if (mo === 6 && g.x1 - g.x0 < 170) return;   // no room between the two others
      write(g.X(mo), g.y1 + 21, ['start', 'middle', 'end'][i], names.months[i]);
    });
    // Which side is which, in words
    if (!low) {
      write(g.x0 + 6, g.Y(10) - 8, 'start', names.gain, 'zone-name');
      write(g.x0 + 6, g.Y(-40) - 8, 'start', names.loss, 'zone-name');
    }
    return L;
  }

  // ---------------------------------------------------------------- Small shared pieces

  // Language: FR / EN / RO
  const STORAGE_KEY = 'trajectify-lang';
  function detectLanguage() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) { saveLanguage(fromUrl); return fromUrl; }
    // ro.html, the address in Romanian (build.mjs): on arrival only, not after a reload or "Back", which keep the language chosen since
    if (document.documentElement.lang === 'ro' && !history.state?.screen) { saveLanguage('ro'); return 'ro'; }
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* storage unavailable */ }
    for (const l of navigator.languages || [navigator.language]) {
      const code = (l || '').slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return 'en';
  }
  // Language choice kept for this browsing session only (sessionStorage, erased when the tab is closed):
  // a preference the visitor asked for, nothing persistent.
  function saveLanguage(lang) { try { sessionStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ } }

  // The buttons at the top: one for each of the two other languages, named by its code
  const OTHERS = { fr: ['FR', 'Version française'], en: ['EN', 'English version'], ro: ['RO', 'Versiunea în română'] };
  const languageButtons = [...document.querySelectorAll('.pick-lang')];
  function writeLanguages(lang) {
    LANGS.filter(other => other !== lang).forEach((other, i) => {
      const button = languageButtons[i], [code, name] = OTHERS[other];
      button.textContent = code;
      button.lang = button.dataset.lang = other;
      button.setAttribute('aria-label', name);
    });
  }
  // Each `change` is called with the language chosen, in the order they were given: the texts first, then the screen shown
  const changes = [];
  const onLanguage = change => changes.push(change);
  languageButtons.forEach(button => button.addEventListener('click', () => {
    const chosen = button.dataset.lang;
    saveLanguage(chosen);
    changes.forEach(change => change(chosen));
  }));

  // The test link (?test): the same site; only the first line of the text that the reader may share tells the two apart. Nothing more is recorded or sent.
  // It follows the reader to the other version, and the legal pages open beside it
  const testing = new URLSearchParams(location.search).has('test');
  if (testing) document.querySelectorAll('.brand, .other-way').forEach(link => {
    const to = new URL(link.href);
    to.searchParams.set('test', '');
    link.href = to.href;
  });

  // A picture, not a chart: journeys without a scale or a figure, on the welcome screen. One goes up, one stays level: not every journey is a loss
  const CURVES = `<svg class="curves" viewBox="0 0 320 130" aria-hidden="true"><path class="curves-grid" d="M6 34H314M6 62H314M6 90H314M6 118H314"/>${
    ['C90 40 180 46 312 10', 'C100 40 210 30 312 37', 'C90 52 190 66 312 64', 'C80 66 180 92 312 92', 'C70 80 170 118 312 122'].map(d => `<path d="M8 34${d}"/><circle cx="312" cy="${d.split(' ').at(-1)}" r="4"/>`).join('')}<circle cx="8" cy="34" r="5"/></svg>`;

  // The two legal pages, on the first screen, on the last one and behind "i" everywhere. They open beside the test: the drawing and the answers stay here
  const LEGAL = {
    fr: [['mentions-legales.html', 'Mentions légales'], ['confidentialite.html', 'Confidentialité']],
    en: [['legal-notice.html', 'Legal notice'], ['privacy.html', 'Privacy']],
    ro: [['mentiuni-legale.html', 'Mențiuni legale'], ['confidentialitate.html', 'Confidențialitate']],
  };
  const legal = (lang, pages = LEGAL[lang]) => pages.map(([page, name]) => `<a href="${page}${testing ? '?test' : ''}" target="_blank" rel="noopener">${name}</a>`).join(' · ');
  const privacy = lang => legal(lang, LEGAL[lang].slice(1));

  const scene = {
    CURVES, legal, privacy,
    own: null, chartData, study, studies, sources, figures, contexts, about, writeAbout, openAbout, reducedMotion, escapeHTML, loss, geometry, smooth, el, axes, sheet,
    screens, visit, back, rewind, begin, testing, screen: () => screenName, language, KIND, detectLanguage, writeLanguages, onLanguage,
  };
  return scene;
})();
