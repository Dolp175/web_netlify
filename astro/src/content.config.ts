import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { blogCategories, isBlogSlug } from './lib/blogRules';
import { blogLoader } from './lib/blogLoader.mjs';

const blog = defineCollection({
  loader: blogLoader(),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    // The public URL is explicit; renaming an editorial source never changes it.
    slug: z.string().refine(isBlogSlug, 'Slug inválido o reservado para el blog.'),
    seoTitle: z.string().trim().min(1).optional(),
    publishDate: z.date(),
    updatedDate: z.date().optional(),
    image: image().optional(),
    imageAlt: z.string().trim().min(1).optional(),
    category: z.enum(blogCategories),
    draft: z.boolean().default(true),
    toc: z.boolean().default(false),
    related: z.boolean().default(true),
  }).superRefine((data, ctx) => {
    if (data.image && !data.imageAlt) ctx.addIssue({ code: 'custom', path: ['imageAlt'], message: 'La imagen necesita un alt descriptivo.' });
    if (data.updatedDate && data.updatedDate < data.publishDate) ctx.addIssue({ code: 'custom', path: ['updatedDate'], message: 'La actualización no puede preceder a la publicación.' });
  }),
});

export const collections = { blog };
