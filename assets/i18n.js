// Site texts in the four app languages (same register as the app: "vous", "usted", pt-PT).
// Sentences about what the app does and does not do are taken from the app's intended-use
// notice (Localizable+Accessibility.swift): keep them in step with it, and keep the app's
// forbidden wording (ForbiddenTermsTests) out of every language.
// {mail} is replaced by a link to the contact address, {email} by the visitor's address.
window.TRJ_STRINGS = {
  fr: {
    meta: {
      title: 'Trajectify - Rejoindre la bêta',
      description: 'Suivez votre poids sous GLP-1 et comparez-le aux références calculées à partir des essais cliniques. Bêta sur iPhone et iPad.',
    },
    nav: { short: 'Rejoindre', cta: 'Rejoindre la bêta', joined: 'Merci d\'avoir rejoint la bêta', language: 'Langue', badge: 'Bêta', sections: 'Sections de la page', questions: 'Questions', test: 'Le test de la courbe' },
    hero: {
      demo: 'Étapes de la démonstration',
      steps: ['Renseignez votre traitement', 'Ajoutez vos pesées', 'Comparez avec l’essai', 'Comprenez le résultat', 'Partagez-le avec votre médecin'],
      phrases: ['Choisissez votre médicament et votre dose.', 'Saisissez votre poids à chaque passage sur la balance.', 'Situez vos pesées dans la plage calculée à partir des résultats publiés pour votre traitement.', 'Lisez l’explication et retrouvez l’étude qui la documente.', 'Exportez un résumé PDF pour votre prochain rendez-vous.'],
      eyebrow: 'Bêta privée · iPhone et iPad',
      title: 'Suivez votre poids',
      titleAccent: 'sous GLP‑1',
      demoHeading: ' · La démo',
      // One callout per step, as in the Figma v3 hero (Repère 01 to 05).
      notices: [
        { title: 'Quel traitement suivez-vous ?', detail: 'Sémaglutide · 2,4 mg' },
        { title: 'Combien pesez-vous aujourd’hui ?', detail: '91,8 kg · données stockées sur l’appareil' },
        { title: 'Comparé à 1 306 points simulés', detail: 'Bras sémaglutide · STEP 1 · semaine 16. Plage P10–P90 calculée à partir des résultats publiés.' },
        { title: 'Source publiée', detail: 'STEP 1 · Wilding et al. · NEJM 2021' },
        { title: 'Résumé prêt', detail: 'À montrer à votre médecin. Vous choisissez à qui l’envoyer.' },
      ],
      pause: 'Pause',
      play: 'Lire',
      guarantees: [
        'iPhone et iPad · iOS 17 ou iPadOS 17 minimum',
        'Références calculées à partir des essais STEP et SURMOUNT',
        'Vos pesées restent sur cet appareil sauf si vous les exportez',
      ],
      lead: 'Comparez-le aux courbes des essais cliniques. Vos données restent sur votre appareil.',
      cta: 'Rejoindre la bêta',
      more: 'Comment ça marche',
    },
    how: {
      kicker: 'Comment ça marche',
      title: 'Trois étapes, rien de plus',
      intro: 'Vous notez votre poids, Trajectify s\'occupe du reste.',
      s1: { title: 'Notez votre poids', text: 'L\'application garde vos mesures et montre leur évolution dans le temps.', alt: 'Historique des pesées dans Trajectify' },
      s2: { title: 'Une étude publiée sert de repère', text: 'Trajectify retient une étude clinique publiée qui correspond à votre traitement.', alt: 'Fiche À propos de l’étude avec les détails de l’essai STEP 1' },
      s3: { title: 'Comparez', text: 'La moyenne de l’essai et la plage P10–P90 calculée à partir des résultats publiés apparaissent à côté de vos mesures pour les semaines couvertes.', alt: 'Graphique d’évolution du poids avec la courbe de référence STEP 1' },
      pdf: {
        title: 'Un résumé à montrer à votre médecin',
        text: 'Exportez vos données en rapport PDF ou en fichier CSV. C’est vous qui choisissez où l’enregistrer ou à qui l’envoyer.',
        alt: 'Aperçu du résumé PDF du traitement dans Trajectify',
      },
    },
    limits: {
      kicker: '02 — En toute transparence',
      title: 'Ce que Trajectify ne fait pas',
      notAdvice: 'Un outil de comparaison, pas un avis médical',
      items: [
        'Elle ne pose pas de diagnostic et ne juge pas l\'efficacité de votre traitement.',
        'Elle n\'estime ni ne modélise votre poids futur : aucune courbe n\'est prolongée au-delà de la dernière semaine publiée par l\'essai.',
        'Elle ne recommande ni dose ni changement de traitement.',
        'Elle n\'est pas conçue pour les situations d\'urgence.',
        'Elle s\'adresse aux personnes qui suivent un traitement prescrit par un médecin.',
      ],
      emergencyLink: 'Numéros d’urgence ↓',
      emergency: {
        lead: 'Danger vital : appelez le 112 (Europe) / 911 (Amérique du Nord)',
        countryLabel: 'Dans quel pays êtes-vous ?',
        more: 'Autres numéros et sites',
        countries: [
          { id: 'be', name: 'Belgique' },
          { id: 'fr', name: 'France' },
          { id: 'ch', name: 'Suisse' },
          { id: 'lu', name: 'Luxembourg' },
          { id: 'ca', name: 'Canada' },
          { id: 'us', name: 'États-Unis' },
          { id: 'gb', name: 'Royaume-Uni' },
          { id: 'eu', name: 'Autre pays de l’UE' },
          { id: 'other', name: 'Autre pays' },
        ],
        local: 'Appelez le numéro d’urgence local.',
        danger: 'Danger vital',
        or: 'ou',
        choose: 'Choisissez votre pays',
        life: {
          title: 'Urgence vitale',
          numbers: {
            be: [{ n: '112', note: 'urgence médicale' }],
            fr: [{ n: '15', note: 'SAMU, urgence médicale' }, { n: '112', note: 'numéro d’urgence européen' }],
            ch: [{ n: '144', note: 'urgence médicale' }],
            lu: [{ n: '112', note: 'urgence' }],
            ca: [{ n: '911', note: 'urgence' }],
            us: [{ n: '911', note: 'urgence' }],
            gb: [{ n: '999', note: 'urgence' }],
            eu: [{ n: '112', note: 'numéro d’urgence européen' }],
          },
        },
        doctor: {
          title: 'Médecin sans urgence vitale',
          by: {
            be: {
              numbers: [{ n: '1733', note: 'Médecin de garde (SPF Santé publique), hors des heures de consultation' }],
              text: 'Pas encore actif partout : dans certaines régions, le poste de garde garde son propre numéro (un message vous l’indique). Appel facturé au tarif zonal.',
              links: [{ text: 'health.belgium.be/1733', url: 'https://www.health.belgium.be/fr/1733' }],
            },
            fr: {
              numbers: [
                { n: '116 117', tel: '+33116117', note: 'Médecin de garde, gratuit, selon votre région (ex. Pays de la Loire)' },
                { n: '3624', note: 'SOS Médecins, 24 h/24 (0,15 €/min)' },
                { n: '15', note: 'Service d’accès aux soins (SAS) : le 15 n’est pas réservé aux urgences vitales' },
              ],
              links: [
                { text: 'sante.fr : 116 117', url: 'https://www.sante.fr/actualites/joindre-un-medecin-de-garde-faites-le-116-117-permanence-des-soins-ambulatoire' },
                { text: 'service-public.gouv.fr', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F33954' },
                { text: 'SOS Médecins', url: 'https://www.sosmedecins-france.fr/' },
              ],
            },
            ch: {
              text: 'Pas de numéro national : le médecin de garde dépend du canton. Vaud et Neuchâtel :',
              numbers: [{ n: '058 6 116 116', tel: '+41586116116', note: 'Centrale santé, 24 h/24, numéro non surtaxé' }],
              links: [
                { text: 'vd.ch : Centrale santé', url: 'https://www.vd.ch/sante-soins-et-handicap/dispositifs-de-soins-vaudois/centrale-sante-conseil-et-dorientation-en-cas-de-probleme-de-sante-urgent' },
                { text: 'ch.ch : urgences en Suisse', url: 'https://www.ch.ch/fr/securite-et-droit/dangers-et-urgences/' },
              ],
            },
            lu: {
              numbers: [{ n: '20 333 111', tel: '+35220333111', note: 'Maisons médicales de garde' }],
              text: 'Ouvertes de 20 h à minuit en semaine, de 8 h à minuit le week-end et les jours fériés. Après minuit, composez le 112 : l’appel est transmis au médecin de garde de la maison médicale.',
              links: [{ text: 'santesecu.public.lu', url: 'https://santesecu.public.lu/fr/urgences-gardes/services-garde/maisons-medicales.html' }],
            },
            ca: {
              text: 'Le 811 est une ligne santé gratuite (infirmières) dans plusieurs provinces. Autres provinces et territoires : consultez le site de santé de votre province.',
              numbers: [{ n: '811', note: 'Info-Santé (Québec), Health811 (Ontario), HealthLink BC, Health Link (Alberta)' }],
              links: [
                { text: 'Québec', url: 'https://www.quebec.ca/sante/trouver-une-ressource/info-sante-811' },
                { text: 'Ontario', url: 'https://www.ontario.ca/fr/page/votre-sante' },
                { text: 'Colombie-Britannique', url: 'https://www.healthlinkbc.ca/find-care/healthlink-bc-8-1-1-services' },
                { text: 'Alberta', url: 'https://www.primarycarealberta.ca/page14176.aspx' },
              ],
            },
            us: {
              text: 'Pas de numéro national de médecin de garde : appelez votre médecin ou votre assurance. Pour un centre de santé près de chez vous :',
              links: [{ text: 'findahealthcenter.hrsa.gov', url: 'https://findahealthcenter.hrsa.gov/' }],
            },
            gb: {
              numbers: [{ n: '111', note: 'NHS 111 (Angleterre), NHS 24 (Écosse), NHS 111 Wales (pays de Galles)' }],
              text: 'Irlande du Nord : pas de 111, appelez le service de garde de votre zone (numéro par zone sur nidirect).',
              links: [
                { text: '111.nhs.uk', url: 'https://111.nhs.uk/' },
                { text: 'nhs24.scot', url: 'https://www.nhs24.scot/' },
                { text: '111.wales.nhs.uk', url: 'https://111.wales.nhs.uk/' },
                { text: 'nidirect', url: 'https://www.nidirect.gov.uk/articles/gp-out-hours-service' },
              ],
            },
            eu: {
              text: 'Appelez votre médecin ou le service de garde du pays où vous êtes (votre pharmacien peut vous l’indiquer).',
            },
          },
          other: 'Votre médecin traitant ou un médecin de garde.',
        },
        poison: {
          title: 'Intoxication / surdosage',
          danger: 'Personne inconsciente, qui respire mal ou qui convulse : appelez le {n}.',
          by: {
            be: {
              numbers: [{ n: '070 245 245', tel: '+3270245245', note: 'Centre Antipoisons' }],
              links: [{ text: 'centreantipoisons.be', url: 'https://www.centreantipoisons.be/' }],
            },
            fr: {
              text: 'Pas de numéro unique : appelez le centre antipoison le plus proche de chez vous (24 h/24).',
              numbers: [
                { n: '01 40 05 48 48', tel: '+33140054848', note: 'Paris' },
                { n: '02 41 48 21 21', tel: '+33241482121', note: 'Angers' },
                { n: '05 56 96 40 80', tel: '+33556964080', note: 'Bordeaux' },
                { n: '08 00 59 59 59', tel: '+33800595959', note: 'Lille' },
                { n: '04 72 11 69 11', tel: '+33472116911', note: 'Lyon' },
                { n: '04 91 75 25 25', tel: '+33491752525', note: 'Marseille' },
                { n: '03 83 22 50 50', tel: '+33383225050', note: 'Nancy' },
                { n: '05 61 77 74 47', tel: '+33561777447', note: 'Toulouse' },
              ],
              links: [{ text: 'centres-antipoison.net', url: 'https://www.centres-antipoison.net/' }],
            },
            ch: {
              numbers: [
                { n: '145', note: 'Tox Info Suisse, 24 h/24' },
                { n: '+41 44 251 51 51', note: 'depuis l’étranger' },
              ],
              links: [{ text: 'toxinfo.ch', url: 'https://www.toxinfo.ch/startseite_fr' }],
            },
            lu: {
              numbers: [{ n: '8002 5500', note: 'Centre Antipoisons belge, qui répond aux appels du Luxembourg' }],
              links: [
                { text: 'santesecu.public.lu', url: 'https://santesecu.public.lu/fr/urgences-gardes.html' },
                { text: 'centreantipoisons.be', url: 'https://www.centreantipoisons.be/' },
              ],
            },
            ca: {
              numbers: [
                { n: '1-844-764-7669', tel: '+18447647669', note: '1-844-POISON-X, partout au Canada : vous êtes mis en relation avec votre centre antipoison' },
                { n: '1-800-463-5060', tel: '+18004635060', note: 'Québec, Centre antipoison du Québec (24 h/24)' },
                { n: '1-800-268-9017', tel: '+18002689017', note: 'Ontario, Ontario Poison Centre (24 h/24)' },
              ],
              links: [
                { text: 'Santé Canada', url: 'https://www.canada.ca/fr/sante-canada/nouvelles/2023/03/le-canada-lance-le-1-844-poison-x-un-nouveau-numero-sans-frais-pour-les-centres-antipoison.html' },
                { text: 'Centre antipoison du Québec', url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antipoison/' },
                { text: 'Ontario Poison Centre : numéros des autres provinces', url: 'https://www.ontariopoisoncentre.ca/get-help/canadian-poison-centres/' },
              ],
            },
            us: {
              numbers: [{ n: '1-800-222-1222', tel: '+18002221222', note: 'Poison Help, gratuit, 24 h/24 : vous êtes relié au centre antipoison de votre région' }],
              links: [{ text: 'poisonhelp.hrsa.gov', url: 'https://poisonhelp.hrsa.gov/' }],
            },
            gb: {
              text: 'Angleterre, Écosse et pays de Galles : appelez le 111 pour un avis. Irlande du Nord : votre médecin généraliste, ou le service de garde hors heures. Le service national d’information sur les poisons ne répond pas directement au public.',
              numbers: [{ n: '111', note: 'NHS 111 / NHS 24' }],
              links: [
                { text: 'nhs.uk : intoxication', url: 'https://www.nhs.uk/conditions/poisoning/' },
                { text: 'nidirect : médecin de garde', url: 'https://www.nidirect.gov.uk/articles/gp-out-hours-service' },
              ],
            },
            eu: {
              text: 'Appelez le centre antipoison du pays où vous êtes (votre pharmacien ou le ministère de la santé du pays peut vous donner le numéro).',
            },
          },
          other: 'En cas de danger vital, appelez les secours.',
        },
        eu: 'Le 112 est le numéro d’urgence européen : gratuit, joignable partout dans l’Union européenne, même sans crédit.',
      },
      sites: {
        label: 'Sites officiels',
        links: [
          { countries: ['be'], text: '112.be', note: 'Belgique', url: 'https://www.112.be' },
          { countries: ['gb'], text: '111.nhs.uk', note: 'Angleterre', url: 'https://111.nhs.uk' },
          { countries: ['be', 'fr', 'lu', 'eu'], text: 'Le 112 en Europe', url: 'https://digital-strategy.ec.europa.eu/fr/policies/112' },
        ],
      },
      newTab: '(nouvel onglet)',
      urgentNote: 'Pour une question sur votre traitement, sans urgence : votre médecin ou votre pharmacien. Trajectify ne donne pas d’avis médical.',
      dataTitle: 'Vos données restent sur votre appareil',
      data: 'Vos données sont stockées uniquement sur votre iPhone ou votre iPad. L\'application ne les envoie à aucun serveur ; elles ne quittent l\'appareil que si vous les exportez vous-même.',
      proTitle: 'Votre professionnel de santé',
      pro: 'Trajectify ne remplace pas l\'avis d\'un professionnel de santé. Ne commencez, ne modifiez et n\'arrêtez pas un traitement sur la base de l\'application : parlez-en à votre médecin ou à votre pharmacien.',
    },
    beta: {
      title: 'Rejoindre\nla bêta',
      intro: 'Les places sont limitées. Laissez votre adresse e-mail : nous vous écrirons quand une place sera disponible.',
      facts: [
        'iPhone et iPad, iOS 17 ou iPadOS 17 minimum',
        'Version en développement, qui peut contenir des erreurs',
        'Vos retours nous aident à l\'améliorer',
      ],
      firstName: 'Prénom',
      optional: '(facultatif)',
      email: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.fr',
      device: 'J\'utilise un iPhone ou un iPad sous iOS 17 (ou iPadOS 17) ou une version plus récente.',
      consent: 'J\'accepte que Trajectify utilise mon adresse e-mail pour m\'envoyer l\'invitation à la bêta et les informations utiles pour y participer. Je comprends que cette inscription peut indiquer que je suis un traitement.',
      news: 'J\'accepte aussi de recevoir des nouvelles de Trajectify (facultatif). Je peux me désinscrire à tout moment.',
      submit: 'Demander une invitation',
      sending: 'Envoi…',
      fine: 'Nous ne demandons que votre adresse e-mail. Comme elle peut révéler que vous suivez un traitement, nous la protégeons comme une donnée de santé. {privacy}',
      privacyLink: 'Politique de confidentialité',
      doneTitle: 'C\'est noté, merci !',
      done: 'Un e-mail de confirmation est en route vers {email}. Nous vous écrirons dès qu\'une place sera disponible. Pensez à vérifier vos courriers indésirables.',
      errors: {
        emailMissing: 'Indiquez votre adresse e-mail.',
        emailInvalid: 'Cette adresse e-mail ne semble pas valide.',
        device: 'La bêta demande un iPhone ou un iPad sous iOS 17 ou plus récent.',
        consent: 'Votre accord est nécessaire pour recevoir l\'invitation.',
        send: 'L\'inscription n\'a pas pu être envoyée. Réessayez, ou écrivez-nous à {mail}.',
      },
    },
    faq: {
      topics: 'Thèmes des questions fréquentes',
      title: 'Questions fréquentes',
      intro: 'Tout ce qu\'il faut savoir sur la bêta, l\'application et vos données.',
      groups: [
        { icon: 'flask', title: 'La bêta', items: [
          { q: 'Je n\'ai pas encore de traitement : Trajectify est-il pour moi ?', a: [
            'Trajectify est conçu pour les personnes qui suivent déjà un traitement prescrit par un médecin.',
            'Si vous envisagez un traitement, parlez-en d\'abord à votre médecin : lui seul peut juger s\'il vous convient.'] },
          { q: 'Comment se passe l\'inscription ?', a: [
            'Vous laissez votre adresse e-mail dans le formulaire ci-dessus et recevez aussitôt un e-mail de confirmation. Nous vous écrivons quand une place est disponible, avec les instructions pour installer l\'application.',
            'Les places sont attribuées au fur et à mesure de l\'ouverture de la bêta.'] },
          { q: 'Combien de temps avant de recevoir une invitation ?', a: [
            'Cela dépend du nombre de places ouvertes à chaque étape de la bêta : nous ne pouvons pas donner de date précise. Vous recevrez un e-mail dès que votre place est prête.',
            'Pensez à vérifier votre dossier de courriers indésirables.'] },
          { q: 'Sur quels appareils fonctionne Trajectify ?', a: [
            'Sur iPhone et sur iPad, à partir d\'iOS 17 et d\'iPadOS 17. Pour connaître votre version : Réglages, puis Général, puis Informations.',
            'Trajectify n\'est pas disponible sur Android.'] },
          { q: 'Qu\'est-ce qu\'on demande aux testeurs ?', a: [
            'Simplement d\'utiliser l\'application au quotidien et de nous signaler ce qui ne fonctionne pas ou n\'est pas clair : un bug, un texte difficile à comprendre, une étape compliquée.',
            'Envoyez vos retours à {mail}. Une capture d\'écran aide beaucoup.'] },
          { q: 'La version bêta est-elle stable ?', a: [
            'C\'est une version en développement : elle peut contenir des erreurs et évoluer d\'une mise à jour à l\'autre.',
            'Pensez à exporter vos données de temps en temps.'] },
          { q: 'Comment quitter la bêta ?', a: [
            'Écrivez-nous à {mail} pour ne plus recevoir nos e-mails. Vous pouvez aussi supprimer l\'application : vos données étant stockées sur votre appareil, elles sont supprimées avec elle. Exportez-les avant si vous souhaitez les garder.'] },
        ] },
        { icon: 'device', title: 'L\'application', items: [
          { q: 'Pour quels médicaments ?', a: [
            'Les médicaments dits « GLP-1 » sont des traitements sur ordonnance qui agissent comme une hormone produite par l\'intestin, le GLP-1. Le sémaglutide en fait partie ; le tirzépatide agit aussi sur une seconde hormone, le GIP.',
            'Pour le sémaglutide et le tirzépatide, à partir d\'études cliniques publiées (programmes STEP et SURMOUNT).',
            'Pour les autres médicaments, ou lorsque votre dose ou votre situation ne correspond à aucune étude, l\'application affiche « référence indisponible » et conserve vos mesures. La liste des études disponibles peut évoluer pendant la bêta.'] },
          { q: 'Que signifie la plage P10–P90 ?', a: [
            'Dans cet exemple, la plage contient environ 80 % des valeurs simulées à la semaine choisie. Elle ne prédit pas votre évolution.'] },
          { q: 'Pourquoi « référence indisponible » ?', a: [
            'La référence est indisponible si aucune étude ne correspond à votre situation, si la plage ne peut pas être calculée ou si la semaine n’est pas couverte.',
            'Dans tous les cas, vos mesures restent enregistrées et affichées.'] },
          { q: 'Et si j\'arrête mon traitement ?', a: [
            'Lorsqu\'un essai a publié le suivi de ses participants après l\'arrêt du traitement, l\'application affiche ces courbes, jusqu\'à la fin de ce suivi. Au-delà, aucune courbe n\'est affichée.'] },
          { q: 'En quelles langues est l\'application ?', a: [
            'En français, en anglais, en espagnol et en portugais.'] },
          { q: 'L\'application remplace-t-elle mon médecin ?', a: [
            'Non. Trajectify ne remplace pas l\'avis d\'un professionnel de santé. Ne commencez, ne modifiez et n\'arrêtez pas un traitement sur la base de l\'application : parlez-en à votre médecin ou à votre pharmacien.',
            'Vous pouvez en revanche lui montrer vos données grâce à l\'export PDF.'] },
        ] },
        { icon: 'lock', title: 'Vos données', items: [
          { q: 'Mes données de santé sont-elles envoyées quelque part ?', a: [
            'Non. Vos mesures de poids et vos informations de traitement sont stockées uniquement sur votre iPhone ou votre iPad. L\'application ne les envoie à aucun serveur ; elles ne quittent l\'appareil que si vous les exportez vous-même.',
            'L\'inscription à la bêta ne demande que votre adresse e-mail.'] },
          { q: 'Puis-je exporter mes données ?', a: [
            'Oui, sous deux formes : un rapport PDF, qui résume l\'évolution de votre poids et la comparaison avec l\'étude, et un fichier CSV, lisible dans un tableur. C\'est vous qui choisissez où l\'enregistrer ou à qui l\'envoyer.'] },
          { q: 'Puis-je protéger l\'accès à l\'application ?', a: [
            'Oui. Vous pouvez verrouiller l\'application avec Face ID ou Touch ID (ou le code de votre appareil), ou avec un code à 6 chiffres propre à l\'application.'] },
          { q: 'Que faites-vous de mon adresse e-mail ?', a: [
            'Elle sert à vous envoyer l\'invitation et les informations sur la bêta, et nos nouvelles seulement si vous avez coché la case prévue. Elle est enregistrée dans un tableur Google Sheets de notre compte Google. L\'e-mail de confirmation d\'inscription part de ce compte ; nos autres e-mails partent de notre messagerie iCloud (Apple).',
            'La durée de conservation et vos droits sont détaillés dans la {privacy}.',
            'Pour la faire supprimer, écrivez à {mail}.'] },
          { q: 'Une autre question ?', a: ['Écrivez-nous à {mail}, nous vous répondrons.'] },
        ] },
      ],
    },
    footer: {
      prelim: 'Version préliminaire : l\'application est encore en développement et peut contenir des erreurs. Trajectify ne remplace pas l\'avis d\'un professionnel de santé.',
      contactLabel: 'Contact',
      info: 'Informations',
      contact: '{mail}',
      legal: 'Mentions légales',
      privacy: 'Confidentialité',
      illustration: 'Illustration 3D inspirée des rubans moléculaires. © 2026 Polarrys',
    },
  },

  en: {
    meta: {
      title: 'Trajectify - Join the beta',
      description: 'Track your weight on a GLP-1 medicine and compare it with references derived from clinical trials. Beta on iPhone and iPad.',
    },
    nav: { short: 'Join', cta: 'Join the beta', joined: 'Thanks for joining the beta', language: 'Language', badge: 'Beta', sections: 'Page sections', questions: 'Questions', test: 'The curve test' },
    hero: {
      demo: 'Demo steps',
      steps: ['Enter your treatment', 'Add your weigh-ins', 'Compare with the trial', 'Understand the result', 'Share it with your doctor'],
      phrases: ['Choose your medication and your dose.', 'Enter your weight each time you step on the scale.', 'Place your weigh-ins within the range calculated from the published results for your treatment.', 'Read the explanation and find the study behind it.', 'Export a PDF summary for your next appointment.'],
      eyebrow: 'Private beta · iPhone and iPad',
      title: 'Track your weight',
      titleAccent: 'on GLP‑1',
      demoHeading: ' · The demo',
      notices: [
        { title: 'Which treatment are you on?', detail: 'Semaglutide · 2.4 mg' },
        { title: 'How much do you weigh today?', detail: '91.8 kg · data stored on the device' },
        { title: 'Compared with 1,306 simulated points', detail: 'Semaglutide arm · STEP 1 · week 16. P10–P90 range calculated from published results.' },
        { title: 'Published source', detail: 'STEP 1 · Wilding et al. · NEJM 2021' },
        { title: 'Summary ready', detail: 'To show your doctor. You choose who to send it to.' },
      ],
      pause: 'Pause',
      play: 'Play',
      guarantees: [
        'iPhone and iPad · iOS 17 or iPadOS 17 minimum',
        'References derived from STEP and SURMOUNT trial results',
        'Your weigh-ins stay on this device unless you export them',
      ],
      lead: 'Compare it with the curves from clinical trials. Your data stays on your device.',
      cta: 'Join the beta',
      more: 'How it works',
    },
    how: {
      kicker: 'How it works',
      title: 'Three steps, nothing more',
      intro: 'You log your weight, Trajectify does the rest.',
      s1: { title: 'Log your weight', text: 'The app keeps your measurements and shows how they change over time.', alt: 'Weigh-in history in Trajectify' },
      s2: { title: 'A published study as a reference', text: 'Trajectify selects a published clinical study that matches your treatment.', alt: 'About the study screen with details of the STEP 1 trial' },
      s3: { title: 'Compare', text: 'Your measurements appear alongside the trial mean and a P10–P90 range derived from published results for the weeks covered.', alt: 'Weight chart with the STEP 1 reference curve' },
      pdf: {
        title: 'A summary to show your doctor',
        text: 'Export your data as a PDF report or a CSV file. You choose where to save it or who to send it to.',
        alt: 'Preview of the Trajectify treatment summary PDF',
      },
    },
    limits: {
      kicker: '02 — Full transparency',
      title: 'What Trajectify does not do',
      notAdvice: 'A comparison tool, not medical advice',
      items: [
        'It does not make a diagnosis and does not judge whether your treatment works.',
        'It does not estimate or model your future weight: no curve is extended beyond the last week published by the trial.',
        'It does not recommend a dose or a change of treatment.',
        'It is not designed for emergencies.',
        'It is intended for people following a treatment prescribed by a doctor.',
      ],
      emergencyLink: 'Emergency numbers ↓',
      emergency: {
        lead: 'Life-threatening emergency: call 112 (Europe) / 911 (North America)',
        countryLabel: 'Which country are you in?',
        more: 'Other numbers and websites',
        countries: [
          { id: 'be', name: 'Belgium' },
          { id: 'fr', name: 'France' },
          { id: 'ch', name: 'Switzerland' },
          { id: 'lu', name: 'Luxembourg' },
          { id: 'ca', name: 'Canada' },
          { id: 'us', name: 'United States' },
          { id: 'gb', name: 'United Kingdom' },
          { id: 'eu', name: 'Other EU country' },
          { id: 'other', name: 'Other country' },
        ],
        local: 'Call your local emergency number.',
        danger: 'Life-threatening emergency',
        or: 'or',
        choose: 'Choose your country',
        life: {
          title: 'Life-threatening emergency',
          numbers: {
            be: [{ n: '112', note: 'medical emergency' }],
            fr: [{ n: '15', note: 'SAMU, medical emergency' }, { n: '112', note: 'European emergency number' }],
            ch: [{ n: '144', note: 'medical emergency' }],
            lu: [{ n: '112', note: 'emergency' }],
            ca: [{ n: '911', note: 'emergency' }],
            us: [{ n: '911', note: 'emergency' }],
            gb: [{ n: '999', note: 'emergency' }],
            eu: [{ n: '112', note: 'European emergency number' }],
          },
        },
        doctor: {
          title: 'Non-emergency medical care',
          by: {
            be: {
              numbers: [{ n: '1733', note: 'Out-of-hours GP (FPS Public Health), outside surgery hours' }],
              text: 'Not available everywhere yet: in some areas the on-call post still has its own number (a message tells you). Calls are charged at the zonal rate.',
              links: [{ text: 'health.belgium.be/1733', url: 'https://www.health.belgium.be/en/1733' }],
            },
            fr: {
              numbers: [
                { n: '116 117', tel: '+33116117', note: 'On-call GP, free, depending on your region (e.g. Pays de la Loire)' },
                { n: '3624', note: 'SOS Médecins, 24/7 (€0.15/min)' },
                { n: '15', note: 'Access to care service (SAS): 15 is not reserved for life-threatening emergencies' },
              ],
              links: [
                { text: 'sante.fr: 116 117 (in French)', url: 'https://www.sante.fr/actualites/joindre-un-medecin-de-garde-faites-le-116-117-permanence-des-soins-ambulatoire' },
                { text: 'service-public.gouv.fr', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F33954?lang=en' },
                { text: 'SOS Médecins (in French)', url: 'https://www.sosmedecins-france.fr/' },
              ],
            },
            ch: {
              text: 'No national number: the on-call doctor depends on the canton. Vaud and Neuchâtel:',
              numbers: [{ n: '058 6 116 116', tel: '+41586116116', note: 'Centrale santé, 24/7, not a premium-rate number' }],
              links: [
                { text: 'vd.ch: Centrale santé (in French)', url: 'https://www.vd.ch/sante-soins-et-handicap/dispositifs-de-soins-vaudois/centrale-sante-conseil-et-dorientation-en-cas-de-probleme-de-sante-urgent' },
                { text: 'ch.ch: emergencies in Switzerland', url: 'https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/' },
              ],
            },
            lu: {
              numbers: [{ n: '20 333 111', tel: '+35220333111', note: 'On-call medical centres (maisons médicales)' }],
              text: 'Open 8 pm to midnight on weekdays, 8 am to midnight on weekends and public holidays. After midnight, call 112: the call is passed on to the on-call doctor at the medical centre.',
              links: [{ text: 'santesecu.public.lu', url: 'https://santesecu.public.lu/en/urgences-gardes/services-garde/maisons-medicales.html' }],
            },
            ca: {
              text: '811 is a free health line (nurses) in several provinces. Other provinces and territories: check your province’s health website.',
              numbers: [{ n: '811', note: 'Info-Santé (Québec), Health811 (Ontario), HealthLink BC, Health Link (Alberta)' }],
              links: [
                { text: 'Québec', url: 'https://www.quebec.ca/en/health/finding-a-resource/info-sante-811' },
                { text: 'Ontario', url: 'https://www.ontario.ca/page/your-health' },
                { text: 'British Columbia', url: 'https://www.healthlinkbc.ca/find-care/healthlink-bc-8-1-1-services' },
                { text: 'Alberta', url: 'https://www.primarycarealberta.ca/page14176.aspx' },
              ],
            },
            us: {
              text: 'There is no national on-call doctor number: call your doctor or your insurer. To find a health centre near you:',
              links: [{ text: 'findahealthcenter.hrsa.gov', url: 'https://findahealthcenter.hrsa.gov/' }],
            },
            gb: {
              numbers: [{ n: '111', note: 'NHS 111 (England), NHS 24 (Scotland), NHS 111 Wales' }],
              text: 'Northern Ireland: no 111, call the GP out-of-hours service for your area (numbers by area on nidirect).',
              links: [
                { text: '111.nhs.uk', url: 'https://111.nhs.uk/' },
                { text: 'nhs24.scot', url: 'https://www.nhs24.scot/' },
                { text: '111.wales.nhs.uk', url: 'https://111.wales.nhs.uk/' },
                { text: 'nidirect', url: 'https://www.nidirect.gov.uk/articles/gp-out-hours-service' },
              ],
            },
            eu: {
              text: 'Call your doctor or the on-call medical service of the country you are in (a pharmacist can tell you how).',
            },
          },
          other: 'Your own doctor or an on-call doctor.',
        },
        poison: {
          title: 'Poisoning / overdose',
          danger: 'Person unconscious, struggling to breathe or having convulsions: call {n}.',
          by: {
            be: {
              numbers: [{ n: '070 245 245', tel: '+3270245245', note: 'Poison Control Centre (Centre Antipoisons)' }],
              links: [{ text: 'centreantipoisons.be', url: 'https://www.centreantipoisons.be/' }],
            },
            fr: {
              text: 'No single number: call the poison centre closest to you (24/7).',
              numbers: [
                { n: '01 40 05 48 48', tel: '+33140054848', note: 'Paris' },
                { n: '02 41 48 21 21', tel: '+33241482121', note: 'Angers' },
                { n: '05 56 96 40 80', tel: '+33556964080', note: 'Bordeaux' },
                { n: '08 00 59 59 59', tel: '+33800595959', note: 'Lille' },
                { n: '04 72 11 69 11', tel: '+33472116911', note: 'Lyon' },
                { n: '04 91 75 25 25', tel: '+33491752525', note: 'Marseille' },
                { n: '03 83 22 50 50', tel: '+33383225050', note: 'Nancy' },
                { n: '05 61 77 74 47', tel: '+33561777447', note: 'Toulouse' },
              ],
              links: [{ text: 'centres-antipoison.net (in French)', url: 'https://www.centres-antipoison.net/' }],
            },
            ch: {
              numbers: [
                { n: '145', note: 'Tox Info Suisse, 24/7' },
                { n: '+41 44 251 51 51', note: 'from abroad' },
              ],
              links: [{ text: 'toxinfo.ch', url: 'https://www.toxinfo.ch/startseite_en' }],
            },
            lu: {
              numbers: [{ n: '8002 5500', note: 'Belgian Poison Control Centre, which answers calls from Luxembourg' }],
              links: [
                { text: 'santesecu.public.lu', url: 'https://santesecu.public.lu/en/urgences-gardes.html' },
                { text: 'centreantipoisons.be', url: 'https://www.centreantipoisons.be/' },
              ],
            },
            ca: {
              numbers: [
                { n: '1-844-764-7669', tel: '+18447647669', note: '1-844-POISON-X, anywhere in Canada: you are put through to your poison centre' },
                { n: '1-800-463-5060', tel: '+18004635060', note: 'Québec, Centre antipoison du Québec (24/7)' },
                { n: '1-800-268-9017', tel: '+18002689017', note: 'Ontario, Ontario Poison Centre (24/7)' },
              ],
              links: [
                { text: 'Health Canada', url: 'https://www.canada.ca/en/health-canada/news/2023/03/canada-launches-new-toll-free-1-844-poison-x-number-for-poison-centres.html' },
                { text: 'Québec Poison Control Centre', url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antipoison/en/a-propos/contact-us' },
                { text: 'Ontario Poison Centre: numbers for other provinces', url: 'https://www.ontariopoisoncentre.ca/get-help/canadian-poison-centres/' },
              ],
            },
            us: {
              numbers: [{ n: '1-800-222-1222', tel: '+18002221222', note: 'Poison Help, free, 24/7: you are put through to the poison centre for your area' }],
              links: [{ text: 'poisonhelp.hrsa.gov', url: 'https://poisonhelp.hrsa.gov/' }],
            },
            gb: {
              text: 'England, Scotland and Wales: call 111 for advice. Northern Ireland: your GP, or the out-of-hours GP service. The national poisons information service does not answer the public directly.',
              numbers: [{ n: '111', note: 'NHS 111 / NHS 24' }],
              links: [
                { text: 'nhs.uk: poisoning', url: 'https://www.nhs.uk/conditions/poisoning/' },
                { text: 'nidirect: out-of-hours GP', url: 'https://www.nidirect.gov.uk/articles/gp-out-hours-service' },
              ],
            },
            eu: {
              text: 'Call the poison centre of the country you are in (a pharmacist or the country’s health ministry can give you the number).',
            },
          },
          other: 'If life is in danger, call emergency services.',
        },
        eu: '112 is the European emergency number: free, reachable anywhere in the European Union, even without credit.',
      },
      sites: {
        label: 'Official sites',
        links: [
          { countries: ['be'], text: '112.be', note: 'Belgium', url: 'https://www.112.be' },
          { countries: ['gb'], text: '111.nhs.uk', note: 'England', url: 'https://111.nhs.uk' },
          { countries: ['be', 'fr', 'lu', 'eu'], text: '112 in Europe', url: 'https://digital-strategy.ec.europa.eu/en/policies/112' },
        ],
      },
      newTab: '(new tab)',
      urgentNote: 'For a question about your treatment, when it is not urgent: your doctor or pharmacist. Trajectify does not give medical advice.',
      dataTitle: 'Your data stays on your device',
      data: 'Your data is stored only on your iPhone or iPad. The app does not send it to any server; it leaves the device only if you export it yourself.',
      proTitle: 'Your healthcare professional',
      pro: 'Trajectify does not replace the advice of a healthcare professional. Do not start, change or stop a treatment based on the app: talk to your doctor or pharmacist.',
    },
    beta: {
      title: 'Join\nthe beta',
      intro: 'Places are limited. Leave your email address and we will write to you when a place is available.',
      facts: [
        'iPhone and iPad, iOS 17 or iPadOS 17 minimum',
        'Version in development, which may contain errors',
        'Your feedback helps us improve it',
      ],
      firstName: 'First name',
      optional: '(optional)',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      device: 'I use an iPhone or iPad running iOS 17 (or iPadOS 17) or later.',
      consent: 'I agree that Trajectify may use my email address to send me the beta invitation and the information I need to take part. I understand that signing up may indicate that I am on a treatment.',
      news: 'I also agree to receive news from Trajectify (optional). I can unsubscribe at any time.',
      submit: 'Request an invitation',
      sending: 'Sending…',
      fine: 'We only ask for your email address. Since it may reveal that you are on a treatment, we protect it as health data. {privacy}',
      privacyLink: 'Privacy policy',
      doneTitle: 'Thank you, you are on the list!',
      done: 'A confirmation email is on its way to {email}. We will write to you as soon as a place is available. Remember to check your spam folder.',
      errors: {
        emailMissing: 'Please enter your email address.',
        emailInvalid: 'This email address does not look valid.',
        device: 'The beta requires an iPhone or iPad running iOS 17 or later.',
        consent: 'Your consent is needed to receive the invitation.',
        send: 'Your sign-up could not be sent. Please try again, or write to us at {mail}.',
      },
    },
    faq: {
      topics: 'Frequently asked question topics',
      title: 'Frequently asked questions',
      intro: 'Everything you need to know about the beta, the app and your data.',
      groups: [
        { icon: 'flask', title: 'The beta', items: [
          { q: 'I am not on a treatment yet: is Trajectify for me?', a: [
            'Trajectify is designed for people who are already following a treatment prescribed by a doctor.',
            'If you are considering a treatment, talk to your doctor first: only they can judge whether it suits you.'] },
          { q: 'How does signing up work?', a: [
            'Leave your email address in the form above and you will receive a confirmation email right away. We will write to you when a place is available, with instructions to install the app.',
            'Places are allocated as the beta opens up.'] },
          { q: 'How long until I get an invitation?', a: [
            'It depends on how many places open at each stage of the beta, so we cannot give a precise date. You will receive an email as soon as your place is ready.',
            'Remember to check your spam folder.'] },
          { q: 'Which devices does Trajectify run on?', a: [
            'iPhone and iPad, from iOS 17 and iPadOS 17. To check your version: Settings, then General, then About.',
            'Trajectify is not available on Android.'] },
          { q: 'What do you ask of beta testers?', a: [
            'Simply use the app day to day and tell us what does not work or is not clear: a bug, a confusing text, a complicated step.',
            'Send your feedback to {mail}. A screenshot helps a lot.'] },
          { q: 'Is the beta version stable?', a: [
            'It is a version in development: it may contain errors and change from one update to the next.',
            'Remember to export your data from time to time.'] },
          { q: 'How do I leave the beta?', a: [
            'Write to us at {mail} to stop receiving our emails. You can also delete the app: since your data is stored on your device, it is deleted with it. Export it first if you want to keep it.'] },
        ] },
        { icon: 'device', title: 'The app', items: [
          { q: 'Which medicines are covered?', a: [
            '“GLP-1” medicines are prescription treatments that act like a hormone made by the gut, GLP-1. Semaglutide is one of them; tirzepatide also acts on a second hormone, GIP.',
            'Semaglutide and tirzepatide, based on published clinical studies (STEP and SURMOUNT programmes).',
            'For other medicines, or when your dose or situation does not match any study, the app shows “reference unavailable” and keeps your measurements. The list of available studies may change during the beta.'] },
          { q: 'What does the P10–P90 range mean?', a: [
            'In this example, the range contains about 80% of simulated values for the selected week. It does not predict your progress.'] },
          { q: 'Why “reference unavailable”?', a: [
            'The reference is unavailable if no study matches your situation, the range cannot be calculated or the week is outside the study period.',
            'In every case, your measurements stay recorded and displayed.'] },
          { q: 'What if I stop my treatment?', a: [
            'When a trial has published the follow-up of its participants after they stopped treatment, the app shows those curves, up to the end of that follow-up. Beyond that, no curve is shown.'] },
          { q: 'Which languages is the app in?', a: [
            'English, French, Spanish and Portuguese.'] },
          { q: 'Does the app replace my doctor?', a: [
            'No. Trajectify does not replace the advice of a healthcare professional. Do not start, change or stop a treatment based on the app: talk to your doctor or pharmacist.',
            'You can, however, show them your data with the PDF export.'] },
        ] },
        { icon: 'lock', title: 'Your data', items: [
          { q: 'Is my health data sent anywhere?', a: [
            'No. Your weight measurements and treatment details are stored only on your iPhone or iPad. The app does not send them to any server; they leave the device only if you export them yourself.',
            'Signing up for the beta only asks for your email address.'] },
          { q: 'Can I export my data?', a: [
            'Yes, in two forms: a PDF report summarising how your weight has changed and the comparison with the study, and a CSV file you can open in a spreadsheet. You choose where to save it or who to send it to.'] },
          { q: 'Can I protect access to the app?', a: [
            'Yes. You can lock the app with Face ID or Touch ID (or your device passcode), or with a 6-digit code specific to the app.'] },
          { q: 'What do you do with my email address?', a: [
            'It is used to send you the invitation and information about the beta, and our news only if you ticked the box for it. It is stored in a Google Sheets spreadsheet in our Google account. The confirmation email is sent from that account; our other emails are sent from our iCloud (Apple) mailbox.',
            'How long we keep it and your rights are set out in the {privacy}.',
            'To have it deleted, write to {mail}.'] },
          { q: 'Another question?', a: ['Write to us at {mail} and we will get back to you.'] },
        ] },
      ],
    },
    footer: {
      prelim: 'Pre-release version: the app is still in development and may contain errors. Trajectify does not replace the advice of a healthcare professional.',
      contactLabel: 'Contact',
      info: 'Information',
      contact: '{mail}',
      legal: 'Legal notice',
      privacy: 'Privacy',
      illustration: '3D illustration inspired by molecular ribbons. © 2026 Polarrys',
    },
  },

  es: {
    meta: {
      title: 'Trajectify - Unirse a la beta',
      description: 'Siga su peso durante un tratamiento con GLP-1 y compárelo con las curvas publicadas por ensayos clínicos. Beta en iPhone y iPad.',
    },
    nav: { cta: 'Unirse a la beta', joined: 'Gracias por unirse a la beta', language: 'Idioma', badge: 'Beta', test: 'El test de la curva' },
    hero: {
      demo: 'Pasos de la demostración',
      steps: ['Registra tu tratamiento', 'Añade un peso', 'Compara con el ensayo', 'Entiende el resultado', 'Comparte con tu médico'],
      eyebrow: 'Beta privada en iPhone y iPad',
      title: 'Siga su peso con GLP-1',
      lead: 'Compárelo con las curvas de los ensayos clínicos. Sus datos se quedan en su dispositivo.',
      cta: 'Unirse a la beta',
      more: 'Cómo funciona',
      audience: 'Para personas que siguen un tratamiento GLP-1 prescrito por su médico (semaglutida o tirzepatida).',
    },
    how: {
      kicker: 'Cómo funciona',
      title: 'Tres pasos, nada más',
      intro: 'Usted anota su peso, Trajectify se encarga del resto.',
      s1: { title: 'Anote su peso', text: 'La aplicación guarda sus mediciones y muestra su evolución en el tiempo.' },
      s2: { title: 'Un estudio publicado como referencia', text: 'Trajectify selecciona un estudio clínico publicado que corresponde a su tratamiento.' },
      s3: { title: 'Compare', text: 'La media y el rango P10-P90 publicados por el estudio aparecen junto a sus mediciones, solo para las semanas que cubre el estudio.' },
    },
    limits: {
      kicker: 'Con total transparencia',
      title: 'Lo que Trajectify no hace',
      notAdvice: 'Una herramienta de comparación, no un consejo médico',
      items: [
        'No establece ningún diagnóstico ni juzga la eficacia de su tratamiento.',
        'No estima ni modeliza su peso futuro: ninguna curva se prolonga más allá de la última semana publicada por el ensayo.',
        'No recomienda ninguna dosis ni ningún cambio de tratamiento.',
        'No está diseñada para situaciones de urgencia.',
        'Está dirigida a personas que siguen un tratamiento prescrito por un médico.',
      ],
      urgentTitle: 'Si un síntoma le preocupa',
      urgent: 'Dolor de vientre intenso que no cede, vómitos repetidos, mareo o desmayo: llame al 112. Ante cualquier efecto adverso, hable con su médico o su farmacéutico; también puede notificarlo en notificaram.es.',
      dataTitle: 'Sus datos se quedan en su dispositivo',
      data: 'Sus datos se almacenan únicamente en su iPhone o iPad. La aplicación no los envía a ningún servidor; solo salen del dispositivo si usted mismo los exporta.',
      proTitle: 'Su profesional sanitario',
      pro: 'Trajectify no sustituye el consejo de un profesional sanitario. No inicie, modifique ni interrumpa un tratamiento basándose en la aplicación: consulte a su médico o a su farmacéutico.',
    },
    beta: {
      kicker: 'Beta privada',
      title: 'Unirse a la beta',
      intro: 'Las plazas son limitadas. Deje su correo electrónico y le escribiremos cuando haya una plaza disponible.',
      facts: [
        'iPhone y iPad, iOS 17 o iPadOS 17 como mínimo',
        'Versión en desarrollo, que puede contener errores',
        'Sus comentarios nos ayudan a mejorarla',
      ],
      firstName: 'Nombre',
      optional: '(opcional)',
      email: 'Correo electrónico',
      emailPlaceholder: 'usted@ejemplo.es',
      device: 'Uso un iPhone o un iPad con iOS 17 (o iPadOS 17) o una versión posterior.',
      consent: 'Acepto que Trajectify utilice mi correo electrónico para enviarme la invitación a la beta y la información necesaria para participar. Entiendo que esta inscripción puede indicar que sigo un tratamiento.',
      news: 'También acepto recibir noticias de Trajectify (opcional). Puedo darme de baja en cualquier momento.',
      submit: 'Solicitar una invitación',
      sending: 'Enviando…',
      fine: 'Solo le pedimos su correo electrónico. Como puede revelar que sigue un tratamiento, lo protegemos como un dato de salud. {privacy}',
      privacyLink: 'Política de privacidad (en francés)',
      doneTitle: '¡Anotado, gracias!',
      done: 'Un correo de confirmación va de camino a {email}. Le escribiremos en cuanto haya una plaza disponible. Revise también su carpeta de correo no deseado.',
      errors: {
        emailMissing: 'Indique su correo electrónico.',
        emailInvalid: 'Este correo electrónico no parece válido.',
        device: 'La beta requiere un iPhone o un iPad con iOS 17 o posterior.',
        consent: 'Su consentimiento es necesario para recibir la invitación.',
        send: 'No se ha podido enviar la inscripción. Inténtelo de nuevo o escríbanos a {mail}.',
      },
    },
    faq: {
      kicker: 'Preguntas',
      title: 'Preguntas frecuentes',
      intro: 'Todo lo que necesita saber sobre la beta, la aplicación y sus datos.',
      groups: [
        { icon: 'flask', title: 'La beta', items: [
          { q: 'Todavía no tengo tratamiento: ¿Trajectify es para mí?', a: [
            'Trajectify está pensado para personas que ya siguen un tratamiento prescrito por un médico.',
            'Si está pensando en un tratamiento, hable primero con su médico: solo él puede valorar si le conviene.'] },
          { q: '¿Cómo funciona la inscripción?', a: [
            'Deje su correo electrónico en el formulario de arriba y recibirá enseguida un correo de confirmación. Le escribiremos cuando haya una plaza disponible, con las instrucciones para instalar la aplicación.',
            'Las plazas se asignan a medida que se abre la beta.'] },
          { q: '¿Cuánto tardaré en recibir una invitación?', a: [
            'Depende del número de plazas que se abran en cada etapa de la beta, por lo que no podemos dar una fecha concreta. Recibirá un correo en cuanto su plaza esté lista.',
            'Revise también su carpeta de correo no deseado.'] },
          { q: '¿En qué dispositivos funciona Trajectify?', a: [
            'En iPhone y en iPad, a partir de iOS 17 y iPadOS 17. Para conocer su versión: Ajustes, luego General, luego Información.',
            'Trajectify no está disponible en Android.'] },
          { q: '¿Qué se pide a los participantes de la beta?', a: [
            'Simplemente que usen la aplicación en su día a día y nos indiquen lo que no funciona o no está claro: un error, un texto difícil de entender, un paso complicado.',
            'Envíe sus comentarios a {mail}. Una captura de pantalla ayuda mucho.'] },
          { q: '¿La versión beta es estable?', a: [
            'Es una versión en desarrollo: puede contener errores y cambiar de una actualización a otra.',
            'Recuerde exportar sus datos de vez en cuando.'] },
          { q: '¿Cómo dejar la beta?', a: [
            'Escríbanos a {mail} para dejar de recibir nuestros correos. También puede eliminar la aplicación: como sus datos se almacenan en su dispositivo, se eliminan con ella. Expórtelos antes si desea conservarlos.'] },
        ] },
        { icon: 'device', title: 'La aplicación', items: [
          { q: '¿Para qué medicamentos?', a: [
            'Los medicamentos llamados «GLP-1» son tratamientos con receta que actúan como una hormona producida por el intestino, el GLP-1. La semaglutida es uno de ellos; la tirzepatida actúa también sobre una segunda hormona, el GIP.',
            'Para la semaglutida y la tirzepatida, a partir de estudios clínicos publicados (programas STEP y SURMOUNT).',
            'Para otros medicamentos, o cuando su dosis o su situación no corresponde a ningún estudio, la aplicación indica «referencia no disponible» y conserva sus mediciones. La lista de estudios disponibles puede cambiar durante la beta.'] },
          { q: '¿Qué significa el rango P10-P90?', a: [
            'En un estudio clínico, en una semana dada, el 10 % de los participantes se situaba por debajo del valor P10 y el 10 % por encima del valor P90. El rango P10-P90 agrupa, por tanto, al 80 % de los participantes. La media es el valor medio del conjunto de los participantes.',
            'Estas cifras describen a los participantes del estudio. No dicen nada sobre lo que ocurrirá en su caso.'] },
          { q: '¿Por qué «referencia no disponible»?', a: [
            'La aplicación solo muestra una curva de estudio cuando está publicada para su situación. Indica «referencia no disponible» cuando ningún estudio corresponde a su tratamiento, cuando el rango P10-P90 no se ha publicado, o más allá de la última semana cubierta por el estudio.',
            'En todos los casos, sus mediciones siguen registradas y visibles.'] },
          { q: '¿Y si interrumpo mi tratamiento?', a: [
            'Cuando un ensayo ha publicado el seguimiento de sus participantes después de interrumpir el tratamiento, la aplicación muestra esas curvas hasta el final de ese seguimiento. Más allá, no se muestra ninguna curva.'] },
          { q: '¿En qué idiomas está la aplicación?', a: [
            'En español, francés, inglés y portugués.'] },
          { q: '¿La aplicación sustituye a mi médico?', a: [
            'No. Trajectify no sustituye el consejo de un profesional sanitario. No inicie, modifique ni interrumpa un tratamiento basándose en la aplicación: consulte a su médico o a su farmacéutico.',
            'En cambio, puede mostrarle sus datos con la exportación en PDF.'] },
        ] },
        { icon: 'lock', title: 'Sus datos', items: [
          { q: '¿Se envían mis datos de salud a algún sitio?', a: [
            'No. Sus mediciones de peso y la información de su tratamiento se almacenan únicamente en su iPhone o iPad. La aplicación no los envía a ningún servidor; solo salen del dispositivo si usted mismo los exporta.',
            'La inscripción en la beta solo pide su correo electrónico.'] },
          { q: '¿Puedo exportar mis datos?', a: [
            'Sí, de dos formas: un informe PDF, que resume la evolución de su peso y la comparación con el estudio, y un archivo CSV, que se abre en una hoja de cálculo. Usted elige dónde guardarlo o a quién enviarlo.'] },
          { q: '¿Puedo proteger el acceso a la aplicación?', a: [
            'Sí. Puede bloquear la aplicación con Face ID o Touch ID (o el código de su dispositivo), o con un código de 6 dígitos propio de la aplicación.'] },
          { q: '¿Qué hacen con mi correo electrónico?', a: [
            'Sirve para enviarle la invitación y la información sobre la beta, y nuestras noticias solo si marcó la casilla correspondiente. Se guarda en una hoja de cálculo de Google Sheets de nuestra cuenta de Google. El correo de confirmación sale de esa cuenta; nuestros demás correos salen de nuestro correo de iCloud (Apple).',
            'El plazo de conservación y sus derechos se detallan en la {privacy}.',
            'Para que lo eliminemos, escriba a {mail}.'] },
          { q: '¿Otra pregunta?', a: ['Escríbanos a {mail} y le contestaremos.'] },
        ] },
      ],
    },
    footer: {
      prelim: 'Versión preliminar: la aplicación sigue en desarrollo y puede contener errores. Trajectify no sustituye el consejo de un profesional sanitario.',
      contact: 'Contacto: {mail}',
      legal: 'Aviso legal',
      privacy: 'Privacidad',
      illustration: 'Ilustración 3D inspirada en las cintas moleculares. © 2026 Polarrys',
    },
  },

  pt: {
    meta: {
      title: 'Trajectify - Aderir à beta',
      description: 'Acompanhe o seu peso durante um tratamento com GLP-1 e compare-o com as curvas publicadas por ensaios clínicos. Beta em iPhone e iPad.',
    },
    nav: { cta: 'Aderir à beta', joined: 'Obrigado por aderir à beta', language: 'Idioma', badge: 'Beta', test: 'O teste da curva' },
    hero: {
      demo: 'Passos da demonstração',
      steps: ['Registe o seu tratamento', 'Adicione uma pesagem', 'Compare com o ensaio', 'Compreenda o resultado', 'Partilhe com o seu médico'],
      eyebrow: 'Beta privada em iPhone e iPad',
      title: 'Acompanhe o seu peso com GLP-1',
      lead: 'Compare-o com as curvas dos ensaios clínicos. Os seus dados ficam no seu dispositivo.',
      cta: 'Aderir à beta',
      more: 'Como funciona',
      audience: 'Para pessoas que seguem um tratamento GLP-1 receitado pelo seu médico (semaglutida ou tirzepatida).',
    },
    how: {
      kicker: 'Como funciona',
      title: 'Três passos, nada mais',
      intro: 'Regista o seu peso, o Trajectify trata do resto.',
      s1: { title: 'Registe o seu peso', text: 'A aplicação guarda as suas medições e mostra a sua evolução ao longo do tempo.' },
      s2: { title: 'Um estudo publicado como referência', text: 'O Trajectify seleciona um estudo clínico publicado que corresponde ao seu tratamento.' },
      s3: { title: 'Compare', text: 'A média e o intervalo P10-P90 publicados pelo estudo aparecem ao lado das suas medições, apenas para as semanas abrangidas pelo estudo.' },
    },
    limits: {
      kicker: 'Com total transparência',
      title: 'O que o Trajectify não faz',
      notAdvice: 'Uma ferramenta de comparação, não um aconselhamento médico',
      items: [
        'Não faz diagnósticos nem avalia a eficácia do seu tratamento.',
        'Não estima nem modela o seu peso futuro: nenhuma curva é prolongada para além da última semana publicada pelo ensaio.',
        'Não recomenda doses nem alterações de tratamento.',
        'Não foi concebida para situações de emergência.',
        'Destina-se a pessoas que seguem um tratamento receitado por um médico.',
      ],
      urgentTitle: 'Se um sintoma o preocupar',
      urgent: 'Dor de barriga intensa que não passa, vómitos repetidos, sensação de desmaio: ligue 112. Perante qualquer efeito indesejável, fale com o seu médico ou farmacêutico; também o pode notificar no Portal RAM do INFARMED.',
      dataTitle: 'Os seus dados ficam no seu dispositivo',
      data: 'Os seus dados são guardados apenas no seu iPhone ou iPad. A aplicação não os envia para nenhum servidor; só saem do dispositivo se os exportar por iniciativa própria.',
      proTitle: 'O seu profissional de saúde',
      pro: 'O Trajectify não substitui o aconselhamento de um profissional de saúde. Não inicie, altere nem interrompa um tratamento com base na aplicação: fale com o seu médico ou farmacêutico.',
    },
    beta: {
      kicker: 'Beta privada',
      title: 'Aderir à beta',
      intro: 'As vagas são limitadas. Deixe o seu e-mail e escrevemos-lhe quando houver uma vaga disponível.',
      facts: [
        'iPhone e iPad, iOS 17 ou iPadOS 17 no mínimo',
        'Versão em desenvolvimento, que pode conter erros',
        'As suas sugestões ajudam-nos a melhorá-la',
      ],
      firstName: 'Nome próprio',
      optional: '(opcional)',
      email: 'Endereço de e-mail',
      emailPlaceholder: 'voce@exemplo.pt',
      device: 'Utilizo um iPhone ou um iPad com iOS 17 (ou iPadOS 17) ou uma versão mais recente.',
      consent: 'Aceito que o Trajectify utilize o meu e-mail para me enviar o convite para a beta e as informações necessárias para participar. Compreendo que esta inscrição pode indicar que sigo um tratamento.',
      news: 'Aceito também receber notícias do Trajectify (facultativo). Posso cancelar a subscrição a qualquer momento.',
      submit: 'Pedir um convite',
      sending: 'A enviar…',
      fine: 'Só pedimos o seu e-mail. Como pode revelar que segue um tratamento, protegemo-lo como um dado de saúde. {privacy}',
      privacyLink: 'Política de privacidade (em francês)',
      doneTitle: 'Registado, obrigado!',
      done: 'Um e-mail de confirmação está a caminho de {email}. Escreveremos assim que houver uma vaga disponível. Verifique também a sua pasta de spam.',
      errors: {
        emailMissing: 'Indique o seu endereço de e-mail.',
        emailInvalid: 'Este endereço de e-mail não parece válido.',
        device: 'A beta requer um iPhone ou um iPad com iOS 17 ou mais recente.',
        consent: 'O seu consentimento é necessário para receber o convite.',
        send: 'Não foi possível enviar a inscrição. Tente novamente ou escreva-nos para {mail}.',
      },
    },
    faq: {
      kicker: 'Perguntas',
      title: 'Perguntas frequentes',
      intro: 'Tudo o que precisa de saber sobre a beta, a aplicação e os seus dados.',
      groups: [
        { icon: 'flask', title: 'A beta', items: [
          { q: 'Ainda não faço tratamento: o Trajectify é para mim?', a: [
            'O Trajectify foi pensado para pessoas que já seguem um tratamento receitado por um médico.',
            'Se está a pensar num tratamento, fale primeiro com o seu médico: só ele pode avaliar se é adequado para si.'] },
          { q: 'Como funciona a inscrição?', a: [
            'Deixe o seu e-mail no formulário acima e receberá de imediato um e-mail de confirmação. Escrevemos-lhe quando houver uma vaga disponível, com as instruções para instalar a aplicação.',
            'As vagas são atribuídas à medida que a beta abre.'] },
          { q: 'Quanto tempo até receber um convite?', a: [
            'Depende do número de vagas abertas em cada etapa da beta, por isso não podemos indicar uma data precisa. Receberá um e-mail assim que a sua vaga estiver pronta.',
            'Verifique também a sua pasta de spam.'] },
          { q: 'Em que dispositivos funciona o Trajectify?', a: [
            'Em iPhone e iPad, a partir do iOS 17 e do iPadOS 17. Para saber a sua versão: Definições, depois Geral, depois Informações.',
            'O Trajectify não está disponível para Android.'] },
          { q: 'O que pedimos aos participantes da beta?', a: [
            'Simplesmente que utilizem a aplicação no dia a dia e nos indiquem o que não funciona ou não está claro: um erro, um texto difícil de compreender, um passo complicado.',
            'Envie as suas sugestões para {mail}. Uma captura de ecrã ajuda muito.'] },
          { q: 'A versão beta é estável?', a: [
            'É uma versão em desenvolvimento: pode conter erros e mudar de uma atualização para outra.',
            'Lembre-se de exportar os seus dados de vez em quando.'] },
          { q: 'Como sair da beta?', a: [
            'Escreva-nos para {mail} para deixar de receber os nossos e-mails. Também pode apagar a aplicação: como os seus dados são guardados no seu dispositivo, são apagados com ela. Exporte-os antes se quiser guardá-los.'] },
        ] },
        { icon: 'device', title: 'A aplicação', items: [
          { q: 'Para que medicamentos?', a: [
            'Os medicamentos chamados «GLP-1» são tratamentos sujeitos a receita médica que atuam como uma hormona produzida pelo intestino, o GLP-1. A semaglutida é um deles; a tirzepatida atua também sobre uma segunda hormona, o GIP.',
            'Para a semaglutida e a tirzepatida, com base em estudos clínicos publicados (programas STEP e SURMOUNT).',
            'Para outros medicamentos, ou quando a sua dose ou situação não corresponde a nenhum estudo, a aplicação indica «referência indisponível» e mantém as suas medições. A lista de estudos disponíveis pode mudar durante a beta.'] },
          { q: 'O que significa o intervalo P10-P90?', a: [
            'Num estudo clínico, numa determinada semana, 10 % dos participantes estavam abaixo do valor P10 e 10 % acima do valor P90. O intervalo P10-P90 reúne, portanto, 80 % dos participantes. A média é o valor médio do conjunto dos participantes.',
            'Estes números descrevem os participantes do estudo. Não dizem nada sobre o que vai acontecer no seu caso.'] },
          { q: 'Porquê «referência indisponível»?', a: [
            'A aplicação só mostra uma curva de estudo quando esta está publicada para a sua situação. Indica «referência indisponível» quando nenhum estudo corresponde ao seu tratamento, quando o intervalo P10-P90 não foi publicado, ou para além da última semana abrangida pelo estudo.',
            'Em todos os casos, as suas medições continuam registadas e visíveis.'] },
          { q: 'E se eu interromper o tratamento?', a: [
            'Quando um ensaio publicou o acompanhamento dos seus participantes após a interrupção do tratamento, a aplicação mostra essas curvas até ao fim desse acompanhamento. Para além disso, nenhuma curva é mostrada.'] },
          { q: 'Em que línguas está a aplicação?', a: [
            'Em português, francês, inglês e espanhol.'] },
          { q: 'A aplicação substitui o meu médico?', a: [
            'Não. O Trajectify não substitui o aconselhamento de um profissional de saúde. Não inicie, altere nem interrompa um tratamento com base na aplicação: fale com o seu médico ou farmacêutico.',
            'Pode, no entanto, mostrar-lhe os seus dados com a exportação em PDF.'] },
        ] },
        { icon: 'lock', title: 'Os seus dados', items: [
          { q: 'Os meus dados de saúde são enviados para algum lado?', a: [
            'Não. As suas medições de peso e as informações do seu tratamento são guardadas apenas no seu iPhone ou iPad. A aplicação não as envia para nenhum servidor; só saem do dispositivo se as exportar por iniciativa própria.',
            'A inscrição na beta só pede o seu e-mail.'] },
          { q: 'Posso exportar os meus dados?', a: [
            'Sim, de duas formas: um relatório PDF, que resume a evolução do seu peso e a comparação com o estudo, e um ficheiro CSV, que pode abrir numa folha de cálculo. É o utilizador que escolhe onde o guardar ou a quem o enviar.'] },
          { q: 'Posso proteger o acesso à aplicação?', a: [
            'Sim. Pode bloquear a aplicação com Face ID ou Touch ID (ou o código do seu dispositivo), ou com um código de 6 dígitos próprio da aplicação.'] },
          { q: 'O que fazem com o meu e-mail?', a: [
            'Serve para lhe enviar o convite e as informações sobre a beta, e as nossas notícias apenas se assinalou a caixa correspondente. É guardado numa folha de cálculo do Google Sheets da nossa conta Google. O e-mail de confirmação é enviado a partir dessa conta; os nossos outros e-mails são enviados a partir do nosso correio iCloud (Apple).',
            'O prazo de conservação e os seus direitos estão descritos na {privacy}.',
            'Para o apagar, escreva para {mail}.'] },
          { q: 'Outra pergunta?', a: ['Escreva-nos para {mail} e entraremos em contacto consigo.'] },
        ] },
      ],
    },
    footer: {
      prelim: 'Versão preliminar: a aplicação ainda está em desenvolvimento e pode conter erros. O Trajectify não substitui o aconselhamento de um profissional de saúde.',
      contact: 'Contacto: {mail}',
      legal: 'Informação legal',
      privacy: 'Privacidade',
      illustration: 'Ilustração 3D inspirada em fitas moleculares. © 2026 Polarrys',
    },
  },
};
