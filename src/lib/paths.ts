// Turns a site path like '/notes/foo' into a link that works wherever the site
// is served. On GitHub Pages the site lives under a sub-folder (the `base` in
// astro.config.mjs, e.g. /website), so every internal link needs that prefix.
// Use url() for every link to another page of this site.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
