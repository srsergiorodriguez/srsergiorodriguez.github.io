<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		children: Snippet;
		href?: string;
		variant?: 'primary' | 'ghost';
		download?: boolean;
		external?: boolean;
		type?: 'button' | 'submit';
		onclick?: (event: MouseEvent) => void;
	};

	let {
		children,
		href,
		variant = 'ghost',
		download = false,
		external = false,
		type = 'button',
		onclick
	}: Props = $props();
</script>

{#if href}
	<a
		class="button button--{variant}"
		{href}
		download={download || undefined}
		target={external ? '_blank' : undefined}
		rel={external ? 'noreferrer' : undefined}
		{onclick}
	>
		{@render children()}
	</a>
{:else}
	<button class="button button--{variant}" {type} {onclick}>
		{@render children()}
	</button>
{/if}

<style>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		min-height: 2.75rem;
		padding: var(--space-2) var(--space-4);
		border: var(--border) solid var(--color-ink);
		border-radius: var(--radius-sm);
		font-family: var(--font-body);
		font-size: var(--text-sm);
		font-weight: 600;
		letter-spacing: 0.02em;
		line-height: 1.2;
		text-decoration: none;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}

	.button:hover {
		text-decoration: none;
	}

	.button--primary {
		background: var(--color-ink);
		color: var(--color-bg);
	}

	.button--primary:hover {
		background: transparent;
		color: var(--color-ink);
	}

	.button--ghost {
		background: transparent;
		color: var(--color-ink);
	}

	.button--ghost:hover {
		background: var(--color-ink);
		color: var(--color-bg);
	}

	.button:active {
		opacity: 0.7;
	}
</style>
