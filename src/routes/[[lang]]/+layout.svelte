<script lang="ts">
	import PageShell from '../../lib/layout/PageShell.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<PageShell lang={data.lang}>
	{@render children()}
</PageShell>
