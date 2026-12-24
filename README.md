# mathieuchampion.com

Site of Mathieu Champion / Empochait Humain, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # check types and generate the site in dist/
```

- `src/i18n/pages.ts`: address, title and description of each page, in French and English
- `src/i18n/ui.ts`: menu labels in both languages
- `src/layouts/`, `src/components/`: shared page frame, header and menus
- `legacy/`: the previous hand-written site, kept as the source for content still to migrate

**Before merging into `main`:** GitHub Pages currently publishes the root of `main` as is.
It must first be switched to building with GitHub Actions, or the live site will break.
