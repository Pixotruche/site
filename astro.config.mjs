import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mathieuchampion.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Addresses of the previous site.
  redirects: {
    '/abime.html': '/projets/abime/',
    '/aieaieaie.html': '/projets/aie-aie-aie/',
    '/bol.html': '/projets/bols-1-2-3-4-5-6/',
    '/ceinture.html': '/projets/ceinture/',
    '/daime.html': '/projets/d-aime/',
    '/meuble.html': '/projets/meuble-a-tiroirs/',
    '/premery.html': '/projets/les-contes-et-les-gens-de-premery/',
    '/table.html': '/projets/table-basse/',
    '/unmilliard.html': '/projets/un-milliard/',
  },
});
