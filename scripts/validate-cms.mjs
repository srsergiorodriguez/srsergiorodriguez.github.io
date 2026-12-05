import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';

const config = parse(await readFile('static/admin/config.yml', 'utf8'));

const fail = (message) => {
	console.error(`CMS config: ${message}`);
	process.exit(1);
};

if (config.backend?.name !== 'github') fail('backend.name must be github');
if (!config.backend?.repo) fail('backend.repo is required');
if (!config.backend?.branch) fail('backend.branch is required');
if (!config.media_folder || !config.public_folder) fail('media folders are required');
if (config.i18n?.structure !== 'single_file') fail('i18n structure must be single_file');
if (!config.i18n?.locales?.includes('es') || !config.i18n?.locales?.includes('en')) {
	fail('i18n locales must include es and en');
}
if (config.i18n?.default_locale !== 'es') fail('default locale must be es');

const required = ['academic', 'code', 'comics', 'music', 'cv', 'site'];
const collections = config.collections ?? [];
const names = collections.map((collection) => collection.name);

for (const name of required) {
	if (!names.includes(name)) fail(`missing collection: ${name}`);
}

for (const collection of collections) {
	const isFileCollection = Array.isArray(collection.files);
	if (!isFileCollection && !collection.folder) fail(`${collection.name}: folder is required`);
	if (!isFileCollection && !collection.fields) fail(`${collection.name}: fields are required`);
	if (isFileCollection) {
		for (const file of collection.files) {
			if (!file.file) fail(`${collection.name}: file path is required`);
			if (!file.fields) fail(`${collection.name}: file fields are required`);
		}
	}
}

console.log(
	`CMS config valid: ${collections.length} collections, ${config.i18n.locales.join('/')}`
);
