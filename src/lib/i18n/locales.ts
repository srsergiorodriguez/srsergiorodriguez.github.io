export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export function isLocale(value: string | undefined): value is Locale {
	return value === 'es' || value === 'en';
}

export function resolveLocale(value: string | undefined): Locale {
	return value === 'en' ? 'en' : defaultLocale;
}

export function localeHref(locale: Locale, path: string): string {
	const normalized = path === '/' ? '' : path;
	if (locale === 'es') return normalized || '/';
	return `/en${normalized}`;
}

export function stripLocale(pathname: string): string {
	if (pathname === '/en') return '/';
	if (pathname.startsWith('/en/')) return pathname.slice(3) || '/';
	return pathname;
}
