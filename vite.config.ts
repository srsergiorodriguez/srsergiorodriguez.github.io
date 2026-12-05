import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				precompress: false,
				strict: true
			}),
			prerender: {
				crawl: false,
				entries: [
					'/',
					'/academic',
					'/code',
					'/comics',
					'/music',
					'/cv',
					'/cv/print',
					'/en',
					'/en/academic',
					'/en/code',
					'/en/comics',
					'/en/music',
					'/en/cv',
					'/en/cv/print'
				]
			}
		})
	]
});
