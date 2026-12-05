<script lang="ts">
	import SelectField from './SelectField.svelte';
	import { t } from '../i18n/index';
	import type { Locale } from '../i18n/locales';

	type Option = { value: string; label: string };
	type FilterDef = { key: string; label: string; options: Option[] };

	type Props = {
		lang: Locale;
		filters: FilterDef[];
		values: Record<string, string>;
		onChange: (key: string, value: string) => void;
		onReset: () => void;
		resultCount: number;
	};

	let { lang, filters, values, onChange, onReset, resultCount }: Props = $props();
</script>

<div class="filter-bar" role="group" aria-label={t(lang, 'filters.label')}>
	<div class="filter-bar__fields">
		{#each filters as filter (filter.key)}
			<SelectField
				label={filter.label}
				value={values[filter.key] ?? ''}
				options={filter.options}
				onchange={(value) => onChange(filter.key, value)}
			/>
		{/each}
	</div>

	<div class="filter-bar__actions">
		<p class="filter-bar__count" aria-live="polite">
			{resultCount}
			{t(lang, 'filters.results')}
		</p>
		<button class="reset" type="button" onclick={onReset}>
			<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
				<path d="M3 3l10 10M13 3L3 13" />
			</svg>
			{t(lang, 'filters.reset')}
		</button>
	</div>
</div>

<style>
	.filter-bar {
		display: grid;
		gap: var(--space-4);
		padding: var(--space-4);
		border-block: var(--border) solid var(--color-rule);
	}

	.filter-bar__fields {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
		gap: var(--space-3);
	}

	.filter-bar__actions {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
	}

	.filter-bar__count {
		margin: 0;
		font-size: var(--text-xs);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	.reset {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}

	.reset:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.reset svg {
		width: 0.75rem;
		height: 0.75rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
</style>
