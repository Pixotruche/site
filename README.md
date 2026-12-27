# mathieuchampion.com

Le guide pour modifier le site. Il est fait avec [Astro](https://astro.build) : on écrit du HTML et du CSS
normaux, et Astro fabrique les pages et réduit les photos.

## Où se trouve quoi

| Je veux changer… | J'ouvre… |
| --- | --- |
| une pièce de la boutique | `src/pieces/<numéro>/fiche.yaml` |
| un projet (texte, photos, mise en page) | `src/pages/projets/<projet>.astro` |
| la table avec tous les projets | `src/pages/projets/index.astro` |
| la galerie de bijoux | `src/pages/bijoux.astro` |
| la page infos | `src/pages/a-propos.astro` |
| le menu et le haut de page | `src/composants/Page.astro` |
| l'animation entre les rubriques | `src/composants/Glissement.astro` |
| les polices et les couleurs générales | `src/composants/global.css` |

Les fichiers de `src/pages/en/` créent les adresses anglaises et ne contiennent rien d'autre.
Les textes français et anglais sont côte à côte dans le même fichier.

## Marquer une pièce comme vendue

Dans sa fiche, ajoutez cette ligne. Le prix peut rester, il ne s'affiche plus.

```yaml
vendu: oui
```

## Ajouter une pièce

1. Dans `src/pieces/`, copiez le dossier d'une pièce qui ressemble, et donnez-lui le nouveau numéro, par exemple `47`.
2. Remplacez les photos et les vidéos.
3. Modifiez `fiche.yaml` :

```yaml
type: bague
matières:
  fr: argent 925, péridot
  en: 925 silver, peridot
taille: 54
prix: 120
photos:
  - 47.jpg
  - 47-1.jpg
  - 47.mp4
description:
  fr: Deux ou trois phrases sur la pièce. Très utile pour Google.
  en: Two or three sentences about the piece.
ordre: 1
adresse:
  fr: bague-argent-peridot-47
  en: silver-peridot-ring-47
```

- **type** : bague, collier, pendentif, bracelet, boucle d'oreille, pince à cheveux ou ceinture
- **taille** (facultatif) : un nombre, ou `sur mesure`, `sur commande`, `ajustable`
- **fait avec** (facultatif) : le nom d'une autre personne
- **photos** : dans l'ordre d'affichage, avec exactement les mêmes noms que les fichiers
- **description** (facultatif)
- **ordre** : les petits numéros s'affichent en premier
- **adresse** : la fin de l'adresse de la page, sans accent ni espace. Ne la changez plus ensuite, sinon les liens
  déjà partagés et Google ne trouveront plus la page.

Si le prix dépend du choix, écrivez une ligne par prix (`seul`, `pièce`, `paire` ou `avec pierres`) :

```yaml
prix:
  pièce: 100
  paire: 180
```

**Photos** : envoyez-les en bonne qualité, le site les réduit tout seul.

**Vidéos** : elles ne sont pas réduites. Visez moins de 3 Mo, au format `.mp4`, en portrait. Pour montrer une image fixe
avant la vidéo, ajoutez une photo du même nom : `47-poster.jpg` pour `47.mp4`. C'est facultatif.

## Modifier un projet

Chaque projet est un seul fichier, dans cet ordre :

1. en haut, l'adresse, le titre et la description pour Google ;
2. les textes, français puis anglais ;
3. les photos ;
4. le style (CSS) de cette page seulement.

```html
<figure class="photo a"><Photo src="projets/table/2.jpg" fr="Description" en="Description" /></figure>
```

La lettre après `photo` est la place de la photo : `.photo.a` dans le style. Les photos sont dans
`src/images/projets/`. Les textes `fr` et `en` servent aux personnes aveugles et à Google.

Le texte « Voici des objets qui chuchotent… » est partagé par le meuble, la table et la ceinture :
il se trouve dans `src/composants/AvantLaube.astro`.

## Ajouter un projet

1. Copiez un fichier de `src/pages/projets/`. Son nom devient l'adresse de la page.
2. Changez son contenu, dont les deux lignes `adresse`.
3. Copiez aussi le petit fichier anglais dans `src/pages/en/projects/`, et changez le nom qu'il contient.
4. Ajoutez le projet à la table, dans `src/pages/projets/index.astro` : un `<li>`, et sa place dans le style.

## Voir le site avant de le publier

Il faut [Node.js](https://nodejs.org). La première fois seulement :

```bash
npm install
```

Puis, à chaque fois :

```bash
npm run dev
```

Ouvrez <http://localhost:4321> : la page suit vos changements en direct. `Ctrl + C` pour arrêter.

Dans VS Code, ouvrez le dossier du projet et appuyez sur `F5` : le site se lance et s'ouvre tout seul.

Si une fiche contient une erreur (mot inconnu, photo introuvable…), un message indique le fichier et ce qui ne va pas.

## Mettre en ligne

Chaque changement envoyé sur `main` est mis en ligne automatiquement, en quelques minutes. L'onglet « Actions »
de GitHub montre si tout s'est bien passé. En cas d'erreur, la version déjà en ligne reste en place.

Dans les réglages du dépôt, « Settings > Pages » doit indiquer « GitHub Actions » comme source et
`www.mathieuchampion.com` comme domaine. Une fois que c'est fait, les fichiers `CNAME` et `.nojekyll` à la racine
ne servent plus (mais gardez `public/CNAME`).

Le dossier `legacy/` garde l'ancien site.
