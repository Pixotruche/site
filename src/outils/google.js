// Informations lues par Google mais invisibles sur la page (« données structurées »).
const site = 'https://www.mathieuchampion.com';

export const mathieu = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site}/#mathieu-champion`,
  name: 'Mathieu Champion',
  alternateName: 'Empochait Humain',
  url: `${site}/`,
  sameAs: ['https://www.instagram.com/empochait_humain/'],
};

/** Google n'accepte un produit qu'avec un prix : rien pour les pièces vendues. */
export function produit(piece, description, image) {
  if (piece.vendu) return undefined;
  const { montants } = piece;
  const matieres = piece.matieres.join(', ');
  const offre = { priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: site + piece.adresse };
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${piece.nom}, ${matieres}`,
    description,
    image: site + image,
    sku: piece.numero,
    material: matieres,
    brand: { '@type': 'Brand', name: 'Empochait Humain' },
    offers:
      montants.length === 1
        ? { '@type': 'Offer', price: montants[0], ...offre }
        : {
            '@type': 'AggregateOffer',
            lowPrice: Math.min(...montants),
            highPrice: Math.max(...montants),
            offerCount: montants.length,
            description: piece.prix,
            ...offre,
          },
  };
}
