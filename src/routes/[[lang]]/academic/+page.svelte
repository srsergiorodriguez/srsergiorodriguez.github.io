<script lang="ts">
	import Seo from '../../../lib/seo/Seo.svelte';
	import RichText from '../../../lib/ui/RichText.svelte';
	import FilterBar from '../../../lib/ui/FilterBar.svelte';
	import AcademicList from '../../../lib/ui/AcademicList.svelte';
	import { t, type TranslationKey } from '../../../lib/i18n/index';
	import {
		academicFacets,
		emptyAcademicFilters,
		filterAcademic,
		type AcademicFilters
	} from '../../../lib/content/query';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let filters = $state<AcademicFilters>({ ...emptyAcademicFilters });

	const facets = $derived(academicFacets(data.items));
	const filtered = $derived(filterAcademic(data.items, filters));

	const filterDefs = $derived([
		{
			key: 'type',
			label: t(data.lang, 'filters.type'),
			options: [
				{ value: '', label: t(data.lang, 'filters.all') },
				...facets.type.map((value) => ({
					value,
					label: t(data.lang, `type.${value}` as TranslationKey)
				}))
			]
		},
		{
			key: 'year',
			label: t(data.lang, 'filters.year'),
			options: [
				{ value: '', label: t(data.lang, 'filters.all') },
				...facets.year.map((value) => ({ value, label: value }))
			]
		},
		{
			key: 'topic',
			label: t(data.lang, 'filters.topic'),
			options: [
				{ value: '', label: t(data.lang, 'filters.all') },
				...facets.topic.map((value) => ({ value, label: value }))
			]
		},
		{
			key: 'language',
			label: t(data.lang, 'filters.language'),
			options: [
				{ value: '', label: t(data.lang, 'filters.all') },
				...facets.language.map((value) => ({
					value,
					label: value === 'es' ? t(data.lang, 'language.es') : t(data.lang, 'language.en')
				}))
			]
		}
	]);

	function updateFilter(key: string, value: string) {
		filters = { ...filters, [key]: value } as AcademicFilters;
	}

	function resetFilters() {
		filters = { ...emptyAcademicFilters };
	}
</script>

<Seo
	lang={data.lang}
	title={t(data.lang, 'academic.metaTitle')}
	description={t(data.lang, 'academic.metaDescription')}
	path="/academic"
/>

<section class="section">
	<RichText text={t(data.lang, 'academic.intro')} lang={data.lang} />

	<div class="section__heading">
		<h2>{t(data.lang, 'academic.publications')}</h2>
	</div>

	<FilterBar
		lang={data.lang}
		filters={filterDefs}
		values={filters}
		onChange={updateFilter}
		onReset={resetFilters}
		resultCount={filtered.length}
	/>

	{#if filtered.length}
		<AcademicList items={filtered} lang={data.lang} />
	{:else}
		<p class="empty">{t(data.lang, 'academic.empty')}</p>
	{/if}
</section>

<style>
	.section {
		display: grid;
		gap: var(--space-6);
	}

	.section__heading {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-4);
		margin-top: var(--space-3);
	}

	.section__heading h2 {
		margin: 0;
		font-size: var(--text-2xl);
	}

	.empty {
		padding-block: var(--space-6);
		color: var(--color-ink-muted);
	}
</style>
