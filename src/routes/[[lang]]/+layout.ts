import { error } from '@sveltejs/kit';
import { resolveLocale } from '../../lib/i18n/locales';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => {
	if (params.lang && params.lang !== 'en') {
		error(404, 'Not found');
	}

	return { lang: resolveLocale(params.lang) };
};
