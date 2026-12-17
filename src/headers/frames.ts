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

export interface FrameBand {
  width: number;
  height: number;
}

export interface FrameStyle {
  profile: FrameBand[];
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
