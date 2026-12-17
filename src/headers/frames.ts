// Frame styles for painted-name headers.
//
// A frame is drawn as a moulding that runs around the outside of every letter.
// The moulding is described by a cross-section "profile": a list of bands from
// the outer edge of the frame inward to the edge of the painting. Each band has
//   - width:  its width, as a fraction of the total frame width (bands should
//             add up to 1)
//   - height: how far it stands up, from 0 (low) to 1 (high)
// The renderer turns this height profile into a lit, 3D-looking surface with an
// SVG lighting filter, so a high band next to a low band reads as a ridge.
//
// The colours set the metal or wood:
//   - base:      colour of the surface where it faces the light
//   - shade:     colour of the low parts (coves, edges) before lighting
//   - specular:  colour of the shiny highlights
//   - shininess: larger = tighter, sharper highlights (about 10 to 40)
//   - gloss:     strength of the highlights (0 to about 1.5)
//   - grain:     strength of the fine surface texture (0 = smooth)
//
// A frame may also have `carving`: ornament cut into some of its bands, for
// frames drawn around a rectangle (torn-canvas headers). Each entry gives the
// band's position as [from, to], fractions of the frame width measured from
// the outer edge. `leaves` is about how many leaves fit in a length equal to
// the frame width. `smoothing` (optional, default 0.05) rounds the edges of
// the surface, as a fraction of the frame width; carving needs a small value
// so the fine detail survives.

export interface FrameBand {
  width: number;
  height: number;
}

export interface FrameCarving {
  outerBeads: [number, number];
  ornament: [number, number];
  innerBeads: [number, number];
  leaves: number;
}

export interface FrameStyle {
  profile: FrameBand[];
  carving?: FrameCarving;
  smoothing?: number;
  base: string;
  shade: string;
  specular: string;
  shininess: number;
  gloss: number;
  grain: number;
}

// Outer edge -> back step -> main rounded ridge -> cove -> bead -> flat -> dark sight edge
const museumProfile: FrameBand[] = [
  { width: 0.10, height: 0.20 },
  { width: 0.28, height: 0.95 },
  { width: 0.20, height: 0.40 },
  { width: 0.16, height: 0.80 },
  { width: 0.14, height: 0.55 },
  { width: 0.12, height: 0.15 },
];

// A carved frame, after Italian Renaissance carved and gilded frames:
// outer edge -> row of beads -> fillet -> deep band of carved leaves -> fillet
// -> row of beads -> raised sight lip -> sight edge.
const carvedProfile: FrameBand[] = [
  { width: 0.05, height: 0.30 },
  { width: 0.10, height: 0.30 },
  { width: 0.03, height: 0.60 },
  { width: 0.52, height: 0.22 },
  { width: 0.03, height: 0.60 },
  { width: 0.09, height: 0.30 },
  { width: 0.10, height: 0.75 },
  { width: 0.08, height: 0.20 },
];

export const frames: Record<string, FrameStyle> = {
  gilded: {
    profile: museumProfile,
    base: '#d2a04a',
    shade: '#3a2509',
    specular: '#fff0c8',
    shininess: 22,
    gloss: 0.9,
    grain: 0.3,
  },
  'antique-gold': {
    profile: museumProfile,
    base: '#b9934c',
    shade: '#3b2a12',
    specular: '#f3e2b0',
    shininess: 12,
    gloss: 0.6,
    grain: 0.4,
  },
  'carved-gold': {
    profile: carvedProfile,
    carving: { outerBeads: [0.05, 0.15], ornament: [0.18, 0.70], innerBeads: [0.73, 0.82], leaves: 4 },
    smoothing: 0.008,
    base: '#b9934c',
    shade: '#3b2a12',
    specular: '#f3e2b0',
    shininess: 12,
    gloss: 0.6,
    grain: 0.4,
  },
  silver: {
    profile: museumProfile,
    base: '#c9ced6',
    shade: '#2e3238',
    specular: '#ffffff',
    shininess: 24,
    gloss: 1.1,
    grain: 0.2,
  },
};
