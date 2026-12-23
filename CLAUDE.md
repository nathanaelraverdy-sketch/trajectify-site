# Modifier le site Trajectify

Violeta demande ses changements dans la conversation. Répondre en français, sans vocabulaire technique.

## Règles
- Travailler sur `violeta`. Ne rien pousser ni fusionner sur `main` sans l'accord de Nath : tout envoi sur `main` publie le site. Ne pas déplacer l'étiquette `site-janvier`.
- Le respect du design est le plus important.
- Ne jamais modifier `assets/courbe-commun.js` (END, AVG, GROUPS, SHOWN_SET = 432 et les fonctions des trajectoires).
- Aucun nom de médicament, aucun formulaire, aucune requête réseau sur le site public : `build.mjs` le vérifie.
- Textes, toujours dans les deux langues : test de la courbe dans `assets/courbe.js`, version chiffre dans `assets/chiffre.js`, « comprendre » et question finale dans `assets/quiz.js`, étude et population dans `assets/scene.js`.
- Demander l'accord de Nath avant de toucher aux couleurs, à la mise en page, aux chiffres de l'étude, aux numéros d'urgence, aux limites et avis médicaux et aux pages légales.
- Le dépôt est public : ne jamais y ajouter un fichier ignoré par git.
- La page bêta a été retirée en décembre 2026 à la demande de Violeta. Elle reste visible dans l'étiquette `site-janvier` : ne pas la remettre en ligne sans son accord.

- Premier tour de tests : version figée, branche `version-test-utilisateurs-2026-12-v3`, à ne pas déplacer.
- Deuxième tour de tests (audit final et accord de Violeta du 23 décembre 2026) : « V0 — Formative testing, iteration 2 — 23 December 2026 », branche `version-test-utilisateurs-2026-12-23-iteration-2`, à ne pas déplacer. Le site public et l'aperçu restent sur cette version jusqu'à la fin du test : ne publier sur `main` que des erreurs de fait, des mentions trompeuses et des problèmes techniques ou de confidentialité.
- Les deux écrans de lecture (étude, puis 8,7 %) n'avancent qu'avec « Continuer » : pas d'avance automatique.
- Pas de courbe d'exemple sur l'écran de dessin, ni de variations hebdomadaires sur les 100 lignes (audit du 22 décembre 2026).
- Un seul chiffre à retenir dans le parcours, 8,7 % (23 décembre 2026, demande de Violeta : trop de statistiques). Les autres chiffres vont dans « En savoir plus » ou « À propos et méthode ». Graphiques : « Perte de poids moyenne : 8,7 % », sans signe moins, et pas d'exemple en kilos hors de « En savoir plus ».
- Version chiffre : ne pas compter ni colorer les lignes « près de votre estimation » (risque d'être lu comme une prédiction, vérification du 22 décembre 2026).
- Version de test 3.1 (23 décembre 2026, demandes de Violeta) : la ligne de la moyenne s'explique seule avant les dix lignes ; le 8,7 % en grand, les cinq groupes, le pourquoi et l'arrêt du traitement sont facultatifs, derrière « En savoir plus ».
- Version de test 3.2 (23 décembre 2026) : le questionnaire vient avant les explications, pour que personne ne se perde en route ; « En savoir plus » est sur le dernier écran (`assets/retenir.js`). Version 3.3 : une seule action par écran, « Envoyez vos réponses », puis « Merci ! ». Version 3.4 (demande de Violeta) : « En savoir plus » revient avant le questionnaire, avec « Donner mon avis » visible sur chaque page d'explication.
- Version de test avec l'écran « Votre avis compte. » : `npm run build:test`, fichiers dans `mode-test/`. Le site n'envoie ni ne garde aucune réponse : le testeur les copie ou les partage lui-même. `npm run build` (site public) ne contient rien de cet écran.

## À chaque changement
1. Faire la modification, puis `npm run build` : il refuse un nom de médicament, un formulaire, une requête réseau ou un lien vers une page absente.
2. Faire relire par deux experts (demande de Nath) : un expert code et un expert design, en lecture seule. Le design se juge sur des captures à 1440 et 375 px.
3. `node preview.mjs "Ce qui a changé"`, puis republier `dist-preview/` sur le même aperçu (même adresse) pour qu'il se recharge chez Violeta.
4. Enregistrer et pousser sur `violeta`. Dire en une phrase ce qui a changé.
