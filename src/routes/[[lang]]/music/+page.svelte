<script lang="ts">
	import Seo from '../../../lib/seo/Seo.svelte';
	import CollectionPage from '../../../lib/ui/CollectionPage.svelte';
	import { t, type TranslationKey } from '../../../lib/i18n/index';
	import { uniqueCategories } from '../../../lib/content/query';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const groups = $derived(
		uniqueCategories(data.items).map((category) => ({
			id: category,
			label: t(data.lang, `music.category.${category}` as TranslationKey),
			items: data.items.filter((item) => item.category === category)
		}))
	);
</script>

<Seo
	lang={data.lang}
	title={t(data.lang, 'music.metaTitle')}
	description={t(data.lang, 'music.metaDescription')}
	path="/music"
/>

<CollectionPage
	lang={data.lang}
	intro={t(data.lang, 'music.intro')}
	{groups}
	empty={t(data.lang, 'music.empty')}
/>
