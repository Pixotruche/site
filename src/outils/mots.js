// Les mots possibles dans une fiche, et leur traduction anglaise.

/** `rayon` : la case à cocher de la boutique qui montre ce type de pièce. */
export const types = {
  bague: { en: 'ring', rayon: 'bagues' },
  collier: { en: 'necklace', rayon: 'colliers' },
  pendentif: { en: 'pendant', rayon: 'colliers' },
  bracelet: { en: 'bracelet', rayon: 'bracelets' },
  "boucle d'oreille": { en: 'earring', rayon: "boucles d'oreilles" },
  'pince à cheveux': { en: 'hairclip', rayon: 'accessoires' },
  ceinture: { en: 'belt', rayon: 'accessoires' },
};

export const rayons = {
  bagues: 'rings',
  colliers: 'necklaces',
  bracelets: 'bracelets',
  "boucles d'oreilles": 'earrings',
  accessoires: 'accessories',
};

export const tailles = {
  'sur mesure': { fr: 'taille sur mesure', en: 'custom size' },
  'sur commande': { fr: 'sur commande', en: 'on order' },
  ajustable: { fr: 'taille ajustable', en: 'adjustable size' },
};

export const prixPour = {
  seul: { fr: '', en: '' },
  pièce: { fr: ' / pièce', en: ' / piece' },
  paire: { fr: ' / paire', en: ' / pair' },
  'avec pierres': { fr: ' avec pierres', en: ' with stones' },
};
