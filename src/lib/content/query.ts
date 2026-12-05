import type { AcademicItem } from './loaders';

export type AcademicFilterKey = 'type' | 'year' | 'topic' | 'language';

export type AcademicFilters = Record<AcademicFilterKey, string>;

export const emptyAcademicFilters: AcademicFilters = {
	type: '',
	year: '',
	topic: '',
	language: ''
};

export function filterAcademic(items: AcademicItem[], filters: AcademicFilters): AcademicItem[] {
	return items.filter((item) => {
		if (filters.type && item.type !== filters.type) return false;
		if (filters.year && String(item.year) !== filters.year) return false;
		if (filters.language && item.language !== filters.language) return false;
		if (filters.topic && !item.topics.includes(filters.topic)) return false;
		return true;
	});
}

const typeOrder = ['article', 'chapter', 'lesson', 'commentary'];

export function academicFacets(items: AcademicItem[]): Record<AcademicFilterKey, string[]> {
	const topics = [...new Set(items.flatMap((item) => item.topics))].sort((a, b) =>
		a.localeCompare(b)
	);
	const years = [...new Set(items.map((item) => String(item.year)))].sort(
		(a, b) => Number(b) - Number(a)
	);
	const types = [...new Set(items.map((item) => item.type))].sort(
		(a, b) => typeOrder.indexOf(a) - typeOrder.indexOf(b)
	);
	const languages = [...new Set(items.map((item) => item.language))].sort();

	return { type: types, year: years, topic: topics, language: languages };
}

export function groupBy<T, K extends string>(items: T[], key: (item: T) => K): Map<K, T[]> {
	const groups = new Map<K, T[]>();
	for (const item of items) {
		const value = key(item);
		const group = groups.get(value) ?? [];
		group.push(item);
		groups.set(value, group);
	}
	return groups;
}

export function uniqueCategories<T extends { category: string }>(items: T[]): string[] {
	return [...new Set(items.map((item) => item.category))];
}
