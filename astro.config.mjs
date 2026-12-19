// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // The live address. Used for the canonical URL, share tags, sitemap and robots.txt.
  site: 'https://www.prasannashrestha230.com.np',
  vite: {
    plugins: [tailwindcss()]
  }
});