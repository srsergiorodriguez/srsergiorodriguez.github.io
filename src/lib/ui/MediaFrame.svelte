<script lang="ts">
	type Props = {
		src: string;
		alt: string;
		loading?: 'lazy' | 'eager';
		invertOnHover?: boolean;
	};

	let { src, alt, loading = 'lazy', invertOnHover = false }: Props = $props();
</script>

<figure class="media-frame" class:media-frame--invert={invertOnHover}>
	<img {src} {alt} {loading} decoding="async" />
</figure>

<style>
	.media-frame {
		display: grid;
		place-items: center;
		aspect-ratio: 1 / 1;
		width: 100%;
		margin: 0;
		overflow: hidden;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		transition: filter var(--dur-invert) var(--ease-out);
	}

	.media-frame--invert:hover img {
		filter: grayscale(100%) invert(100%);
	}
</style>
