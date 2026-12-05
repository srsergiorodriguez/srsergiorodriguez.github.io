<script lang="ts">
	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<p>Sergio Rodríguez Gómez. © {year}</p>
</footer>

<style>
	.footer {
		padding: var(--space-4) var(--space-5);
		border-top: var(--border) solid var(--color-rule);
		font-size: var(--text-xs);
		color: var(--color-ink-muted);
	}

	.footer p {
		margin: 0;
	}
</style>
