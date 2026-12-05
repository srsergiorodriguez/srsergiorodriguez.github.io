<script lang="ts">
	import { t, formatDate } from '../i18n/index';
	import type { Locale } from '../i18n/locales';
	import type { CVItem, CVGroup } from '../content/schema';
	import type { CVView as CVData, AcademicItem } from '../content/loaders';

	type Props = {
		lang: Locale;
		cv: CVData;
		variant?: 'screen' | 'print';
	};

	let { lang, cv, variant = 'screen' }: Props = $props();

	const earlySections = $derived([
		{ id: 'education', label: t(lang, 'cv.section.education'), items: cv.content.education },
		{ id: 'training', label: t(lang, 'cv.section.training'), items: cv.content.training }
	]);

	const lateSections = $derived([
		{ id: 'creative', label: t(lang, 'cv.section.creative'), items: cv.content.creative },
		{ id: 'software', label: t(lang, 'cv.section.software'), items: cv.content.software },
		{ id: 'awards', label: t(lang, 'cv.section.awards'), items: cv.content.awards },
		{ id: 'service', label: t(lang, 'cv.section.service'), items: cv.content.service }
	]);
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

{#snippet listSection(title: string, items: CVItem[])}
	<section class="cv-section">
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

{#snippet teachingGroup(group: CVGroup)}
	<div class="cv-group">
		<h3 class="cv-group__title">{group.label}</h3>
		<ul class="cv-items">
			{#each group.items as item, index (index)}
				{@render cvItem(item)}
			{/each}
		</ul>
	</div>
{/snippet}

<article class="cv cv--{variant}">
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

	{#each earlySections as section (section.id)}
		{@render listSection(section.label, section.items)}
	{/each}

	<section class="cv-section">
		<h2 class="cv-section__title">{t(lang, 'cv.section.teaching')}</h2>
		<div class="cv-section__body">
			{#each cv.content.teaching as group, index (index)}
				{@render teachingGroup(group)}
			{/each}
		</div>
	</section>

	{@render listSection(t(lang, 'cv.section.research'), cv.content.research)}

	<section class="cv-section">
		<h2 class="cv-section__title">{t(lang, 'cv.section.publications')}</h2>
		<div class="cv-section__body">
			<ul class="cv-items">
				{#each cv.publications as publication (publication.slug)}
					{@render publicationItem(publication)}
				{/each}
			</ul>
		</div>
	</section>

	{#each lateSections as section (section.id)}
		{@render listSection(section.label, section.items)}
	{/each}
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
	}

	.cv-section__body {
		display: grid;
		gap: var(--space-5);
		min-width: 0;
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

	.cv-group {
		display: grid;
		gap: var(--space-3);
	}

	.cv-group__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: 700;
	}

	.cv--print {
		max-width: none;
		gap: 0;
		font-size: 9pt;
		line-height: 1.35;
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

	.cv--print .cv-group {
		gap: 0.08in;
	}

	.cv--print .cv-group__title {
		font-size: 9pt;
	}

	.cv--print a {
		text-decoration: none;
		color: var(--color-print-ink);
	}

	.cv--print .cv-item__doi a {
		text-decoration: underline;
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
