// Site-wide choices that are not design values.

// Which header from src/headers/ appears on the home page.
// The value is the header's folder name, e.g. 'starry-night', 'shipwreck' or 'torn-starry-night'.
export const homeHeader = 'torn-starry-night';

// The frame on every essay painting in the home-page gallery: a style from
// src/headers/frames.ts, its width as a fraction of the painting's width, and
// the canvas's width / height. Every essay's frame is the same size; each
// painting is cropped evenly from its centre to fill the canvas.
// The window widths that get the phone layout (initials instead of the full
// name, one essay per row). The same condition is written in the phone
// section at the end of src/styles/global.css; change both together.
export const phoneMedia = '(max-width: 699.98px)';

export const essayFrame = { style: 'antique-gold', width: 0.05, aspect: 5 / 4 };
