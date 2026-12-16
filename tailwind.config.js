/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        bg2: 'rgb(var(--c-bg2) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        blush: 'rgb(var(--c-pink) / <alpha-value>)',
        leaf: 'rgb(var(--c-leaf) / <alpha-value>)',
        maroon: 'rgb(20 42 86 / <alpha-value>)',
        wine: 'rgb(11 26 58 / <alpha-value>)',
        'rose-maroon': 'rgb(142 79 115 / <alpha-value>)',
        cream: 'rgb(234 244 251 / <alpha-value>)',
        burgundy: 'rgb(11 26 58 / <alpha-value>)',
        rose: 'rgb(142 79 115 / <alpha-value>)',
        icy: 'rgb(var(--c-icy) / <alpha-value>)',
        navy: 'rgb(11 26 58 / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Coolvetica"', '"Poppins"', 'system-ui', 'sans-serif'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        label: ['"Bebas Neue"', '"Poppins"', 'sans-serif'],
        accent: ['"Tondu"', '"Coolvetica"', 'sans-serif'],
        script: ['"Coolvetica"', '"Poppins"', 'system-ui', 'sans-serif'],
        hand: ['"Patrick Hand"', '"Poppins"', 'system-ui', 'sans-serif'],
        brush: ['"Pacifico"', '"Coolvetica"', 'cursive'],
      },
      boxShadow: {
        editorial: '0 24px 48px -20px rgba(5, 10, 26, 0.72), 0 0 0 1px rgba(169, 214, 240, 0.22)',
        'editorial-light': '0 22px 44px -18px rgba(11, 26, 58, 0.28), 0 0 0 1px rgba(20, 42, 86, 0.14)',
        soft: '0 18px 40px -18px rgba(5, 10, 26, 0.68)',
      },
    },
  },
  plugins: [],
}
