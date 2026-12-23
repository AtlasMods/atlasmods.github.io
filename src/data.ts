import names from './i18n/names.json';

/** CurseForge slugs, in the same order as `modules` and `plugins` in i18n/names.json. */
const CF = 'https://www.curseforge.com/wow/addons/';
const slugs = {
	modules: ['atlas-classicwow', 'atlas-burningcrusade', 'atlas-wrathofthelichking', 'atlas-cataclysm', 'atlas-mistsofpandaria', 'atlas-worldofdraenor', 'atlas-legion', 'atlas-battle-for-azeroth', 'atlas-shadowlands', 'atlas-dragonflight', 'atlas-the-war-within', 'atlas-midnight'],
	plugins: ['atlas-classorderhalls', 'atlas-battlegrounds', 'atlas-dungeon-locations', 'atlas-outdoor-raids', 'atlas-transportation'],
};

/**
 * Install folder and suggested map packs for each WoW version, in the same order as
 * `guide.versions` in the i18n files. Packs are positions in `slugs.modules`; check them
 * against the Interface line of each pack's TOC. When a Classic version moves to a new
 * expansion, update this list and that text together.
 */
const suggested: { folder: string; first: number; then: number[] }[] = [
	{ folder: '_retail_', first: 11, then: [] }, // Retail runs every pack; the text says so instead of listing them.
	{ folder: '_forever_', first: 0, then: [] }, // WoW Forever
	{ folder: '_classic_era_', first: 0, then: [] }, // Classic Era
	{ folder: '_anniversary_', first: 1, then: [0] }, // Burning Crusade Classic Anniversary
	{ folder: '_classic_', first: 4, then: [3, 2, 1, 0] }, // Mists of Pandaria Classic
];

/** Uldaman markers as [label, x, y], in pixels on the 512 x 512 map image. */
const markers: [string, number, number][] = [
	['A', 428, 377], ['B', 131, 364], ['1', 360, 471], ['2', 311, 327], ['3', 314, 376],
	['4', 183, 382], ['5', 116, 318], ['6', 273, 314], ['7', 268, 222], ['8', 97, 163],
	['9', 71, 99], ['10', 220, 72], ['11', 200, 30],
];

export const ATLAS_URL = `${CF}atlas`;
export const PATREON_URL = 'https://www.patreon.com/ArithonWoW';
export const PAYPAL_URL =
	'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=D76T96LAGKNQQ';

/**
 * Interface text, one file per locale. A | in a heading marks where a line may break
 * in Chinese and Korean.
 */
const text = import.meta.glob<typeof import('./i18n/en.json')>('./i18n/*.json', { eager: true, import: 'default' });

/** Everything the components need for a Starlight locale (undefined means English). */
export function getStrings(locale: string | undefined) {
	const lang = (locale ?? 'en') as keyof typeof names;
	const n = names[lang];
	const t = text[`./i18n/${lang}.json`];
	const packs = (list: 'modules' | 'plugins') =>
		slugs[list].map((slug, i) => ({
			href: CF + slug,
			name: n[list][i],
			note: list === 'plugins' ? t.pluginNotes[i] : undefined,
		}));
	const modules = packs('modules');
	return {
		t,
		n,
		root: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${locale ? `${locale}/` : ''}`,
		legend: markers.map(([id, x, y], i) => ({ id, x, y, name: n.legend[i] })),
		modules,
		versions: suggested.map(({ folder, first, then }, i) => ({
			...t.guide.versions[i],
			folder,
			first: modules[first],
			then: then.map((m) => modules[m]),
		})),
		plugins: packs('plugins'),
	};
}
