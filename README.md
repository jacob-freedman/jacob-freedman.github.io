# website

Personal website: notes and essays. Built with [Astro](https://astro.build).

## First-time setup on a machine
1. Install Node.js (version 22.23 or newer; the current LTS installer from
   nodejs.org is fine).
2. In this folder, run `npm install`. This downloads the libraries into
   `node_modules/`. That folder is not committed; each machine makes its own.

## Writing
- **New note:** add `src/content/notes/YYYY-MM-DD-short-name.md`.
- **New essay:** add a folder `src/content/essays/short-name/` with an `index.md`.
  Put figures in the same folder and include them with `![caption](./fig.svg)`.
- Start every file with front matter:

  ```yaml
  ---
  title: "Title here"
  date: 2026-12-17
  tags: [photonics]
  draft: true          # remove or set false to publish
  summary: "Optional one-line description."
  grownFrom: 2026-12-10-some-note   # essays only, optional
  ---
  ```

- Math: `$...$` inline, `$$ ... $$` on their own lines for display equations.

## Previewing and publishing
1. `npm run dev`, then open http://localhost:4321/website/. Pages refresh when you save.
   Drafts are visible here and marked as drafts.
2. `git add`, `git commit`, `git push`. GitHub then
   rebuilds and publishes the site to https://jakeyjake77.github.io/website/
   within a few minutes (progress: the repo's Actions tab). Drafts are left out.

## The example content
`src/content/notes/2026-12-17-example-note.md` and
`src/content/essays/example-essay/` are examples that show the format.
Both are drafts. Delete them once you have real content.
