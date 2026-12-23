import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const site = 'https://atlasmods.github.io';

// Browsers cache favicons for a long time, so the address changes whenever the image does.
const icon = readFileSync(new URL('./public/favicon.png', import.meta.url));
const iconVersion = createHash('md5').update(icon).digest('hex').slice(0, 8);

export default defineConfig({
	site,
	integrations: [
		starlight({
			title: { en: 'Atlas', 'zh-CN': 'Atlas 地图集', 'zh-TW': 'Atlas 地圖集' },
			logo: { src: './src/assets/logo.png', alt: '' },
			description: 'Dungeon and raid maps for World of Warcraft, inside the game.',
			favicon: `/favicon.png?v=${iconVersion}`,
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				de: { label: 'Deutsch', lang: 'de' },
				es: { label: 'Español (España)', lang: 'es' },
				'es-mx': { label: 'Español (Latinoamérica)', lang: 'es-MX' },
				fr: { label: 'Français', lang: 'fr' },
				it: { label: 'Italiano', lang: 'it' },
				'pt-br': { label: 'Português (Brasil)', lang: 'pt-BR' },
				ru: { label: 'Русский', lang: 'ru' },
				ko: { label: '한국어', lang: 'ko' },
				'zh-cn': { label: '简体中文', lang: 'zh-CN' },
				'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/AtlasMods/Atlas' },
				{ icon: 'patreon', label: 'Patreon', href: 'https://www.patreon.com/ArithonWoW' },
			],
			editLink: { baseUrl: 'https://github.com/AtlasMods/atlasmods.github.io/edit/main/' },
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `/favicon.png?v=${iconVersion}` } },
				{ tag: 'meta', attrs: { property: 'og:image', content: `${site}/og.jpg` } },
			],
			sidebar: ['getting-started', 'map-packs', 'using-atlas', 'troubleshooting', 'support', 'about'],
			customCss: [
				'@fontsource/alegreya/700.css',
				'@fontsource/alegreya-sans/400.css',
				'@fontsource/alegreya-sans/700.css',
				'./src/styles/theme.css',
			],
			components: {
				Hero: './src/components/Hero.astro',
				Footer: './src/components/Footer.astro',
			},
		}),
	],
});
