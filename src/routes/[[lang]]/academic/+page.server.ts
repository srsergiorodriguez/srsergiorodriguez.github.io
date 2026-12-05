import { getAcademic } from '../../../lib/content/loaders';
import { resolveLocale } from '../../../lib/i18n/locales';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const lang = resolveLocale(params.lang);
	return { lang, items: getAcademic(lang) };
};
