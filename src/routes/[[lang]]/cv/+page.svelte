<script lang="ts">
	import Seo from '../../../lib/seo/Seo.svelte';
	import CVView from '../../../lib/ui/CVView.svelte';
	import Button from '../../../lib/ui/Button.svelte';
	import { t } from '../../../lib/i18n/index';
	import { localeHref } from '../../../lib/i18n/locales';
	import type { CVForm } from '../../../lib/content/schema';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let form = $state<CVForm>('short');

	const pdfHref = $derived(`/cv/cv-${data.lang}-${form}.pdf`);
	const printHref = $derived(localeHref(data.lang, `/cv/print/${form}`));
</script>

<Seo
	lang={data.lang}
	title={t(data.lang, 'cv.metaTitle')}
	description={t(data.lang, 'cv.metaDescription')}
	path="/cv"
/>

<div class="cv-page">
	<div class="cv-format" role="group" aria-label={t(data.lang, 'cv.format')}>
		<button
			type="button"
			class="cv-format__button"
			class:is-active={form === 'short'}
			aria-pressed={form === 'short'}
			onclick={() => (form = 'short')}
		>
			{t(data.lang, 'cv.short')}
		</button>
		<button
			type="button"
			class="cv-format__button"
			class:is-active={form === 'long'}
			aria-pressed={form === 'long'}
			onclick={() => (form = 'long')}
		>
			{t(data.lang, 'cv.long')}
		</button>
	</div>

	<div class="cv-actions">
		<Button href={pdfHref} variant="primary" download>
			{t(data.lang, 'cv.download')}
		</Button>
		<Button href={printHref} external>
			{t(data.lang, 'cv.print')}
		</Button>
		<p>{t(data.lang, 'cv.printHint')}</p>
	</div>

	<CVView lang={data.lang} cv={data.cv} {form} />
</div>

<style>
	.cv-page {
		display: grid;
		gap: var(--space-6);
	}

	.cv-format {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.cv-format__button {
		padding: var(--space-2) var(--space-3);
		border: var(--border) solid var(--color-rule);
		background: var(--color-bg);
		color: var(--color-ink);
		font: inherit;
		font-size: var(--text-sm);
		cursor: pointer;
	}

	.cv-format__button.is-active {
		border-color: var(--color-ink);
		background: var(--color-ink);
		color: var(--color-bg);
	}

	.cv-format__button:focus-visible {
		outline: 0.125rem solid var(--color-focus);
		outline-offset: 0.1875rem;
	}

	.cv-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3);
		padding-bottom: var(--space-5);
		border-bottom: var(--border) solid var(--color-rule);
	}

	.cv-actions p {
		margin: 0;
		font-size: var(--text-xs);
		color: var(--color-ink-muted);
	}
</style>
