// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://www.jorges-tech-journal.dev',
  // Rule: all CSS inlined into the HTML, no stylesheet requests.
  build: { inlineStylesheets: 'always', format: 'directory' },
  compressHTML: true,
  integrations: [
    mdx(),
    // Design explorations under /styles/ are not part of the site.
    sitemap({ filter: (page) => !page.includes('/styles/') }),
  ],
  markdown: {
    shikiConfig: {
      // Both themes keep comments above 4.5:1 contrast.
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },
});
