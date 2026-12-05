import { z } from 'zod';
import type { Locale } from '../i18n/locales';
import {
	academicEntrySchema,
	codeEntrySchema,
	comicsEntrySchema,
	musicEntrySchema,
	cvSchema,
	type AcademicEntry,
	type AcademicLocale,
	type CodeEntry,
	type CodeLocale,
	type ComicsEntry,
	type ComicsLocale,
	type MusicEntry,
	type MusicLocale,
	type CVItem,
	type CV
} from './schema';
import cvRaw from '../../content/cv/cv.json';

export type AcademicItem = AcademicLocale & { slug: string };
export type CodeItem = CodeLocale & { slug: string };
export type ComicsItem = ComicsLocale & { slug: string };
export type MusicItem = MusicLocale & { slug: string };
export type GalleryItem = CodeItem | ComicsItem | MusicItem;

export type CVView = {
	updated: string;
	contact: CV['es']['contact'];
	content: CV['es'];
	publications: AcademicItem[];
	software: CVItem[];
	creative: CVItem[];
};

type WithLocales<T> = { es: T; en?: Partial<T> };

function slugFromPath(path: string): string {
	return (
		path
			.split('/')
			.pop()
			?.replace(/\.json$/, '') ?? path
	);
}

function parseCollection<T>(
	schema: z.ZodType<WithLocales<T>>,
	modules: Record<string, unknown>,
	label: string
): { slug: string; data: WithLocales<T> }[] {
	const entries: { slug: string; data: WithLocales<T> }[] = [];

	for (const [path, raw] of Object.entries(modules)) {
		const result = schema.safeParse(raw);
		if (!result.success) {
			throw new Error(
				`Invalid ${label} content in ${path}:\n${JSON.stringify(result.error.issues, null, 2)}`
			);
		}
		entries.push({ slug: slugFromPath(path), data: result.data });
	}

	return entries;
}

function localize<T extends { title: string; summary?: string }>(
	entry: WithLocales<T>,
	locale: Locale
): T {
	const base = entry.es;
	if (locale === 'es') return base;

	const merged = { ...base, ...(entry.en ?? {}) };
	if (!merged.title?.trim()) merged.title = base.title;
	if (!merged.summary?.trim()) merged.summary = base.summary;

	return merged;
}

const academicModules = import.meta.glob('/src/content/academic/*.json', {
	eager: true,
	import: 'default'
}) as Record<string, unknown>;

const codeModules = import.meta.glob('/src/content/code/*.json', {
	eager: true,
	import: 'default'
}) as Record<string, unknown>;

const comicsModules = import.meta.glob('/src/content/comics/*.json', {
	eager: true,
	import: 'default'
}) as Record<string, unknown>;

const musicModules = import.meta.glob('/src/content/music/*.json', {
	eager: true,
	import: 'default'
}) as Record<string, unknown>;

const academicEntries = parseCollection<AcademicLocale>(
	academicEntrySchema as unknown as z.ZodType<WithLocales<AcademicLocale>>,
	academicModules,
	'academic'
);
const codeEntries = parseCollection<CodeLocale>(
	codeEntrySchema as unknown as z.ZodType<WithLocales<CodeLocale>>,
	codeModules,
	'code'
);
const comicsEntries = parseCollection<ComicsLocale>(
	comicsEntrySchema as unknown as z.ZodType<WithLocales<ComicsLocale>>,
	comicsModules,
	'comics'
);
const musicEntries = parseCollection<MusicLocale>(
	musicEntrySchema as unknown as z.ZodType<WithLocales<MusicLocale>>,
	musicModules,
	'music'
);

const cv: CV = cvSchema.parse(cvRaw);
export function getAcademic(locale: Locale): AcademicItem[] {
	return academicEntries
		.map(({ slug, data }) => ({ ...localize(data, locale), slug }))
		.sort(
			(a, b) => b.year - a.year || (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title)
		);
}

export function getCode(locale: Locale): CodeItem[] {
	return codeEntries
		.map(({ slug, data }) => ({ ...localize(data, locale), slug }))
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title));
}

export function getMusic(locale: Locale): MusicItem[] {
	return musicEntries
		.map(({ slug, data }) => ({ ...localize(data, locale), slug }))
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title));
}

export function getComics(locale: Locale): ComicsItem[] {
	return comicsEntries
		.map(({ slug, data }) => ({ ...localize(data, locale), slug }))
		.sort(
			(a, b) => b.year - a.year || (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title)
		);
}

function toCVItem(item: CodeItem | ComicsItem | MusicItem): CVItem {
	return {
		period: item.year ? String(item.year) : '',
		title: item.title,
		description: item.summary,
		featured: item.cv === 'short'
	};
}

export function getCV(locale: Locale): CVView {
	const publications = getAcademic(locale);
	const software = getCode(locale)
		.filter((item) => item.cv !== 'none')
		.map(toCVItem);
	const creative = [
		...getComics(locale).filter((item) => item.cv !== 'none'),
		...getMusic(locale).filter(
			(item) => ['albums', 'songs', 'projects'].includes(item.category) && item.cv !== 'none'
		)
	].map(toCVItem);

	const content = cv[locale];
	return {
		updated: content.updated,
		contact: content.contact,
		content,
		publications,
		software,
		creative
	};
}
