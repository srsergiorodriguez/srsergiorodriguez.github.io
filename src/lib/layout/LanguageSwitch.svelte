<script lang="ts">
	import { page } from '$app/state';
	import { localeHref, stripLocale, type Locale } from '../i18n/locales';
	import { t } from '../i18n/index';

	type Props = { lang: Locale };

	let { lang }: Props = $props();

	function hrefFor(target: Locale): string {
		return localeHref(target, stripLocale(page.url.pathname));
	}
</script>

<nav class="language" aria-label={t(lang, 'language.label')}>
	<a
		class="language__option"
		class:is-active={lang === 'es'}
		href={hrefFor('es')}
		aria-current={lang === 'es' ? 'true' : undefined}
		title={t(lang, 'language.es')}
	>
		ES
	</a>
	<span class="language__sep" aria-hidden="true">/</span>
	<a
		class="language__option"
		class:is-active={lang === 'en'}
		href={hrefFor('en')}
		aria-current={lang === 'en' ? 'true' : undefined}
		title={t(lang, 'language.en')}
	>
		EN
	</a>
</nav>

<style>
	.language {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-1);
		font-size: var(--text-xs);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}

	.language__option {
		font-weight: 600;
		text-decoration: none;
	}

	.language__option:hover {
		text-decoration: underline;
	}

	.language__option.is-active {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.language__sep {
		opacity: 0.4;
	}
</style>
