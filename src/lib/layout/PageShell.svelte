<script lang="ts">
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';
	import GridBackground from '../visual/GridBackground.svelte';
	import SiteHeader from './SiteHeader.svelte';
	import Ribbon from './Ribbon.svelte';
	import SiteNav from './SiteNav.svelte';
	import SiteFooter from './SiteFooter.svelte';
	import { createFacetContext } from '../visual/facet.svelte';
	import { sectionFromPath } from '../site/sections';
	import { t } from '../i18n/index';
	import type { Locale } from '../i18n/locales';

	type Props = { lang: Locale; children: Snippet };

	let { lang, children }: Props = $props();

	const section = $derived(sectionFromPath(page.url.pathname));
	const facet = createFacetContext();

	$effect(() => {
		document.documentElement.lang = lang;
	});

	$effect(() => {
		section.id;
		facet.preview = null;
	});
</script>

<a class="skip-link" href="#main">{t(lang, 'a11y.skip')}</a>
<GridBackground pattern={section.background} />

<div class="shell">
	<SiteHeader {lang} {section} />
	<Ribbon label={t(lang, 'ribbon.home')} />
	<SiteNav {lang} active={section.id} />

	<main id="main" class="main">
		{@render children()}
	</main>

	<SiteFooter />
</div>

<style>
	.shell {
		position: relative;
		z-index: var(--z-content);
		width: min(100%, var(--container));
		min-height: 100vh;
		margin-inline: auto;
		background: var(--color-wash);
	}

	.main {
		padding: var(--space-6) var(--space-5) var(--space-8);
	}

	@media (min-width: 48rem) {
		.main {
			padding: var(--space-7) var(--space-6) var(--space-9);
		}
	}
</style>
