/** @type {import('tailwindcss').Config} */
/**
 * Tailwind config for assets/tailwind.css.
 *
 * This file used to live outside the repo (a /tmp scratch build), which made
 * the compiled stylesheet impossible to reproduce — that is how `opacity-[0.78]`
 * and the `from/via/to-black/*` stops silently went missing from the hero.
 *
 * Regenerate with:  npm run build:css
 * Verify in CI with: npm run check:css  (fails if the committed CSS is stale)
 */
module.exports = {
  content: [
    './layout/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './templates/**/*.liquid',
    './templates/**/*.json',
    // cart.js builds cart rows with class names inside template literals
    './assets/*.js',
  ],
  theme: {
    extend: {
      colors: {
        brand: '#FF0033',
        'brand-dark': '#CC0029',
        panel: '#0A0A0A',
        card: '#0A0A0C',
        surface: '#131316',
        elevated: '#181818',
        void: '#09090B',
        line: '#2A2A2F',
        bone: '#F5F5F7',
        muted: '#A3A7AE',
        subtle: '#737373',
        ice: '#C8CDD3',
        success: '#00FF88',
        warn: '#FFB800',
      },
      fontFamily: {
        display: ['Druk Wide Bold', 'Druk Wide', 'Syne', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'mono-tech': ['JetBrains Mono', 'Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
