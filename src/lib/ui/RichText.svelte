<script lang="ts">
	import { t } from '../i18n/index';
	import type { Locale } from '../i18n/locales';

	type Token =
		| { type: 'text'; value: string }
		| { type: 'strong'; value: string }
		| { type: 'link'; value: string; href: string; external: boolean };

	type Paragraph = Token[];

	type Props = { text: string; lang: Locale };

	let { text, lang }: Props = $props();

	function parseInline(value: string): Token[] {
		const tokens: Token[] = [];
		const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
		let lastIndex = 0;

		for (const match of value.matchAll(pattern)) {
			const index = match.index ?? 0;
			if (index > lastIndex) {
				tokens.push({ type: 'text', value: value.slice(lastIndex, index) });
			}

			const part = match[0];
			if (part.startsWith('**')) {
				tokens.push({ type: 'strong', value: part.slice(2, -2) });
			} else {
				const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
				if (link) {
					const href = link[2];
					const safe = href.startsWith('http') || href.startsWith('/') || href.startsWith('#');
					if (safe) {
						tokens.push({
							type: 'link',
							value: link[1],
							href,
							external: href.startsWith('http')
						});
					} else {
						tokens.push({ type: 'text', value: part });
					}
				}
			}

			lastIndex = index + part.length;
		}

		if (lastIndex < value.length) {
			tokens.push({ type: 'text', value: value.slice(lastIndex) });
		}

		return tokens;
	}

	const paragraphs = $derived(
		text
			.split(/\n{2,}/)
			.map((paragraph) => paragraph.trim())
			.filter(Boolean)
			.map(parseInline)
	);
</script>

<div class="prose">
	{#each paragraphs as tokens, index (index)}
		<p>
			{#each tokens as token, tokenIndex (tokenIndex)}
				{#if token.type === 'strong'}
					<strong>{token.value}</strong>
				{:else if token.type === 'link'}
					<a
						href={token.href}
						target={token.external ? '_blank' : undefined}
						rel={token.external ? 'noreferrer' : undefined}
						aria-label={token.external ? `${token.value} (${t(lang, 'a11y.external')})` : undefined}
					>
						{token.value}
					</a>
				{:else}
					{token.value}
				{/if}
			{/each}
		</p>
	{/each}
</div>
