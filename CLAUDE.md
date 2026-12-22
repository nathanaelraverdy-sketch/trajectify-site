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

- Version figée pour le test utilisateurs (demande du 22 décembre 2026) : branche `version-test-utilisateurs-2026-12-v2`, à ne pas déplacer. Jusqu'à la fin du test, ne publier sur `main` que des erreurs de fait, des mentions trompeuses et des problèmes techniques ou de confidentialité.
- Pas de courbe d'exemple sur l'écran de dessin, ni de variations hebdomadaires sur les 100 lignes (audit du 22 décembre 2026).
- Version chiffre : ne pas compter ni colorer les lignes « près de votre estimation » (risque d'être lu comme une prédiction, vérification du 22 décembre 2026).

## À chaque changement
1. Faire la modification, puis `npm run build` : il refuse un nom de médicament, un formulaire, une requête réseau ou un lien vers une page absente.
2. Faire relire par deux experts (demande de Nath) : un expert code et un expert design, en lecture seule. Le design se juge sur des captures à 1440 et 375 px.
3. `node preview.mjs "Ce qui a changé"`, puis republier `dist-preview/` sur le même aperçu (même adresse) pour qu'il se recharge chez Violeta.
4. Enregistrer et pousser sur `violeta`. Dire en une phrase ce qui a changé.
