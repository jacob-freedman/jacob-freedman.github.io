// The "tear alphabet" used by torn-canvas headers (TornCanvas.astro).
//
// Each letter is two to four separate slashes, as if the canvas had been cut
// a few times with a blade. Each slash is a straight cut or has at most one
// bend. The slashes need not meet; small gaps between them look more like real
// tears than a continuous outline does.
//
// Letters are capitals on a grid 10 units tall: y = 0 is the top of the letter,
// y = 10 the baseline. `width` is the letter's width in the same units. Each
// slash is a list of two or three [x, y] points.
//
// Lower-case letters in the header text are drawn with these capitals.

export interface TearLetter {
  width: number;
  tears: [number, number][][];
}

export const tearLetters: Record<string, TearLetter> = {
  A: { width: 6, tears: [[[0, 10], [2.9, 0.2]], [[3.3, 0.6], [6, 10]], [[1.4, 6.3], [4.6, 6.1]]] },
  B: { width: 5, tears: [[[0, 0], [0, 10]], [[0.5, 0.1], [4.5, 1.5], [0.7, 4.7]], [[0.7, 5.3], [5, 7.4], [0.5, 10]]] },
  C: { width: 5, tears: [[[4.8, 0.5], [0.7, 1.4]], [[0, 2.3], [0.1, 8]], [[0.7, 8.9], [4.8, 9.7]]] },
  D: { width: 5, tears: [[[0, 0], [0, 10]], [[0.5, 0.1], [5, 3]], [[5, 3.7], [5, 6.9]], [[4.8, 7.6], [0.5, 10]]] },
  E: { width: 4.5, tears: [[[0, 0], [0, 10]], [[0.5, 0], [4.5, 0.2]], [[0.5, 5], [3.6, 4.8]], [[0.5, 10], [4.5, 9.8]]] },
  F: { width: 4.5, tears: [[[0, 0], [0, 10]], [[0.5, 0], [4.5, 0.2]], [[0.5, 5], [3.6, 4.8]]] },
  G: { width: 5, tears: [[[4.8, 0.6], [0.6, 1.2]], [[0, 2], [0.3, 9]], [[1, 10], [5, 9], [5, 5.7]], [[4.5, 5.5], [2.5, 5.7]]] },
  H: { width: 5, tears: [[[0, 0], [0, 10]], [[5, 0], [5, 10]], [[0.5, 5.1], [4.5, 4.9]]] },
  I: { width: 1, tears: [[[0.5, 0], [0.5, 10]]] },
  J: { width: 4, tears: [[[4, 0], [4, 8]], [[3.6, 8.8], [0.6, 10], [0, 7.6]]] },
  K: { width: 5, tears: [[[0, 0], [0, 10]], [[5, 0], [0.6, 5.2]], [[1.9, 4.4], [5, 10]]] },
  L: { width: 4, tears: [[[0, 0], [0, 10]], [[0.5, 10], [4, 9.8]]] },
  M: { width: 6.5, tears: [[[0, 10], [0.2, 0]], [[0.7, 0.4], [3.2, 6.5]], [[3.4, 6.3], [6.2, 0.3]], [[6.5, 0.7], [6.5, 10]]] },
  N: { width: 5, tears: [[[0, 10], [0, 0]], [[0.5, 0.4], [4.6, 9.6]], [[5, 10], [5, 0]]] },
  O: { width: 5.5, tears: [[[0.7, 0.4], [4.6, 0.2]], [[5.4, 1.2], [5.4, 8.6]], [[4.8, 9.8], [0.8, 9.8]], [[0, 8.8], [0, 1.4]]] },
  P: { width: 5, tears: [[[0, 10], [0, 0]], [[0.5, 0], [5, 1.8], [0.6, 5]]] },
  Q: { width: 5.5, tears: [[[0.6, 0.3], [5, 0.4]], [[5.5, 1.3], [5.3, 9]], [[0, 1.2], [0.2, 9.6], [4.4, 9.8]], [[3, 7.4], [5.8, 10.8]]] },
  R: { width: 5, tears: [[[0, 10], [0, 0]], [[0.5, 0], [5, 1.8], [0.6, 5]], [[2.2, 5.4], [5, 10]]] },
  S: { width: 5, tears: [[[4.8, 0.6], [0.6, 0.4], [0.2, 4]], [[0.7, 4.6], [4.8, 5.6]], [[5, 6.4], [4.6, 9.6], [0.2, 9.4]]] },
  T: { width: 5, tears: [[[0, 0.2], [5, 0]], [[2.5, 0.6], [2.5, 10]]] },
  U: { width: 5, tears: [[[0, 0], [0.2, 9]], [[0.8, 10], [4.4, 9.8]], [[5, 9], [5, 0]]] },
  V: { width: 5.5, tears: [[[0, 0], [2.6, 9.8]], [[3, 9.6], [5.5, 0]]] },
  W: { width: 7.5, tears: [[[0, 0], [1.7, 10]], [[2, 9.6], [3.6, 3.6]], [[3.9, 3.6], [5.6, 9.6]], [[5.9, 10], [7.5, 0]]] },
  X: { width: 5, tears: [[[0, 0], [5, 10]], [[5, 0], [0, 10]]] },
  Y: { width: 5, tears: [[[0, 0], [2.4, 4.8]], [[5, 0], [2.6, 4.8]], [[2.5, 5.4], [2.5, 10]]] },
  Z: { width: 5, tears: [[[0, 0.2], [5, 0]], [[4.7, 0.5], [0.3, 9.5]], [[0, 10], [5, 9.8]]] },
};

// Space between letters, and the width of a space, in grid units.
export const letterGap = 2.4;
export const spaceWidth = 3.5;
