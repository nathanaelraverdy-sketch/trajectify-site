// Test version only: adds the feedback screen to the two test pages, and describes it in the privacy policies.
// Each replacement must be found exactly once: if a page changes, the test build stops instead of going out of date.
const replace = (text, pairs, path) => pairs.reduce((s, [from, to]) => {
  if (s.split(from).length !== 2) throw new Error(`${path}: text to adapt not found once: ${from}`);
  return s.replace(from, () => to);
}, text);

const page = [
  ['<link rel="stylesheet" href="assets/courbe.css">', '<link rel="stylesheet" href="assets/courbe.css">\n<link rel="stylesheet" href="assets/avis.css">'],
  ['<script src="assets/quiz.js"></script>', '<script src="assets/quiz.js"></script>\n<script src="assets/avis.js"></script>'],
];
const PAGES = {
  'index.html': page,
  'chiffre.html': page,
  'confidentialite.html': [
    ['Dernière mise à jour : 21 décembre 2026', 'Version de test, 23 décembre 2026'],
    ['Votre dessin, votre chiffre et votre réponse à la question restent sur votre appareil.', 'Votre dessin, votre chiffre et vos réponses restent sur votre appareil, sauf si vous choisissez vous-même de transmettre vos réponses.'],
    ['Il n\'y a ni formulaire, ni compte, ni inscription.', 'Cette version de test propose un écran d\'avis facultatif (voir le point 3). Il n\'y a ni compte, ni inscription.'],
    ['Votre réponse à la question finale reste dans votre navigateur : elle n\'est ni envoyée, ni conservée.', 'Votre avis (ce que vous avez retenu, l\'utilité de l\'expérience, pourquoi, et ce que nous pourrions améliorer) et votre réponse à la question finale restent dans votre navigateur. Le site ne les envoie pas et ne les conserve pas : ils disparaissent quand vous fermez, rechargez ou quittez la page. N\'y écrivez aucune information personnelle ou médicale.</li>\n    <li>À la fin, un écran vous propose d\'envoyer ou de copier vos réponses vous-même. Le texte indique aussi si vous avez ouvert « En savoir plus » avant de répondre. Rien ne part sans ce geste. Si vous les transmettez, la personne qui vous a invité les reçoit par le moyen que vous avez choisi (e-mail, messagerie…), avec ce que ce moyen révèle de vous, comme votre nom ou votre adresse. Vous pouvez lui demander comment elles sont utilisées, combien de temps elles sont gardées, et de les effacer.'],
    ['Comme nous ne tenons aucun fichier de personnes et que le site ne compte pas ses visites,', 'Pour des réponses de test que vous avez transmises, adressez-vous à la personne qui vous a invité ou à l\'adresse ci-dessous. Pour le reste, comme nous ne tenons aucun fichier de visiteurs et que le site ne compte pas ses visites,'],
  ],
  'privacy.html': [
    ['Last updated: 21 December 2026', 'Test version, 23 December 2026'],
    ['Your drawing, your number and your answer to the question stay on your device.', 'Your drawing, your number and your answers stay on your device, unless you choose to pass on your answers yourself.'],
    ['There is no form, no account and no sign-up.', 'This test version has an optional feedback screen (see section 3). There is no account and no sign-up.'],
    ['Your answer to the final question stays in your browser: it is neither sent nor kept.', 'Your feedback (what you took away, how useful the experience was, why, and what we could improve) and your answer to the final question stay in your browser. The site does not send or keep them: they disappear when you close, reload or leave the page. Do not write any personal or medical information in them.</li>\n    <li>At the end, a screen offers to let you send or copy your answers yourself. The text also says whether you opened “Learn more” before answering. Nothing leaves without that action. If you pass them on, the person who invited you receives them by the means you chose (email, messaging…), with whatever it reveals about you, such as your name or address. You can ask them how your answers are used, how long they are kept, and to delete them.'],
    ['As we keep no file on individuals and the site does not count visits,', 'For test answers that you have passed on, contact the person who invited you or the address below. For the rest, as we keep no file on visitors and the site does not count visits,'],
  ],
};

export function adapt(read, write) {
  for (const [path, pairs] of Object.entries(PAGES)) write(path, replace(read(path), pairs, path));
}
