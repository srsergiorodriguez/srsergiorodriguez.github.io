import { z } from 'zod';

const mediaSchema = z.object({
	src: z.string().min(1),
	alt: z.string().default(''),
	width: z.number().int().positive().optional(),
	height: z.number().int().positive().optional()
});

const baseFields = {
	title: z.string().min(1),
	summary: z.string().default(''),
	topics: z.array(z.string()).default([]),
	order: z.number().int().optional(),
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
	year: z.number().int().min(1900).max(2100).optional(),
	url: z.string().default(''),
	repo: z.string().default(''),
	media: mediaSchema.optional()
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
	media: mediaSchema.optional()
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
	category: z.enum(['software', 'modules', 'albums', 'videoclips', 'projects']),
	year: z.number().int().min(1900).max(2100).optional(),
	url: z.string().default(''),
	repo: z.string().default(''),
	media: mediaSchema.optional()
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
	location: z.string().optional()
});

const cvGroupSchema = z.object({
	label: z.string(),
	items: z.array(cvItemSchema)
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
	training: z.array(cvItemSchema),
	teaching: z.array(cvGroupSchema),
	research: z.array(cvItemSchema),
	publications: z.array(z.string()),
	creative: z.array(cvItemSchema),
	software: z.array(cvItemSchema),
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
export type CVGroup = z.infer<typeof cvGroupSchema>;
export type Media = z.infer<typeof mediaSchema>;
