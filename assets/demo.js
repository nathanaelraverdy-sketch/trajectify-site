// Hero demo: the Trajectify screens rebuilt in HTML/CSS/SVG from the native captures
// (iPhone 16 Pro, 402 × 874 pt, video/hero-beta/captures/{clair,parcours}) and the SwiftUI source.
// Layout is in points; the whole app is scaled to the phone screen. Everything on screen is a
// function of the time t on a 42 s loop, so the page can play, seek, pause and show the
// finished state of any step. Moving parts only change transform and opacity; the cloud of
// simulated points is drawn on a canvas.
(function () {
  const W = 402, H = 874;
  const STARTS = [0, 8, 16, 28, 35];
  // Finished state of each step: shown when paused, on a step click, and with reduced motion.
  // Each one lies inside the callout window of its step (see CUES), after the callout's detail.
  const FINALS = [5.4, 13.2, 27.2, 34.2, 41.2];
  const DURATION = 42;
  // Moments of the actions that the callouts comment on. The animation below and the callouts
  // (CUES) read the same constants, so they cannot drift apart.
  const DOSE_AT = 4.7;     // the dose field shows 2.4 mg
  const TYPED_AT = 11.2;   // the last key of 91.8 is pressed
  const WEIGHT_CLOSE = 13.55; // the weight sheet begins to slide away
  const CLOUD_AT = 16.25;  // the first simulated point leaves the origin
  const RANGE_AT = 19.05;  // the P10–P90 band starts to be drawn
  const STUDY_AT = 30.05;  // the study sheet slides in
  const PDF_AT = 37.7;     // the PDF preview comes up

  // ---- Texts (FR as captured; EN from the app's own English strings). No brand names.
  const TEXT = {
    fr: {
      cancel: 'Annuler', newTreatment: 'Nouveau traitement', yourTreatment: 'Votre traitement GLP-1',
      yourTreatmentSub: 'Situez votre variation de poids mesurée par rapport aux résultats d\'essais cliniques publiés.',
      treatment: 'Traitement', selectMedication: 'Sélectionnez votre médicament', medication: 'Sémaglutide',
      otherMedication: 'Tirzépatide', tapToChange: 'Appuyez pour modifier', yourDose: 'Votre dose', weekly: 'Injection hebdomadaire',
      doses: ['0,25 mg', '0,5 mg', '1 mg', '1,7 mg', '2 mg', '2,4 mg', '7,2 mg'], doseTitle: 'Dose',
      info: 'Informations sur le traitement', diabetes: 'Diabète de type 2',
      diabetesHelp: 'Obligatoire. Choisissez « Je ne sais pas » si vous n\'êtes pas certain(e).',
      yes: 'Oui', no: 'Non', dontKnow: 'Je ne sais pas', bariatric: 'Chirurgie bariatrique antérieure',
      bariatricHelp: 'Une chirurgie bariatrique antérieure peut influer sur l\'évolution du poids sous traitement GLP-1.',
      timeline: 'Chronologie du traitement', whenStarted: 'Quand avez-vous commencé ce traitement ?', startDate: 'Date de début',
      startDateValue: '25 août 2026', weeksOn: '≈ 16 semaines de traitement', measures: 'Mesures',
      startWeight: 'Poids initial (avant le début du traitement)', currentWeight: 'Poids actuel',
      currentPlaceholder: 'Identique au poids initial si vous venez de commencer', height: 'Taille', startTracking: 'Commencer le suivi',
      week16: 'Sémaglutide · semaine 16', zero: '0,0 %', change: '-8,2 %', sinceStart: 'depuis le début du traitement',
      unavailable: 'Référence indisponible',
      unavailableText: 'Données encore insuffisantes : une position peut être affichée après 1 semaine de traitement, avec un poids de départ et une mesure récente. Vos mesures restent affichées.',
      doctor: 'Pour toute question sur votre traitement, parlez-en à votre médecin.', addMyWeight: 'Ajouter mon poids',
      whyNoComparison: 'Pourquoi n\'y a-t-il pas de comparaison ?', planned: 'Mesure prévue', today: 'Aujourd\'hui',
      range: 'Plage de référence', lessLoss: 'Moins de perte', moreLoss: 'Plus de perte',
      within: 'Votre variation de poids se situe dans la plage de référence.',
      withinText: 'Cette plage est calculée par Trajectify à partir des résultats publiés de l\'étude de référence.',
      seeChart: 'Voir le graphique', how: 'Comment cette comparaison est-elle calculée ?', next: 'Prochaine mesure', nextDate: '22 déc.',
      last: 'Dernière mesure : 91,8 kg ·\n15 déc.', home: 'Accueil', chart: 'Graphique', data: 'Données',
      addWeight: 'Ajouter un poids', weightCard: 'Poids', date: 'Date', dateValue: '15 déc. 2026', weight: 'Poids', example: 'ex. 90,5',
      typed: ['9', '91', '91,', '91,8'], startingWeight: 'Poids de départ : 100,0 kg', doseInfo: 'Informations sur la dose',
      currentDose: 'Dose actuelle', doseNote: 'Modifier cette dose met à jour la courbe de référence après l\'enregistrement.',
      currentTreatment: 'Traitement actuel', weeksTreatment: 'Semaines de traitement', weeks16: '16 sem.', add: 'Ajouter', done: 'Terminé',
      decimal: ',', trajectory: 'Votre trajectoire', weightAxis: 'Poids (kg)', months: ['M1', 'M3', 'M5'],
      badge: ['Perte dans la plage · STEP 1 ·', 'Sem. 16'],
      legendMean: 'Moyenne de l\'étude, ramenée à votre poids de départ', legendRange: 'Plage de référence (P10–P90)',
      legendYou: 'Votre trajectoire', legendEnd: 'Fin des données publiées de l\'étude', referenceStudy: 'Étude de référence', step1Comparison: 'Sémaglutide 2,4 mg versus placebo', step1Participants: '1 961 participants',
      chartNote: 'Ce graphique compare vos mesures de poids enregistrées aux résultats observés dans des études cliniques publiées sur les GLP-1.',
      about: 'À propos de l\'étude', trialSub: 'Semaglutide 2.4 mg · essai de 68\u00a0semaines', duration: 'Durée',
      durationValue: 'essai de 68\u00a0semaines', treatmentRow: 'Traitement', publication: 'Publication de référence',
      figure: 'Figure de l\'étude', transparency: 'Transparence scientifique', transparencySub: 'Découvrir comment votre comparaison est obtenue',
      allMeasures: 'Toutes les mesures', measuresCount: '2 mesures', currentWeightLabel: 'Poids actuel', weeksLabel: 'Semaines',
      weeksValue: '16 semaines de traitement', exportDoctor: 'Exporter pour votre médecin',
      exportDoctorSub: 'Créez un résumé de votre traitement à\u00a0partager.', history: 'Historique du poids',
      lastMeasure: 'Dernière mesure', treatmentStart: 'Début du traitement', startDay: '25 août 2026',
      exportTitle: 'Exporter les données', exportSub: 'Choisissez un format pour télécharger\nou partager vos données.',
      exports: [
        ['Résumé PDF', 'Résumé de l\'évolution de votre poids et de la comparaison avec l\'étude.'],
        ['Fichier CSV', 'Toutes les mesures de poids dans un tableur.'],
        ['Fichier JSON', 'Données brutes pour utilisateurs avancés.'],
        ['Dossiers de santé (FHIR)', 'Bundle FHIR R4 pour les dossiers de santé informatisés.'],
      ],
      lockNote: 'Vos données sont stockées localement sur votre appareil et ne sont jamais envoyées dans le cloud.',
      pdf: {
        title: 'Résumé du traitement',
        meta: 'Trajectify App 0.5.65 (1) · Moteur v2.2.0 · Paquet de référence v1.1.0 · Généré le 15 déc. 2026',
        sections: [
          ['Traitement', [['Médicament', 'Sémaglutide'], ['Dose', '2,4 mg'], ['Date de début', '25 août 2026'],
            ['Semaines de traitement', '16'], ['Profil clinique', 'Obesity without diabetes'],
            ['Statut du traitement', 'Traitement complet'], ['Taille', '170 cm']]],
          ['Évolution du poids', [['Poids initial', '100.0 kg'], ['Poids actuel', '91.8 kg'],
            ['Variation totale', '-8.2 kg (-8.2%)'], ['IMC (initial → actuel)', '34.6 → 31.8']]],
          ['Étude de référence', [['Étude', 'STEP 1 Trial'], ['Source', 'STEP 1 Trial — Figure S4'],
            ['Données', 'Moyenne (publiée), P10–P90 (dérivés)'],
            ['Plage de référence', 'P10–P90, dérivée par Trajectify des données publiées de l’essai'],
            ['Trajectoire moyenne', 'Données publiées de l’essai']]],
        ],
        history: 'Historique du poids', columns: ['Date', 'Poids', 'Variation', 'Position (P10–P90)', 'Notes'],
        rows: [['25 août 2026', '100.0 kg', '+0.0 kg', '—', 'Début du traitement'], ['15 déc. 2026', '91.8 kg', '-8.2 kg', 'Perte dans la plage', '—']],
        notes: [
          'Chaque position est lue avec la dose enregistrée avec la mesure ; pour les mesures enregistrées sans dose, la dose actuelle est utilisée.',
          'Ce rapport met en contexte la trajectoire observée du patient par rapport à la référence d\'essai clinique sélectionnée. Il est destiné à soutenir la réévaluation clinique. Trajectify ne sélectionne, ne recommande ni ne modifie le traitement. L\'interprétation clinique et toute décision de traitement relèvent du professionnel de santé.',
        ],
      },
    },
    en: {
      cancel: 'Cancel', newTreatment: 'New treatment', yourTreatment: 'Your GLP-1 treatment',
      yourTreatmentSub: 'Place your measured weight change in the context of published clinical trial results.',
      treatment: 'Treatment', selectMedication: 'Select your medication', medication: 'Semaglutide',
      otherMedication: 'Tirzepatide', tapToChange: 'Tap to change', yourDose: 'Your dose', weekly: 'Weekly injection',
      doses: ['0.25 mg', '0.5 mg', '1 mg', '1.7 mg', '2 mg', '2.4 mg', '7.2 mg'], doseTitle: 'Dose',
      info: 'Treatment information', diabetes: 'Type 2 diabetes',
      diabetesHelp: 'Required. Choose “I don\'t know” if you are unsure.',
      yes: 'Yes', no: 'No', dontKnow: 'I don\'t know', bariatric: 'Previous bariatric surgery',
      bariatricHelp: 'Previous bariatric surgery may influence weight change during GLP-1 treatment.',
      timeline: 'Treatment timeline', whenStarted: 'When did you start this treatment?', startDate: 'Start date',
      startDateValue: 'Aug 25, 2026', weeksOn: '≈ 16 weeks on treatment', measures: 'Measurements',
      startWeight: 'Starting weight (before starting treatment)', currentWeight: 'Current Weight',
      currentPlaceholder: 'Same as starting weight if you have just started', height: 'Height', startTracking: 'Start tracking',
      week16: 'Semaglutide · Week 16', zero: '0.0%', change: '-8.2%', sinceStart: 'since the start of treatment',
      unavailable: 'Reference unavailable',
      unavailableText: 'Not enough data yet: a position can be shown after 1 week of treatment, once a starting weight and a recent measurement are available. Your measurements are still shown.',
      doctor: 'For any question about your treatment, talk to your doctor.', addMyWeight: 'Add my weight',
      whyNoComparison: 'Why is there no comparison?', planned: 'Measurement planned', today: 'Today',
      range: 'Reference range', lessLoss: 'Less loss', moreLoss: 'More loss',
      within: 'Your weight change is within the reference range.',
      withinText: 'This range is calculated by Trajectify from the published results of the reference study.',
      seeChart: 'See the chart', how: 'How is this comparison made?', next: 'Next measurement', nextDate: 'Dec 22',
      last: 'Last measurement: 91.8 kg ·\nDec 15', home: 'Home', chart: 'Chart', data: 'Data',
      addWeight: 'Add Weight', weightCard: 'Weight', date: 'Date', dateValue: 'Dec 15, 2026', weight: 'Weight', example: 'e.g. 90.5',
      typed: ['9', '91', '91.', '91.8'], startingWeight: 'Starting weight: 100.0 kg', doseInfo: 'Dose information',
      currentDose: 'Current dose', doseNote: 'Changing this dose updates the reference curve after saving.',
      currentTreatment: 'Current treatment', weeksTreatment: 'Weeks on treatment', weeks16: '16 wk', add: 'Add', done: 'Done',
      decimal: '.', trajectory: 'Your trajectory', weightAxis: 'Weight (kg)', months: ['M1', 'M3', 'M5'],
      badge: ['Loss within range · STEP 1 ·', 'Wk 16'],
      legendMean: 'Study mean, scaled to your starting weight', legendRange: 'Reference range (P10–P90)',
      legendYou: 'Your trajectory', legendEnd: 'End of the published study data', referenceStudy: 'Reference study', step1Comparison: 'Semaglutide 2.4 mg versus placebo', step1Participants: '1,961 participants',
      chartNote: 'This chart compares your recorded weight measurements with the results observed in published GLP-1 clinical studies.',
      about: 'About the study', trialSub: 'Semaglutide 2.4 mg · 68-week trial', duration: 'Duration',
      durationValue: '68-week trial', treatmentRow: 'Treatment', publication: 'Key publication',
      figure: 'Study figure', transparency: 'Scientific transparency', transparencySub: 'See how your comparison is generated',
      allMeasures: 'All Measurements', measuresCount: '2 measurements', currentWeightLabel: 'Current weight', weeksLabel: 'Weeks',
      weeksValue: '16 weeks on treatment', exportDoctor: 'Export for your doctor',
      exportDoctorSub: 'Create a summary of your treatment to share.', history: 'Weight History',
      lastMeasure: 'Latest measurement', treatmentStart: 'Treatment start', startDay: 'Aug 25, 2026',
      exportTitle: 'Export data', exportSub: 'Choose a format to download\nor share your data.',
      exports: [
        ['PDF Summary', 'Summary of your weight change and the study comparison.'],
        ['CSV File', 'All weight measurements in a spreadsheet.'],
        ['JSON File', 'Raw data for advanced users.'],
        ['Health Records (FHIR)', 'FHIR R4 Bundle for electronic health record systems.'],
      ],
      lockNote: 'Your data is stored locally on your device and is never sent to the cloud.',
      pdf: {
        title: 'Treatment Summary',
        meta: 'Trajectify App 0.5.65 (1) · Engine v2.2.0 · Reference package v1.1.0 · Generated on Dec 15, 2026',
        sections: [
          ['Treatment', [['Medication', 'Semaglutide'], ['Dose', '2.4 mg'], ['Start date', 'Aug 25, 2026'],
            ['Weeks on treatment', '16'], ['Clinical profile', 'Obesity without diabetes'],
            ['Treatment status', 'Full treatment'], ['Height', '170 cm']]],
          ['Weight change', [['Baseline weight', '100.0 kg'], ['Current weight', '91.8 kg'],
            ['Total change', '-8.2 kg (-8.2%)'], ['BMI (baseline → current)', '34.6 → 31.8']]],
          ['Reference study', [['Study', 'STEP 1 Trial'], ['Source', 'STEP 1 Trial — Figure S4'],
            ['Data', 'Mean (published), P10–P90 (derived)'],
            ['Reference range', 'P10–P90, derived from published trial data by Trajectify'],
            ['Mean trajectory', 'Published trial data']]],
        ],
        history: 'Weight history', columns: ['Date', 'Weight', 'Change', 'Position (P10–P90)', 'Notes'],
        rows: [['Aug 25, 2026', '100.0 kg', '+0.0 kg', '—', 'Treatment start'], ['Dec 15, 2026', '91.8 kg', '-8.2 kg', 'Loss within range', '—']],
        notes: [
          'Each position is read with the dose recorded with that measurement; for measurements saved without a dose, the current dose is used.',
          'This report contextualizes the patient\'s observed trajectory relative to the selected clinical trial reference. It is intended to support clinical review. Trajectify does not select, recommend or modify treatment. Clinical interpretation and any treatment decision remain the responsibility of the healthcare professional.',
        ],
      },
    },
  };

  // ---- SF Symbols redrawn as SVG (filled glyphs use currentColor; cut-outs use the surface colour).
  const svg = (cls, box, body) => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${body}</svg>`;
  const I = {
    syringe: c => svg(c, '0 0 24 24', '<g transform="rotate(-45 12 12)" fill="currentColor"><rect x="7" y="8.6" width="9.6" height="6.8" rx="1.3"/><rect x="16" y="7.4" width="1.7" height="9.2" rx=".85"/><rect x="17.2" y="11" width="2.8" height="2" rx=".5"/><rect x="19.6" y="8.6" width="1.8" height="6.8" rx=".9"/><rect x="1.6" y="11.35" width="6" height="1.3" rx=".65"/></g><g transform="rotate(-45 12 12)" stroke="var(--cut)" stroke-width="1.1" stroke-linecap="round"><path d="M9.3 8.6v2.7M11.3 8.6v2.7M13.3 8.6v2.7"/></g>'),
    heartText: c => svg(c, '0 0 24 24', '<rect x="2.5" y="2.5" width="19" height="19" rx="4.6" fill="currentColor"/><path d="M7.9 11.3l-2.6-2.5a1.6 1.6 0 0 1 2.6-1.9 1.6 1.6 0 0 1 2.6 1.9z" fill="var(--cut)"/><path d="M6.4 14.6h11.2M6.4 17.8h7.4" stroke="var(--cut)" stroke-width="1.6" stroke-linecap="round"/>'),
    clock: c => svg(c, '0 0 24 24', '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 6.2V12H7.6" stroke="var(--cut)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),
    figure: c => svg(c, '0 0 24 24', '<circle cx="12" cy="3.6" r="2.3" fill="currentColor"/><path d="M8.6 7.6h6.8a1.4 1.4 0 0 1 1.4 1.4v5.3a1 1 0 0 1-2 0V10.4h-.3V21a1.3 1.3 0 0 1-2.6 0v-6.4h-.2V21a1.3 1.3 0 0 1-2.6 0V10.4h-.3v3.9a1 1 0 0 1-2 0V9a1.4 1.4 0 0 1 1.4-1.4z" fill="currentColor"/>'),
    scale: c => svg(c, '0 0 24 24', '<circle cx="12" cy="3.7" r="2.1" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.9 7.6h10.2c1 0 1.8.7 2 1.6l2.2 10.4c.2 1.1-.6 2-1.7 2H4.4c-1.1 0-1.9-.9-1.7-2L4.9 9.2c.2-.9 1-1.6 2-1.6z" fill="currentColor"/>'),
    updown: c => svg(c, '0 0 24 24', '<path d="M7.5 9.2L12 4.8l4.5 4.4M7.5 14.8l4.5 4.4 4.5-4.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    checkCircle: c => svg(c, '0 0 24 24', '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.4 12.3l3.1 3.1 6-6.6" fill="none" stroke="var(--cut)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    uptrend: c => svg(c, '0 0 24 24', '<path d="M3 3.5v17h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 16.2l4.2-4.6 3.2 2.8 5.6-6.6M15.6 7.6h3.9v3.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    house: c => svg(c, '0 0 28 28', '<path d="M3 13.2L14 3.8l11 9.4M6.4 10.6v13.2h15.2V10.6M20.2 5v3.6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.6 23.8v-6.6h4.8v6.6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>'),
    houseFill: c => svg(c, '0 0 28 28', '<path d="M2.4 13.6a1.2 1.2 0 0 0 1.6 1.8l1.6-1.4v9.6a1.6 1.6 0 0 0 1.6 1.6h4v-7.4h5.6v7.4h4a1.6 1.6 0 0 0 1.6-1.6V14l1.6 1.4a1.2 1.2 0 0 0 1.6-1.8L14.9 3.4a1.4 1.4 0 0 0-1.8 0zM19.6 4.3h2.2a.8.8 0 0 1 .8.8v3.7l-3-2.6z" fill="currentColor"/>'),
    chartLine: c => svg(c, '0 0 28 28', '<path d="M3.6 3v21.6h21.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.8 17.4l4.6-4.4 4.2 3.2 6.4-6.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11.4" cy="13" r="1.9" fill="currentColor"/><circle cx="15.6" cy="16.2" r="1.9" fill="currentColor"/><circle cx="22" cy="9.8" r="1.9" fill="currentColor"/>'),
    clipboard: c => svg(c, '0 0 28 28', '<rect x="5.2" y="4.6" width="17.6" height="21.2" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="9.8" y="2.2" width="8.4" height="4.8" rx="1.6" fill="var(--cut)" stroke="currentColor" stroke-width="1.8"/><path d="M12.6 12.4h6.4M12.6 16.6h6.4M12.6 20.8h6.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.4" cy="12.4" r="1.1" fill="currentColor"/><circle cx="9.4" cy="16.6" r="1.1" fill="currentColor"/><circle cx="9.4" cy="20.8" r="1.1" fill="currentColor"/>'),
    clipboardFill: c => svg(c, '0 0 28 28', '<rect x="5.2" y="4.4" width="17.6" height="21.4" rx="3.1" fill="currentColor"/><rect x="9.8" y="2.2" width="8.4" height="4.8" rx="1.6" fill="currentColor" stroke="var(--cut)" stroke-width="1.2"/><path d="M12.6 12.4h6.4M12.6 16.6h6.4M12.6 20.8h6.4" stroke="var(--cut)" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.4" cy="12.4" r="1.1" fill="var(--cut)"/><circle cx="9.4" cy="16.6" r="1.1" fill="var(--cut)"/><circle cx="9.4" cy="20.8" r="1.1" fill="var(--cut)"/>'),
    plus: c => svg(c, '0 0 24 24', '<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
    gear: c => svg(c, '0 0 24 24', '<path d="M10.4 2.6h3.2l.5 2.6 1.7.8 2.3-1.4 2.2 2.3-1.4 2.2.7 1.7 2.6.6v3.2l-2.6.6-.7 1.7 1.4 2.2-2.2 2.3-2.3-1.4-1.7.7-.5 2.7h-3.2l-.5-2.7-1.7-.7-2.3 1.4-2.2-2.3 1.4-2.2-.7-1.7-2.6-.6v-3.2l2.6-.6.7-1.7-1.4-2.2 2.2-2.3 2.3 1.4 1.7-.8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.6"/>'),
    warning: c => svg(c, '0 0 24 24', '<path d="M10.3 3.4a2 2 0 0 1 3.4 0l8.4 14.7a2 2 0 0 1-1.7 3H3.6a2 2 0 0 1-1.7-3z" fill="currentColor"/><path d="M12 8.4v5.4" stroke="var(--cut)" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.4" fill="var(--cut)"/>'),
    calendar: c => svg(c, '0 0 24 24', '<rect x="3" y="4.5" width="18" height="16" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 8.8h18" stroke="currentColor" stroke-width="2.6"/><g fill="currentColor"><circle cx="7.6" cy="12.6" r=".95"/><circle cx="10.5" cy="12.6" r=".95"/><circle cx="13.4" cy="12.6" r=".95"/><circle cx="16.3" cy="12.6" r=".95"/><circle cx="7.6" cy="15.6" r=".95"/><circle cx="10.5" cy="15.6" r=".95"/><circle cx="13.4" cy="15.6" r=".95"/><circle cx="16.3" cy="15.6" r=".95"/></g>'),
    calendarClock: c => svg(c, '0 0 24 24', '<path d="M12.5 19.5H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 8.4h17" stroke="currentColor" stroke-width="2.2"/><g fill="currentColor"><circle cx="7" cy="11.8" r=".85"/><circle cx="9.9" cy="11.8" r=".85"/><circle cx="12.8" cy="11.8" r=".85"/><circle cx="7" cy="14.8" r=".85"/><circle cx="9.9" cy="14.8" r=".85"/></g><circle cx="18.3" cy="18.3" r="4.4" fill="currentColor"/><path d="M18.3 16v2.4h1.8" stroke="var(--cut)" stroke-width="1.3" fill="none" stroke-linecap="round"/>'),
    chevronRight: c => svg(c, '0 0 24 24', '<path d="M9 4.8l7.2 7.2L9 19.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
    chevronLeft: c => svg(c, '0 0 24 24', '<path d="M15.6 3.6L7.2 12l8.4 8.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    chevronDown: c => svg(c, '0 0 24 24', '<path d="M6 9.4l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    book: c => svg(c, '0 0 24 24', '<path d="M6.6 2.4h12a1.4 1.4 0 0 1 1.4 1.4v14.4a1.4 1.4 0 0 1-1.4 1.4H7.2a1.2 1.2 0 0 0 0 2.4H20a.8.8 0 0 1 0 1.6H7a2.8 2.8 0 0 1-2.8-2.8V4.8a2.4 2.4 0 0 1 2.4-2.4z" fill="currentColor"/>'),
    shield: c => svg(c, '0 0 24 24', '<path d="M12 2.2l8 3v6.3c0 5.1-3.4 8.9-8 10.3-4.6-1.4-8-5.2-8-10.3V5.2z" fill="currentColor"/><path d="M8.3 12.2l2.6 2.6 4.9-5.4" fill="none" stroke="var(--cut)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    share: c => svg(c, '0 0 24 24', '<rect x="6.8" y="9.2" width="14" height="13" rx="3" fill="currentColor"/><path d="M4.6 7.6v9.2a3 3 0 0 0 3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M11.4 2.4v10.4" stroke="var(--cut)" stroke-width="4.4" stroke-linecap="round"/><path d="M11.4 2.6v10.2M8.2 5.6l3.2-3.2 3.2 3.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    doc: c => svg(c, '0 0 24 24', '<path d="M6.4 2h7.2l6 6v11.6A2.4 2.4 0 0 1 17.2 22H6.4A2.4 2.4 0 0 1 4 19.6V4.4A2.4 2.4 0 0 1 6.4 2z" fill="currentColor"/><path d="M13.4 2.2v4.4a1.6 1.6 0 0 0 1.6 1.6h4.4" fill="none" stroke="var(--cut)" stroke-width="1.4"/><path d="M8 14h7.6M8 17.4h7.6" stroke="var(--cut)" stroke-width="1.7" stroke-linecap="round"/>'),
    table: c => svg(c, '0 0 24 24', '<g fill="currentColor"><rect x="2" y="4" width="9.2" height="4.6" rx="1.3"/><rect x="12.8" y="4" width="9.2" height="4.6" rx="1.3"/><rect x="2" y="10.2" width="9.2" height="4.6" rx="1.3"/><rect x="12.8" y="10.2" width="9.2" height="4.6" rx="1.3"/><rect x="2" y="16.4" width="9.2" height="4.6" rx="1.3"/><rect x="12.8" y="16.4" width="9.2" height="4.6" rx="1.3"/></g>'),
    braces: c => svg(c, '0 0 24 24', '<path d="M8.4 3.4c-2.4 0-3.2 1-3.2 3.2v2.6c0 1.6-.8 2.6-2.4 2.8 1.6.2 2.4 1.2 2.4 2.8v2.6c0 2.2.8 3.2 3.2 3.2M15.6 3.4c2.4 0 3.2 1 3.2 3.2v2.6c0 1.6.8 2.6 2.4 2.8-1.6.2-2.4 1.2-2.4 2.8v2.6c0 2.2-.8 3.2-3.2 3.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    case: c => svg(c, '0 0 24 24', '<path d="M8.6 6V4.8A1.8 1.8 0 0 1 10.4 3h3.2a1.8 1.8 0 0 1 1.8 1.8V6" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="2" y="6" width="20" height="15" rx="3" fill="currentColor"/><path d="M12 9.6v7.8M8.1 13.5h7.8" stroke="var(--cut)" stroke-width="2.4" stroke-linecap="round"/>'),
    lock: c => svg(c, '0 0 24 24', '<path d="M7.6 10V7.4a4.4 4.4 0 0 1 8.8 0V10" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="4.6" y="9.6" width="14.8" height="12" rx="2.6" fill="currentColor"/>'),
    leftRight: c => svg(c, '0 0 24 24', '<path d="M3.5 12h17M7.6 7.6L3.4 12l4.2 4.4M16.4 7.6l4.2 4.4-4.2 4.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'),
    arrowDown: c => svg(c, '0 0 24 24', '<path d="M12 3.5v16.4M5.6 13.6l6.4 6.4 6.4-6.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    deleteLeft: c => svg(c, '0 0 30 24', '<path d="M9.8 3.4h15.4a2.6 2.6 0 0 1 2.6 2.6v12a2.6 2.6 0 0 1-2.6 2.6H9.8L2.2 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.2 8.2l7.6 7.6M20.8 8.2l-7.6 7.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
    markup: c => svg(c, '0 0 24 24', '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.6 20.6v-6L12 5.8l3.4 8.8v6M8.6 14.6h6.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 11.2h2" stroke="currentColor" stroke-width="2"/>'),
    sign: c => svg(c, '0 0 32 24', '<rect x="1.8" y="9" width="23" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><circle cx="7" cy="15" r="1.3"/><circle cx="11" cy="15" r="1.3"/><circle cx="15" cy="15" r="1.3"/></g><path d="M18.2 16.2l11-11.4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M27.4 2.6l2.4 2.4" stroke="currentColor" stroke-width="2"/>'),
    search: c => svg(c, '0 0 24 24', '<circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.2 15.2l6 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'),
    shareUp: c => svg(c, '0 0 24 24', '<path d="M8.4 8.6H7a2.6 2.6 0 0 0-2.6 2.6v8.2A2.6 2.6 0 0 0 7 22h10a2.6 2.6 0 0 0 2.6-2.6v-8.2A2.6 2.6 0 0 0 17 8.6h-1.4M12 14.4V2.4M8.4 5.8L12 2.2l3.6 3.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    info: c => svg(c, '0 0 24 24', '<circle cx="12" cy="12" r="9.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.2 10.6H12v6.2M10 16.8h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11.9" cy="7.6" r="1.2" fill="currentColor"/>'),
    docSearch: c => svg(c, '0 0 24 24', '<path d="M6.2 2h7.4l5.6 5.6v5.2a5.6 5.6 0 0 0-7.6 8.6V22H6.2A2.2 2.2 0 0 1 4 19.8V4.2A2.2 2.2 0 0 1 6.2 2z" fill="currentColor"/><path d="M13.4 2.2v4a1.6 1.6 0 0 0 1.6 1.6h4" fill="none" stroke="var(--cut)" stroke-width="1.3"/><circle cx="15.8" cy="16.6" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M18.3 19.1l2.6 2.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    check: c => svg(c, '0 0 24 24', '<path d="M4.4 12.6l4.8 5 10.4-11.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
  };
  const STATUS = `<div class="a-status" data-a="status"><span class="a-time">09:41</span>
    <svg class="a-sys" viewBox="0 0 80 16" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8.5" width="2.75" height="4.2" rx=".9"/><rect x="5.35" y="5.8" width="2.75" height="6.9" rx=".9"/><rect x="10.7" y="3.6" width="2.75" height="9.1" rx=".9"/><rect x="16" y=".9" width="2.75" height="11.8" rx=".9"/>
    <path transform="translate(34.7 13.2) scale(1.25) translate(-34.6 -12.8)" d="M34.6 12.8l-2.25-2.3a3.3 3.3 0 0 1 4.5 0zM29.9 8.1l1.45 1.45a4.7 4.7 0 0 1 6.5 0l1.45-1.45a6.8 6.8 0 0 0-9.4 0zM27.2 5.4l1.45 1.45a8.6 8.6 0 0 1 11.9 0L42 5.4a10.7 10.7 0 0 0-14.8 0z"/></g>
    <rect x="51" y=".6" width="25.2" height="12.4" rx="3.8" fill="var(--battery)"/><path d="M77 4.4v4.8a2.4 2.4 0 0 0 0-4.8z" fill="var(--battery)"/>
    <path d="M64.6 1.4l-5.4 6.4h3.3l-1.7 4.6 5.6-6.6h-3.4z" opacity="var(--charge)" fill="#a4a7ab" stroke="#d9dde2" stroke-width=".8" stroke-linejoin="round"/></svg></div>`;

  // ---- Screens
  const glassButton = (cls, label) => `<span class="a-glass a-pill ${cls}">${label}</span>`;
  const label = (icon, text, cls = '') => `<div class="a-label ${cls}">${icon('a-ic')}<span>${text}</span></div>`;
  const inset = (icon, cls = '') => `<span class="a-inset ${cls}">${icon('a-ic')}</span>`;
  const tabBar = (selected, T) => `<div class="a-tabbar"><div class="a-glass a-tabs">
      <span class="a-bubble a-sel-${selected}"></span>
      <span class="a-tab${selected === 0 ? ' on' : ''}" data-a="tab-home">${(selected === 0 ? I.houseFill : I.house)('a-ic')}<span>${T.home}</span></span>
      <span class="a-tab${selected === 1 ? ' on' : ''}">${I.chartLine('a-ic')}<span>${T.chart}</span></span>
      <span class="a-tab${selected === 2 ? ' on' : ''}">${(selected === 2 ? I.clipboardFill : I.clipboard)('a-ic')}<span>${T.data}</span></span>
    </div><span class="a-glass a-plusring"><span class="a-plus" data-a="plus">${I.plus('a-ic')}</span></span></div>`;
  const field = (value, sub, cls, icon = '') => `<div class="a-field a-raised ${cls}">${icon}<div><b data-a="${cls}-value">${value}</b><small>${sub}</small></div>${I.updown('a-updown')}</div>`;
  const input = (value, unit, cls = '', placeholder = false) =>
    `<div class="a-input a-raised ${cls}"><span class="${placeholder ? 'a-ph' : ''}" data-a="${cls}-text">${value}</span><em>${unit}</em><i data-a="${cls}-focus"></i></div>`;

  function formScreen(T) {
    return `<section class="a-screen a-form" data-a="form">
      <div class="a-scroll" data-a="form-scroll">
        <div class="a-card a-head"><h2>${T.yourTreatment}</h2><p>${T.yourTreatmentSub}</p></div>
        <div class="a-card a-g16">${label(I.syringe, T.treatment)}
          <div class="a-g10"><h4>${T.selectMedication}</h4>${field(T.medication, T.tapToChange, 'med')}</div>
          <div class="a-g10"><h4>${T.yourDose}</h4>${field(T.doses[2], T.weekly, 'dose')}</div></div>
        <div class="a-card a-g14">${label(I.heartText, T.info)}
          <div class="a-g8"><h3>${T.diabetes}</h3><p class="a-cap">${T.diabetesHelp}</p>
            <div class="a-seg"><span>${T.yes}</span><span>${T.no}</span><span>${T.dontKnow}</span></div></div>
          <div class="a-toggle-row"><div class="a-g4"><h3>${T.bariatric}</h3><p class="a-cap">${T.bariatricHelp}</p></div><span class="a-switch"></span></div></div>
        <div class="a-card a-g14">${label(I.clock, T.timeline)}<h4>${T.whenStarted}</h4>
          <div class="a-date-row"><span>${T.startDate}</span><span class="a-datepill">${T.startDateValue}</span></div>
          <p class="a-cap a-weeks">${I.calendarClock('a-ic')}${T.weeksOn}</p></div>
        <div class="a-card a-g14">${label(I.figure, T.measures)}
          <div class="a-g8"><h4>${T.startWeight}</h4>${input('100', 'kg')}</div>
          <div class="a-g8"><h4>${T.currentWeight}</h4>${input(T.currentPlaceholder, 'kg', '', true)}</div>
          <div class="a-g8"><h4>${T.height}</h4>${input('170', 'cm')}</div></div>
        <div class="a-cta" data-a="start">${I.uptrend('a-ic')}${T.startTracking}</div>
      </div>
      <div class="a-navbar"><div class="a-bar">${glassButton('a-cancel', T.cancel)}<h1>${T.newTreatment}</h1></div></div>
      <div class="a-menu a-med-menu" data-a="med-menu"><p>${T.selectMedication.replace(' votre', '<br>votre').replace(' your', '<br>your')}</p>
        <span class="a-option" data-a="med-option">${T.medication}<i>${I.check('a-ic')}</i></span><span class="a-option">${T.otherMedication}</span></div>
      <div class="a-menu a-dose-menu" data-a="dose-menu"><p>${T.doseTitle}</p>
        ${T.doses.map((d, i) => `<span class="a-option" ${i === 5 ? 'data-a="dose-option"' : ''}>${d}${i === 2 ? `<i>${I.check('a-ic')}</i>` : ''}</span>`).join('')}</div>
    </section>`;
  }

  function homeScreen(T, saved) {
    const card = saved
      ? `<p class="a-sub">${T.week16}</p><div class="a-g4"><strong class="a-big">${T.change}</strong><p class="a-sub">${T.sinceStart}</p></div>
        <div class="a-rangebar"><b>${T.range}</b><span class="a-track"><i></i><em></em></span><span class="a-ends"><span>${T.lessLoss}</span><span>${T.moreLoss}</span></span></div>
        <div class="a-g8"><h3 class="a-t3">${T.within}</h3><p class="a-foot">${T.withinText}</p></div>
        <p class="a-note a-pressed">${T.doctor}</p><span class="a-primary" data-a="see-chart">${T.seeChart}</span>
        <span class="a-link" data-a="how">${T.how}</span>`
      : `<p class="a-sub">${T.week16}</p><div class="a-g4"><strong class="a-big">${T.zero}</strong><p class="a-sub">${T.sinceStart}</p></div>
        <div class="a-g8"><h3 class="a-t3">${T.unavailable}</h3><p class="a-foot">${T.unavailableText}</p></div>
        <p class="a-note a-pressed">${T.doctor}</p><span class="a-primary">${T.addMyWeight}</span>
        <span class="a-link">${T.whyNoComparison}</span>`;
    return `<section class="a-screen a-home${saved ? ' a-saved' : ''}" data-a="${saved ? 'home-saved' : 'home-add'}">
      <div class="a-scroll"><h1 class="a-large">Trajectify</h1>
        <div class="a-card a-summary">${card}</div>
        <div class="a-card a-next">${inset(I.calendar)}<div class="a-g3"><b>${saved ? T.next : T.planned}</b><strong>${saved ? T.nextDate : T.today}</strong>${saved ? `<span>${T.last}</span>` : ''}</div>${I.chevronRight('a-chev')}</div>
        <span class="a-outline">${saved ? T.addMyWeight : T.seeChart}</span>
      </div>
      <div class="a-topbar"><span class="a-glass a-alpha-ring"><span class="a-alpha">${I.warning('a-ic')}ALPHA</span></span><span class="a-glass a-round a-gear">${I.gear('a-ic')}</span></div>
      ${tabBar(0, T)}
    </section>`;
  }

  function weightSheet(T) {
    return `<section class="a-sheet a-weight" data-a="weight">
      <div class="a-scroll" data-a="weight-scroll">
        <div class="a-card a-head a-g8"><h2>${T.addWeight}</h2><p>${T.medication}</p></div>
        <div class="a-card a-g16">${label(I.scale, T.weightCard)}
          <div class="a-g10"><h4>${T.date}</h4><span class="a-datepill">${T.dateValue}</span></div>
          <div class="a-g8"><h4>${T.weight}</h4>${input(T.example, 'kg', 'kg', true)}</div>
          <p class="a-cap">${T.startingWeight}</p></div>
        <div class="a-card a-g14">${label(I.syringe, T.doseInfo)}
          <div class="a-g10"><h4>${T.currentDose}</h4>${field(T.doses[5], T.weekly, 'cur', I.syringe('a-fieldic'))}</div>
          <p class="a-cap">${T.doseNote}</p></div>
        <div class="a-card a-status-card"><div><small>${T.currentTreatment}</small><b>${T.medication}</b></div><div><small>${T.weeksTreatment}</small><b>${T.weeks16}</b></div></div>
        <div class="a-cta" data-a="add">${I.checkCircle('a-ic')}${T.add}</div>
      </div>
      <div class="a-navbar"><div class="a-bar">${glassButton('a-cancel', T.cancel)}<h1>${T.addWeight}</h1></div></div>
    </section>`;
  }

  function keyboard(T) {
    const keys = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']];
    return `<div class="a-kb" data-a="kb"><span class="a-glass a-pill a-done" data-a="kb-done">${T.done}</span><div class="a-keys">
      ${keys.map(([n, l]) => `<span class="a-key" data-a="key-${n}"><b>${n}</b><small>${l}</small></span>`).join('')}
      <span class="a-key a-flat" data-a="key-dot"><b>${T.decimal}</b></span><span class="a-key"><b>0</b></span><span class="a-key a-flat">${I.deleteLeft('a-ic')}</span></div></div>`;
  }

  function chartScreen(T) {
    return `<section class="a-screen a-chart" data-a="chart">
      <div class="a-scroll"><h1 class="a-large">${T.trajectory}</h1>
        <div class="a-card a-chartcard">
          <div class="a-cardhead">${inset(I.chartLine)}<b>${T.chart}</b><span class="a-raised a-gearbtn">${I.gear('a-ic')}</span></div>
          <div class="a-plot" data-a="plot">
            <svg class="a-grid" viewBox="0 0 402 874" aria-hidden="true">
              <path d="M116.47 257.8V549M225.6 257.8V549M334.73 257.8V549" stroke="var(--p)" stroke-opacity=".08" stroke-width=".5"/>
              <path d="M96.1 315.38H362M96.1 432.2H362M96.1 549H362" stroke="var(--axis)" stroke-width=".5"/>
            </svg>
            <span class="a-ylabel">${T.weightAxis}</span>
            <span class="a-ytick a-y100">100</span><span class="a-ytick a-y80">80</span><span class="a-ytick a-y60">60</span>
            ${T.months.map((m, i) => `<span class="a-xtick a-x${i}">${m}</span>`).join('')}
            <div class="a-wipe" data-a="range-wipe"><div data-a="range-hold"><svg viewBox="0 0 402 874" aria-hidden="true"><path class="a-band" d=""/></svg></div></div>
            <canvas class="a-cloud" data-a="cloud"></canvas>
            <div class="a-wipe" data-a="mean-wipe"><div data-a="mean-hold"><svg viewBox="0 0 402 874" aria-hidden="true"><path class="a-mean" d=""/></svg></div></div>
            <svg class="a-rule" viewBox="0 0 402 874" aria-hidden="true"><path d="M334.73 257.8V549" stroke="var(--today)" stroke-opacity=".75" stroke-width="1.5" stroke-linecap="round"/></svg>
            <div class="a-wipe" data-a="you-wipe"><div data-a="you-hold"><svg viewBox="0 0 402 874" aria-hidden="true"><path class="a-you" d="M116.47 315.38L334.73 363.28"/></svg></div></div>
            <span class="a-marker a-m0" data-a="marker-0"></span><span class="a-marker a-m1" data-a="marker-1"></span>
            <span class="a-todaybadge">${T.today}</span>
            <span class="a-posbadge" data-a="badge">${I.leftRight('a-ic')}<span>${T.badge[0]}<br>${T.badge[1]}</span></span>
          </div>
          <div class="a-legend">
            <span><i class="a-lg-mean"></i>${T.legendMean}</span><span><i class="a-lg-range"></i>${T.legendRange}</span>
            <span><i class="a-lg-you"></i>${T.legendYou}</span><span><i class="a-lg-today"></i>${T.today}</span>
            <span><i class="a-lg-end"></i>${T.legendEnd}</span>
          </div>
          <div class="a-studyref a-raised">${inset(I.docSearch)}<div class="a-g3"><small>${T.referenceStudy}</small><b>STEP 1</b><small>${T.step1Comparison}</small><small class="a-c2">${T.step1Participants}</small></div><span class="a-pressed a-chevdown">${I.chevronDown('a-ic')}</span></div>
          <p class="a-chartnote">${I.info('a-ic')}${T.chartNote}</p>
        </div>
      </div>
      ${tabBar(1, T)}
    </section>`;
  }

  function studyScreen(T) {
    return `<section class="a-screen a-study" data-a="study">
      <div class="a-scroll">
        <div class="a-card a-trial"><div><h3 class="a-t3">STEP 1 Trial</h3><p>${T.trialSub}</p></div>${inset(I.book, 'a-i52')}</div>
        <div class="a-card a-rows"><div><span>${T.duration}</span><b>${T.durationValue}</b></div><div><span>${T.treatmentRow}</span><b>Semaglutide 2.4 mg</b></div><div><span>${T.publication}</span><b>Wilding JPH et al. N Engl J Med. 2021;384:989-1002</b></div></div>
        <div class="a-card a-g12"><h3>${T.figure}</h3><div class="a-pressed a-figure">${inset(I.chartLine, 'a-i40')}<span>Figure S4</span></div></div>
        <div class="a-card a-row-link">${inset(I.shield)}<div class="a-g3"><b>${T.transparency}</b><small>${T.transparencySub}</small></div>${I.chevronRight('a-chev')}</div>
      </div>
      <div class="a-navbar a-clear"><div class="a-bar"><span class="a-glass a-round a-back">${I.chevronLeft('a-ic')}</span><h1>${T.about}</h1></div></div>
    </section>`;
  }

  function dataScreen(T) {
    return `<section class="a-screen a-data" data-a="data">
      <div class="a-scroll"><h1 class="a-large">${T.allMeasures}</h1>
        <div class="a-card a-measures">
          <div class="a-cardhead">${inset(I.clipboard)}<b>${T.measures}</b><span class="a-pressed a-count">${T.measuresCount}</span></div>
          <div class="a-figures"><div><strong>91.8 kg</strong><small>${T.currentWeightLabel}</small></div><div class="a-loss"><strong>${I.arrowDown('a-ic')}-8.2 kg</strong><small>-8.2%</small></div></div>
          <div class="a-pressed a-strip"><small>${T.weeksLabel}</small><b>${T.weeksValue}</b></div>
        </div>
        <div class="a-card a-row-link" data-a="export-row">${inset(I.share)}<div class="a-g3"><b>${T.exportDoctor}</b><small>${T.exportDoctorSub}</small></div>${I.chevronRight('a-chev')}</div>
        <h2 class="a-section">${T.history}</h2>
        <div class="a-g12"><div class="a-card a-entry"><div><b>${T.dateValue}</b><small>${T.lastMeasure}</small></div><strong>91.8 kg</strong></div>
        <div class="a-card a-entry"><div><b>${T.startDay}</b><small>${T.treatmentStart}</small></div><strong>100.0 kg</strong></div></div>
      </div>
      <div class="a-topbar"><span class="a-glass a-alpha-ring"><span class="a-alpha">${I.warning('a-ic')}ALPHA</span></span></div>
      ${tabBar(2, T)}
    </section>`;
  }

  function exportSheet(T) {
    const icons = [[I.doc, 'a-red'], [I.table, 'a-green'], [I.braces, 'a-blue'], [I.case, 'a-orange']];
    return `<section class="a-sheet a-export" data-a="export">
      <div class="a-bar"><h1>${T.exportTitle}</h1>${glassButton('a-done-btn', T.done)}</div>
      <div class="a-scroll"><p class="a-exsub">${T.exportSub.replace('\n', '<br>')}</p>
        ${T.exports.map(([title, sub], i) => `<div class="a-card a-row-link"${i === 0 ? ' data-a="pdf-row"' : ''}>${inset(icons[i][0], icons[i][1])}<div class="a-g3"><b>${title}</b><small>${sub}</small></div>${I.chevronRight('a-chev')}</div>`).join('')}
        <div class="a-pressed a-lock">${inset(I.lock)}<small>${T.lockNote}</small></div>
      </div>
    </section>`;
  }

  function pdfSheet(T) {
    const P = T.pdf;
    return `<section class="a-sheet a-pdf" data-a="pdf">
      <div class="a-qlhead"><span class="a-qlcheck">${I.check('a-ic')}</span><b>Trajectify_Treatment_Summary</b><span class="a-qlmore">${I.chevronDown('a-ic')}</span></div>
      <div class="a-page" data-a="page"><div class="a-a4">
        <div class="a-logo"><svg viewBox="60 120 910 780" aria-hidden="true"><g fill="none" stroke="#183d6d"><path d="M626 181 A350 350 0 0 0 181 626" stroke-width="56"/><path d="M856 576 A350 350 0 0 1 282 776" stroke-width="56"/><path d="M122 762 C200 670 290 600 378 572 C470 585 560 560 645 450 C720 355 810 290 900 260" stroke-width="44" stroke-linecap="round"/></g></svg><span>Trajectify</span><small>by Monitra Horizon</small></div>
        <h1>${P.title}</h1><p class="a-meta">${P.meta}</p>
        ${P.sections.map(([title, rows]) => `<h2>${title}</h2><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`).join('')}
        <h2>${P.history}</h2><table><tr>${P.columns.map(c => `<th>${c}</th>`).join('')}</tr>${P.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
        ${P.notes.map(n => `<p class="a-fine">${n}</p>`).join('')}
      </div></div>
      <div class="a-qltools"><span class="a-glass a-qlgroup">${I.markup('a-ic')}${I.sign('a-ic a-wide')}${I.search('a-ic')}</span><span class="a-glass a-qlshare">${I.shareUp('a-ic')}</span></div>
    </section>`;
  }

  function template(T) {
    return `<div class="a-stage">
      ${homeScreen(T, false)}${homeScreen(T, true)}${chartScreen(T)}<div class="a-cover" data-a="cover"></div>${studyScreen(T)}${dataScreen(T)}${formScreen(T)}
      <div class="a-dim" data-a="dim"></div>${weightSheet(T)}${keyboard(T)}
      <div class="a-dim" data-a="dim2"></div>${exportSheet(T)}<div class="a-dim a-dim3" data-a="dim3"></div>${pdfSheet(T)}
      ${STATUS}<span class="a-touch" data-a="touch"></span>
    </div>`;
  }

  // ---- STEP 1 reference (STEP1_CCD.json v1.1.0, semaglutide 2.4 mg arm): week, mean, P10, P90 (% loss).
  const REFERENCE = [[0, 0, 0, 0], [4, 2.2267, 1.4559, 3.0517], [8, 3.9071, 2.3655, 5.5572],
    [12, 5.7704, 3.4579, 8.2455], [16, 7.5777, 4.4944, 10.8778], [20, 9.4056, 5.5515, 13.5307]];
  // Chart frame measured on chart.png (points): week 0 and 100 kg at the origin, week 16 on the "today" rule.
  const ORIGIN = { x: 116.47, y: 315.38 }, WEEK16 = 334.73, PER_KG = 5.8417, PLOT = { x: 96.1, y: 257.8, w: 265.9, h: 291.2 };
  const at = (week, loss) => [ORIGIN.x + (WEEK16 - ORIGIN.x) * week / 16, ORIGIN.y + loss * PER_KG];
  const pathOf = points => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');
  const BAND = pathOf([...REFERENCE.map(r => at(r[0], r[2])), ...REFERENCE.toReversed().map(r => at(r[0], r[3]))]) + 'Z';
  const MEAN = pathOf(REFERENCE.map(r => at(r[0], r[1])));

  // 1,306 simulated participants (the arm size of STEP 1) spread over the whole P10-P90 range, from the
  // origin to week 16: x is uniform over the weeks, y follows the distribution at that week (10 % below
  // P10, 80 % between, 10 % above). P10/P90 are interpolated by week exactly like the drawn band; the
  // week-16 shape of the distribution (tails per video/hero-beta, Figure S3) is scaled to the band width.
  // Fixed seed.
  let cloud;
  function buildCloud() {
    const mean16 = 7.5777, mean68 = 15.6233, p10 = 4.4944, p90 = 10.8778;
    const tail = loss => mean16 + (loss - mean68) * 16 / 68;
    const Q = [[0, tail(2 * -5.2881 + 3.7033)], [.01, tail(-5.2881)], [.05, tail(-.2665)], [.10, p10], [.25, 5.9147],
      [.50, 7.4483], [.75, 9.1464], [.90, p90], [.95, tail(33.1025)], [.99, tail(38.1045)], [1, tail(2 * 38.1045 - 36.7087)]];
    // Position of a quantile relative to the band: 0 at P10, 1 at P90.
    const shape = q => { const i = Math.max(1, Q.findIndex(([p]) => p >= q)); const [q0, l0] = Q[i - 1], [q1, l1] = Q[i]; return (l0 + (l1 - l0) * (q - q0) / (q1 - q0) - p10) / (p90 - p10); };
    const bound = (week, k) => { const i = Math.min(REFERENCE.length - 2, Math.floor(week / 4)); const [w0, , ...a] = REFERENCE[i], [w1, , ...b] = REFERENCE[i + 1]; return mix(a[k], b[k], (week - w0) / (w1 - w0)); };
    let seed = 1306;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32; };
    const n = 1306, top = PLOT.y + .6, bottom = PLOT.y + PLOT.h - .6;
    cloud = Array.from({ length: n }, () => {
      const u = random(), week = 16 * u, f = shape(.0005 + .999 * random());
      const lo = bound(week, 0), hi = bound(week, 1);
      const x = ORIGIN.x + (WEEK16 - ORIGIN.x) * u, y = Math.min(bottom, Math.max(top, ORIGIN.y + (lo + f * (hi - lo)) * PER_KG));
      return { x, y, edge: clamp(Math.abs(f - .5) * 1.1), delay: .25 + 1.5 * u + .1 * random(), bend: .32 + .2 * random() };
    }).sort((p, q) => p.x - q.x);
    return cloud;
  }

  // ---- Time helpers
  const clamp = v => Math.min(1, Math.max(0, v));
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const smooth = p => p * p * (3 - 2 * p);
  const inOut = p => p < .5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
  const out = p => 1 - (1 - p) ** 3;
  // iOS spring step response (response in s, damping fraction), clamped to the end value after settling.
  const spring = (t, start, response = .5, damping = .86) => {
    const s = t - start;
    if (s <= 0) return 0;
    const w = 2 * Math.PI / response, wd = w * Math.sqrt(1 - damping * damping);
    // Critically damped (damping 1) has no oscillation: the general formula would divide by zero.
    const v = damping >= 1 ? 1 - Math.exp(-w * s) * (1 + w * s)
      : 1 - Math.exp(-damping * w * s) * (Math.cos(wd * s) + damping * w / wd * Math.sin(wd * s));
    return s > response * 2.4 ? 1 : v;
  };
  const mix = (a, b, p) => a + (b - a) * p;

  // Taps: time, target (points), and the element pressed. Drags: start, end, x, y0, y1.
  const TAPS = [
    [1.1, 201, 397, 'med'], [2.5, 201, 258, 'med-option'], [3.25, 201, 504, 'dose'], [4.55, 201, 425.3, 'dose-option'],
    [6.9, 201, 1432.9 - 645, 'start'],
    [8.45, 354, 799.7, 'plus'], [9.5, 201, 446.4, 'kg'],
    [10.3, 51.7, 619.6, 'key-9'], [10.6, 51.7, 619.6, 'key-1'], [10.9, 51.7, 782.6, 'key-dot'], [TYPED_AT, 200.7, 727.6, 'key-8'],
    [11.75, 201, 547.5, 'kb-done'], [13.4, 201, 889.4 - 101.67, 'add'],
    [15.55, 201, 593.3, 'see-chart'], [27.55, 71.7, 799.7, 'tab-home'], [29.9, 201, 654, 'how'],
    [36, 201, 466.7, 'export-row'], [37.6, 201, 259.5, 'pdf-row'],
  ];
  // One callout per step, driven by the same clock as the animation: it appears (`show`) at the
  // action it comments on, gets its detail line (`detail`) at the next action, and leaves (`hide`)
  // before the next step or as soon as its target starts to move away.
  // render(t) emits a 'trajectify:cue' event on the screen element whenever the visible callout or its phase changes: { step, phase, t }, with
  // phase 1 = title only, 2 = title and detail, and step -1 / phase 0 = no callout.
  const tapAt = name => TAPS.find(tap => tap[3] === name)[0];
  const CUES = [
    { show: tapAt('med-option'), detail: DOSE_AT },
    { show: tapAt('kg'), detail: TYPED_AT, hide: WEIGHT_CLOSE },
    { show: CLOUD_AT, detail: RANGE_AT },
    // Wait for the reference row to settle under the pin.
    { show: STUDY_AT + .5, detail: STUDY_AT + .75 },
    { show: PDF_AT, detail: PDF_AT + .25 },
  ].map((cue, i) => ({ hide: (STARTS[i + 1] ?? DURATION) - .6, ...cue }));
  function stateAt(time) {
    // Avoid adding 42 to an already positive timestamp (rounding at exact cue boundaries).
    const remainder = time % DURATION;
    const t = remainder < 0 ? remainder + DURATION : remainder;
    let active = STARTS.length - 1;
    while (active > 0 && t < STARTS[active]) active--;
    const cue = CUES[active];
    const visible = t >= cue.show && t <= cue.hide;
    return { t, active, step: visible ? active : -1, phase: visible ? (t >= cue.detail ? 2 : 1) : 0 };
  }
  function cueAt(time) {
    const { step, phase } = stateAt(time);
    return { step, phase };
  }
  const DRAGS = [[5.35, 6.45, 230, 720, 230], [12.25, 12.95, 230, 700, 560]];
  // Keys on the decimal pad are positioned by their numbers; '9', '1', ',' and '8' are typed.
  TAPS.forEach(tap => {
    const key = { 'key-9': [333, 619.6], 'key-1': [67.7, 619.6], 'key-dot': [67.7, 782.6], 'key-8': [200.7, 728.4] }[tap[3]];
    if (key) [tap[1], tap[2]] = key;
  });

  function create(host, options = {}) {
    const root = document.createElement('div');
    root.className = 'app';
    root.setAttribute('aria-hidden', 'true');
    host.append(root);
    const touches = options.touches !== false;
    let lang, els, ctx, canvasScale = 0, lastT = -1, lastCue = '';
    const cache = new Map();

    function setLang(next) {
      if (next === lang) return;
      lang = TEXT[next] ? next : 'en';
      root.innerHTML = template(TEXT[lang]);
      root.lang = lang;
      els = {};
      root.querySelectorAll('[data-a]').forEach(el => { els[el.dataset.a] = el; });
      root.querySelector('.a-band').setAttribute('d', BAND);
      root.querySelector('.a-mean').setAttribute('d', MEAN);
      cache.clear();
      ctx = els.cloud.getContext('2d');
      canvasScale = 0;
      if (lastT >= 0) render(lastT);
    }

    // Scale the 402 pt app to the screen it sits in.
    let scale = 1;
    function fit() {
      scale = host.clientWidth / W || 1;
      root.style.transform = `scale(${scale})`;
      canvasScale = 0;
      if (lastT >= 0) render(lastT);
    }
    new ResizeObserver(fit).observe(host);

    function set(name, transform, opacity = 1) {
      const el = els[name];
      if (!el) return;
      const key = `${transform}|${opacity.toFixed(3)}`;
      if (cache.get(name) === key) return;
      cache.set(name, key);
      el.style.transform = transform;
      el.style.opacity = opacity.toFixed(3);
      el.style.visibility = opacity <= 0 ? 'hidden' : 'visible';
    }
    const show = (name, on) => set(name, 'none', on ? 1 : 0);
    function text(name, value) {
      const el = els[name];
      if (el && el.textContent !== value) el.textContent = value;
    }
    function toggle(name, cls, on) { els[name]?.classList.toggle(cls, on); }

    // Only the canvas needs repainting. Keep the current frame, including while paused.
    const cloudInk = () => getComputedStyle(root).getPropertyValue('--cloud').trim();
    let ink = cloudInk();
    window.addEventListener('trajectify:theme', () => {
      ink = cloudInk();
      if (lastT >= STARTS[2] && lastT < STARTS[3]) drawCloud(lastT - STARTS[2]);
    });

    function drawCloud(s) {
      const want = Math.max(1, Math.round(scale * (window.devicePixelRatio || 1) * 4) / 4);
      if (canvasScale !== want) {
        canvasScale = want;
        els.cloud.width = Math.round(PLOT.w * want);
        els.cloud.height = Math.round(PLOT.h * want);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, els.cloud.width, els.cloud.height);
      const fade = 1 - smooth(lin(s, 4.55, 5.25));
      if (s <= .2 || fade <= 0) return;
      ctx.setTransform(want, 0, 0, want, -PLOT.x * want, -PLOT.y * want);
      ctx.fillStyle = ink;
      for (const p of cloud || buildCloud()) {
        const q = lin(s, p.delay, p.delay + 1.2);
        if (q <= 0) continue;
        const e = inOut(q);
        // A gentle curve from the origin: quadratic path bending towards the final loss early on.
        const cx = mix(ORIGIN.x, p.x, .5), cy = mix(ORIGIN.y, p.y, p.bend);
        const x = (1 - e) ** 2 * ORIGIN.x + 2 * (1 - e) * e * cx + e * e * p.x;
        const y = (1 - e) ** 2 * ORIGIN.y + 2 * (1 - e) * e * cy + e * e * p.y;
        ctx.globalAlpha = fade * smooth(lin(q, 0, .15)) * (.9 - .3 * p.edge);
        ctx.beginPath();
        ctx.arc(x, y, .62, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Left-to-right reveal from the origin, done with two opposite translations.
    function wipe(name, p) {
      const shift = (1 - p) * (PLOT.w + 30);
      set(`${name}-wipe`, `translateX(${-shift}px)`, p > 0 ? 1 : 0);
      set(`${name}-hold`, `translateX(${shift}px)`);
    }

    // Full-screen layers: which screen is shown and how it moves.
    function screens(t) {
      const layers = ['home-add', 'home-saved', 'chart', 'study', 'data', 'form'];
      const state = Object.fromEntries(layers.map(l => [l, { o: 0, x: 0, y: 0 }]));
      const on = (l, o = 1, x = 0, y = 0) => Object.assign(state[l], { o, x, y });
      if (t < 8) {
        on('home-add');
        on('form', 1, 0, H * smooth(lin(t, 7.2, 7.75)) ** 1.4);
      } else if (t < 15.75) {
        on(t < WEIGHT_CLOSE ? 'home-add' : 'home-saved');
      } else if (t < 16) {
        on('home-saved'); on('chart', smooth(lin(t, 15.75, 16)));
      } else if (t < 27.75) {
        on('chart');
      } else if (t < 28) {
        on('chart'); on('home-saved', smooth(lin(t, 27.75, 28)));
      } else if (t < 34.75) {
        const p = spring(t, STUDY_AT, .5, 1);
        on('home-saved', 1, -.3 * W * p);
        on('study', p > 0 ? 1 : 0, W * (1 - p));
      } else if (t < 35) {
        on('study'); on('data', smooth(lin(t, 34.75, 35)));
      } else {
        on('data');
      }
      // Loop: the treatment form comes back over the PDF.
      if (t >= 41.6) on('form', smooth(lin(t, 41.6, 42)));
      for (const l of layers) set(l, `translate(${state[l].x.toFixed(2)}px,${state[l].y.toFixed(2)}px)`, state[l].o);
      // Pushed screen: the one underneath darkens slightly.
      set('cover', 'none', t >= 30 && t < 34.75 ? .08 * spring(t, STUDY_AT, .5, 1) : 0);
    }

    function treatment(t) {
      // Menus open from their arrow, like iOS popovers.
      const med = spring(t, 1.15, .38, .78) * (1 - smooth(lin(t, 2.55, 2.8)));
      set('med-menu', `scale(${mix(.6, 1, med)})`, clamp(med * 1.6) * (1 - smooth(lin(t, 2.55, 2.8))));
      const dose = spring(t, 3.3, .38, .78) * (1 - smooth(lin(t, 4.62, 4.87)));
      set('dose-menu', `scale(${mix(.6, 1, dose)})`, clamp(dose * 1.6) * (1 - smooth(lin(t, 4.62, 4.87))));
      toggle('med-option', 'hit', t >= 2.42 && t < 2.8);
      toggle('dose-option', 'hit', t >= 4.47 && t < 4.87);
      text('dose-value', TEXT[lang].doses[t >= DOSE_AT && t < 41.6 ? 5 : 2]);
      // Scroll to "Commencer le suivi": the content follows the finger, then settles.
      const scroll = t >= 41.6 ? 0 : 645 * inOut(lin(t, 5.35, 6.45));
      set('form-scroll', `translateY(${-scroll.toFixed(2)}px)`);
    }

    function weigh(t) {
      const up = spring(t, 8.5, .5, .9);
      const down = smooth(lin(t, WEIGHT_CLOSE, 14.05));
      const sheet = t < 8.5 || t >= 14.05 ? 0 : up * (1 - down);
      set('weight', `translateY(${(1 - sheet) * (H - 61.6) + (t >= WEIGHT_CLOSE ? down * 30 : 0)}px)`, sheet > 0 ? 1 : 0);
      set('dim', 'none', sheet);
      const kb = spring(t, 9.6, .45, .95) * (1 - smooth(lin(t, 11.8, 12.15)));
      set('kb', `translateY(${(1 - kb) * 320}px)`, kb > .001 ? 1 : 0);
      set('kb-done', `translateY(${(1 - kb) * 12}px)`, kb);
      toggle('kg-focus', 'on', t >= 9.55 && t < 11.8);
      const typed = TEXT[lang].typed.filter((_, i) => t >= [10.3, 10.6, 10.9, TYPED_AT][i]);
      const value = typed.length ? typed.at(-1) : (t >= 9.55 && t < 13.6 ? '' : TEXT[lang].example);
      text('kg-text', value);
      toggle('kg-text', 'a-ph', !typed.length);
      for (const key of ['key-9', 'key-1', 'key-dot', 'key-8']) {
        const tap = TAPS.find(tp => tp[3] === key)[0];
        toggle(key, 'hit', t >= tap - .03 && t < tap + .12);
      }
      set('weight-scroll', `translateY(${-101.67 * inOut(lin(t, 12.25, 12.95))}px)`);
    }

    function comparison(t) {
      const s = t - 16;
      const inside = t >= 15.75 && t < 28;
      drawCloud(inside ? s : 99);
      // The P10–P90 band draws from the origin behind the points, then the mean, then the person's line.
      wipe('range', inside ? inOut(lin(t, RANGE_AT, RANGE_AT + 1.55)) : 1);
      wipe('mean', inside ? inOut(lin(s, 5.3, 6.6)) : 1);
      wipe('you', inside ? inOut(lin(s, 6.7, 8)) : 1);
      const m0 = inside ? spring(t, 22.7, .35, .7) : 1, m1 = inside ? spring(t, 24.0, .35, .7) : 1;
      set('marker-0', `scale(${m0})`, clamp(m0 * 2));
      set('marker-1', `scale(${m1})`, clamp(m1 * 2));
      const badge = inside ? spring(t, 24.3, .42, .8) : 1;
      set('badge', `translateY(${(1 - badge) * 6}px) scale(${mix(.94, 1, badge)})`, clamp(badge * 1.5));
    }

    function share(t) {
      const ex = t < 36.1 ? 0 : spring(t, 36.1, .5, .9);
      const loop = 1 - smooth(lin(t, 41.6, 42));
      const pdf = t < PDF_AT ? 0 : spring(t, PDF_AT, .5, .9);
      // The export sheet steps back while the preview comes up.
      set('export', `translateY(${(1 - ex) * (H - 61.6)}px) scale(${1 - .045 * pdf})`, ex > 0 ? loop : 0);
      set('dim2', 'none', ex * loop);
      set('dim3', 'none', pdf * loop);
      set('pdf', `translateY(${(1 - pdf) * (H - 72)}px)`, pdf > 0 ? loop : 0);
      set('page', `translateY(${28.7 * (1 - out(lin(t, 37.9, 41.3)))}px)`);
    }

    function touch(t) {
      let best = null;
      for (const [time, x, y] of TAPS) {
        if (t > time - .35 && t < time + .3) {
          const a = smooth(lin(t, time - .35, time)), r = lin(t, time, time + .3);
          best = { x, y, o: a * (1 - r), s: mix(1.35, 1, a) + .25 * r };
        }
      }
      for (const [t0, t1, x, y0, y1] of DRAGS) {
        if (t > t0 - .3 && t < t1 + .3) {
          const p = inOut(lin(t, t0, t1));
          best = { x, y: mix(y0, y1, p), o: smooth(lin(t, t0 - .3, t0)) * (1 - lin(t, t1, t1 + .3)), s: 1 };
        }
      }
      if (!touches || !best) return set('touch', 'none', 0);
      set('touch', `translate(${best.x.toFixed(1)}px,${best.y.toFixed(1)}px) scale(${best.s.toFixed(3)})`, best.o);
    }

    function pressed(t) {
      for (const [time, , , name] of TAPS) {
        if (!name || name.startsWith('key-')) continue;
        const p = t >= time - .05 && t < time + .35 ? Math.sin(Math.PI * lin(t, time - .05, time + .35)) : 0;
        const el = els[name === 'med' ? 'med-value' : name === 'dose' ? 'dose-value' : name];
        const target = name === 'med' || name === 'dose' ? el?.closest('.a-field') : el;
        if (target) {
          const v = p ? `scale(${(1 - .03 * p).toFixed(4)})` : '';
          if (target.style.transform !== v) target.style.transform = v;
        }
      }
    }

    function render(time) {
      const state = stateAt(time);
      const { t, step, phase } = state;
      lastT = t;
      screens(t);
      treatment(t);
      weigh(t);
      comparison(t);
      share(t);
      pressed(t);
      touch(t);
      // Paint the page synchronously, including on resize and language changes.
      // Events remain change notifications only.
      options.onFrame?.(state);
      const key = `${step}:${phase}`;
      if (key !== lastCue) {
        lastCue = key;
        host.dispatchEvent(new CustomEvent('trajectify:cue', { bubbles: true, detail: { step, phase, t } }));
      }
    }

    setLang(options.lang || document.documentElement.lang || 'fr');
    fit();
    return { render, setLang, cueAt, cues: CUES, starts: STARTS, finals: FINALS, duration: DURATION };
  }

  window.TrajectifyDemo = { create, STARTS, FINALS, DURATION, CUES };
})();
