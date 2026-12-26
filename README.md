# Trajectify

Une expérience éducative, indépendante et gratuite, sur la diversité des évolutions du poids après le début d'un traitement médicamenteux de l'obésité. Une moyenne décrit un groupe : elle ne définit pas le parcours d'une personne.

Trajectify ne prédit aucun résultat individuel et ne donne aucun avis médical.

Le site existe en français, en anglais et en roumain, avec les mêmes écrans, les mêmes graphiques et les mêmes questions. `ro.html` ouvre directement la version roumaine.

## Méthode

- **Observé** : la perte de poids moyenne à un an (8,7 %), les moyennes selon l'arrêt ou la poursuite du traitement et la répartition des résultats viennent de l'étude de référence.
- **Simulé** : les résultats à un an des 100 parcours sont construits à partir des statistiques publiées.
- **Illustratif** : la forme des parcours avant un an est une hypothèse.

Le site explique cette méthode et ses limites dans « Derrière les données ». Les simulations sont dans `assets/courbe-commun.js`.

## Étude de référence

Gasoyan H, Butsch WS, Schulte R, et al. *Changes in weight and glycemic control following obesity treatment with semaglutide or tirzepatide by discontinuation status*. Obesity. 2025;33:1657-1667. [doi:10.1002/oby.24331](https://doi.org/10.1002/oby.24331) (CC BY-NC 4.0)

Les autres publications utilisées, et leur rôle, sont dans `assets/scene.js` (`studies` et `general`). Citer ces publications n'implique aucune validation de Trajectify par leurs auteurs.

## Confidentialité

Le site n'envoie et ne conserve aucune réponse. Une personne peut choisir de partager elle-même les siennes. Voir la [politique de confidentialité](https://nathanaelraverdy-sketch.github.io/trajectify-site/confidentialite.html).

## Construire le site

```
npm run build
```

La commande écrit `dist/`, le seul dossier publié. Elle s'arrête si une page contient un formulaire ou une requête réseau, ou un nom de médicament en dehors des références et de la description de l'étude.

## Droits

© 2026 Trajectify. Voir les [mentions légales](https://nathanaelraverdy-sketch.github.io/trajectify-site/mentions-legales.html).
