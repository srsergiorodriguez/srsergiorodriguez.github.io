import { stripLocale } from '../i18n/locales';

export type SectionId = 'home' | 'academic' | 'code' | 'comics' | 'music' | 'cv';
export type BackgroundId = 'calm' | 'grid' | 'jagged' | 'offset' | 'wave' | 'converge';
export type AccessoryId = 'none' | 'glasses' | 'beret' | 'gear' | 'spiral' | 'music';

export type Section = {
	id: SectionId;
	path: string;
	navKey: 'nav.home' | 'nav.academic' | 'nav.code' | 'nav.comics' | 'nav.music' | 'nav.cv';
	background: BackgroundId;
	accessory: AccessoryId;
};

export const sections: Section[] = [
	{
		id: 'home',
		path: '/',
		navKey: 'nav.home',
		background: 'calm',
		accessory: 'none'
	},
	{
		id: 'academic',
		path: '/academic',
		navKey: 'nav.academic',
		background: 'grid',
		accessory: 'glasses'
	},
	{
		id: 'code',
		path: '/code',
		navKey: 'nav.code',
		background: 'jagged',
		accessory: 'gear'
	},
	{
		id: 'comics',
		path: '/comics',
		navKey: 'nav.comics',
		background: 'offset',
		accessory: 'beret'
	},
	{
		id: 'music',
		path: '/music',
		navKey: 'nav.music',
		background: 'wave',
		accessory: 'music'
	},
	{
		id: 'cv',
		path: '/cv',
		navKey: 'nav.cv',
		background: 'converge',
		accessory: 'spiral'
	}
];

export const navSections = sections.filter((section) => section.id !== 'home');

export function getSection(id: SectionId): Section {
	return sections.find((section) => section.id === id) ?? sections[0];
}

export function sectionFromPath(pathname: string): Section {
	const path = stripLocale(pathname).replace(/\/+$/, '') || '/';

	if (path === '/') return getSection('home');
	if (path.startsWith('/academic')) return getSection('academic');
	if (path.startsWith('/code')) return getSection('code');
	if (path.startsWith('/comics')) return getSection('comics');
	if (path.startsWith('/music')) return getSection('music');
	if (path.startsWith('/cv')) return getSection('cv');

	return getSection('home');
}
