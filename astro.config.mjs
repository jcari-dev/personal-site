// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // Canonical address. The previous domain, www.jorges-tech-journal.dev, forwards here.
  site: 'https://jorgecaridad.dev',
  // Rule: all CSS inlined into the HTML, no stylesheet requests.
  build: { inlineStylesheets: 'always', format: 'directory' },
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap(),
  ],
  markdown: {
    shikiConfig: {
      // Both themes keep comments above 4.5:1 contrast.
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },
});
