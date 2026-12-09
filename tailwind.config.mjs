/** @type {import('tailwind').Config} */
// tailwind.config.mjs — teaches Tailwind the house palette + 4px spacing law.
// The rulebook's "everything on the 4px scale" is enforced HERE, at the engine level.

export default {
  content: ['./src/**/*.{astro,html,md}'],
  theme: {
    // 4px scale: every padding/margin/gap class is a multiple of 4.
    // p-1 = 4px, p-2 = 8px, gap-3 = 12px... rulebook-compliant by construction.
    spacing: {
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      8: '32px',
      10: '40px',
      12: '48px',
      16: '64px',
    },
    extend: {
      // pull in the CSS variables from global.css as named colors:
      // bg-paper, text-ink, text-muted, bg-card, border-wood, text-gold-dark
      colors: {
        paper: 'var(--color-paper)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        card: 'var(--color-card)',
        wood: 'var(--color-wood)',
        'gold-dark': 'var(--color-gold-dark)',
      },
      fontFamily: {
        // display = headings (Fredoka accent once self-hosted); sans = body
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        sans: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
