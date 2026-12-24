// Adds the feedback screen to the two pages, and adapts the privacy policies (build.mjs, FEEDBACK).
// Each replacement must be found exactly once: if a page changes, the build stops instead of going out of date.
const replace = (text, pairs, path) => pairs.reduce((s, [from, to]) => {
  if (s.split(from).length !== 2) throw new Error(`${path}: text to adapt not found once: ${from}`);
  return s.replace(from, () => to);
}, text);

const page = [
  ['<link rel="stylesheet" href="assets/retenir.css">', '<link rel="stylesheet" href="assets/retenir.css">\n<link rel="stylesheet" href="assets/avis.css">'],
  ['<script src="assets/quiz.js"></script>', '<script src="assets/quiz.js"></script>\n<script src="assets/avis.js"></script>'],
];
const PAGES = {
  'index.html': page,
  'chiffre.html': page,
  'confidentialite.html': [
    ['Dernière mise à jour : 21 décembre 2026', 'Dernière mise à jour : 25 décembre 2026'],
    ['Votre dessin, votre chiffre et votre réponse à la question restent sur votre appareil.', 'Votre dessin, votre chiffre et vos réponses restent sur votre appareil, sauf si vous choisissez vous-même de transmettre vos réponses.'],
    ['Il n\'y a ni formulaire à envoyer, ni compte, ni inscription.', 'Un écran d\'avis, que vous ouvrez si vous le souhaitez ou qui s\'ouvre avec le lien de test, vous propose des textes libres et quelques choix (voir le point 3). Le site n\'envoie pas ce que vous y écrivez. Il n\'y a ni compte, ni inscription.'],
    ['Votre réponse à la question finale reste dans votre navigateur : elle n\'est ni envoyée, ni conservée.', 'Votre avis (ce que vous avez retenu, l\'utilité de l\'expérience, pourquoi, et ce que nous pourrions améliorer) et votre réponse à la question finale restent dans votre navigateur. Le site ne les envoie pas et ne les conserve pas : ils disparaissent quand vous fermez ou rechargez la page. N\'y écrivez aucune information personnelle ou médicale.</li>\n    <li>De la même façon, la page retient, jusqu\'à ce que vous la fermiez, la rechargiez ou recommenciez, les rubriques facultatives (« Aller plus loin ») ouvertes avant de donner votre avis. Cette liste ne sert qu\'au texte que vous pouvez partager : le site ne l\'envoie pas.</li>\n    <li>À la fin, l\'écran de fin vous propose de partager ou de copier vos réponses vous-même. Le texte indique aussi la version du site et du test (dessin ou chiffre), et si vous avez ouvert la partie facultative (« Aller plus loin ») avant de répondre, avec les rubriques ouvertes. Ni votre dessin, ni le chiffre indiqué n\'y figurent. Rien ne part sans ce geste. Si vous les transmettez, la personne à qui vous les envoyez les reçoit par le moyen que vous avez choisi (e-mail, messagerie…), avec ce que ce moyen révèle de vous, comme votre nom ou votre adresse. Les réponses que l\'équipe de Trajectify reçoit pendant ce test sont supprimées après le concours auquel le projet participe, et au plus tard le 31 mars 2027. Vous pouvez demander à la personne à qui vous les avez envoyées comment elles sont utilisées, et de les effacer plus tôt.'],
    ['sauf obligation légale ou nécessité particulière justifiée</td></tr>', `sauf obligation légale ou nécessité particulière justifiée</td></tr>
    <tr><td>Avis et réponses que vous choisissez de nous transmettre</td><td>Vos réponses et ce que vous y écrivez, la version du site et du test, les rubriques facultatives ouvertes, et ce que révèle le moyen d'envoi choisi (nom, adresse, numéro)</td><td>Comprendre ce que le test fait comprendre et améliorer Trajectify</td><td>Intérêt légitime à améliorer le projet grâce aux avis envoyés volontairement (art. 6.1.f) ; vous pouvez vous y opposer à tout moment</td><td>Jusqu'à la fin du concours auquel le projet participe, et au plus tard le 31 mars 2027 ; plus tôt si vous le demandez</td></tr>`],
    ['Comme nous ne tenons aucun fichier de personnes et que le site ne compte pas ses visites,', 'Pour des réponses que vous avez transmises, adressez-vous à la personne à qui vous les avez envoyées ou à l\'adresse ci-dessous. Pour le reste, comme nous ne tenons aucun fichier de visiteurs et que le site ne compte pas ses visites,'],
  ],
  'privacy.html': [
    ['Last updated: 21 December 2026', 'Last updated: 25 December 2026'],
    ['Your drawing, your number and your answer to the question stay on your device.', 'Your drawing, your number and your answers stay on your device, unless you choose to pass on your answers yourself.'],
    ['There is no form to submit, no account and no sign-up.', 'A feedback screen, which you open if you wish or which opens with the test link, offers free text and a few choices (see section 3). The site does not send what you write there. There is no account and no sign-up.'],
    ['Your answer to the final question stays in your browser: it is neither sent nor kept.', 'Your feedback (what you took away, how useful the experience was, why, and what we could improve) and your answer to the final question stay in your browser. The site does not send or keep them: they disappear when you close or reload the page. Do not write any personal or medical information in them.</li>\n    <li>In the same way, until you close it, reload it or play again, the page remembers the optional topics (“Go further”) opened before you give your feedback. This list is used only for the text you can share: the site does not send it.</li>\n    <li>At the end, the closing screen lets you share or copy your answers yourself. The text also gives the version of the site and of the test (drawing or number), and says whether you opened the optional part (“Go further”) before answering, with the topics opened. Neither your drawing nor the number you gave is included. Nothing leaves without that action. If you pass them on, the person you send them to receives them by the means you chose (email, messaging…), with whatever it reveals about you, such as your name or address. The answers that the Trajectify team receives during this test are deleted after the competition the project is taking part in, and by 31 March 2027 at the latest. You can ask the person you sent them to how your answers are used, and to delete them sooner.'],
    ['unless a legal obligation or a specific, justified need applies</td></tr>', `unless a legal obligation or a specific, justified need applies</td></tr>
    <tr><td>Feedback and answers you choose to pass on to us</td><td>Your answers and what you write in them, the version of the site and of the test, the optional topics opened, and what the means of sending reveals (name, address, number)</td><td>Understand what the test gets across and improve Trajectify</td><td>Legitimate interest in improving the project with feedback sent voluntarily (Art. 6(1)(f)); you can object at any time</td><td>Until the end of the competition the project is taking part in, and by 31 March 2027 at the latest; sooner if you ask</td></tr>`],
    ['As we keep no file on individuals and the site does not count visits,', 'For answers that you have passed on, contact the person you sent them to or the address below. For the rest, as we keep no file on visitors and the site does not count visits,'],
  ],
};

export function adapt(read, write) {
  for (const [path, pairs] of Object.entries(PAGES)) write(path, replace(read(path), pairs, path));
}
