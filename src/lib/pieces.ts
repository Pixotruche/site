import { getCollection, type CollectionEntry } from 'astro:content';
import { pages, type Locale, type PageText } from '../i18n/pages';
import { findImage } from './images';

export type Piece = CollectionEntry<'pieces'>;
type Kind = Piece['data']['kind'];

const kinds = {
  ring: { fr: 'bague', en: 'ring' },
  necklace: { fr: 'collier', en: 'necklace' },
  pendant: { fr: 'pendentif', en: 'pendant' },
  earring: { fr: "boucle d'oreille", en: 'earring' },
  bracelet: { fr: 'bracelet', en: 'bracelet' },
  hairclip: { fr: 'pince à cheveux', en: 'hairclip' },
  belt: { fr: 'ceinture', en: 'belt' },
} satisfies Record<Kind, Record<Locale, string>>;

const sizes = {
  custom: { fr: 'taille sur mesure', en: 'custom size' },
  'to-order': { fr: 'sur commande', en: 'on order' },
  adjustable: { fr: 'taille ajustable', en: 'adjustable size' },
};

const priceNotes = {
  piece: { fr: ' / pièce', en: ' / piece' },
  pair: { fr: ' / paire', en: ' / pair' },
  'with-stones': { fr: ' avec pierres', en: ' with stones' },
};

/** Shop filters, in display order. */
export const categories = ['ring', 'necklace', 'bracelet', 'earring', 'accessory'] as const;
export type Category = (typeof categories)[number];

export function categoryOf({ data: { kind } }: Piece): Category {
  if (kind === 'pendant') return 'necklace';
  if (kind === 'hairclip' || kind === 'belt') return 'accessory';
  return kind;
}

export async function getPieces(): Promise<Piece[]> {
  const pieces = await getCollection('pieces');
  // For sale first, then sold.
  return pieces.sort((a, b) => +a.data.sold - +b.data.sold || a.data.order - b.data.order);
}

export function kindLabel({ data }: Piece, locale: Locale): string {
  const maker = data.madeWith && { fr: ` fait avec ${data.madeWith}`, en: ` made with ${data.madeWith}` };
  return kinds[data.kind][locale] + (maker ? maker[locale] : '');
}

/** "Bague n° 10" */
export function pieceName(piece: Piece, locale: Locale): string {
  const kind = kinds[piece.data.kind][locale];
  return `${kind[0].toUpperCase()}${kind.slice(1)} ${locale === 'fr' ? 'n°' : 'no.'} ${piece.id}`;
}

export function sizeLabel({ data: { size } }: Piece, locale: Locale): string | undefined {
  if (size === undefined) return undefined;
  if (typeof size === 'number') return `${locale === 'fr' ? 'taille' : 'size'} ${size}`;
  return sizes[size][locale];
}

export function priceLabel({ data: { prices } }: Piece, locale: Locale): string {
  return prices
    .map((price) => `${price.amount} eur${price.for ? priceNotes[price.for][locale] : ''}`)
    .join(' - ');
}

export function piecePath(piece: Piece, locale: Locale): string {
  return `${pages.shop[locale].path}${piece.data.address[locale]}/`;
}

export function pieceMedia(piece: Piece, locale: Locale) {
  const about = `${pieceName(piece, locale)}, ${piece.data.materials[locale].join(', ')}`;
  return piece.data.media.map((file, i) => {
    const video = file.endsWith('.mp4');
    return {
      image: findImage(`pieces/${piece.id}/${video ? file.replace('.mp4', '-poster.jpg') : file}`),
      video: video ? `/videos/${piece.id}/${file}` : undefined,
      alt: i === 0 ? about : `${about} – ${locale === 'fr' ? 'vue' : 'view'} ${i + 1}`,
    };
  });
}

/** The piece's best photo: the first one, or else the first frame of its video. */
export function pieceCover(piece: Piece, locale: Locale) {
  const media = pieceMedia(piece, locale);
  return media.find((item) => !item.video) ?? media[0];
}

export function piecePage(piece: Piece): Record<Locale, PageText> {
  const text = (locale: Locale): PageText => {
    const { materials, sold, description } = piece.data;
    const name = pieceName(piece, locale);
    const details = [sizeLabel(piece, locale), !sold && priceLabel(piece, locale)].filter(Boolean).join(', ');
    const soldNote = {
      fr: 'Pièce vendue, qui peut éventuellement être refaite sur commande.',
      en: 'This piece is sold, but may be remade to order.',
    };
    const by = locale === 'fr' ? 'de' : 'by';
    return {
      path: piecePath(piece, locale),
      title: `${name}, ${materials[locale].join(', ')} | Empochait Humain`,
      description:
        description?.[locale].trim() ??
        [
          `${name} ${by} Mathieu Champion, Empochait Humain${locale === 'fr' ? ' ' : ''}: ${materials[locale].join(', ')}.`,
          details && `${details[0].toUpperCase()}${details.slice(1)}.`,
          sold && soldNote[locale],
        ]
          .filter(Boolean)
          .join(' '),
    };
  };
  return { fr: text('fr'), en: text('en') };
}
