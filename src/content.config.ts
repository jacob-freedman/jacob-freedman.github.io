// Defines the two kinds of writing on the site and which front-matter
// fields each one must have. If a file is missing a required field or
// has a field of the wrong type, `npm run build` fails and says which
// file and which field.

import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Notes: one Markdown file each, in src/content/notes/.
// The URL is the filename without ".md",
// e.g. 2026-12-17-overlap-integrals.md -> /notes/2026-12-17-overlap-integrals
const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // draft: true -> visible in `npm run dev`, left out of the public build.
    draft: z.boolean().default(false),
    summary: z.string().optional(),
  }),
});

// Essays: one folder each, in src/content/essays/<slug>/index.md.
// Figures and the scripts that made them live in the same folder.
// The URL is the folder name, e.g. /essays/coupled-modes-everywhere
const essays = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/essays',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    summary: z.string().optional(),
    // Optional: the note this essay grew out of, given by the note's
    // filename without ".md". The build fails if that note does not exist.
    grownFrom: reference('notes').optional(),
  }),
});

// Headers: one folder each, in src/headers/<name>/header.json, with the
// painting image in the same folder. See src/headers/README.md.
const headers = defineCollection({
  loader: glob({
    pattern: '*/header.json',
    base: './src/headers',
    generateId: ({ entry }) => entry.replace(/\/header\.json$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      text: z.string(),
      // A font file in src/headers/fonts/ (.woff, .ttf or .otf; not .woff2).
      font: z.string(),
      // Extra space between letters, as a fraction of the letter height.
      letterSpacing: z.number().default(0.05),
      painting: image(),
      credit: z.string(),
      // Which part of the painting shows through the letters:
      // [0, 0] = top-left corner of the painting, [1, 1] = bottom-right.
      focus: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]).default([0.5, 0.5]),
      // 1 = the painting is scaled to just cover the whole name. Larger zooms in.
      zoom: z.number().min(1).default(1),
      // A frame style name from src/headers/frames.ts.
      frame: z.string().default('gilded'),
      // Total width of the frame moulding, as a fraction of the letter height.
      frameWidth: z.number().default(0.085),
    }),
});

export const collections = { notes, essays, headers };
