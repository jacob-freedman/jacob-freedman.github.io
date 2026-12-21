import phasorExplorerPainting from './assets/gallery/phasor-explorer.png';

// Site-wide choices that are not design values.

// Which header from src/headers/ appears on the home page.
// The value is the header's folder name, e.g. 'starry-night', 'shipwreck' or 'torn-starry-night'.
export const homeHeader = 'torn-starry-night';

// The window widths that get the phone layout. The same condition is written
// in the phone section at the end of src/styles/global.css; change both
// together.
export const phoneMedia = '(max-width: 699.98px)';

// The frame on the name on phones: the carved frame's details are smaller
// than a pixel at phone size, so phones get this plain one instead.
export const phoneNameFrame = 'antique-gold';

// The frame on every essay painting in the home-page gallery: a style from
// src/headers/frames.ts, its width as a fraction of the painting's width, and
// the canvas's width / height. Every essay's frame is the same size; each
// painting is cropped evenly from its centre to fill the canvas.
export const essayFrame = { style: 'antique-gold', width: 0.05, aspect: 5 / 4 };

// Works that live outside this site (another web page) but hang in the
// home-page gallery beside the essays, with the same frame and plaque.
// Each needs a title, the year for the plaque, its kind (shown at the right of
// the plaque's title line, as "Essay" is for essays), the address it links to, its
// painting (an image file in src/assets/gallery/, 5:4 like the essay frames),
// alt text for the painting, and optionally a galleryPosition, which orders it
// among the essays exactly like an essay's galleryPosition.
export const galleryExhibits = [
  {
    id: 'phasor-explorer',
    title: 'PM to AM with ring filter',
    date: '2026',
    kind: 'Web App',
    href: 'https://jacob-freedman.github.io/phasor-explorer/',
    painting: phasorExplorerPainting,
    alt: 'Interactive PM to AM: a chain of coloured beatnote phasors',
    galleryPosition: 2,
  },
];
