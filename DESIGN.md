# DESIGN.md

La direction artistique du portfolio, relevee dans le code de `new/src`. A lire avec `PRODUCT.md`.

## Intention

Un portfolio de developpeur qui montre des produits reels avant de parler de lui. Ton direct, mise en page editoriale, beaucoup d'air, et une couleur par projet pour que chaque etude de cas ait sa propre presence.

## Couleurs

Base claire et chaude, une seule couleur d'accent pour le site, des teintes propres a chaque projet.

| Role | Valeur | Usage |
|---|---|---|
| Fond | `#f4f1ec` | pages, navigation |
| Fond secondaire | `#eae5dd`, `#e8e1d7` | hauts de page interieurs, blocs |
| Encre | `#171b1c` | texte, boutons pleins |
| Texte secondaire | `#5b6460` a `#66706d` | paragraphes longs, legendes |
| Accent | `#d65a41` | mots en valeur dans les titres, barre de progression, survols, bloc de contact |
| Accent sur fond clair, petit texte | `#a8402b` | liens courts (contraste AA) |
| Sections sombres | `#1b2221` | competences, parcours, captures mobiles |
| Pole XR | fond `#10141b`, encre `#eef2f4`, accent `#7fd3c4` | section et etudes XR |

Chaque projet definit `--case-bg`, `--case-ink` et `--case-accent` (`CaseStudy.css`) et les memes valeurs en `--project-*` sur l'accueil : Sillage vert profond, Paraphe vert notaire, Planete Creche vert doux, Watchlist bleu nuit et cyan, Elan vert sombre et jaune, Nova encre et ambre, QualiEcho rose poudre et terre cuite, Nidovya bleu-vert.

## Typographie

- Titres : DM Sans (500 a 800), interlignage serre (1 a 1,1), approche negative legere (jusqu'a -0,05em sur la marque).
- Texte : Manrope (400 a 800), interlignage 1,6 a 1,75.
- Titres de section en deux lignes : une ligne en encre, la seconde en `<em>` non italique, dans la couleur d'accent.
- Libelles : casse normale, gras, petite taille. Pas de capitales espacees.

## Mise en page

- Largeur utile jusqu'a 1440-1540 px, marges laterales `5vw` (1,5 rem sous 560 px).
- Grilles asymetriques texte et visuel (environ 0,8 / 1,2) qui alternent d'un projet a l'autre.
- Captures montrees dans des cadres d'appareils dessines en CSS (ordinateur, telephone), jamais de maquettes inventees.
- Rayons faibles (2 a 6 px) ; les pastilles de statut sont les seules formes arrondies.

## Mouvement

- Courbe commune `cubic-bezier(.22,1,.36,1)`.
- Haut de page : montee courte (`.rise`) et titres qui sortent mot a mot d'un masque (`SplitText onLoad`), a l'arrivee.
- Ouverture de l'accueil (`Portrait.tsx`) : la photo detouree reste a droite pendant que le texte defile. Elle est coupee en quatre bandes, une par couche d'une application ; elles coulissent, montrent le nom de la couche, puis se recomposent. Le visage reste toujours visible.
- `Tranche` : dans l'ouverture et le parcours, les mots des titres sont coupes en deux et leurs moities se rejoignent au defilement. A garder pour ces deux sections.
- Au defilement : `Reveal` et `SplitText` lies a la position (`animation-timeline: view()`), parallaxe legere sur les visuels, galeries de captures epinglees qui defilent de droite a gauche.
- Le contenu est toujours visible sans l'animation : sans JavaScript, dans un onglet ouvert en arriere-plan, dans un navigateur sans `animation-timeline`, ou avec `prefers-reduced-motion`.
- Les fleches sont dessinees en CSS (`.link-out`, `.link-down`, `.link-back`) et reservees aux liens externes, aux telechargements et au retour.

## A eviter

Surtitres en capitales au-dessus des sections, numeros decoratifs (01, 02), fleches tapees, tirets cadratins et points medians, bordures laterales colorees, grilles de cartes identiques, effets de verre, degrades bleu-violet, contenu masque tant qu'une animation n'a pas joue.
