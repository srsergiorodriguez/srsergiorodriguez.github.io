<script lang="ts">
	import MediaFrame from './MediaFrame.svelte';
	import { t } from '../i18n/index';
	import type { Locale } from '../i18n/locales';
	import type { CodeItem } from '../content/loaders';
	import type { ComicsItem } from '../content/loaders';

	type GalleryItem = CodeItem | ComicsItem;

	type Props = {
		lang: Locale;
		title: string;
		items: GalleryItem[];
	};

	let { lang, title, items }: Props = $props();
</script>

<section class="gallery-group" aria-labelledby={`gallery-${title.replace(/\s+/g, '-')}`}>
	<h2 class="gallery-group__title" id={`gallery-${title.replace(/\s+/g, '-')}`}>{title}</h2>

	<div class="gallery-group__items">
		{#each items as item (item.slug)}
			{#snippet cardContent()}
				<div class="card__text">
					{#if 'year' in item && item.year}
						<p class="card__meta">{item.year}</p>
					{/if}
					<h3 class="card__title">{item.title}</h3>
					{#if item.summary}
						<p class="card__summary">{item.summary}</p>
					{/if}
					{#if item.url}
						<span class="card__cta">
							{t(lang, 'common.view')}
							<span aria-hidden="true">↗</span>
						</span>
					{/if}
				</div>

				{#if item.media}
					<div class="card__media">
						<MediaFrame src={item.media.src} alt={item.media.alt || item.title} invertOnHover />
					</div>
				{/if}
			{/snippet}

			{#if item.url}
				<a
					class="card"
					class:card--text-only={!item.media}
					href={item.url}
					target="_blank"
					rel="noreferrer"
					aria-label={`${item.title} (${t(lang, 'a11y.external')})`}
				>
					{@render cardContent()}
				</a>
			{:else}
				<div class="card" class:card--text-only={!item.media}>
					{@render cardContent()}
				</div>
			{/if}
		{/each}
	</div>
</section>

<style>
	.gallery-group {
		display: grid;
		grid-template-columns: 10.5rem minmax(0, 1fr);
		gap: var(--space-5);
		padding-block: var(--space-5);
		border-top: var(--border) solid var(--color-ink);
	}

	.gallery-group__title {
		grid-column: 1;
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--text-section);
		font-weight: 700;
		line-height: 1.12;
		letter-spacing: -0.01em;
		overflow-wrap: break-word;
	}

	.gallery-group__items {
		grid-column: 2;
		display: grid;
		min-width: 0;
	}

	.card {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 14rem;
		gap: var(--space-4);
		align-items: start;
		padding-block: var(--space-4);
		border-bottom: var(--border) solid var(--color-rule);
		text-decoration: none;
	}

	.card:hover {
		text-decoration: none;
	}

	.card:hover .card__title {
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.card--text-only {
		grid-template-columns: minmax(0, 1fr);
	}

	.card__text {
		display: grid;
		gap: var(--space-2);
		min-width: 0;
		padding-block-start: var(--space-1);
	}

	.card__meta {
		display: flex;
		gap: var(--space-2);
		margin: 0;
		font-size: var(--text-xs);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	.card__title {
		margin: 0;
		font-size: var(--text-xl);
		line-height: 1.2;
	}

	.card__summary {
		margin: 0;
		max-width: 52ch;
		font-size: var(--text-base);
		line-height: 1.5;
		color: var(--color-ink-muted);
	}

	.card__cta {
		display: inline-flex;
		gap: var(--space-2);
		align-items: center;
		margin-top: var(--space-1);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.card__media {
		width: 100%;
		max-width: 14rem;
		justify-self: end;
	}

	@media (max-width: 48rem) {
		.gallery-group {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-3);
			padding-block: var(--space-5);
		}

		.gallery-group__title {
			grid-column: 1;
			padding-bottom: var(--space-2);
			border-bottom: var(--border) solid var(--color-ink);
			font-size: var(--text-section);
		}

		.gallery-group__items {
			grid-column: 1;
		}

		.card {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-3);
		}

		.card__media {
			width: min(100%, 14rem);
			justify-self: start;
		}

		.card__summary {
			max-width: var(--measure);
		}
	}
</style>
