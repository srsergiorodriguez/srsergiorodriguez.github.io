<script lang="ts">
	import { untrack } from 'svelte';
	import { buildLines, interpolateLines, type GridLine } from './patterns';
	import type { BackgroundId } from '../site/sections';

	type Props = {
		pattern: BackgroundId;
	};

	let { pattern }: Props = $props();

	let container: HTMLDivElement;
	let size = $state({ width: 1200, height: 800 });
	let rendered = $state<GridLine[]>(untrack(() => buildLines(pattern, 1200, 800)));

	let current: GridLine[] = [];
	let key = '';
	let frame = 0;
	let reduceMotion = false;

	function easeOutCubic(t: number): number {
		return 1 - Math.pow(1 - t, 3);
	}

	function animateTo(next: GridLine[], instant: boolean) {
		cancelAnimationFrame(frame);

		if (instant || current.length !== next.length) {
			current = next;
			rendered = next;
			return;
		}

		const from = current;
		const started = performance.now();
		const duration = 480;

		const tick = (now: number) => {
			const progress = Math.min(1, (now - started) / duration);
			rendered = interpolateLines(from, next, easeOutCubic(progress));

			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			} else {
				current = next;
			}
		};

		frame = requestAnimationFrame(tick);
	}

	$effect(() => {
		const nextKey = `${pattern}:${Math.round(size.width)}:${Math.round(size.height)}`;
		if (nextKey === key) return;
		key = nextKey;

		const next = buildLines(pattern, size.width, size.height);
		animateTo(next, reduceMotion);
	});

	$effect(() => {
		if (!container) return;

		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const observer = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (!entry) return;
			const { width, height } = entry.contentRect;
			if (width > 0 && height > 0) size = { width, height };
		});

		observer.observe(container);
		return () => observer.disconnect();
	});

	$effect(() => () => cancelAnimationFrame(frame));
</script>

<div class="grid-host" bind:this={container} aria-hidden="true">
	<svg
		class="grid"
		data-pattern={pattern}
		viewBox={`0 0 ${size.width} ${size.height}`}
		preserveAspectRatio="none"
	>
		{#each rendered as line, index (index)}
			<line
				class="grid-line"
				x1={line.x1}
				y1={line.y1}
				x2={line.x2}
				y2={line.y2}
				vector-effect="non-scaling-stroke"
			/>
		{/each}
	</svg>
</div>

<style>
	.grid-host {
		position: fixed;
		inset: 0;
		z-index: var(--z-bg);
		pointer-events: none;
	}

	.grid {
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.grid-line {
		stroke: var(--color-line);
		stroke-width: var(--border);
		opacity: 0.72;
	}

	.grid[data-pattern='calm'] .grid-line {
		stroke-dasharray: 1 8;
		opacity: 0.55;
	}

	.grid[data-pattern='grid'] .grid-line {
		stroke-dasharray: 2 7;
		opacity: 0.75;
	}

	.grid[data-pattern='jagged'] .grid-line {
		stroke-dasharray: 4 6;
		opacity: 0.75;
	}

	.grid[data-pattern='offset'] .grid-line {
		opacity: 0.7;
	}

	.grid[data-pattern='wave'] .grid-line {
		stroke-dasharray: 3 6;
		opacity: 0.62;
	}

	.grid[data-pattern='converge'] .grid-line {
		stroke-dasharray: 3 6;
		opacity: 0.65;
	}
</style>
