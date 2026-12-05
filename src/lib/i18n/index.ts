import { es, type Dictionary } from './dictionaries/es';
import { en } from './dictionaries/en';
import type { Locale } from './locales';

const dictionaries: Record<Locale, Dictionary> = { es, en };

export type TranslationKey = keyof Dictionary;

export function t(locale: Locale, key: TranslationKey): string {
	return dictionaries[locale][key] ?? dictionaries.es[key];
}

export function formatDate(locale: Locale, value: string): string {
	const date = new Date(`${value}T12:00:00`);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat(locale === 'es' ? 'es-CO' : 'en-US', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(date);
}
