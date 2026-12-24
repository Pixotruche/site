import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.object({ fr: z.string(), en: z.string() });

/** One file per piece of jewellery; the file name is the piece's number. */
const pieces = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/pieces' }),
  schema: z.object({
    kind: z.enum(['ring', 'necklace', 'pendant', 'earring', 'bracelet', 'hairclip', 'belt']),
    order: z.number(),
    /** Last part of the page address, in each language. */
    address: text,
    materials: z.object({ fr: z.array(z.string()), en: z.array(z.string()) }),
    madeWith: z.string().optional(),
    /** A ring size, or one of the sizes described in words. */
    size: z.union([z.number(), z.enum(['custom', 'to-order', 'adjustable'])]).optional(),
    sold: z.boolean().default(false),
    /** In euros. Several prices when the piece is sold in several ways. */
    prices: z
      .array(z.object({ amount: z.number(), for: z.enum(['piece', 'pair', 'with-stones']).optional() }))
      .default([]),
    /** Photos (.jpg) and videos (.mp4), in display order. */
    media: z.array(z.string()).min(1),
    /** A few sentences about the piece, shown on its page. */
    description: text.optional(),
  }).refine((piece) => piece.sold || piece.prices.length > 0, 'A piece needs a price or `sold: true`'),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/projects' }),
  schema: z.object({
    order: z.number(),
    year: z.number(),
    /** Last part of the page address, in each language. */
    address: text,
    title: text,
    /** What the project is, e.g. "coffee table". */
    object: text,
    subtitle: text.optional(),
    intro: text.optional(),
    /** Text folded behind "read more". */
    more: text.optional(),
    theme: z.object({ background: z.string(), text: z.string(), accent: z.string() }).optional(),
    facts: z.array(z.object({ label: text, text })),
    credits: z.array(z.object({ name: z.string(), url: z.url() })).default([]),
    text,
    /** Small image at the end of the text. */
    symbol: z.string().optional(),
    /** `slot` is the photo's place in the layout: see src/styles/projects/. */
    photos: z.array(
      z.object({ slot: z.string(), file: z.string(), alt: text, caption: text.optional() }),
    ),
  }),
});

const gallery = defineCollection({
  loader: file('src/content/gallery.yaml'),
  schema: z.object({ order: z.number(), alt: text }),
});

export const collections = { pieces, projects, gallery };
