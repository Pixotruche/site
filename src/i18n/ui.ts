import type { Locale } from './pages';

export const ui = {
  fr: {
    about: 'infos',
    projects: 'projets',
    jewellery: 'bijoux',
    shop: 'shop',
    otherLanguage: 'English',
    sections: 'Rubriques',
    insect: "Afficher l'insecte",
  },
  en: {
    about: 'about',
    projects: 'projects',
    jewellery: 'jewellery',
    shop: 'shop',
    otherLanguage: 'French',
    sections: 'Sections',
    insect: 'Show the insect',
  },
} satisfies Record<Locale, Record<string, string>>;
