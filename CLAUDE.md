# Instructions for Claude Code in this repo

This is Jake Freedman's personal website: short notes and longer essays,
built with Astro (a static site generator) and deployed from GitHub.

## Rules
- Never make visual design decisions (fonts, colors, sizes, spacing, layout)
  on your own. If a change needs one, stop and ask Jake.
- Never create, edit, or delete files in `src/content/` unless Jake explicitly asks.
  That folder is his writing.
- Header variants in `src/headers/` are design. Change them only as Jake directs.
- Keep every design value in `src/styles/global.css` as a CSS variable in the
  `:root` block, and use the variables elsewhere.
- Don't add dependencies without saying what they are for and getting a yes.
- Run `npm run build` before saying a change is done, and report any errors.
- Explain web-development terms the first time you use them. Jake is a
  physicist, not a web developer.
- Write in plain declarative sentences.

## Layout
- `src/content/notes/*.md`: notes, one file each. URL = filename.
- `src/content/essays/<slug>/index.md`: essays, one folder each, with figures
  and figure scripts beside the text. URL = folder name.
- `src/content.config.ts`: required front-matter fields for notes and essays.
- `src/lib/collections.ts`: `getPublished()` hides `draft: true` entries in the
  production build and sorts newest first. Use it instead of `getCollection()`.
- `src/layouts/`: `BaseLayout` (shared shell), `NoteLayout`, `EssayLayout`.
- `src/components/`: `Header`, `Footer`, `NoteCard` (one list item), `PaintedName`
  (the painted-name home-page header; see `src/headers/README.md`).
- `src/headers/<name>/header.json` + painting: header variants. `src/headers/frames.ts`
  holds frame styles, `src/headers/fonts/` the fonts they can use.
- `src/site.config.ts`: `homeHeader` picks which header the home page shows.
- `src/lib/paths.ts`: `url()` adds the `base` prefix to internal links (empty now:
  the site is served at the root). Wrap every link to another page of the site in it,
  so it keeps working if the site ever moves under a sub-folder.
- `.github/workflows/deploy.yml`: GitHub Actions builds and publishes to
  https://jacob-freedman.github.io/ (repo
  jacob-freedman/jacob-freedman.github.io) on every push to `main`.
- `src/pages/`: each file is a URL. `[slug].astro` files generate one page per entry.
- `astro.config.mjs`: Markdown uses the `unified` processor with remark-math and
  rehype-katex so `$...$` and `$$...$$` render as LaTeX. Astro 7's default
  processor (Satteri) does not render math, so keep this.

## Commands
- `npm install`: install dependencies (after cloning or changing package.json).
- `npm run dev`: local preview at http://localhost:4321/, drafts visible.
- `npm run build`: production build into `dist/`, drafts excluded.
- `npm run preview`: serve the built `dist/` locally.

## Relief portrait
- `src/components/ReliefPortrait.astro` places Jake's coin-style relief portrait (head and shoulders), made to look carved into the plaque. It blends with the surface behind it via `mix-blend-mode: hard-light`. Read `src/assets/portrait/README.md` before placing it or changing the plaque around it.
