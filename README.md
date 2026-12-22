# Atlas website

Source of <https://atlasmods.github.io/>, the website for [Atlas](https://github.com/arithmandar/Atlas), a World of Warcraft addon with dungeon and raid maps.

Report addon problems in the [Atlas repository](https://github.com/arithmandar/Atlas/issues).

## Development

The site uses [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), and needs Node.js 24.

```sh
npm ci
npm run dev
npm run build
```

Pages are in `src/content/docs`, with one folder per language and English at the top level. Home page text is in `src/i18n`. Every push to `main` publishes the site.
