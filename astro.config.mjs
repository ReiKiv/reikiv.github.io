// astro.config.mjs — Astro 7 configuration.
// Tailwind now runs via standard PostCSS pipeline (postcss.config.mjs);
// the old @astrojs/tailwind integration was removed in Astro 5+.

import { defineConfig } from 'astro/config';

export default defineConfig({
  // site: final GitHub Pages URL (root repo = bare domain)
  site: 'https://reikiv.github.io',
});
