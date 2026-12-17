# Headers

Each folder here is one version of the painted-name header: your name with a
painting showing through the letters and a carved frame moulding around them.

```
headers/
├── frames.ts            frame styles (gilded, antique-gold, silver); add your own
├── fonts/               font files the headers can use, with their licences
├── starry-night/
│   ├── header.json      the settings for this header
│   └── painting.jpg
└── shipwreck/
    ├── header.json
    └── painting.jpg
```

The home page shows the header named in `src/site.config.ts`:

```ts
export const homeHeader = 'starry-night';
```

## Making a new header

1. Copy an existing folder, e.g. `starry-night/` to `water-lilies/`.
2. Replace `painting.jpg` with the new painting (any .jpg, .png or .webp; update
   the `"painting"` line if the filename differs). Use a public-domain painting
   (for US purposes, published before 1930). Wikimedia Commons has
   high-resolution scans. Aim for at least 2000 pixels wide.
3. Edit `header.json` (fields below).
4. Set `homeHeader` in `src/site.config.ts` to the new folder name.

With `npm run dev` running, the page updates when you save.

## header.json fields

| Field | Meaning |
|---|---|
| `text` | The words drawn. |
| `font` | A file in `fonts/`. Must be .woff, .ttf or .otf (not .woff2). Heavy fonts work best, because only the thick parts of letters have room to show the painting. |
| `letterSpacing` | Extra space between letters, as a fraction of the letter height. Increase it if frames of neighbouring letters run into each other. |
| `painting` | The image file, relative to this folder. |
| `credit` | Artist, title, year. Stored in the SVG description (read by screen readers); not shown on the page. |
| `focus` | Which part of the painting shows through the letters. `[0, 0]` is the painting's top-left corner, `[1, 1]` its bottom-right. Only matters along the direction in which the painting overhangs the name. |
| `zoom` | `1` scales the painting to just cover the whole name. `2` shows a region half as wide, so more detail. Use with `focus` to pick out a feature. |
| `frame` | A frame style name from `frames.ts`. |
| `frameWidth` | Width of the moulding outside each letter, as a fraction of the letter height. About 0.04 to 0.07 looks right; wider frames swamp thin strokes. |

## Adding a font

Put the .woff, .ttf or .otf file in `fonts/` and use its filename in `font`.
Google Fonts are under the SIL Open Font License, which allows this; keep the
licence file next to the font. The npm packages under `@fontsource/` contain
.woff files for every Google Font.

## How it works

`src/components/PaintedName.astro` runs when the site is built:

1. It reads the font file with opentype.js and converts the text into vector
   outlines.
2. It draws the outlines several times as strokes of decreasing width, each in
   a grey level equal to the height of one band of the frame's cross-section
   (from `frames.ts`). The result is a height map of the moulding.
3. An SVG lighting filter treats that height map as a surface lit from the upper
   left, which produces the shading and highlights of the carved frame.
4. The letters are filled with the painting on top, with a slight inner shadow,
   so the canvas looks set back behind the frame.

The output is one SVG in the page and one image file. No JavaScript runs in the
reader's browser.

## Torn-canvas headers

A header with `"style": "torn-canvas"` in its header.json draws a framed
painting with the text torn into the canvas, instead of painted letters.
`torn-starry-night/` is an example. It needs no font: each letter is built from
tear lines defined in `tearLetters.ts` (capitals only; lower-case text is drawn
in capitals). `src/components/TornCanvas.astro` draws each line as a slit that
gapes open in the middle, with darkness inside, white canvas lips and a few
fibres across the gap.

The `tear` fields in header.json, all sizes as fractions of the letter height:

| Field | Meaning |
|---|---|
| `margin` | Painting beyond the letters on every side. |
| `gape` | How wide the tears open at their widest. |
| `lip` | Width of the white canvas lips. |
| `roughness` | How ragged the tear edges are (0 = smooth). |
| `wobble` | How much the tears wander and the letters tilt and shift. |
| `fray` | How many fibres reach across the tears. |
| `darkness`, `canvasColor` | Colours of the inside of the tears and of the bare canvas. |
| `seed` | A different random arrangement of the same look. |
