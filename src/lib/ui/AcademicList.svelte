<script lang="ts">
	import { t, type TranslationKey } from '../i18n/index';
	import type { Locale } from '../i18n/locales';
	import type { AcademicItem } from '../content/loaders';

	type Props = { items: AcademicItem[]; lang: Locale };

	let { items, lang }: Props = $props();
</script>

<ol class="entries">
	{#each items as item (item.slug)}
		<li class="entry">
			<p class="entry__year">{item.year}</p>

			<article class="entry__body">
				<p class="entry__meta">
					<span class="entry__type">{t(lang, `type.${item.type}` as TranslationKey)}</span>
					<span aria-hidden="true">/</span>
					<span>{item.venue}</span>
					<span class="entry__language">{item.language.toUpperCase()}</span>
				</p>

				<h3 class="entry__title">
					{#if item.doi}
						<a
							href={item.doi}
							target="_blank"
							rel="noreferrer"
							aria-label={`${item.title} (${t(lang, 'a11y.external')})`}
						>
							{item.title}
						</a>
					{:else if item.url}
						<a
							href={item.url}
							target="_blank"
							rel="noreferrer"
							aria-label={`${item.title} (${t(lang, 'a11y.external')})`}
						>
							{item.title}
						</a>
					{:else}
						{item.title}
					{/if}
				</h3>

				{#if item.notes && item.notes !== '.'}
					<p class="entry__notes">{item.notes}</p>
				{/if}

				<div class="entry__footer">
					{#if item.topics.length}
						<ul class="topics" aria-label={t(lang, 'filters.topic')}>
							{#each item.topics as topic (topic)}
								<li>{topic}</li>
							{/each}
						</ul>
					{/if}

					{#if item.doi}
						<a class="doi" href={item.doi} target="_blank" rel="noreferrer">
							{t(lang, 'common.doi')}
							<span aria-hidden="true">↗</span>
						</a>
					{/if}
				</div>
			</article>
		</li>
	{/each}
</ol>

<style>
	.entries {
		display: grid;
	}

	.entry {
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr);
		gap: var(--space-4);
		padding-block: var(--space-5);
		border-bottom: var(--border) solid var(--color-rule);
	}

	.entry:first-child {
		border-top: var(--border) solid var(--color-rule);
	}

	.entry__year {
		margin: 0;
		padding-top: 0.1rem;
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: 700;
		line-height: 1.2;
	}

	.entry__body {
		display: grid;
		gap: var(--space-2);
		min-width: 0;
	}

	.entry__meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin: 0;
		font-size: var(--text-xs);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	.entry__type {
		color: var(--color-ink);
		font-weight: 700;
	}

	.entry__language {
		margin-inline-start: auto;
	}

	.entry__title {
		margin: 0;
		max-width: 52rem;
		font-size: var(--text-xl);
		line-height: 1.25;
	}

	.entry__title a {
		text-decoration-thickness: 0.06em;
		text-underline-offset: 0.16em;
		text-decoration-color: transparent;
		transition: text-decoration-color var(--dur-fast) var(--ease-out);
	}

	.entry__title a:hover {
		text-decoration-color: currentColor;
	}

	.entry__notes {
		margin: 0;
		max-width: var(--measure);
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}

	.entry__footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		margin-top: var(--space-1);
	}

	.topics {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.topics li {
		padding: 0.15rem 0.45rem;
		border: var(--border) solid var(--color-rule);
		border-radius: var(--radius-sm);
		font-size: var(--text-xs);
		color: var(--color-ink-muted);
	}

	.doi {
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.doi:hover {
		text-decoration: underline;
	}

	@media (max-width: 30rem) {
		.entry {
			grid-template-columns: 1fr;
			gap: var(--space-2);
		}

		.entry__language {
			margin-inline-start: 0;
		}

		.entry__title {
			font-size: var(--text-lg);
		}
	}
</style>
