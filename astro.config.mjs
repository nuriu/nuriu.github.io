// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://nuriu.dev',
  markdown: {
    shikiConfig: {
      // Hexo code fences name the file after the language: ``` java Main.java
      transformers: [{
        pre(node) {
          const file = this.options.meta?.__raw;
          if (file) node.properties['data-file'] = file;
        },
      }],
    },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    mdx(),
    // The legal and support pages are plain files in public/, so the integration does not see them.
    sitemap({ customPages: ['privacy', 'terms', 'support'].map((page) => `https://nuriu.dev/numera/${page}/`) }),
  ]
});