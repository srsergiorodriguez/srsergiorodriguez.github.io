<script lang="ts">
	import RichText from './RichText.svelte';
	import EntryGallery from './EntryGallery.svelte';
	import type { Locale } from '../i18n/locales';
	import type { CodeItem, ComicsItem } from '../content/loaders';

	type GalleryItem = CodeItem | ComicsItem;
	type GalleryGroup = { id: string; label: string; items: GalleryItem[] };

	type Props = {
		lang: Locale;
		intro: string;
		groups: GalleryGroup[];
		empty: string;
	};

	let { lang, intro, groups, empty }: Props = $props();
</script>

<section class="collection">
	<RichText text={intro} {lang} />

	{#if groups.length}
		{#each groups as group (group.id)}
			<EntryGallery {lang} title={group.label} items={group.items} />
		{/each}
	{:else}
		<p class="collection__empty">{empty}</p>
	{/if}
</section>

<style>
	.collection {
		display: grid;
		gap: var(--space-3);
	}

	.collection__empty {
		padding-block: var(--space-6);
		color: var(--color-ink-muted);
	}
</style>
