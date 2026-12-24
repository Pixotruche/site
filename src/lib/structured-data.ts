import type { Locale } from '../i18n/pages';
import { pieceName, priceLabel, type Piece } from './pieces';

const site = 'https://www.mathieuchampion.com';

const person = {
  '@type': 'Person',
  '@id': `${site}/#mathieu-champion`,
  name: 'Mathieu Champion',
  alternateName: 'Empochait Humain',
  url: `${site}/`,
  sameAs: ['https://www.instagram.com/empochait_humain/'],
};

export const personData = { '@context': 'https://schema.org', ...person };

/** Google only accepts a product with a price, so sold pieces have none. */
export function productData(piece: Piece, locale: Locale, url: string, image: string, description: string) {
  const { prices, sold, materials } = piece.data;
  if (sold) return undefined;
  const amounts = prices.map((price) => price.amount);
  const offer = { priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url };
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${pieceName(piece, locale)}, ${materials[locale].join(', ')}`,
    description,
    image,
    sku: piece.id,
    material: materials[locale].join(', '),
    brand: { '@type': 'Brand', name: 'Empochait Humain' },
    offers:
      amounts.length === 1
        ? { '@type': 'Offer', price: amounts[0], ...offer }
        : {
            '@type': 'AggregateOffer',
            lowPrice: Math.min(...amounts),
            highPrice: Math.max(...amounts),
            offerCount: amounts.length,
            description: priceLabel(piece, locale),
            ...offer,
          },
  };
}
