# « À la une » – Ville de Trois-Rivières (Guadeloupe)

> Projet d'étude non officiel – réinterprétation pédagogique (BUT MMI, R3.12). Pas affilié à la commune.

Démo en ligne : **https://stxvn97114.github.io/trois-rivieres/**
Site d'origine : https://villetroisrivieres.fr

![Aperçu desktop](img/apres-desktop.jpg)

## Contexte

**Entreprise choisie : la mairie de Trois-Rivières.** J'habite la commune et je veux postuler en alternance au service communication. La rubrique « À la une » de la page d'accueil (le bandeau et la grille d'actus) est le premier endroit où les habitants s'informent : événements, santé, démarches, jeunesse. Beaucoup la consultent sur téléphone.

Le site est un site public, donc il doit respecter le **RGAA** (référentiel d'accessibilité des services publics). Mon objectif était le suivant : une rubrique lisible par tous, y compris avec un lecteur d'écran, rapide en 4G, et qui permet de trouver une actu par thème.

## Les 3 défauts constatés (relevé du 1er décembre 2026)

### 1. Accessibilité : le bloc « Prendre rendez-vous en ligne (CNI – Passeports) » est inutilisable

C'est le service le plus utile de la page d'accueil, et c'est le plus mal fait.

- **Le titre s'affiche lettre par lettre, à la verticale.** Le bloc est placé dans une colonne de pied de page d'environ **60 px** de large. Résultat : « P / r / e / n / d / r / e… » sur **1 150 px** de haut (capture `img/avant-rendez-vous.jpg`).
- **Il n'y a aucun lien ni bouton pour réserver.** Le bloc ne contient qu'un titre `h4` suivi d'une zone HTML vide. On ne peut rien faire, ni à la souris, ni au clavier, ni avec un lecteur d'écran.
- **Le contraste est insuffisant** : titre blanc sur cyan `#08a8d6`, **2,8:1** au lieu de 4,5:1.
- **Le parcours est cassé.** La page « Démarches administratives » annonce un rendez-vous « en quelques clics » mais ne contient aucun lien. Le vrai lien se trouve sur une autre page, et il est écrit en adresse brute (`https://www.rdv360.com/mairie-de-trois-rivieres-…`) : un lecteur d'écran la lit caractère par caractère.

Autres problèmes d'accessibilité dans les actus :
- plusieurs titres sont écrits en caractères Unicode « gras mathématique » (𝐌𝐨𝐧 𝐁𝐢𝐥𝐚𝐧…), mal lus par les lecteurs d'écran ;
- les liens image n'ont pas d'intitulé (`alt=""`) ;
- le `h1` de la page est vide.

### 2. Lisibilité / contraste dans « À la une »

- La date (12 px) est en bleu `#07446b` sur fond cyan : **3,7:1**.
- Le bouton « LOAD MORE » est en blanc sur vert citron : **1,55:1**, et en anglais.
- L'étiquette « ACCUEIL » en 10 px est la même sur toutes les cartes.
- Les titres sont coupés par « … ».
- Le lien actif du menu, en `#009cff`, est à **2,9:1**.

### 3. Mobile / performance

- Sur 375 px, le texte du bandeau se superpose : la date et le chapeau s'écrivent l'un sur l'autre, sous les flèches.
- La page pèse **5,6 Mo**.
- PageSpeed mobile donne **56/100**, avec un affichage du contenu principal (LCP) à **21 s** et **2,2 Mo** d'images à économiser.

Capture après du bloc rendez-vous : `img/apres-rendez-vous.jpg`.

Captures avant : `img/avant-rendez-vous.jpg`, `img/avant-desktop-bandeau.jpg`, `img/avant-desktop-a-la-une.jpg`, `img/avant-mobile-bandeau.jpg`, `img/avant-mobile-carte.jpg`, `img/avant-pagespeed.jpg`.

## Ce que j'ai fait

**Même univers que l'original**, avec les mêmes éléments :
- bande cyan `#08a8d6` en haut, puis barre de menu blanche en Cabin ;
- grand bandeau photo de 500 px avec le titre en blanc sur la gauche ;
- grille « À la une » de 3 colonnes : photo, bloc cyan, pastille bleue `#033099` et titre en Lato gras ;
- bouton vert citron.

Le logo est remplacé par un écusson en CSS avec le nom de la ville en texte. Les photos sont des photos libres de droits Unsplash (illustrations), redimensionnées en WebP.

- **Défaut 1, prise de rendez-vous** : le bloc est refait et placé juste sous le bandeau, en pleine largeur. Il contient :
  - un vrai titre `h2` lisible ;
  - un bouton « Prendre rendez-vous » qui mène directement à RDV360. L'intitulé complet est lu par les lecteurs d'écran : « pour une carte d'identité ou un passeport (site RDV360, nouvelle fenêtre) », avec une icône de lien externe ;
  - un second lien « Voir la démarche » ;
  - des contrastes AA, une cible de 48 px de haut et un affichage sur une ligne en desktop, empilé sur mobile.
- **Défaut 1, actus** :
  - les titres sont en vrai texte, mis en gras par le CSS (plus de caractères Unicode) ;
  - un seul lien par carte, sur le titre, et la carte entière reste cliquable grâce à un lien étendu (`::after`) ;
  - les photos sont décoratives (`alt=""` hors des liens) ;
  - `h1` présent et hiérarchie `h2`/`h3` respectée ;
  - dates dans des `<time>` ;
  - le créole est balisé (`lang="gcf"`) ;
  - lien d'évitement et focus visible.
- **Défaut 2, contraste** :
  - le texte posé sur le cyan passe en bleu très foncé `#042c44` (5,2:1 au lieu de 3,7:1) ;
  - le bouton vert citron garde sa couleur mais avec un texte foncé (6,4:1 au lieu de 1,55:1) et un libellé en français ;
  - la pastille de catégorie passe de 10 à 12 px et indique le vrai thème ;
  - le lien actif du menu passe en `#0068c9` (5,5:1 au lieu de 2,9:1) ;
  - les titres sont affichés en entier.
- **Défaut 3, mobile et performance** :
  - sur mobile, la photo du bandeau passe **au-dessus** du texte, donc plus aucune superposition ;
  - le menu se replie derrière un bouton « Menu » (`aria-expanded`, touche Échap) ;
  - les images sont en WebP avec `srcset` (380/760/800/1600 px), `width`/`height` et `loading="lazy"` ;
  - l'image principale est préchargée en priorité haute ;
  - la page passe de 5,6 Mo à **681 Ko**.
- **Interactions JS (natif)** :
  - carrousel en défilement CSS natif (`scroll-snap`), sans défilement automatique ;
  - boutons précédent/suivant, flèches du clavier et compteur « 1 / 3 » annoncé ;
  - filtres par thème avec `aria-pressed` et une zone `role="status"` ;
  - lien partageable (`?theme=sante`) ;
  - « Voir plus d'actualités » déplace le focus sur la première nouvelle actu ;
  - sans JavaScript, tout reste accessible.

## Avant / après

| Mesure (mobile, PageSpeed Insights) | Avant : villetroisrivieres.fr | Après : stxvn97114.github.io/trois-rivieres |
|---|---|---|
| Performance | 56 | **99** |
| Accessibilité | 85 | **100** |
| Bonnes pratiques | 73 | **100** |
| Premier affichage (FCP) | 9,4 s | **0,8 s** |
| Contenu principal (LCP) | 21,0 s | **1,5 s** |
| Poids de la page | 5,6 Mo | **681 Ko** |
| Bloc « Prendre rendez-vous » | titre vertical, **aucun lien** | **bouton direct vers RDV360** |
| Contraste du titre « Prendre rendez-vous » | 2,8:1 | **10:1** |
| Contraste texte sur cyan | 3,7:1 | **5,2:1** |
| Contraste du bouton « voir plus » | 1,55:1 | **6,4:1** |

Les deux mesures ont été faites le 1er décembre 2026 avec PageSpeed Insights (mobile, Moto G Power, 4G lente), dans les mêmes conditions. Captures : `img/avant-pagespeed.jpg` et `img/apres-pagespeed.jpg`. Le SEO de ma version est à 63 parce que j'ai mis volontairement `noindex` : un projet d'étude ne doit pas concurrencer le vrai site sur Google.

| Avant (mobile) | Après (mobile) | Après, filtre « Santé & social » |
|---|---|---|
| ![](img/avant-mobile-bandeau.jpg) | ![](img/apres-mobile.jpg) | ![](img/apres-filtre-mobile.jpg) |

## Ce que je proposerais à la Ville de Trois-Rivières

La priorité, c'est la **prise de rendez-vous pour la carte d'identité et le passeport**. C'est le service que les habitants cherchent le plus, et aujourd'hui il est inaccessible depuis l'accueil : un titre qui s'affiche lettre par lettre et aucun bouton. Je proposerais quatre actions :

- **mettre un bloc « Prendre rendez-vous » bien visible sous le bandeau**, avec un vrai bouton vers RDV360 et un lien vers la démarche, puis ajouter ce même bouton sur la page « Démarches administratives » ;
- **adopter une règle de publication simple** : pas de caractères « gras » copiés depuis Facebook dans les titres, et un vrai texte à côté de chaque affiche publiée en image ;
- **alléger les images** : les redimensionner et les passer en WebP, ce qui retire plus de 2 Mo à la page d'accueil ;
- **classer les actus par thème** (vie municipale, santé, jeunesse, culture) au lieu de l'étiquette unique « Accueil ».

Tout cela se fait dans le WordPress actuel et rapproche le site des exigences du RGAA, obligatoires pour une collectivité.

## Compétences mobilisées

HTML sémantique, CSS responsive (mobile first, Grid, Flexbox, variables, `clamp()`), JavaScript DOM (filtres, ARIA, gestion du focus, URL), accessibilité (RGAA / WCAG AA, contraste, lecteurs d'écran), performance web, Git.

## Structure

```
index.html
css/style.css
js/main.js
fonts/   Lato + Cabin (licence SIL OFL)
img/     captures avant / après
img/photos/  photos Unsplash en WebP (plusieurs tailles)
docs/    fiche portfolio, pitch, mise en ligne, rapport Lighthouse
```

## Pistes d'amélioration

1. Générer les cartes à partir de l'API REST de WordPress (`/wp-json/wp/v2/posts`) pour afficher les vraies actus en direct.
2. Ajouter un filtre par mois et un champ de recherche.
3. Prévoir une version « FALC » (Facile à lire et à comprendre) des actus importantes.

---
Crédits : textes résumés à partir des actualités de la Ville de Trois-Rivières, aucun code repris. Logo et photos d'origine non utilisés ; photos d'illustration sous licence Unsplash. Polices Lato (Łukasz Dziedzic) et Cabin (Impallari Type), licence SIL Open Font License.
