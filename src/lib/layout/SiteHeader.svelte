<script lang="ts">
	import Portrait2D from '../visual/Portrait2D.svelte';
	import LanguageSwitch from './LanguageSwitch.svelte';
	import { getFacetContext } from '../visual/facet.svelte';
	import { localeHref, type Locale } from '../i18n/locales';
	import { t } from '../i18n/index';
	import type { Section } from '../site/sections';

	type Props = { lang: Locale; section: Section };

	let { lang, section }: Props = $props();

	const facet = getFacetContext();
	const accessory = $derived(facet.preview ?? section.accessory);
</script>

<header class="header">
	<a class="header__brand" href={localeHref(lang, '/')}>
		<span class="header__name">{t(lang, 'site.name')}</span>
	</a>

	{#if section.id !== 'home'}
		<div class="header__portrait">
			<Portrait2D facet={accessory} variant="compact" />
		</div>
	{/if}

	<LanguageSwitch {lang} />
</header>

<style>
	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		padding: var(--space-4) var(--space-5);
		border-bottom: var(--border) solid var(--color-ink);
		background: var(--color-wash-strong);
	}

	.header__brand {
		min-width: 0;
		text-decoration: none;
	}

	.header__name {
		display: block;
		font-family: var(--font-display);
		font-size: clamp(1.55rem, 4.2vw, 2.9rem);
		font-weight: 700;
		line-height: var(--leading-tight);
		letter-spacing: -0.02em;
	}

	.header__portrait {
		flex: 0 0 auto;
		width: var(--header-portrait);
	}

	@media (max-width: 40rem) {
		.header {
			flex-wrap: wrap;
			padding: var(--space-3) var(--space-4);
			gap: var(--space-2);
		}

		.header__brand {
			flex: 1 1 100%;
		}

		.header__name {
			font-size: clamp(1.25rem, 6.4vw, 1.8rem);
		}

		.header__portrait {
			order: 2;
		}

		:global(.language) {
			order: 3;
			margin-inline-start: auto;
		}
	}
</style>
