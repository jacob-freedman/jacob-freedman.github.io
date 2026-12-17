// Site-wide configuration. See README.md for what each part does.
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  // Replace with the real address once the site is deployed.
  // It is used to build absolute URLs (RSS feed, sitemap, social previews).
  site: 'https://example.com',

  markdown: {
    // Astro 7's default Markdown processor does not render LaTeX, so this uses
    // the "unified" processor, which accepts the standard math plugins.
    // remark-math finds $...$ and $$...$$ in Markdown.
    // rehype-katex turns them into rendered math at build time (no JavaScript
    // runs in the reader's browser for math).
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});
