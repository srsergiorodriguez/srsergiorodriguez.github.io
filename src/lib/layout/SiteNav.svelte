<script lang="ts">
	import { localeHref, type Locale } from '../i18n/locales';
	import { t } from '../i18n/index';
	import { navSections, type SectionId, type Section } from '../site/sections';
	import { getFacetContext } from '../visual/facet.svelte';

	type Props = { lang: Locale; active: SectionId };

	let { lang, active }: Props = $props();

	const facet = getFacetContext();

	function preview(section: Section) {
		facet.preview = section.accessory;
	}

	function clearPreview() {
		facet.preview = null;
	}

	function handleFocusIn(event: FocusEvent) {
		const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
			'a[data-section]'
		);
		if (!link) return;
		const section = navSections.find((item) => item.id === link.dataset.section);
		if (section) preview(section);
	}
</script>

<nav
	class="nav"
	aria-label={t(lang, 'nav.label')}
	onfocusin={handleFocusIn}
	onfocusout={clearPreview}
>
	<ul class="nav__list">
		{#each navSections as section (section.id)}
			<li>
				<a
					class="nav__link"
					class:is-active={active === section.id}
					href={localeHref(lang, section.path)}
					aria-current={active === section.id ? 'page' : undefined}
					data-section={section.id}
					onmouseover={() => preview(section)}
					onmouseout={clearPreview}
					onfocus={() => preview(section)}
					onblur={clearPreview}
				>
					{t(lang, section.navKey)}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.nav {
		border-bottom: var(--border) solid var(--color-ink);
		background: var(--color-wash-strong);
	}

	.nav__list {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-around;
		gap: var(--space-2) var(--space-4);
		padding: var(--space-3) var(--space-4);
	}

	.nav__link {
		display: inline-flex;
		padding-block: var(--space-1);
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: 700;
		line-height: 1.2;
		text-decoration: none;
		white-space: nowrap;
	}

	.nav__link:hover {
		text-decoration: underline;
		text-underline-offset: 0.22em;
	}

	.nav__link.is-active {
		padding-inline: var(--space-3);
		background: var(--color-ink);
		color: var(--color-bg);
		text-decoration: none;
	}

	@media (max-width: 30rem) {
		.nav__list {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			justify-items: start;
			padding-inline: var(--space-5);
		}

		.nav__link {
			font-size: var(--text-sm);
		}
	}
</style>
