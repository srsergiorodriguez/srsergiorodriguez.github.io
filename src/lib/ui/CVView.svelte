<script lang="ts">
	import { t, formatDate } from '../i18n/index';
	import type { Locale } from '../i18n/locales';
	import type { CVForm, CVItem } from '../content/schema';
	import type { CVView as CVData, AcademicItem } from '../content/loaders';

	type Props = {
		lang: Locale;
		cv: CVData;
		form?: CVForm;
		variant?: 'screen' | 'print';
	};

	let { lang, cv, form = 'long', variant = 'screen' }: Props = $props();

	const isShort = $derived(form === 'short');

	function pick(items: CVItem[]): CVItem[] {
		return isShort ? items.filter((item) => item.featured) : items;
	}

	const publications = $derived.by(() => {
		if (!isShort) return cv.publications;

		const featured = cv.publications.filter((publication) => publication.featured);
		const rest = cv.publications.filter((publication) => !publication.featured);
		return [...featured, ...rest].slice(0, 3);
	});
</script>

{#snippet cvItem(item: CVItem)}
	<li class="cv-item">
		<span class="cv-item__period">{item.period}</span>
		<div class="cv-item__body">
			<p class="cv-item__title">{item.title}</p>
			{#if item.program}
				<p class="cv-item__program">{item.program}</p>
			{/if}
			{#if item.institution}
				<p class="cv-item__institution">{item.institution}</p>
			{/if}
			{#if item.description}
				<p class="cv-item__description">{item.description}</p>
			{/if}
			{#if item.location}
				<p class="cv-item__location">{item.location}</p>
			{/if}
		</div>
	</li>
{/snippet}

{#snippet publicationItem(publication: AcademicItem)}
	<li class="cv-item">
		<span class="cv-item__period">{publication.year}</span>
		<div class="cv-item__body">
			<p class="cv-item__title">{publication.title}</p>
			<p class="cv-item__institution">
				{publication.venue}{#if publication.notes && publication.notes !== '.'}
					— {publication.notes}{/if}
			</p>
			{#if publication.doi}
				<p class="cv-item__doi">
					<a href={publication.doi} target="_blank" rel="noreferrer">{publication.doi}</a>
				</p>
			{/if}
		</div>
	</li>
{/snippet}

{#snippet listSection(title: string, items: CVItem[], kind = '')}
	<section
		class="cv-section"
		class:cv-section--creative={kind === 'creative'}
		class:cv-section--software={kind === 'software'}
		class:cv-section--awards={kind === 'awards'}
	>
		<h2 class="cv-section__title">{title}</h2>
		<div class="cv-section__body">
			<ul class="cv-items">
				{#each items as item, index (index)}
					{@render cvItem(item)}
				{/each}
			</ul>
		</div>
	</section>
{/snippet}

<article class="cv cv--{variant}" class:cv--short={isShort} class:cv--long={!isShort}>
	<header class="cv__head">
		<div class="cv__identity">
			<p class="cv__headline">{cv.content.headline}</p>
			{#if variant === 'print'}
				<h1 class="cv__name">{cv.contact.name}</h1>
			{:else}
				<p class="cv__name">{cv.contact.name}</p>
			{/if}
		</div>

		<div class="cv__contact">
			<a href={`mailto:${cv.contact.email}`}>{cv.contact.email}</a>
			<span>{cv.contact.location}</span>
			{#if cv.contact.affiliation}
				<span>{cv.contact.affiliation}</span>
			{/if}
			<a href={cv.contact.website} target="_blank" rel="noreferrer">{cv.contact.website}</a>
			<span class="cv__updated">
				{t(lang, 'cv.updated')}: {formatDate(lang, cv.updated)}
			</span>
		</div>
	</header>

	{@render listSection(t(lang, 'cv.section.education'), cv.content.education)}
	{@render listSection(
		t(lang, isShort ? 'cv.section.researchShort' : 'cv.section.research'),
		pick(cv.content.research)
	)}

	<section class="cv-section">
		<h2 class="cv-section__title">
			{t(lang, isShort ? 'cv.section.publicationsRecent' : 'cv.section.publications')}
		</h2>
		<div class="cv-section__body">
			<ul class="cv-items">
				{#each publications as publication (publication.slug)}
					{@render publicationItem(publication)}
				{/each}
			</ul>
		</div>
	</section>

	{@render listSection(
		t(lang, isShort ? 'cv.section.creativeRecent' : 'cv.section.creative'),
		pick(cv.content.creative),
		'creative'
	)}
	{@render listSection(
		t(lang, isShort ? 'cv.section.softwareRecent' : 'cv.section.software'),
		pick(cv.content.software),
		'software'
	)}

	<section class="cv-section cv-section--teaching">
		<h2 class="cv-section__title">{t(lang, 'cv.section.teaching')}</h2>
		<div class="cv-section__body">
			<p class="cv-section__summary">{cv.content.teachingSummary}</p>
		</div>
	</section>

	{@render listSection(
		t(lang, isShort ? 'cv.section.awardsRecent' : 'cv.section.awards'),
		pick(cv.content.awards),
		'awards'
	)}
	{@render listSection(
		t(lang, isShort ? 'cv.section.serviceRecent' : 'cv.section.service'),
		pick(cv.content.service)
	)}
</article>

<style>
	.cv {
		display: grid;
		gap: var(--space-6);
		max-width: 58rem;
		margin-inline: auto;
	}

	.cv__head {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-5);
		align-items: end;
		padding-bottom: var(--space-5);
		border-bottom: var(--border) solid var(--color-ink);
	}

	.cv__headline {
		margin: 0 0 var(--space-2);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	.cv__name {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: -0.02em;
	}

	.cv__contact {
		display: grid;
		justify-items: end;
		gap: var(--space-1);
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
		text-align: end;
	}

	.cv__contact a:hover {
		color: var(--color-ink);
	}

	.cv__updated {
		font-size: var(--text-xs);
		letter-spacing: 0.03em;
		text-transform: uppercase;
	}

	.cv-section {
		display: grid;
		grid-template-columns: 10rem minmax(0, 1fr);
		gap: var(--space-5);
		padding-block: var(--space-5);
		border-bottom: var(--border) solid var(--color-rule);
	}

	.cv-section__title {
		margin: 0;
		font-family: var(--font-body);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: var(--tracking-label);
		line-height: 1.4;
		text-transform: uppercase;
		break-after: avoid;
	}

	.cv-section__body {
		display: grid;
		gap: var(--space-5);
		min-width: 0;
	}

	.cv-section__summary {
		margin: 0;
		max-width: var(--measure);
		font-size: var(--text-base);
		line-height: 1.6;
	}

	.cv--short {
		gap: var(--space-4);
	}

	.cv--short .cv-section {
		padding-block: var(--space-4);
	}

	.cv-items {
		display: grid;
		gap: var(--space-4);
	}

	.cv-item {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr);
		gap: var(--space-3);
		break-inside: avoid;
	}

	.cv-item__period {
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.02em;
		color: var(--color-ink-muted);
	}

	.cv-item__body {
		display: grid;
		gap: 0.15rem;
		min-width: 0;
	}

	.cv-item__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: 700;
		line-height: 1.25;
	}

	.cv-item__program,
	.cv-item__institution,
	.cv-item__location,
	.cv-item__doi {
		margin: 0;
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}

	.cv-item__description {
		margin: var(--space-1) 0 0;
		font-size: var(--text-sm);
	}

	.cv-item__doi {
		overflow-wrap: anywhere;
	}

	.cv--print {
		max-width: none;
		gap: 0;
		font-size: 9pt;
		line-height: 1.35;
		orphans: 3;
		widows: 3;
	}

	.cv--print.cv--short {
		font-size: 8.8pt;
	}

	.cv--print .cv-section__summary {
		font-size: 8.5pt;
		line-height: 1.4;
		break-inside: avoid;
	}

	.cv--print .cv__head {
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 0.35in;
		padding-bottom: 0.14in;
		border-bottom: 1.2pt solid var(--color-print-ink);
	}

	.cv--print .cv__headline {
		margin-bottom: 0.04in;
		font-size: 7.5pt;
	}

	.cv--print .cv__name {
		font-size: 21pt;
		line-height: 1;
	}

	.cv--print .cv__contact {
		gap: 0.02in;
		font-size: 8pt;
	}

	.cv--print .cv__updated {
		font-size: 7pt;
	}

	.cv--print .cv-section {
		grid-template-columns: 1.25in minmax(0, 1fr);
		gap: 0.18in;
		padding-block: 0.12in;
		border-bottom: 0.5pt solid var(--color-print-rule);
		break-inside: auto;
	}

	.cv--print .cv-section__title {
		break-after: avoid;
	}

	.cv--print .cv-section__title {
		font-size: 7.5pt;
		letter-spacing: 0.08em;
	}

	.cv--print .cv-section__body {
		gap: 0.12in;
	}

	.cv--print .cv-items {
		gap: 0.1in;
	}

	.cv--print .cv-item {
		grid-template-columns: 0.72in minmax(0, 1fr);
		gap: 0.12in;
	}

	.cv--print .cv-item__period {
		font-size: 8pt;
	}

	.cv--print .cv-item__title {
		font-size: 9.5pt;
	}

	.cv--print .cv-item__program,
	.cv--print .cv-item__institution,
	.cv--print .cv-item__location,
	.cv--print .cv-item__doi,
	.cv--print .cv-item__description {
		font-size: 8.5pt;
		color: var(--color-print-muted);
	}

	.cv--print .cv-item__description {
		margin-top: 0.02in;
	}

	.cv--print a {
		text-decoration: none;
		color: var(--color-print-ink);
	}

	.cv--print .cv-item__doi a {
		text-decoration: underline;
	}

	@media print {
		.cv--print.cv--short .cv-section--software {
			break-before: page;
		}

		.cv--print.cv--long .cv-section--creative,
		.cv--print.cv--long .cv-section--software {
			break-inside: avoid;
		}

		.cv--print.cv--long .cv-section--awards {
			break-before: page;
		}
	}

	@media (max-width: 48rem) {
		.cv__head {
			grid-template-columns: minmax(0, 1fr);
			align-items: start;
		}

		.cv__contact {
			justify-items: start;
			text-align: start;
		}

		.cv-section {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-3);
		}

		.cv-item {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-1);
		}
	}
</style>
