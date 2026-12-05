import { error } from '@sveltejs/kit';
import { getCV } from '../../../../../lib/content/loaders';
import { resolveLocale } from '../../../../../lib/i18n/locales';
import type { CVForm } from '../../../../../lib/content/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	if (params.form !== 'short' && params.form !== 'long') {
		error(404, 'Unknown CV format');
	}

	const lang = resolveLocale(params.lang);
	return { lang, cv: getCV(lang), form: params.form as CVForm };
};
