// Lit les fiches de src/pieces/ et prépare les textes à afficher.
import { getCollection } from 'astro:content';
import { trouverPhoto, trouverPoster, trouverVideo } from './fichiers.js';
import { prixPour, rayons, tailles, types } from './mots.js';

const majuscule = (texte) => texte[0].toUpperCase() + texte.slice(1);

/** Toutes les pièces, dans une langue ('fr' ou 'en') : à vendre d'abord, vendues ensuite. */
export async function lirePieces(langue) {
  const fiches = await getCollection('pieces');
  const pieces = fiches.map(({ id, data }) => preparer(id, data, langue));
  return pieces.sort((a, b) => a.vendu - b.vendu || a.ordre - b.ordre);
}

function preparer(numero, fiche, langue) {
  const fr = langue === 'fr';
  const type = fr ? fiche.type : types[fiche.type].en;
  const nom = `${majuscule(type)} ${fr ? 'n°' : 'no.'} ${numero}`;
  const matieres = fiche.matières[langue].split(', ');
  const vendu = fiche.vendu === 'oui';
  const rayon = types[fiche.type].rayon;

  const taille =
    typeof fiche.taille === 'number'
      ? `${fr ? 'taille' : 'size'} ${fiche.taille}`
      : fiche.taille && tailles[fiche.taille][langue];

  // { seul: 125, 'avec pierres': 140 } → « 125 eur - 140 eur avec pierres »
  const tarifs = typeof fiche.prix === 'number' ? { seul: fiche.prix } : (fiche.prix ?? {});
  const prix = Object.entries(tarifs)
    .map(([pour, montant]) => `${montant} eur${prixPour[pour][langue]}`)
    .join(' - ');

  const photos = fiche.photos.map((fichier, i) => {
    const chemin = `pieces/${numero}/${fichier}`;
    const estVideo = fichier.endsWith('.mp4');
    const texte = `${nom}, ${matieres.join(', ')}`;
    return {
      image: estVideo ? trouverPoster(chemin) : trouverPhoto(chemin),
      video: estVideo ? trouverVideo(chemin) : undefined,
      alt: i === 0 ? texte : `${texte} – ${fr ? 'vue' : 'view'} ${i + 1}`,
    };
  });

  return {
    numero,
    nom,
    type,
    rayon,
    nomDuRayon: fr ? rayon : rayons[rayon],
    matieres,
    faitAvec: fiche['fait avec'],
    taille,
    prix,
    montants: Object.values(tarifs),
    vendu,
    photos,
    // La meilleure photo : la première, ou à défaut l'image fixe d'une vidéo.
    couverture: (photos.find(({ video }) => !video) ?? photos.find(({ image }) => image))?.image,
    description: fiche.description?.[langue].trim(),
    ordre: fiche.ordre,
    adresse: `${fr ? '/boutique/' : '/en/shop/'}${fiche.adresse[langue]}/`,
    finAdresse: fiche.adresse[langue],
  };
}

/** Adresse, titre et description pour Google. */
export function textesGoogle(piece, langue) {
  const fr = langue === 'fr';
  const matieres = piece.matieres.join(', ');
  const details = [piece.taille, !piece.vendu && piece.prix].filter(Boolean).join(', ');
  const phrases = [
    `${piece.nom} ${fr ? 'de' : 'by'} Mathieu Champion, Empochait Humain${fr ? ' ' : ''}: ${matieres}.`,
    details && `${majuscule(details)}.`,
    piece.vendu &&
      (fr
        ? 'Pièce vendue, qui peut éventuellement être refaite sur commande.'
        : 'This piece is sold, but may be remade to order.'),
  ];
  return {
    adresse: piece.adresse,
    titre: `${piece.nom}, ${matieres} | Empochait Humain`,
    description: piece.description ?? phrases.filter(Boolean).join(' '),
  };
}
