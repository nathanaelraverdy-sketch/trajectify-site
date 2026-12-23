# Modifier le site Trajectify

Violeta demande ses changements dans la conversation. Répondre en français, sans vocabulaire technique.

## Règles
- Travailler sur `violeta`. Ne rien pousser ni fusionner sur `main` sans l'accord de Nath : tout envoi sur `main` publie le site. Ne pas déplacer l'étiquette `site-janvier`.
- Le respect du design est le plus important.
- Ne jamais modifier `assets/courbe-commun.js` (END, AVG, GROUPS, SHOWN_SET = 432 et les fonctions des trajectoires).
- Aucun nom de médicament, aucun formulaire, aucune requête réseau sur le site public : `build.mjs` le vérifie. Seule exception, voulue : les champs de l'écran « Votre avis compte. » (`avis/avis.js`).
- L'écran « Votre avis compte. » et le bouton « Copier ou partager mes réponses » sont en ligne depuis le 23 décembre 2026 (accord de Violeta). Le site n'envoie ni ne garde aucune réponse : chaque personne transmet les siennes. Pour les retirer (présentation, Pitchfest) : `FEEDBACK = false` dans `build.mjs`, et les deux lignes « test » de `index.html`. Les pages de confidentialité et la durée annoncée suivent (`avis/pages.mjs`). À chaque nouvelle version en ligne, changer le nom de la version dans `avis/avis.js`.
- Textes, toujours dans les deux langues : test de la courbe dans `assets/courbe.js`, version chiffre dans `assets/chiffre.js`, « comprendre » et question finale dans `assets/quiz.js`, étude et population dans `assets/scene.js`.
- Demander l'accord de Nath avant de toucher aux couleurs, à la mise en page, aux chiffres de l'étude, aux numéros d'urgence, aux limites et avis médicaux et aux pages légales.
- Le dépôt est public : ne jamais y ajouter un fichier ignoré par git.
- La page bêta a été retirée en décembre 2026 à la demande de Violeta. Elle reste visible dans l'étiquette `site-janvier` : ne pas la remettre en ligne sans son accord.

- Premier tour de tests : version figée, branche `version-test-utilisateurs-2026-12-v3`, à ne pas déplacer.
- Deuxième tour de tests (audit final et accord de Violeta du 23 décembre 2026) : « V0 — Formative testing, iteration 2 — 23 December 2026 », branche `version-test-utilisateurs-2026-12-23-iteration-2`, à ne pas déplacer. Le même jour, une page d'accueil a été ajoutée devant cette version à la demande de Violeta : branche `version-test-utilisateurs-2026-12-23-iteration-2-accueil`, à ne pas déplacer non plus, puis son texte a été revu : branche `version-test-utilisateurs-2026-12-23-iteration-2-accueil-v2`, à ne pas déplacer. Pour une présentation publique (Pitchfest), retirer les deux lignes « test » de `index.html`. Le 23 décembre 2026 au soir, la fin du parcours (avis, question finale, message de fin) a été ajoutée à la demande de Violeta : branche `version-test-utilisateurs-2026-12-23-fin-avec-avis`, puis une troisième question d'avis, « Que pourrions-nous améliorer ? » : branche `version-test-utilisateurs-2026-12-23-fin-avec-avis-3`, toutes deux à ne pas déplacer. Version 4, « En savoir plus » avant le questionnaire : branche `version-test-utilisateurs-2026-12-23-fin-avec-avis-4`, à ne pas déplacer. Ses écrans de lecture ne gardent que le chiffre 8,7 %. Le site public et l'aperçu restent sur cette dernière version jusqu'à la fin du test : ne publier sur `main` que des erreurs de fait, des mentions trompeuses et des problèmes techniques ou de confidentialité.
- Les deux écrans de lecture (étude, puis 8,7 %) n'avancent qu'avec « Continuer » : pas d'avance automatique.
- Pas de courbe d'exemple sur l'écran de dessin, ni de variations hebdomadaires sur les 100 lignes (audit du 22 décembre 2026).
- Fin du parcours (23 décembre 2026, demande de Violeta), dans `assets/retenir.js` : après les 100 lignes, « Une moyenne. Des réalités multiples. » avec « En savoir plus » (facultatif, avant le questionnaire à la demande de Violeta, les cinq groupes compris), puis « Votre avis compte. », la question finale, « Envoyez vos réponses » (`avis/avis.js`) et « Merci ! ». « Donner mon avis » reste visible sur chaque page d'explication, pour que personne ne se perde avant le questionnaire. Facteurs généraux (alimentation, activité physique…) : ne jamais les présenter comme des résultats de l'étude.
- Un seul chiffre à retenir dans le parcours, 8,7 % (23 décembre 2026, demande de Violeta : trop de statistiques). Les autres chiffres vont dans « En savoir plus » ou « À propos et méthode ». Graphiques : « Perte de poids moyenne : 8,7 % », sans signe moins ; aucune valeur au bout des lignes extrêmes (elles sont simulées). Garder les 100 trajectoires.
- Version chiffre : ne pas compter ni colorer les lignes « près de votre estimation » (risque d'être lu comme une prédiction, vérification du 22 décembre 2026).

## À chaque changement
1. Faire la modification, puis `npm run build` : il refuse un nom de médicament, un formulaire, une requête réseau ou un lien vers une page absente.
2. Faire relire par deux experts (demande de Nath) : un expert code et un expert design, en lecture seule. Le design se juge sur des captures à 1440 et 375 px.
3. `node preview.mjs "Ce qui a changé"`, puis republier `dist-preview/` sur le même aperçu (même adresse) pour qu'il se recharge chez Violeta.
4. Enregistrer et pousser sur `violeta`. Dire en une phrase ce qui a changé.
