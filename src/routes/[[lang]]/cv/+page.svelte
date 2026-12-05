<script lang="ts">
	import Seo from '../../../lib/seo/Seo.svelte';
	import CVView from '../../../lib/ui/CVView.svelte';
	import Button from '../../../lib/ui/Button.svelte';
	import { t } from '../../../lib/i18n/index';
	import { localeHref } from '../../../lib/i18n/locales';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const pdfHref = $derived(`/cv/cv-${data.lang}.pdf`);
</script>

<Seo
	lang={data.lang}
	title={t(data.lang, 'cv.metaTitle')}
	description={t(data.lang, 'cv.metaDescription')}
	path="/cv"
/>

<div class="cv-page">
	<div class="cv-actions">
		<Button href={pdfHref} variant="primary" download>
			{t(data.lang, 'cv.download')}
		</Button>
		<Button href={localeHref(data.lang, '/cv/print')} external>
			{t(data.lang, 'cv.print')}
		</Button>
		<p>{t(data.lang, 'cv.printHint')}</p>
	</div>

	<CVView lang={data.lang} cv={data.cv} />
</div>

<style>
	.cv-page {
		display: grid;
		gap: var(--space-6);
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
