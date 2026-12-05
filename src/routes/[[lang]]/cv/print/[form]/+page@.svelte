<script lang="ts">
	import Seo from '../../../../../lib/seo/Seo.svelte';
	import CVView from '../../../../../lib/ui/CVView.svelte';
	import Button from '../../../../../lib/ui/Button.svelte';
	import { t } from '../../../../../lib/i18n/index';
	import { localeHref } from '../../../../../lib/i18n/locales';
	import '../../../../../lib/design/print.css';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function printPage() {
		window.print();
	}
</script>

<Seo
	lang={data.lang}
	title={`${t(data.lang, 'cv.metaTitle')} — ${t(
		data.lang,
		data.form === 'short' ? 'cv.short' : 'cv.long'
	)} — ${t(data.lang, 'common.letter')}`}
	description={t(data.lang, 'cv.metaDescription')}
	path={`/cv/print/${data.form}`}
	noindex
/>

<div class="print-page">
	<div class="print-toolbar">
		<Button variant="primary" onclick={printPage}>{t(data.lang, 'cv.print')}</Button>
		<a href={localeHref(data.lang, '/cv')}>{t(data.lang, 'cv.back')}</a>
	</div>

	<CVView lang={data.lang} cv={data.cv} form={data.form} variant="print" />
</div>

<style>
	.print-page {
		max-width: 8.5in;
		margin-inline: auto;
		padding: var(--space-6);
		background: var(--color-print-bg);
	}

	.print-toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		margin-bottom: var(--space-6);
	}

	.print-toolbar a {
		font-size: var(--text-sm);
		text-decoration: underline;
	}

	@media print {
		.print-page {
			max-width: none;
			padding: 0.55in 0.6in;
		}
	}
</style>
