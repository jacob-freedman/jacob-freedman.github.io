---
name: color-picker
description: Add a live colour picker to the local preview so Jake can try colours for something on the site (the portrait, the plaque, the wall, text, frames…) and then save the one he picks. Use when Jake asks for a colour picker, colour chooser, or a way to try or tinker with colours on any part of the site.
---

# Colour picker for trying colours

The site has a ready-made picker: `src/components/DevColorPicker.astro`. It
changes one CSS variable from `src/styles/global.css` on the whole page,
live, as the colour is dragged. It shows the colour's code next to the
swatch. It appears only in the local preview (`npm run dev`), never on the
live site. Several pickers stack in one white panel in the bottom-left corner.

## Steps

1. **Find or make the variable.** Find the `:root` variable in
   `src/styles/global.css` that colours the thing Jake wants to try. If the
   colour is written directly in a rule instead, move it into a new `:root`
   variable first, keeping the same value, and use the variable in the rule.
   The variable must hold a plain colour (a hex code, a name, or
   `var(--another-colour)`), not a gradient.

   Some things need more than a variable to take any colour. The relief
   portrait, for example, needs the `fill` prop on `ReliefPortrait` (it
   currently uses `fill="var(--portrait-color)"`). Read the component first.

2. **Add the picker** to the page that shows the thing, usually
   `src/pages/index.astro`, anywhere in the page's markup:

   ```astro
   import DevColorPicker from '../components/DevColorPicker.astro';

   <DevColorPicker variable="--portrait-color" label="Face colour" />
   ```

   Use one picker per variable. Give each a plain label.

3. **Build and check.** Run `npm run build`. Confirm that `dist/index.html`
   (or the built page) does not contain `dev-color-picker`, so the live site
   stays clean. Open http://localhost:4321/website/ (start `npm run dev` if it
   is not running) and test the picker: set the input's value from the browser
   tools and send an `input` event, then look at the result.

4. **Tell Jake** how to use it: click the swatch to open the colour chooser,
   drag to see the change live, read the code next to the swatch, and use
   "Reset" to go back to the value in global.css. A reload also resets it.

5. **When Jake names a colour**, write it into the variable in global.css,
   remove the `<DevColorPicker>` lines and their import from the page, build,
   and report. Keep `DevColorPicker.astro` itself for next time.

## Notes

- The picker's panel styles are `.dev-color-panel` and `.dev-color-picker` in
  global.css, with `--dev-color-panel-inset` for its position.
- The browser's own colour chooser is used, so nothing needs installing.
