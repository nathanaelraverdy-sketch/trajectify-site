# Modifier le site Trajectify

Violeta demande ses changements dans la conversation. Répondre en français, sans vocabulaire technique.

## Règles
- Travailler sur `violeta`. Ne rien pousser ni fusionner sur `main` sans l'accord de Nath : tout envoi sur `main` publie le site. Ne pas déplacer l'étiquette `site-janvier`.
- Le respect du design est le plus important. Référence : Figma, page « Accueil bêta · v3 ».
- Principaux textes de `beta.html` : `content/fr.json` et `content/en.json`, toujours les deux langues. Longueurs maximales dans `content-rules.mjs` : proposer un texte plus court plutôt que de les augmenter.
- Demander l'accord de Nath avant de toucher aux couleurs, à la mise en page, aux chiffres des essais, aux numéros d'urgence, aux limites et avis médicaux, aux consentements (liés à `CONSENT_VERSION` dans `assets/site.js`) et aux pages légales.
- Le dépôt est public : ne jamais y ajouter un fichier ignoré par git.

## À chaque changement
1. Faire la modification, puis `npm run build` : il refuse un texte trop long, du HTML ou un lien perdu.
2. Faire relire par deux experts (demande de Nath) : un expert code et un expert design, en lecture seule. Le design se juge sur des captures à 1440 et 375 px.
3. `node preview.mjs "Ce qui a changé"`, puis republier `dist-preview/` sur le même aperçu (même adresse) pour qu'il se recharge chez Violeta.
4. Enregistrer et pousser sur `violeta`. Dire en une phrase ce qui a changé.

Ne jamais envoyer le formulaire d'inscription. L'aperçu le débranche, `npm run build` en local ne le débranche pas.
