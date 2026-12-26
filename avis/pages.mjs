// Adds the feedback screen to the two pages, and adapts the privacy policies (build.mjs, FEEDBACK).
// Each replacement must be found exactly once: if a page changes, the build stops instead of going out of date.
const replace = (text, pairs, path) => pairs.reduce((s, [from, to]) => {
  if (s.split(from).length !== 2) throw new Error(`${path}: text to adapt not found once: ${from}`);
  return s.replace(from, () => to);
}, text);

const page = [
  ['<link rel="stylesheet" href="assets/retenir.css">', '<link rel="stylesheet" href="assets/retenir.css">\n<link rel="stylesheet" href="assets/avis.css">'],
  ['<script src="assets/retenir.js"></script>', '<script src="assets/retenir.js"></script>\n<script src="assets/avis.js"></script>'],
];
const PAGES = {
  'index.html': page,
  'chiffre.html': page,
  'confidentialite.html': [
    ['<h2>Vos réponses restent sur votre appareil</h2>', '<h2>Vos réponses restent sur votre appareil, sauf si vous choisissez de les partager</h2>'],
    ['<h2>Nous contacter</h2>\n', `<h2>Partage facultatif</h2>
  <p>Vous pouvez choisir de partager ou de copier vos réponses, puis de les envoyer vous-même, avec l’application et au destinataire de votre choix. Celles qui parviennent à l’équipe Trajectify contribuent à l’amélioration de l’expérience. Cette démarche est entièrement facultative.</p>
  <p>Nous vous invitons à ne communiquer aucune information personnelle ou médicale dans vos réponses.</p>
`],
    ['sont utilisés pour traiter votre demande. Ces informations sont conservées pendant 12 mois au plus après la fin de l’échange.', 'sont utilisés pour traiter votre demande ou votre retour d’expérience. Les réponses et retours d’expérience reçus par l’équipe, par courrier électronique ou par messagerie, sont conservés jusqu’à la fin du concours auquel le projet participe, et au plus tard jusqu’au 31 mars 2027 ; les autres messages, 12 mois au plus après la fin de l’échange.'],
    ['sauf obligation légale ou nécessité particulière justifiée</td></tr>', `sauf obligation légale ou nécessité particulière justifiée</td></tr>
    <tr><td>Avis et réponses que vous choisissez de nous transmettre</td><td data-name="Données">Vos réponses, y compris les textes que vous avez écrits, la version du site et du test, les rubriques facultatives ouvertes, et ce que révèle le moyen d'envoi choisi (nom, adresse, numéro)</td><td data-name="Finalité">Savoir comment l’expérience est perçue et améliorer Trajectify</td><td data-name="Base légale (RGPD)">Intérêt légitime à améliorer le projet grâce aux avis envoyés volontairement (art. 6.1.f) ; vous pouvez vous y opposer à tout moment</td><td data-name="Durée de conservation">Jusqu'à la fin du concours auquel le projet participe, et au plus tard le 31 mars 2027 ; plus tôt si vous le demandez</td></tr>`],
    ['ou le chiffre que vous indiquez, jusqu’à la fermeture ou au rechargement de la page, ou jusqu’à ce que vous recommenciez l’expérience.</li>', `ou le chiffre que vous indiquez, votre avis (y compris ce que vous avez écrit) et la liste des rubriques facultatives ouvertes (« Aller plus loin »), jusqu’à la fermeture ou au rechargement de la page, ou jusqu’à ce que vous recommenciez l’expérience.</li>`],
    ['  <h3>Destinataires et transferts', `  <h3>Ce que contient le texte partagé</h3>
  <p>L’écran « Votre expérience » vous permet de partager ou de copier vous-même un texte, que vous pouvez relire dans l’application choisie avant de l’envoyer. Un texte copié reste dans le presse-papiers de votre appareil. Il contient vos réponses aux trois questions de cet écran, dont deux que vous écrivez vous-même, la version du site et du test (dessin ou chiffre, site public ou lien de test), et les rubriques facultatives ouvertes avant de donner votre avis. Ni votre dessin, ni le chiffre indiqué n’y figurent. Rien ne part sans ce geste.</p>
  <p>Le bouton « Envoyer par WhatsApp » ouvre ce service du groupe Meta avec le texte déjà écrit (s’il est très long, il est copié et vous le collez vous-même). Dès que vous touchez ce bouton, votre navigateur contacte WhatsApp et lui transmet ce texte et votre adresse IP, même si vous n’envoyez pas ensuite le message. Vous choisissez à qui l’envoyer. Avant ce geste, rien n’est transmis à WhatsApp. WhatsApp traite ces données selon sa propre <a href="https://www.whatsapp.com/legal/privacy-policy-eea">politique de confidentialité</a>. Vous pouvez aussi utiliser un autre moyen, ou copier le texte.</p>
  <p>La personne à qui vous l’envoyez le reçoit par le moyen que vous avez choisi (e-mail, messagerie…), avec ce que ce moyen révèle de vous, comme votre nom ou votre adresse. Vous pouvez lui demander comment vos réponses sont utilisées, et de les effacer plus tôt.</p>

  <h3>Destinataires et transferts`],
    ['Pour le site, le seul destinataire est notre hébergeur,', 'Pour le site, le destinataire est notre hébergeur,'],
    ["Nous ne les partageons qu'avec les prestataires indiqués dans cette partie.", "Nous ne les partageons qu'avec les prestataires indiqués dans cette partie. Et si vous touchez «\u00a0Envoyer par WhatsApp\u00a0», votre navigateur transmet votre texte et votre adresse IP à WhatsApp (groupe Meta), qui peut les traiter hors de l’Union européenne."],
    ['Comme nous ne tenons aucun fichier de personnes et que le site ne compte pas ses visites,', 'Pour des réponses que vous avez transmises, adressez-vous à la personne à qui vous les avez envoyées ou à l\'adresse ci-dessus. Pour le reste, comme nous ne tenons aucun fichier de visiteurs et que le site ne compte pas ses visites,'],
  ],
  'privacy.html': [
    ['<h2>Your answers stay on your device</h2>', '<h2>Your answers stay on your device, unless you choose to share them</h2>'],
    ['<h2>Contact us</h2>\n', `<h2>Optional sharing</h2>
  <p>You can choose to share or copy your answers, then send them yourself, with the app and to the person of your choice. Those that reach the Trajectify team help improve the experience. This is entirely optional.</p>
  <p>Please do not include any personal or medical information in your answers.</p>
`],
    ['are used to deal with your request. This information is kept for at most 12 months after the exchange ends.', 'are used to deal with your request or your feedback. Answers and feedback received by the team, by email or messaging app, are kept until the end of the competition the project is taking part in, and until 31 March 2027 at the latest; other messages, for at most 12 months after the exchange ends.'],
    ['unless a legal obligation or a specific, justified need applies</td></tr>', `unless a legal obligation or a specific, justified need applies</td></tr>
    <tr><td>Feedback and answers you choose to pass on to us</td><td data-name="Data">Your answers, including the texts you wrote, the version of the site and of the test, the optional topics opened, and what the means of sending reveals (name, address, number)</td><td data-name="Purpose">Learn how the experience is perceived and improve Trajectify</td><td data-name="Legal basis (GDPR)">Legitimate interest in improving the project with feedback sent voluntarily (Art. 6(1)(f)); you can object at any time</td><td data-name="Retention">Until the end of the competition the project is taking part in, and by 31 March 2027 at the latest; sooner if you ask</td></tr>`],
    ['or the number you give, until the page is closed or reloaded, or until you start again.</li>', 'or the number you give, your feedback (including what you wrote) and the list of optional topics opened (“Go further”), until the page is closed or reloaded, or until you start again.</li>'],
    ['  <h3>Recipients and transfers', `  <h3>What the shared text contains</h3>
  <p>The “Your experience” screen lets you share or copy a text yourself, which you can read in the app you choose before sending. A copied text stays in your device’s clipboard. It contains your answers to the three questions of that screen, two of which you write yourself, the version of the site and of the test (drawing or number, public site or test link), and the optional topics opened before you gave feedback. Neither your drawing nor the number you gave is included. Nothing leaves without that action.</p>
  <p>The “Send with WhatsApp” button opens this service of the Meta group with the text already written (if it is very long, it is copied and you paste it yourself). As soon as you press this button, your browser contacts WhatsApp and passes on this text and your IP address, even if you do not send the message afterwards. You choose who to send it to. Before that, nothing is passed on to WhatsApp. WhatsApp processes these data under its own <a href="https://www.whatsapp.com/legal/privacy-policy-eea">privacy policy</a>. You can also use another means, or copy the text.</p>
  <p>The person you send it to receives it by the means you chose (email, messaging…), with whatever it reveals about you, such as your name or address. You can ask them how your answers are used, and to delete them sooner.</p>

  <h3>Recipients and transfers`],
    ['For the site, the only recipient is our host,', 'For the site, the recipient is our host,'],
    ['We share them only with the service providers named in this section.', 'We share them only with the service providers named in this section. And if you press “Send with WhatsApp”, your browser passes on your text and your IP address to WhatsApp (Meta group), which may process them outside the European Union.'],
    ['As we keep no file on individuals and the site does not count visits,', 'For answers that you have passed on, contact the person you sent them to or the address above. For the rest, as we keep no file on visitors and the site does not count visits,'],
  ],  'confidentialitate.html': [
    ['<h2>Răspunsurile rămân pe dispozitivul dumneavoastră</h2>', '<h2>Răspunsurile rămân pe dispozitivul dumneavoastră, cu excepția cazului în care alegeți să le partajați</h2>'],
    ['<h2>Contactați-ne</h2>\n', `<h2>Partajare facultativă</h2>
  <p>Puteți alege să partajați sau să copiați răspunsurile, apoi să le trimiteți chiar dumneavoastră, prin aplicația dorită, destinatarului ales. Cele care ajung la echipa Trajectify contribuie la îmbunătățirea experienței. Acest demers este în întregime facultativ.</p>
  <p>Vă rugăm să nu includeți în răspunsuri nicio informație personală sau medicală.</p>
`],
    ['sunt folosite pentru a răspunde solicitării dumneavoastră. Aceste informații sunt păstrate cel mult 12 luni după încheierea schimbului de mesaje.', 'sunt folosite pentru a răspunde solicitării sau pentru a ține cont de părerea dumneavoastră. Răspunsurile și părerile primite de echipă, prin e-mail sau printr-o aplicație de mesagerie, sunt păstrate până la sfârșitul concursului la care participă proiectul și cel târziu până la 31 martie 2027; celelalte mesaje, cel mult 12 luni după încheierea schimbului de mesaje.'],
    ['cu excepția unei obligații legale sau a unei nevoi speciale justificate</td></tr>', `cu excepția unei obligații legale sau a unei nevoi speciale justificate</td></tr>
    <tr><td>Părerile și răspunsurile pe care alegeți să ni le transmiteți</td><td data-name="Date">Răspunsurile dumneavoastră, inclusiv textele pe care le-ați scris, limba, versiunea site-ului și a testului, rubricile facultative deschise și ceea ce dezvăluie mijlocul de trimitere ales (nume, adresă, număr)</td><td data-name="Scop">A afla cum este percepută experiența și a îmbunătăți Trajectify</td><td data-name="Temei juridic (RGPD)">Interesul legitim de a îmbunătăți proiectul cu ajutorul părerilor trimise în mod voluntar (art. 6 alin. (1) lit. f)); vă puteți opune în orice moment</td><td data-name="Durata păstrării">Până la sfârșitul concursului la care participă proiectul și cel târziu până la 31 martie 2027; mai devreme, dacă cereți acest lucru</td></tr>`],
    ['sau numărul pe care îl indicați, până la închiderea sau reîncărcarea paginii ori până când reluați experiența.</li>', 'sau numărul pe care îl indicați, părerea dumneavoastră (inclusiv ce ați scris) și lista rubricilor facultative deschise („Aflați mai multe”), până la închiderea sau reîncărcarea paginii ori până când reluați experiența.</li>'],
    ['  <h3>Destinatari și transferuri', `  <h3>Ce conține textul partajat</h3>
  <p>Ecranul „Experiența dumneavoastră” vă permite să partajați sau să copiați chiar dumneavoastră un text, pe care îl puteți reciti în aplicația aleasă înainte de a-l trimite. Un text copiat rămâne în clipboardul dispozitivului dumneavoastră. El conține răspunsurile la cele trei întrebări de pe acest ecran, dintre care două sunt scrise chiar de dumneavoastră, limba, versiunea site-ului și a testului (desen sau număr, site public sau link de test) și rubricile facultative deschise înainte de a vă spune părerea. Nici desenul, nici numărul indicat nu apar în el. Nimic nu este trimis fără acest gest.</p>
  <p>Butonul „Trimiteți prin WhatsApp” deschide acest serviciu al grupului Meta cu textul deja scris (dacă este foarte lung, el este copiat, iar dumneavoastră îl lipiți). Imediat ce atingeți acest buton, browserul dumneavoastră contactează WhatsApp și îi transmite acest text și adresa dumneavoastră IP, chiar dacă nu trimiteți apoi mesajul. Dumneavoastră alegeți cui îl trimiteți. Înainte de acest gest, nimic nu este transmis către WhatsApp. WhatsApp prelucrează aceste date conform propriei <a href="https://www.whatsapp.com/legal/privacy-policy-eea">politici de confidențialitate</a>. Puteți folosi și un alt mijloc sau puteți copia textul.</p>
  <p>Persoana căreia i-l trimiteți îl primește prin mijlocul ales de dumneavoastră (e-mail, mesagerie…), împreună cu ceea ce acest mijloc dezvăluie despre dumneavoastră, cum ar fi numele sau adresa. O puteți întreba cum sunt folosite răspunsurile dumneavoastră și îi puteți cere să le șteargă mai devreme.</p>

  <h3>Destinatari și transferuri`],
    ['Pentru site, singurul destinatar este furnizorul nostru de găzduire,', 'Pentru site, destinatarul este furnizorul nostru de găzduire,'],
    ['Le transmitem numai furnizorilor de servicii indicați în această secțiune.', 'Le transmitem numai furnizorilor de servicii indicați în această secțiune. Iar dacă atingeți „Trimiteți prin WhatsApp”, browserul dumneavoastră transmite textul și adresa dumneavoastră IP către WhatsApp (grupul Meta), care le poate prelucra în afara Uniunii Europene.'],
    ['Deoarece nu ținem nicio evidență a persoanelor, iar site-ul nu își numără vizitele,', 'Pentru răspunsurile pe care le-ați transmis, adresați-vă persoanei căreia i le-ați trimis sau scrieți la adresa de mai sus. În rest, deoarece nu ținem nicio evidență a vizitatorilor, iar site-ul nu își numără vizitele,'],
  ],

};

export function adapt(read, write) {
  for (const [path, pairs] of Object.entries(PAGES)) write(path, replace(read(path), pairs, path));
}
