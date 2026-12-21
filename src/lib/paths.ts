// Turns a site path like '/notes/foo' into a link that works wherever the site
// is served. If the site is ever served under a sub-folder (a `base` in
// astro.config.mjs, e.g. /website), every internal link needs that prefix;
// at the root (the current setup) the prefix is empty.
// Use url() for every link to another page of this site.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
