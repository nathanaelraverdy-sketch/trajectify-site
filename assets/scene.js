// Shared by index.html (the curve test) and chiffre.html: the study and its method, the sheet behind "i", the chart
// geometry, and the way from one screen to another.
window.TRJ_SCENE = (function () {
  'use strict';

  const { N, V_MAX, V_MIN, monthOf, clamp, GROUPS, SHOWN_SET, displaySet } = window.TRJ_COURBE;
  // The 100 lines without week-to-week variations: the study does not observe them.
  // The monthly points and the 12-month values are the model's, unchanged.
  const chartData = { ...window.TRJ_COURBE.chartData, sims: displaySet(SHOWN_SET, false).map(row => row.map(loss => -loss)) };
  const [a, b, c, d, e] = GROUPS;
  // Who was studied
  const population = {
    fr: 'Une étude en vie réelle portant sur 6 477 adultes sans diabète de type 2 qui avaient commencé un médicament pour perdre du poids et dont le poids a été réévalué environ un an plus tard, y compris les participants qui avaient arrêté le traitement.',
    en: 'A real-world study involving 6,477 adults without type 2 diabetes who started weight-loss medication and had their weight reassessed approximately one year later, including participants who had discontinued treatment.',
  };
  const study = {
    fr: [
      ['L’étude', population.fr],
      ['Observé, simulé ou illustratif\u00a0?', 'Observé\u00a0: la perte de poids moyenne à un an (8,7\u00a0%), les moyennes selon l’arrêt ou la poursuite du traitement et la répartition des résultats à un an. Ces chiffres viennent de l’étude.\nSimulé, à partir de ces résultats\u00a0: les points d’arrivée des 100\u00a0parcours. Ils reproduisent, à la précision des arrondis près, la moyenne, la dispersion et les proportions de perte de poids rapportées dans l’étude. Ces proportions ne disent pas combien de personnes ont pris du poids\u00a0: les 18\u00a0prises de poids parmi les 100\u00a0lignes et les valeurs les plus extrêmes sont des hypothèses de simulation.\nIllustratif\u00a0: la forme de ces lignes avant un an, leurs écarts en cours de route et les reprises de poids éventuelles. Ce sont des hypothèses. La correspondance avec les statistiques à un an ne constitue pas une validation des trajets intermédiaires. Une position à 3 ou 6\u00a0mois n’est pas un résultat attendu. Le trajet de la moyenne avant un an est une reconstruction estimée, et non une moyenne observée\u00a0: il combine les courbes de trois groupes de l’étude, relevées approximativement sur un graphique. Il a servi à régler le niveau général des lignes à six mois\u00a0; il n’est pas affiché.\nCes 100\u00a0lignes sont un ensemble d’exemples parmi plusieurs possibles. Elles ne reconstituent pas les parcours des patients de l’étude.\nLes six courbes montrées après la moyenne sont choisies parmi ces 100\u00a0lignes pour montrer des parcours différents, dont un qui finit près de la moyenne\u00a0; les 94\u00a0autres s’affichent sur demande, derrière elles. Sur ce graphique, leur dessin est adouci\u00a0: seules leurs valeurs au départ et à 3, 6, 9 et 12\u00a0mois sont gardées, reliées par une courbe. Elles ne représentent pas des catégories de l’étude et n’indiquent pas la fréquence des résultats.'],
      ['Les limites', 'Étude d’observation dans un seul réseau de soins, en Ohio et en Floride, avec deux médicaments\u00a0: les résultats peuvent être différents ailleurs ou avec un autre traitement.\nL’étude porte sur 7\u00a0881\u00a0personnes ayant commencé un traitement et pesées au moins une fois dans l’année qui a suivi. Parmi elles, 6\u00a0477 avaient un poids mesuré à environ un an\u00a0: la moyenne de 8,7\u00a0% porte sur ces dernières.\nL’étude décrit des différences entre des groupes, sans prouver leur cause. Ces données ne permettent pas, à elles seules, de prédire un résultat individuel.'],
      ['Pourquoi les résultats diffèrent', 'Dans l’étude, une perte d’au moins 10\u00a0% du poids en un an était plus fréquente avec l’un des deux médicaments étudiés, avec une dose élevée et chez les personnes qui n’avaient pas arrêté le traitement, ou l’avaient arrêté plus tard. Elle était aussi plus fréquente chez les femmes.\nUn traitement y est compté comme arrêté après plus de 90\u00a0jours sans médicament\u00a0: dans les 3 premiers mois, ou entre 3 et 12 mois. Sinon, il est compté comme poursuivi, même avec une interruption plus courte ou un changement de médicament.\nCe sont des associations, pas des causes prouvées.\nLes données de l’étude ne disent pas qui suivait aussi un programme d’alimentation ou d’activité physique, ou voyait un diététicien\u00a0: elle ne permet donc pas d’évaluer le rôle de l’alimentation ou de l’activité physique. Les autres facteurs affichés sont généraux\u00a0: ils ne sont pas des résultats de cette étude.'],
      ['Perte de poids à un an sur 100 personnes', `Moins de 5 % (poids stable ou en hausse compris)\u00a0: ${a}\nDe 5 à moins de 10 %\u00a0: ${b}\nDe 10 à moins de 15 %\u00a0: ${c}\nDe 15 à moins de 20 %\u00a0: ${d}\nAu moins 20 %\u00a0: ${e}`],
    ],
    en: [
      ['The study', population.en],
      ['Observed, simulated or illustrative?', 'Observed: the average weight loss at one year (8.7%), the averages for people who stopped or continued treatment, and the spread of results at one year. These figures come from the study.\nSimulated, from those results: the end points of the 100\u00a0journeys. They reproduce, within rounding, the average, the spread and the proportions of weight loss reported in the study. These proportions do not say how many people gained weight: the 18\u00a0weight gains among the 100\u00a0lines and the most extreme values are simulation assumptions.\nIllustrative: the shape of these lines before one year, the gaps between them along the way and any weight regain. These are assumptions. Matching the one-year statistics does not validate the paths in between. A position at 3 or 6\u00a0months is not an expected result. The path of the average before one year is an estimated reconstruction, not an observed average: it combines the curves of three groups in the study, read approximately from a chart. It was used to set the general level of the lines at six months; it is not shown.\nThese 100\u00a0lines are one set of examples among several possible ones. They do not reconstruct the journeys of the patients in the study.\nThe six curves shown after the average are chosen from these 100\u00a0lines to show different journeys, one of which ends close to the average; the 94\u00a0others appear on request, behind them. On this chart, their drawing is softened: only their values at the start and at 3, 6, 9 and 12\u00a0months are kept, joined by a curve. They do not stand for categories from the study and do not show how common each result is.'],
      ['Limitations', 'An observational study in one health system, in Ohio and Florida, with two medications: results may differ elsewhere or with another treatment.\nThe study covers 7,881\u00a0people who started treatment and were weighed at least once in the following year. Of these, 6,477 had their weight measured at about one year: the 8.7% average is about them.\nThe study describes differences between groups, without proving their cause. On their own, these data cannot predict an individual result.'],
      ['Why results differ', 'In the study, losing at least 10% of body weight in one year was more common with one of the two medications studied, with a high dose, and among people who had not stopped treatment or had stopped later. It was also more common among women.\nTreatment is counted there as stopped after more than 90\u00a0days without medication: within the first 3 months, or between 3 and 12 months. Otherwise it is counted as continued, even with a shorter break or a change of medication.\nThese are associations, not proven causes.\nThe study’s data do not say who was also following a diet or exercise programme, or seeing a dietitian, so it cannot assess the role of eating habits or physical activity. The other factors shown are general: they are not findings of this study.'],
      ['Weight loss at one year per 100 people', `Less than 5% (including stable weight or weight gain): ${a}\n5% to under 10%: ${b}\n10% to under 15%: ${c}\n15% to under 20%: ${d}\nAt least 20%: ${e}`],
    ],
  };
  // The six published studies behind the simulated lines, on three levels, each with what it was used for. The titles are
  // the published ones and may name medicines: build.mjs lets `article` through, nothing else.
  const studies = [
    { article: 'Changes in weight and glycemic control following obesity treatment with semaglutide or tirzepatide by discontinuation status.',
      by: 'Gasoyan et\u00a0al.', journal: 'Obesity', year: 2025, reference: 'Gasoyan H, et al. Obesity, 2025;33:1657‑1667.', doi: '10.1002/oby.24331',
      fr: { line: 'Distribution des résultats pondéraux à un\u00a0an.', who: '6\u00a0477\u00a0adultes pesés à un\u00a0an, États‑Unis.', use: 'Moyenne, dispersion et proportions utilisées pour construire les 100\u00a0résultats simulés à un\u00a0an. Un graphique de l’étude a aussi servi à estimer le niveau moyen à six\u00a0mois.' },
      en: { line: 'How results were spread at one\u00a0year.', who: '6,477\u00a0adults weighed at one\u00a0year, United\u00a0States.', use: 'Average, spread and proportions used to build the 100\u00a0simulated results at one\u00a0year. A chart in the study was also used to estimate the average level at six\u00a0months.' } },
    { article: 'Real-world, digital-first delivery of GLP-1 receptor agonist therapy in women.',
      by: 'Deanfield et\u00a0al.', journal: 'Nature Medicine', year: 2026, reference: 'Deanfield J, et al. Nature Medicine, 2026;32:4319‑4329.', doi: '10.1038/s41591-026-04687-x',
      fr: { line: 'Évolution du poids pendant les six premiers\u00a0mois.', who: '8\u00a0127\u00a0femmes, Royaume‑Uni.', use: 'Rythme de la perte de poids pendant les six premiers mois.' },
      en: { line: 'How weight changed during the first six\u00a0months.', who: '8,127\u00a0women, United\u00a0Kingdom.', use: 'Pace of weight loss during the first six months.' } },
    { article: '12-month weight-loss trajectories and predictors of response to tirzepatide under individualized dosing: A multicenter real-world study.',
      by: 'Angelopoulos et\u00a0al.', journal: 'Obesity Pillars', year: 2026, reference: 'Angelopoulos N, et al. Obesity Pillars, 2026;20:100344.', doi: '10.1016/j.obpill.2026.100344',
      fr: { line: 'Diversité des évolutions entre six et douze\u00a0mois.', who: '249\u00a0adultes, Grèce.', use: 'Évolution entre six mois et un an\u00a0: le poids peut encore baisser, se stabiliser ou remonter, et les six premiers mois ne permettent guère de le prévoir.' },
      en: { line: 'How differently weight changed between six and twelve\u00a0months.', who: '249\u00a0adults, Greece.', use: 'Change between six months and one year: weight may keep falling, level off or go back up, and the first six months say little about which.' } },
    { article: 'Weight trajectories after last tirzepatide or semaglutide prescription across a federated health network.',
      by: 'Murugadoss et\u00a0al.', journal: 'Biology Methods and Protocols', year: 2026, reference: 'Murugadoss K, et al. Biology Methods and Protocols, 2026;11(1):bpag020.', doi: '10.1093/biomethods/bpag020',
      fr: { line: 'Évolution après la dernière\u00a0prescription.', who: '4\u00a0182\u00a0personnes suivies six mois après leur dernière ordonnance, ce qui ne veut pas toujours dire un arrêt du traitement.', use: 'Allure d’une reprise de poids. Dans cette étude, environ deux personnes sur trois n’avaient pas repris de poids pendant ces six mois.' },
      en: { line: 'How weight changed after the last\u00a0prescription.', who: '4,182\u00a0people followed for six months after their last prescription, which does not always mean that treatment stopped.', use: 'Shape of a weight regain. In this study, about two people in three had not regained weight during these six months.' } },
    { article: 'Weight-loss dynamics with tirzepatide versus semaglutide.',
      by: 'Venkatakrishnan et\u00a0al.', journal: 'PNAS Nexus', year: 2026, reference: 'Venkatakrishnan AJ, et al. PNAS Nexus, 2026;5(6):pgag171.', doi: '10.1093/pnasnexus/pgag171',
      fr: { line: 'Variabilité des réponses\u00a0pondérales.', who: '20\u00a0678\u00a0personnes, dossiers médicaux, États‑Unis.', use: 'Diversité des résultats et de la vitesse de perte de poids. Ses proportions n’ont pas été reprises.' },
      en: { line: 'How much weight responses\u00a0vary.', who: '20,678\u00a0people, health records, United\u00a0States.', use: 'Variety of results and of the pace of weight loss. Its proportions were not used.' } },
    { article: 'Tirzepatide Once Weekly for the Treatment of Obesity.',
      by: 'Jastreboff et\u00a0al.', journal: 'New England Journal of Medicine', year: 2022, reference: 'Jastreboff AM, et al. New England Journal of Medicine, 2022;387:205‑216.', doi: '10.1056/NEJMoa2206038',
      fr: { line: 'Dynamique pondérale dans un essai\u00a0randomisé.', who: '2\u00a0539\u00a0participants, essai randomisé.', use: 'Documentation scientifique des formes illustratives\u00a0: une perte de poids qui ralentit avec le temps. Il n’a pas servi à fixer les résultats à un an, et il ne valide pas les parcours simulés.' },
      en: { line: 'How weight changed in a randomised\u00a0trial.', who: '2,539\u00a0participants, randomised trial.', use: 'Scientific documentation for the illustrative shapes: weight loss that slows over time. It was not used to set the one-year results, and it does not validate the simulated journeys.' } },
  ];
  // General knowledge, which is not a result of the reference study: one or more publications for each subject of the page `why`
  const general = [
    [{ fr: 'Un traitement identique', en: 'The same treatment' }, [
      { article: 'Tirzepatide Once Weekly for the Treatment of Obesity.', reference: 'Jastreboff AM, et al. New England Journal of Medicine, 2022;387:205‑216.', doi: '10.1056/NEJMoa2206038',
        fr: 'Essai randomisé financé par un fabricant de médicaments. Parmi les personnes qui devaient recevoir la même dose, la plus élevée, environ 57\u00a0% ont perdu au moins 20\u00a0% de leur poids en 72\u00a0semaines, alors qu’environ 9\u00a0% en ont perdu moins de 5\u00a0%. Dans l’étude principale, au contraire, les médicaments et les doses\u00a0variaient.',
        en: 'Randomised trial funded by a drug company. Among people assigned to the same dose, the highest, about 57% lost at least 20% of their weight in 72\u00a0weeks, while about 9% lost less than 5%. In the main study, by contrast, medications and doses\u00a0varied.' }]],
    [{ fr: 'Notre biologie', en: 'Our biology' }, [
      { article: 'Genetic predictors of GLP1 receptor agonist weight loss and side effects.', reference: 'Su QJ, et al. Nature, 2026;653:770‑775.', doi: '10.1038/s41586-026-10330-z',
        fr: 'Auprès de 27\u00a0885\u00a0personnes, la perte de poids et les effets indésirables variaient beaucoup d’une personne à l’autre avec des médicaments pour perdre du poids. Une variation génétique était associée à une perte un peu plus grande (environ 0,8\u00a0kg par copie). Les poids étaient déclarés par les personnes elles‑mêmes, clientes de la société de tests génétiques qui a mené l’étude, et les gènes n’expliquaient qu’une petite part des\u00a0différences.',
        en: 'Among 27,885\u00a0people, weight loss and side effects varied widely from one person to another with weight‑loss medications. One genetic variation was linked to slightly greater weight loss (about 0.8\u00a0kg per copy). People reported their own weights and were customers of the genetic testing company that ran the study, and genes explained only a small part of the\u00a0differences.' },
      { article: 'Selection of Antiobesity Medications Based on Phenotypes Enhances Weight Loss: A Pragmatic Trial in an Obesity Clinic.', reference: 'Acosta A, et al. Obesity, 2021;29:662‑671.', doi: '10.1002/oby.23120',
        fr: 'Chez 450\u00a0personnes avec obésité, la quantité mangée avant d’être rassasié et la vitesse à laquelle l’estomac se vide variaient d’une personne à l’autre. Les auteurs rappellent que la réponse aux médicaments varie aussi. Plusieurs d’entre eux déclarent des intérêts financiers liés à ces travaux.',
        en: 'Among 450\u00a0people with obesity, the amount eaten before feeling full and how quickly the stomach emptied varied from one person to another. The authors note that responses to medication vary too. Several of them declare financial interests linked to this work.' },
      { article: 'Maintenance of Lost Weight and Long-Term Management of Obesity.', reference: 'Hall KD, Kahan S. Medical Clinics of North America, 2018;102:183‑197.', doi: '10.1016/j.mcna.2017.08.012',
        fr: 'Synthèse\u00a0: pendant une perte de poids, le corps dépense moins et l’appétit augmente. Avec une même alimentation, les résultats varient beaucoup d’une personne à l’autre.',
        en: 'Review: during weight loss, the body uses less energy and appetite increases. With the same diet, results vary widely from one person to another.' }]],
    [{ fr: 'Notre santé', en: 'Our health' }, [
      { article: '12-month weight-loss trajectories and predictors of response to tirzepatide under individualized dosing: A multicenter real-world study.', reference: 'Angelopoulos N, et al. Obesity Pillars, 2026;20:100344.', doi: '10.1016/j.obpill.2026.100344',
        fr: 'Dans cette étude, les personnes avec un diabète de type\u00a02 (34\u00a0sur\u00a0249, un petit nombre) atteignaient moins souvent une forte perte de poids (au moins 20\u00a0%) à un\u00a0an. L’étude principale, elle, ne comptait pas de personnes avec ce\u00a0diabète.',
        en: 'In this study, people with type\u00a02 diabetes (34\u00a0of\u00a0249, a small number) less often reached a large weight loss (at least 20%) at one\u00a0year. The main study did not include people with this\u00a0condition.' },
      { article: 'Drugs Commonly Associated With Weight Change: A Systematic Review and Meta-analysis.', reference: 'Domecq JP, et al. Journal of Clinical Endocrinology & Metabolism, 2015;100:363‑370.', doi: '10.1210/jc.2014-3421',
        fr: 'Synthèse de 257\u00a0essais\u00a0: certains médicaments courants étaient associés à une prise de poids, d’autres à une perte. Pour beaucoup d’autres, aucun effet n’était établi.',
        en: 'Review of 257\u00a0trials: some common medications were associated with weight gain, others with weight loss. For many others, no effect was established.' }]],
    [{ fr: 'Notre vie quotidienne', en: 'Our daily lives' }, [
      { article: 'Aerobic Exercise and Weight Loss in Adults: A Systematic Review and Dose-Response Meta-Analysis.', reference: 'Jayedi A, et al. JAMA Network Open, 2024;7(12):e2452185.', doi: '10.1001/jamanetworkopen.2024.52185',
        fr: 'Synthèse de 116\u00a0essais\u00a0: l’activité physique d’endurance, comme la marche ou la course, était associée à une perte de poids modeste. Ces essais ne portaient pas sur les médicaments pour perdre du\u00a0poids.',
        en: 'Review of 116\u00a0trials: aerobic exercise, such as walking or running, was associated with modest weight loss. These trials were not about weight\u2011loss\u00a0medication.' },
      { article: 'Sleep Deprivation: Effects on Weight Loss and Weight Loss Maintenance.', reference: 'Papatriantafyllou E, et al. Nutrients, 2022;14:1549.', doi: '10.3390/nu14081549',
        fr: 'Synthèse\u00a0: un sommeil trop court ou de mauvaise qualité est associé à un apport en calories plus élevé et pourrait rendre la perte de poids plus difficile. Les études ne vont pas toutes dans le même sens.',
        en: 'Review: short or poor sleep is associated with a higher calorie intake and may make weight loss harder. Not all studies agree.' },
      { article: 'Social and Structural Determinants of Health and Social Injustices Contributing to Obesity Disparities.', reference: 'Williams MS, et al. Current Obesity Reports, 2024;13:617‑625.', doi: '10.1007/s13679-024-00578-9',
        fr: 'Synthèse américaine\u00a0: le revenu, le quartier, l’accès à une alimentation saine et aux soins sont liés au risque d’obésité et peuvent influencer les résultats de sa prise en charge.',
        en: 'US review: income, neighbourhood and access to healthy food and to care are linked to the risk of obesity and can influence the results of its treatment.' },
      { article: 'Joint international consensus statement for ending stigma of obesity.', reference: 'Rubino F, et al. Nature Medicine, 2020;26:485‑497.', doi: '10.1038/s41591-020-0803-x',
        fr: 'Consensus international\u00a0: le poids n’est pas entièrement sous le contrôle de la volonté. La génétique, la biologie et l’environnement y contribuent.',
        en: 'International consensus: weight is not entirely under a person’s control. Genetics, biology and the environment all contribute.' }]],
  ];
  // The same for the page `mean`: judging a treatment on more than weight
  const outcomes = { article: 'Obesity in adults: a clinical practice guideline.', reference: 'Wharton S, et al. CMAJ, 2020;192(31):E875‑E891.', doi: '10.1503/cmaj.191707',
    fr: 'Recommandations canadiennes\u00a0: la prise en charge de l’obésité devrait viser une meilleure santé et un meilleur bien‑être, et pas seulement la perte de poids. Plusieurs auteurs déclarent des liens financiers avec des fabricants de\u00a0médicaments.',
    en: 'Canadian guideline: obesity care should aim for better health and well‑being, not just weight loss. Several authors declare financial ties with drug\u00a0companies.' };
  const outcomesText = {
    fr: ['Source de l’information générale', '«\u00a0L’efficacité d’un traitement ne s’évalue pas uniquement sur la perte de poids\u00a0» ne vient pas de l’étude, mais de connaissances\u00a0générales.'],
    en: ['Source for the general information', '“A treatment’s effectiveness cannot be assessed from weight loss alone” does not come from the study, but from general\u00a0knowledge.'],
  };
  const generalText = {
    fr: ['Sources des explications générales', 'Ces publications ne portent pas sur les mêmes personnes que l’étude. Elles aident à comprendre pourquoi les résultats peuvent varier, sans expliquer ceux d’une personne en\u00a0particulier.'],
    en: ['Sources for the general explanations', 'These publications are not about the same people as the study. They help explain why results may vary, not the results of any one\u00a0person.'],
  };
  // The figures of the reference study by treatment status, for the method and for the page about them
  const figures = {
    fr: 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Variation moyenne à 12\u00a0mois −8,7\u00a0%, écart-type 9,6\u00a0%. Selon l’arrêt du traitement, la perte moyenne était de 3,6\u00a0% (écart-type 8,1) après un arrêt dans les 3\u00a0premiers mois, de 6,8\u00a0% (9,1) après un arrêt entre 3 et 12\u00a0mois et de 11,9\u00a0% (9,2) sans arrêt. Étude observationnelle : elle ne permet pas de dire que l’arrêt cause ces écarts.',
    en: 'Gasoyan H, et al. Obesity, 2025;33:1657-1667. Mean change at 12\u00a0months −8.7%, SD 9.6%. By treatment status, mean loss was 3.6% (SD 8.1) when treatment stopped within 3\u00a0months, 6.8% (9.1) when it stopped between 3 and 12\u00a0months and 11.9% (9.2) when it did not stop. Observational study: it cannot show that stopping causes these differences.',
  };
  const sources = {
    fr: { title: 'Les fondements scientifiques des simulations', intro: 'Six publications scientifiques\u00a0: cinq études observationnelles et un essai randomisé.',
      levels: ['Source des résultats à un\u00a0an', 'Sources informant les formes des\u00a0parcours', 'Références complémentaires'],
      note: 'Ces études portent sur des groupes différents. Les lignes restent des simulations, et une partie des écarts entre elles avant un an est une hypothèse. Aucune ligne ne représente un arrêt du traitement.' },
    en: { title: 'The scientific basis of the simulations', intro: 'Six scientific publications: five observational studies and one randomised trial.',
      levels: ['Source of the one-year\u00a0results', 'Sources that inform the shape of the\u00a0journeys', 'Additional references'],
      note: 'These studies looked at different groups. The lines remain simulations, and part of the spread between them before one year is an assumption. No line represents stopping treatment.' },
  };
  const link = doi => `<a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi:${doi}</a>`;
  const cited = ({ article, reference, doi, ...texts }, lang) => {
    const words = texts[lang].use ? `${texts[lang].who} ${texts[lang].use}` : texts[lang];
    return `<li><cite lang="en">${escapeHTML(article)}</cite><span>${escapeHTML(reference)} ${link(doi)}</span><span>${escapeHTML(words)}</span></li>`;
  };
  // "About and method": the sections of a version, then the studies
  function about(sections, lang) {
    const { title, intro, levels, note } = sources[lang];
    return sections.map(([h, p]) => `<h3>${escapeHTML(h)}</h3>${p.split('\n').map(line => `<p>${escapeHTML(line).replace(/^(Observé|Simulé|Illustratif|Observed|Simulated|Illustrative)/, '<strong>$1</strong>')}</p>`).join('')}`).join('')
      + `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(intro)}</p>`
      + [[0, 1], [1, 4], [4, 6]].map(([from, to], i) => `<h4>${escapeHTML(levels[i])}</h4><ol class="studies" start="${from + 1}">${studies.slice(from, to).map(study => cited(study, lang)).join('')}</ol>`).join('')
      + `<p>${escapeHTML(note)}</p>`;
  }
  // What the sheet says first, for the screen it is opened from: a few lines, without leaving the path. The whole method waits below,
  // in a closed panel: the science stays at hand, in the background
  const contexts = {
    fr: {
      welcome: ['À propos de Trajectify', ['Trajectify est un projet indépendant d’éducation en santé, gratuit et non commercial, fondé sur des données publiées.', 'Il ne prédit aucun résultat individuel et ne donne aucun conseil médical.']],
      draw: ['À propos de votre dessin', ['Il n’y a ni bonne ni mauvaise réponse\u00a0: tracez ce que vous imaginez.', 'La personne est fictive et pèse 100\u00a0kg au départ. Ainsi, 1\u00a0kg correspond à 1\u00a0% de son poids.', 'Votre propre poids ne vous est jamais demandé.', 'Votre dessin reste sur votre appareil.']],
      number: ['À propos de votre chiffre', ['Il n’y a ni bonne ni mauvaise réponse\u00a0: indiquez ce que vous imaginez.', 'La personne est fictive et pèse 100\u00a0kg au départ. Ainsi, 1\u00a0kg correspond à 1\u00a0% de son poids.', 'Votre propre poids ne vous est jamais demandé.', 'Votre chiffre reste sur votre appareil.']],
      average: ['À propos de l’étude', ['Étude américaine en vie réelle auprès de 6\u00a0477\u00a0adultes avec obésité, ou surpoids et problème de santé associé, sans diabète de type\u00a02.', 'Sur 7\u00a0881\u00a0personnes ayant commencé un médicament pour perdre du poids, ce sont les 6\u00a0477 dont le poids a été mesuré à un an. Environ la moitié avaient arrêté leur médicament\u00a0: leurs résultats comptent aussi dans la moyenne.', 'Parmi les 7\u00a0881\u00a0personnes du départ, environ quatre sur cinq recevaient une dose d’entretien classée comme faible dans l’étude. Selon les auteurs, les doses utilisées et les arrêts de traitement pourraient contribuer à expliquer les pertes de poids moyennes inférieures à celles observées dans les grands essais cliniques.', 'L’étude porte sur deux médicaments, le sémaglutide et le tirzépatide\u00a0: cette moyenne ne vaut pas pour tous les traitements de l’obésité.', 'Étude d’observation dans un seul réseau de soins, en Ohio et en Floride\u00a0: les résultats peuvent être différents ailleurs, et elle ne dit pas pourquoi une personne a perdu plus ou moins de poids.', 'En kilos, une perte de 8,7\u00a0% ferait passer une personne de 100\u00a0kg à 91,3\u00a0kg. C’est un exemple fictif, pas une prédiction.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['À propos de ces courbes', ['Observé\u00a0: la moyenne à un an.', 'Simulé, à partir des chiffres de l’étude\u00a0: le résultat à un an de chaque courbe.', 'Illustratif\u00a0: la forme des courbes avant un an.', 'Les six premières courbes ont été choisies parmi les 100 pour montrer des parcours différents. L’une d’elles finit près de la moyenne, comme certaines personnes\u00a0: ce n’est pas le trajet de la moyenne. Les six courbes n’indiquent pas la fréquence des résultats et ne correspondent pas à des types de patients.']],
      example: ['À propos de cet exemple', ['Ces deux personnes sont imaginaires\u00a0: leurs résultats montrent ce qu’est une moyenne, ils ne viennent pas de l’étude.', 'Dans l’étude, la perte de poids moyenne était de 8,7\u00a0%.']],
      people: ['À propos de ces résultats', ['Les proportions viennent d’une étude auprès de 6\u00a0477\u00a0adultes, pesés environ un an après le début du traitement, poursuivi ou arrêté. Elles sont arrondies pour représenter 100\u00a0personnes.', `Moins de 5\u00a0% de perte, poids stable ou prise de poids\u00a0: ${a}. De 5 à 10\u00a0%\u00a0: ${b}. De 10 à 15\u00a0%\u00a0: ${c}. De 15 à 20\u00a0%\u00a0: ${d}. 20\u00a0% et plus\u00a0: ${e}.`, 'Dans chaque intervalle intermédiaire, la borne supérieure n’est pas comprise\u00a0: une perte de 10\u00a0% compte dans 10–15\u00a0%, pas dans 5–10\u00a0%.', 'Aucun de ces niveaux n’est un objectif à atteindre. Ces chiffres ne prédisent pas le résultat d’une personne et ne disent pas pourquoi les résultats diffèrent.', 'Gasoyan et\u00a0al., Obesity, 2025, tableau\u00a0S3.']],
    },
    en: {
      welcome: ['About Trajectify', ['Trajectify is an independent health education project, free and non-commercial, based on published data.', 'It does not predict individual results and gives no medical advice.']],
      draw: ['About your drawing', ['There is no right or wrong answer: draw what you imagine.', 'The person is fictional and weighs 100\u00a0kg at the start. So 1\u00a0kg is 1% of their weight.', 'You are never asked for your own weight.', 'Your drawing stays on your device.']],
      number: ['About your number', ['There is no right or wrong answer: give the number you imagine.', 'The person is fictional and weighs 100\u00a0kg at the start. So 1\u00a0kg is 1% of their weight.', 'You are never asked for your own weight.', 'Your number stays on your device.']],
      average: ['About the study', ['A US real-world study of 6,477\u00a0adults with obesity, or overweight and a related health condition, without type\u00a02 diabetes.', 'Of 7,881\u00a0people who started weight-loss medication, these are the 6,477 whose weight was measured at one year. About half had stopped their medication: their results count in the average too.', 'Of the 7,881\u00a0people at the start, about four in five received a maintenance dose classed as low in the study. According to the authors, the doses used and people stopping treatment could help to explain why average weight loss was lower than in the large clinical trials.', 'The study covers two medications, semaglutide and tirzepatide: this average does not apply to every obesity treatment.', 'An observational study in one health system, in Ohio and Florida: results may differ elsewhere, and it does not say why a person lost more or less weight.', 'In kilos, a loss of 8.7% would take a person from 100\u00a0kg to 91.3\u00a0kg. This is a fictional example, not a prediction.', 'Gasoyan et\u00a0al., Obesity, 2025.']],
      paths: ['About these curves', ['Observed: the average at one year.', 'Simulated, from the study’s figures: the one-year result of each curve.', 'Illustrative: the shape of the curves before one year.', 'The first six curves were chosen from the 100 to show different journeys. One of them ends close to the average, as some people do: it is not the path of the average. The six curves do not show how common each result is and do not stand for types of patients.']],
      example: ['About this example', ['These two people are imaginary: their results show what an average is, they do not come from the study.', 'In the study, the average weight loss was 8.7%.']],
      people: ['About these results', ['The proportions come from a study of 6,477\u00a0adults, weighed about one year after starting treatment, whether they continued or stopped. They are rounded to represent 100\u00a0people.', `Under 5% loss, stable weight or weight gain: ${a}. 5 to 10%: ${b}. 10 to 15%: ${c}. 15 to 20%: ${d}. 20% or more: ${e}.`, 'In each range in between, the upper limit is not included: a loss of 10% counts in 10–15%, not in 5–10%.', 'None of these levels is a target. These figures do not predict anyone’s result and do not say why results differ.', 'Gasoyan et\u00a0al., Obesity, 2025, Table\u00a0S3.']],
    },
  };
  // The optional subjects: what their pages leave out is one press away
  const more = {
    fr: {
      mean: ['À propos de l’étude et sources', [...contexts.fr.average[1], 'La moyenne ne signifie pas que chaque personne a perdu 8,7\u00a0% de son poids, ni que la plupart ont obtenu ce\u00a0résultat.']],
      status: ['À propos de ces résultats', ['Ces pourcentages sont des pertes de poids moyennes dans chaque groupe, un an après le début du traitement. Ce ne sont pas des proportions de\u00a0personnes.', 'Un traitement est compté comme arrêté après plus de 90\u00a0jours sans médicament. Sinon, il est compté comme poursuivi, même avec une interruption plus courte ou un changement de\u00a0médicament.',
        'Les résultats variaient aussi beaucoup au sein de chaque\u00a0groupe.', 'Les personnes peuvent arrêter un traitement pour de nombreuses raisons\u00a0: effets indésirables, coût, accès au médicament ou réponse au traitement. Ces facteurs peuvent aussi contribuer à expliquer les différences observées entre les\u00a0groupes.', 'Ces résultats décrivent les variations de poids observées pendant la première année suivant le début du traitement. Ils ne permettent pas de prédire l’évolution du poids d’une personne après un arrêt, ni de connaître son évolution au-delà de cette première\u00a0année.', figures.fr]],
      why: ['Qu’a réellement observé l’étude\u00a0?', [...study.fr[3][1].split('\n'), 'L’étude ne permet pas de savoir pourquoi une personne a perdu plus ou moins de poids qu’une\u00a0autre.']],
    },
    en: {
      mean: ['About the study and sources', [...contexts.en.average[1], 'The average does not mean that each person lost 8.7% of their weight, or that most people had this\u00a0result.']],
      status: ['About these results', ['These percentages are the average weight loss in each group, one year after starting treatment. They are not shares of\u00a0people.', 'Treatment is counted as stopped after more than 90\u00a0days without medication. Otherwise it is counted as continued, even with a shorter break or a change of\u00a0medication.',
        'Results also varied widely within each\u00a0group.', 'People may stop treatment for many different reasons, including side effects, cost, access to medication or their response to treatment. These factors may also help explain the differences observed between\u00a0groups.', 'These results describe the weight changes observed during the first year after starting treatment. They cannot predict how a person’s weight would change after stopping, or say how it changed beyond that first\u00a0year.', figures.en]],
      why: ['What did the study actually\u00a0observe?', [...study.en[3][1].split('\n'), 'The study cannot tell us why one person lost more or less weight than\u00a0another.']],
    },
  };
  for (const lang of ['fr', 'en']) Object.assign(contexts[lang], more[lang]);
  const source = document.getElementById('source'), method = document.getElementById('source-method');
  let context = 'method';
  // `name`: a screen, or 'method' for the whole text, already open
  function writeAbout() {
    const lang = language(), [title, lines] = contexts[lang][context] || [lang === 'fr' ? 'À propos et méthode' : 'About and method', []];
    document.getElementById('source-title').textContent = title;
    document.getElementById('source-context').innerHTML = lines.map(line => `<p>${escapeHTML(line)}</p>`).join('')
      + (context === 'why' ? `<p>${escapeHTML(studies[0].reference)} ${link(studies[0].doi)}</p><h3>${escapeHTML(generalText[lang][0])}</h3><p>${escapeHTML(generalText[lang][1])}</p>`
        + general.map(([subject, works]) => `<h4>${escapeHTML(subject[lang])}</h4><ul class="studies">${works.map(work => cited(work, lang)).join('')}</ul>`).join('') : '')
      + (context === 'mean' ? `<h3>${escapeHTML(outcomesText[lang][0])}</h3><p>${escapeHTML(outcomesText[lang][1])}</p><ul class="studies">${cited(outcomes, lang)}</ul>` : '');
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

  // The charts show a fictional person of 100 kg, so that one percent is one kilo: the data stay in percent
  const kilos = v => `${(100 + v).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 })}\u00a0kg`;

  // ---------------------------------------------------------------- Chart geometry, sized to the screen

  // Plot inside an element (CSS pixels). The plot is never taller than 1.7 × its width, and stays close to the text above it.
  function geometry(svg) {
    const r = svg.getBoundingClientRect();
    const w = r.width, h = r.height;
    const m = { l: w < 310 ? 44 : w < 480 ? 48 : 54, r: 8, t: 6, b: 28 };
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

  // Axes: a few light lines, in kilos for a person of 100 kg. Returns the layers to draw in
  const language = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
  const AXIS = {
    fr: { months: ['Départ', '6\u00a0mois', '1\u00a0an'] },
    en: { months: ['Start', '6\u00a0months', '1\u00a0year'] },
  };
  function axes(svg, g) {
    const names = AXIS[language()];
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
    const L = {};
    for (const name of ['grid', 'user', 'end', 'top']) L[name] = el('g', {}, svg);
    L.grid.setAttribute('class', 'grid');
    const write = (x, y, anchor, words, cls = 'axis-text') => { el('text', { x, y, 'text-anchor': anchor, class: cls }, L.grid).textContent = words; };
    const low = g.Y(0) - g.Y(10) < 18;   // a phone held sideways: every other line is named, so that the words stay apart
    for (const v of [10, 0, -10, -20, -30, -40]) {
      const y = g.Y(v);
      el('line', { x1: g.x0, x2: g.x1, y1: y, y2: y, class: v === 0 ? 'zero' : 'gridline' }, L.grid);
      if (low && v % 20) continue;
      write(g.x0 - 15, y + 5, 'end', 100 + v, v ? 'axis-text' : 'axis-text from-here');   // clear of the ring around the first point
    }
    write(g.x0 - 15, g.Y(10) - (low ? -5 : 14), 'end', 'kg');   // the unit, once, above the numbers
    [0, 6, 12].forEach((mo, i) => {
      if (mo === 6 && g.x1 - g.x0 < 170) return;   // no room between the two others
      write(g.X(mo), g.y1 + 21, ['start', 'middle', 'end'][i], names.months[i]);
    });
    return L;
  }

  // ---------------------------------------------------------------- Small shared pieces

  // Language: FR / EN
  const LANGS = ['fr', 'en'];
  const STORAGE_KEY = 'trajectify-lang';
  function detectLanguage() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) { saveLanguage(fromUrl); return fromUrl; }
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

  // The test link (?test): the same site; only the first line of the text that the reader may share tells the two apart. Nothing more is recorded or sent.
  // It follows the reader to the other version, and the legal pages open beside it
  const testing = new URLSearchParams(location.search).has('test');
  if (testing) document.querySelectorAll('.brand, .other-way').forEach(link => {
    const to = new URL(link.href);
    to.searchParams.set('test', '');
    link.href = to.href;
  });

  // A picture, not a chart: five journeys that part from one point, without a scale, a category or an end point. One goes up, one stays level.
  // One blue; the opacities vary a little, in no order: a darker line for a larger loss would read as a better result
  const CURVES = `<svg class="curves" viewBox="0 0 320 152" aria-hidden="true">${
    [['C108 45 208 42 312 8', .9], ['C110 46 200 33 312 42', .65], ['C92 56 200 93 312 81', .8], ['C84 66 188 115 312 113', 1], ['C92 88 190 146 312 147', .7]]
      .map(([way, shade]) => `<path d="M8 42${way}" stroke-opacity="${shade}"/>`).join('')}<circle cx="8" cy="42" r="4.5"/></svg>`;

  // The two legal pages, on the first screen, on the last one and behind "i" everywhere. They open beside the test: the drawing and the answers stay here
  const LEGAL = {
    fr: [['mentions-legales.html', 'Mentions légales'], ['confidentialite.html', 'Confidentialité']],
    en: [['legal-notice.html', 'Legal notice'], ['privacy.html', 'Privacy']],
  };
  const legal = (lang, pages = LEGAL[lang]) => pages.map(([page, name]) => `<a href="${page}${testing ? '?test' : ''}" target="_blank" rel="noopener">${name}</a>`).join(' · ');
  const privacy = lang => legal(lang, LEGAL[lang].slice(1));

  const scene = {
    CURVES, legal, privacy,
    own: null, chartData, study, studies, sources, figures, contexts, about, writeAbout, openAbout, reducedMotion, escapeHTML, loss, kilos, geometry, smooth, el, axes, sheet,
    screens, visit, back, rewind, begin, testing, screen: () => screenName, detectLanguage, saveLanguage,
  };
  return scene;
})();
