<script lang="ts">
	type Props = { label: string };

	let { label }: Props = $props();
</script>

<div class="ribbon">
	<h2 class="ribbon__label">{label}</h2>
</div>

<style>
	.ribbon {
		padding: var(--space-2) var(--space-4);
		border-bottom: var(--border) solid var(--color-ink);
		background: var(--color-wash-strong);
		text-align: center;
	}

	.ribbon__label {
		margin: 0;
		font-size: var(--text-lg);
		font-weight: 700;
		line-height: 1.2;
	}
</style>
