import { z } from 'zod';

const optionalInt = z.preprocess(
	(value) => (value === null || value === '' ? undefined : value),
	z.number().int().optional()
);
const optionalPositiveInt = z.preprocess(
	(value) => (value === null || value === '' ? undefined : value),
	z.number().int().positive().optional()
);
const optionalMedia = z.preprocess(
	(value) => (value === null ? undefined : value),
	z
		.object({
			src: z.string().min(1),
			alt: z.string().default(''),
			width: optionalPositiveInt,
			height: optionalPositiveInt
		})
		.optional()
);

const mediaSchema = z.object({
	src: z.string().min(1),
	alt: z.string().default(''),
	width: optionalPositiveInt,
	height: optionalPositiveInt
});

const baseFields = {
	title: z.string().min(1),
	summary: z.string().default(''),
	topics: z.array(z.string()).default([]),
	order: optionalInt,
	featured: z.boolean().default(false)
};

const academicLocaleSchema = z.object({
	...baseFields,
	year: z.number().int().min(1900).max(2100),
	type: z.enum(['article', 'chapter', 'lesson', 'commentary']),
	venue: z.string().default(''),
	language: z.enum(['es', 'en']),
	doi: z.string().default(''),
	url: z.string().default(''),
	authors: z.array(z.string()).default([]),
	notes: z.string().default('')
});

const academicTranslationSchema = academicLocaleSchema
	.partial()
	.extend({ title: z.string().optional() });

export const academicEntrySchema = z.object({
	es: academicLocaleSchema,
	en: academicTranslationSchema
});

const codeLocaleSchema = z.object({
	...baseFields,
	category: z.enum(['software', 'collections', 'explorables', 'videogames', 'elit']),
	year: z.preprocess(
		(value) => (value === null || value === '' ? undefined : value),
		z.number().int().min(1900).max(2100).optional()
	),
	url: z.string().default(''),
	repo: z.string().default(''),
	cv: z.enum(['none', 'long', 'short']).default('none'),
	media: optionalMedia
});

const codeTranslationSchema = codeLocaleSchema.partial().extend({ title: z.string().optional() });

export const codeEntrySchema = z.object({
	es: codeLocaleSchema,
	en: codeTranslationSchema
});

const comicsLocaleSchema = z.object({
	...baseFields,
	category: z.enum(['online', 'compilations', 'zines', 'collections', 'books']),
	year: z.number().int().min(1900).max(2100),
	url: z.string().default(''),
	cv: z.enum(['none', 'long', 'short']).default('none'),
	media: optionalMedia
});

const comicsTranslationSchema = comicsLocaleSchema
	.partial()
	.extend({ title: z.string().optional() });

export const comicsEntrySchema = z.object({
	es: comicsLocaleSchema,
	en: comicsTranslationSchema
});

const musicLocaleSchema = z.object({
	...baseFields,
	category: z.enum(['software', 'modules', 'albums', 'songs', 'videoclips', 'projects']),
	year: z.preprocess(
		(value) => (value === null || value === '' ? undefined : value),
		z.number().int().min(1900).max(2100).optional()
	),
	url: z.string().default(''),
	repo: z.string().default(''),
	cv: z.enum(['none', 'long', 'short']).default('none'),
	media: optionalMedia
});

const musicTranslationSchema = musicLocaleSchema.partial().extend({ title: z.string().optional() });

export const musicEntrySchema = z.object({
	es: musicLocaleSchema,
	en: musicTranslationSchema
});

const cvItemSchema = z.object({
	period: z.string().default(''),
	title: z.string().default(''),
	institution: z.string().optional(),
	program: z.string().optional(),
	description: z.string().optional(),
	location: z.string().optional(),
	featured: z.boolean().default(false)
});

const contactSchema = z.object({
	name: z.string(),
	email: z.string().email(),
	location: z.string(),
	website: z.string().url(),
	affiliation: z.string().optional()
});

const cvLocaleSchema = z.object({
	headline: z.string(),
	updated: z.string(),
	contact: contactSchema,
	education: z.array(cvItemSchema),
	teachingSummary: z.string(),
	research: z.array(cvItemSchema),
	awards: z.array(cvItemSchema),
	service: z.array(cvItemSchema)
});

export const cvSchema = z.object({
	es: cvLocaleSchema,
	en: cvLocaleSchema
});

export type AcademicEntry = z.infer<typeof academicEntrySchema>;
export type AcademicLocale = z.infer<typeof academicLocaleSchema>;
export type CodeEntry = z.infer<typeof codeEntrySchema>;
export type CodeLocale = z.infer<typeof codeLocaleSchema>;
export type ComicsEntry = z.infer<typeof comicsEntrySchema>;
export type ComicsLocale = z.infer<typeof comicsLocaleSchema>;
export type MusicEntry = z.infer<typeof musicEntrySchema>;
export type MusicLocale = z.infer<typeof musicLocaleSchema>;
export type CV = z.infer<typeof cvSchema>;
export type CVItem = z.infer<typeof cvItemSchema>;
export type CVForm = 'short' | 'long';
export type Media = z.infer<typeof mediaSchema>;
