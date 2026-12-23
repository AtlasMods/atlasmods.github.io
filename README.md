# Atlas website

Source of <https://atlasmods.github.io/>, the website for [Atlas](https://github.com/AtlasMods/Atlas), a World of Warcraft addon with dungeon and raid maps.

Report addon problems in the [Atlas repository](https://github.com/AtlasMods/Atlas/issues).

## Development

The site uses [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), and needs Node.js 24.

```sh
npm ci
npm run dev
npm run build
```

Pages are in `src/content/docs`, with one folder per language and English at the top level. Home page text and the guide to map packs by WoW version are in `src/i18n`. The packs that guide suggests are set in `src/data.ts`. When a Classic version moves to a new expansion, update both, and the folder table in each `getting-started.md`. Every push to `main` publishes the site.
