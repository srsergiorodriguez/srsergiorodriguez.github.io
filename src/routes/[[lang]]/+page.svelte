<script lang="ts">
	import Seo from '../../lib/seo/Seo.svelte';
	import Portrait2D from '../../lib/visual/Portrait2D.svelte';
	import { getFacetContext } from '../../lib/visual/facet.svelte';
	import { t } from '../../lib/i18n/index';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const facet = getFacetContext();
	const accessory = $derived(facet.preview ?? 'none');
</script>

<Seo
	lang={data.lang}
	title={t(data.lang, 'home.metaTitle')}
	description={t(data.lang, 'home.metaDescription')}
	path="/"
/>

<div class="hero">
	<div class="hero__portrait">
		<Portrait2D facet={accessory} variant="hero" />
	</div>
</div>

<style>
	.hero {
		display: grid;
		justify-items: center;
		padding-block: var(--space-5) var(--space-7);
	}

	.hero__portrait {
		width: 100%;
	}

	@media (min-width: 48rem) {
		.hero {
			padding-block: var(--space-7) var(--space-9);
		}
	}
</style>
