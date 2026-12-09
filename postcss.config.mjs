// postcss.config.mjs — teaches Astro's build to run Tailwind + autoprefixer.
// Replaces the removed @astrojs/tailwind integration (Astro 5+).

export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
