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
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    summary: z.string().optional(),
    // Optional: the note this essay grew out of, given by the note's
    // filename without ".md". The build fails if that note does not exist.
    grownFrom: reference('notes').optional(),
    // Optional: the painting that hangs for this essay in the home-page
    // gallery, an image file in the essay's folder, and its credit line.
    painting: image().optional(),
    paintingCredit: z.string().optional(),
    // Optional: place in the gallery. Essays with a position come first,
    // lowest number first; the rest follow, newest first.
    galleryPosition: z.number().optional(),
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
      // Which kind of header to draw:
      //   painted-letters: the letters are filled with the painting and framed.
      //   torn-canvas: a framed painting with the text torn through the canvas.
      style: z.enum(['painted-letters', 'torn-canvas']).default('painted-letters'),
      text: z.string(),
      // painted-letters only: a font file in src/headers/fonts/ (.woff, .ttf
      // or .otf; not .woff2). torn-canvas draws its own letters as tears.
      font: z.string().optional(),
      // Extra space between letters, as a fraction of the letter height.
      letterSpacing: z.number().default(0.05),
      painting: image(),
      credit: z.string(),
      // Which part of the painting shows through the letters:
      // [0, 0] = top-left corner of the painting, [1, 1] = bottom-right.
      focus: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]).default([0.5, 0.5]),
      // 1 = the painting is scaled to just cover the whole name. Larger zooms in.
      zoom: z.number().min(1).default(1),
      // Optional: a different painting for particular words of `text`, keyed
      // by the word, e.g. { "Jake": { "painting": "./other.jpg", ... } }.
      // Each word's painting is scaled to cover just that word; focus and
      // zoom work as above but relative to the word. Other words use
      // `painting`.
      wordPaintings: z
        .record(
          z.string(),
          z.object({
            painting: image(),
            credit: z.string(),
            focus: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]).default([0.5, 0.5]),
            zoom: z.number().min(1).default(1),
          }),
        )
        .default({}),
      // torn-canvas only: how the painting and the tears look. Sizes are
      // fractions of the letter height.
      tear: z
        .object({
          // Painting beyond the letters on every side.
          margin: z.number().default(0.12),
          // How wide the tears gape open at their widest.
          gape: z.number().default(0.11),
          // Width of the white canvas lips along each tear.
          lip: z.number().default(0.025),
          // How ragged the tear edges are (0 = smooth).
          roughness: z.number().default(1),
          // How much the tears wander and the letters tilt and shift (0 = none).
          wobble: z.number().default(1),
          // How many canvas fibres reach across the tears (0 = none).
          fray: z.number().default(1),
          // What shows through the tears, and the colour of the bare canvas.
          darkness: z.string().default('#060607'),
          canvasColor: z.string().default('#ece6da'),
          // Changes the random details of the tears without changing their look.
          seed: z.number().int().default(3),
        })
        .default({}),
      // A frame style name from src/headers/frames.ts.
      frame: z.string().default('gilded'),
      // Total width of the frame moulding, as a fraction of the letter height.
      frameWidth: z.number().default(0.085),
    }),
});

export const collections = { notes, essays, headers };
