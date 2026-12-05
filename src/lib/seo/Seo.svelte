<script lang="ts">
	import { localeHref, type Locale } from '../i18n/locales';
	import { site } from '../site/site';

	type Props = {
		lang: Locale;
		title: string;
		description: string;
		path: string;
		noindex?: boolean;
	};

	let { lang, title, description, path, noindex = false }: Props = $props();

	const esUrl = $derived(`${site.origin}${localeHref('es', path)}`);
	const enUrl = $derived(`${site.origin}${localeHref('en', path)}`);
	const canonical = $derived(lang === 'es' ? esUrl : enUrl);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" hreflang="es" href={esUrl} />
	<link rel="alternate" hreflang="en" href={enUrl} />
	<link rel="alternate" hreflang="x-default" href={esUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={lang === 'es' ? 'es_CO' : 'en_US'} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>
