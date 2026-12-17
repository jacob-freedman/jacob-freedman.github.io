// Shared build-time helpers for the home-page header styles
// (PaintedName.astro and TornCanvas.astro). Nothing here runs in the browser.

import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import type { FrameStyle } from '../headers/frames';

export type Box = { x1: number; y1: number; x2: number; y2: number };

// Reads a font file from src/headers/fonts/.
export function loadFont(file: string) {
  const fontDir = path.join(process.cwd(), 'src', 'headers', 'fonts');
  const fontPath = path.join(fontDir, file);
  if (!fs.existsSync(fontPath)) {
    const available = fs.readdirSync(fontDir).filter((f) => /\.(woff|ttf|otf)$/i.test(f));
    throw new Error(`Font "${file}" not found in src/headers/fonts/. Available: ${available.join(', ')}.`);
  }
  const buf = fs.readFileSync(fontPath);
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}

// Scales a painting so it covers a box, then shifts it so the chosen focus
// point of the painting ([0,0] top-left, [1,1] bottom-right) lines up with
// the box. Returns what an SVG <pattern> needs.
export async function placePainting(img: ImageMetadata, box: Box, focus: [number, number], zoom: number) {
  const w = box.x2 - box.x1;
  const h = box.y2 - box.y1;
  const cover = Math.max(w / img.width, h / img.height) * zoom;
  const pw = img.width * cover;
  const ph = img.height * cover;
  const image = await getImage({ src: img, format: 'webp', width: Math.min(img.width, 2400) });
  return { src: image.src, pw, ph, px: box.x1 - focus[0] * (pw - w), py: box.y1 - focus[1] * (ph - h) };
}

// The frame moulding as strokes of decreasing width, each in a grey level equal
// to the height of one band of the frame's cross-section. Strokes are centred
// on the edge they follow, so a stroke of width 2r reaches r outside it.
export function frameRings(frame: FrameStyle, F: number) {
  const totalBand = frame.profile.reduce((s, b) => s + b.width, 0);
  let reach = F;
  return frame.profile.map((band) => {
    const ring = { width: 2 * reach, grey: Math.round(255 * band.height) };
    reach -= (band.width / totalBand) * F;
    return ring;
  });
}

// Publishes where the visible artwork (letters, or framed painting) sits inside
// the header's SVG, as fractions of the SVG's width, so the plaque can line up
// with it at any window size:
//   width of name × --header-art-height = height of the artwork
//   width of name × --header-art-below  = SVG space below it
//   width of name × --header-art-above  = SVG space above it
//   width of name × --header-art-side   = SVG space left and right of it
//     (only for a rectangular artwork, i.e. a framed painting; the lamp's
//     shading layer covers that rectangle and is hidden when this is absent)
export function artGeometryCss(
  top: number,
  bottom: number,
  vb: { x: number; y: number; w: number; h: number },
  left?: number,
) {
  return (
    `:root{` +
    `--header-art-height:${((bottom - top) / vb.w).toFixed(5)};` +
    `--header-art-below:${((vb.y + vb.h - bottom) / vb.w).toFixed(5)};` +
    `--header-art-above:${((top - vb.y) / vb.w).toFixed(5)};` +
    (left === undefined ? '' : `--header-art-side:${((left - vb.x) / vb.w).toFixed(5)};`) +
    `}`
  );
}

// The ornament of a carved frame (frame.carving) around the rectangle R, as
// shapes to draw over the frame's grey height map. Brighter = higher, so each
// shape is filled with a "dome" gradient: high in the middle, lower at its rim.
// The frame lies outside R, from R's edge out to distance F.
export type CarvedLeaf = { x: number; y: number; angle: number; long: number; wide: number };
export type CarvedDome = { x: number; y: number; r: number };

export function carvingShapes(frame: FrameStyle, R: { x: number; y: number; w: number; h: number }, F: number) {
  const c = frame.carving;
  const beads: CarvedDome[] = [];
  const leaves: CarvedLeaf[] = [];
  const bosses: CarvedDome[] = [];
  if (!c) return { beads, leaves, bosses };
  // distance out from R's edge of a position given as a fraction from the outer edge
  const out = (frac: number) => F * (1 - frac);
  // the four sides: start corner, direction along the side, outward normal angle
  const sides = [
    { x0: R.x, y0: R.y, dx: 1, dy: 0, len: R.w, nx: 0, ny: -1, a: -90 },
    { x0: R.x + R.w, y0: R.y, dx: 0, dy: 1, len: R.h, nx: 1, ny: 0, a: 0 },
    { x0: R.x + R.w, y0: R.y + R.h, dx: -1, dy: 0, len: R.w, nx: 0, ny: 1, a: 90 },
    { x0: R.x, y0: R.y + R.h, dx: 0, dy: -1, len: R.h, nx: -1, ny: 0, a: 180 },
  ];
  // A point at distance d outside side s, at position t along it, where the
  // band's line runs from one mitred corner (-d) to the other (len + d).
  const at = (s: (typeof sides)[number], d: number, t: number) => ({
    x: s.x0 + s.dx * t + s.nx * d,
    y: s.y0 + s.dy * t + s.ny * d,
  });

  // Rows of beads, packed edge to edge along each band line.
  for (const band of [c.outerBeads, c.innerBeads]) {
    const d = out((band[0] + band[1]) / 2);
    const r = ((band[1] - band[0]) * F) / 2 * 0.9;
    for (const s of sides) {
      const L = s.len + 2 * d; // corner to corner along this line
      const n = Math.max(1, Math.round(L / (2.15 * r)));
      for (let i = 0; i < n; i++) beads.push({ ...at(s, d, -d + (i * L) / n), r });
    }
  }

  // The band of leaves: each leaf lies across the band, tilted alternately
  // left and right; a small boss sits between neighbours near the outer rim.
  const d = out((c.ornament[0] + c.ornament[1]) / 2);
  const bw = (c.ornament[1] - c.ornament[0]) * F;
  const pitch = F / c.leaves;
  for (const s of sides) {
    const usable = s.len - 2 * bw * 0.15; // leave the corners to the rosettes
    const n = Math.max(1, Math.round(usable / pitch));
    const step = usable / n;
    for (let i = 0; i < n; i++) {
      const t = bw * 0.15 + (i + 0.5) * step;
      // neighbouring leaves curl toward each other, in pairs like facing scrolls
      const flip = i % 2 ? -1 : 1;
      leaves.push({ ...at(s, d, t), angle: s.a - 18 * flip, long: bw * 0.52, wide: step * 0.95 * flip });
      if (i % 2) bosses.push({ ...at(s, d + bw * 0.34, t - step / 2), r: bw * 0.14 });
      else if (i > 0) bosses.push({ ...at(s, d - bw * 0.36, t - step / 2), r: bw * 0.1 });
    }
  }
  // A rosette in each corner of the leaf band: a boss ringed by four leaves.
  for (const s of sides) {
    const cx = s.x0 + (s.nx - s.dx) * d;
    const cy = s.y0 + (s.ny - s.dy) * d;
    for (let k = 0; k < 4; k++) {
      const ang = s.a + 45 + k * 90;
      const rad = (ang * Math.PI) / 180;
      leaves.push({ x: cx + Math.cos(rad) * bw * 0.36, y: cy + Math.sin(rad) * bw * 0.36, angle: ang, long: bw * 0.36, wide: bw * 0.42 });
    }
    bosses.push({ x: cx, y: cy, r: bw * 0.26 });
  }
  return { beads, leaves, bosses };
}

// Size of a framed picture: the canvas is 100 units wide with the image's
// proportions (4:3 when there is no image), and the frame adds F all round.
// `ratio` is the whole framed picture's width / height.
export function framedBox(img: ImageMetadata | undefined, frameWidth: number) {
  const W = 100;
  const H = img ? (W * img.height) / img.width : W * 0.75;
  const F = frameWidth * W;
  return { W, H, F, ratio: (W + 2 * F) / (H + 2 * F) };
}
