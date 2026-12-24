export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

// Every fixed page, with its address and Google text in both languages.
// French lives at the root, English under /en/.
export const pages = {
  home: {
    fr: {
      path: '/',
      title: 'Mathieu Champion – Bijoux & objets | Empochait Humain',
      description:
        "Mathieu Champion, artiste français, crée des bijoux et des objets sous le nom Empochait Humain : bagues, colliers et boucles d'oreilles en argent, et mobilier.",
    },
    en: {
      path: '/en/',
      title: 'Mathieu Champion – Jewellery & objects | Empochait Humain',
      description:
        'Mathieu Champion is a French artist making jewellery and objects as Empochait Humain: silver rings, necklaces and earrings, and furniture.',
    },
  },
  about: {
    fr: {
      path: '/a-propos/',
      title: 'À propos et contact | Mathieu Champion',
      description:
        "Mathieu Champion est un artiste français diplômé de l'ENSAD, entre bijou et création d'objets. Parcours, démarche et contact.",
    },
    en: {
      path: '/en/about/',
      title: 'About and contact | Mathieu Champion',
      description:
        'Mathieu Champion is a French artist and ENSAD graduate working across jewellery and object-making. Background, practice and contact.',
    },
  },
  projects: {
    fr: {
      path: '/projets/',
      title: 'Projets | Mathieu Champion',
      description: 'Objets, mobilier et installations de Mathieu Champion.',
    },
    en: {
      path: '/en/projects/',
      title: 'Projects | Mathieu Champion',
      description: 'Objects, furniture and installations by Mathieu Champion.',
    },
  },
  jewellery: {
    fr: {
      path: '/bijoux/',
      title: 'Bijoux | Empochait Humain – Mathieu Champion',
      description: 'Les bijoux de Mathieu Champion, Empochait Humain, en images.',
    },
    en: {
      path: '/en/jewellery/',
      title: 'Jewellery | Empochait Humain – Mathieu Champion',
      description: 'Jewellery by Mathieu Champion, Empochait Humain, in pictures.',
    },
  },
  shop: {
    fr: {
      path: '/boutique/',
      title: 'Boutique de bijoux | Empochait Humain – Mathieu Champion',
      description:
        "Bagues, colliers, bracelets, boucles d'oreilles et accessoires de Mathieu Champion, Empochait Humain.",
    },
    en: {
      path: '/en/shop/',
      title: 'Jewellery shop | Empochait Humain – Mathieu Champion',
      description:
        'Rings, necklaces, bracelets, earrings and accessories by Mathieu Champion, Empochait Humain.',
    },
  },
  rings: {
    fr: {
      path: '/boutique/bagues/',
      title: 'Bagues en argent | Empochait Humain – Mathieu Champion',
      description:
        'Bagues en argent 925 de Mathieu Champion, Empochait Humain, avec ou sans pierres : péridot, grenat, améthyste, spinelle.',
    },
    en: {
      path: '/en/shop/rings/',
      title: 'Silver rings | Empochait Humain – Mathieu Champion',
      description:
        '925 silver rings by Mathieu Champion, Empochait Humain, with or without stones: peridot, garnet, amethyst, spinel.',
    },
  },
  necklaces: {
    fr: {
      path: '/boutique/colliers/',
      title: 'Colliers et pendentifs en argent | Empochait Humain – Mathieu Champion',
      description:
        'Colliers et pendentifs en argent 925 de Mathieu Champion, Empochait Humain, avec ou sans bronze et pierres.',
    },
    en: {
      path: '/en/shop/necklaces/',
      title: 'Silver necklaces and pendants | Empochait Humain – Mathieu Champion',
      description:
        '925 silver necklaces and pendants by Mathieu Champion, Empochait Humain, with or without bronze and stones.',
    },
  },
} satisfies Record<string, Record<Locale, PageText>>;

export interface PageText {
  path: string;
  title: string;
  description: string;
}

export type PageKey = keyof typeof pages;
