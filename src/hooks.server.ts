import type { Handle } from '@sveltejs/kit/hooks';

const isEnglish = (pathname: string) => pathname === '/en' || pathname.startsWith('/en/');

export const handle: Handle = async ({ event, resolve }) => {
	const lang = isEnglish(event.url.pathname) ? 'en' : 'es';

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
