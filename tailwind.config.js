/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // warm paper ramp (light) and lamp-lit desk ramp (dark), set in index.css
        bg: v('bg'), card: v('card'), raised: v('raised'), paper: v('paper'),
        fg: v('fg'), fg2: v('fg2'), fg3: v('fg3'),
        accent: v('accent'), 'accent-ink': v('accent-ink'),
        good: v('good'), bad: v('bad'), streak: v('streak'),
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Instrument Sans"', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['ui-monospace', '"SF Mono"', '"JetBrains Mono"', 'Menlo', 'monospace'],
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      boxShadow: {
        sm1: '0 1px 2px rgba(31,27,22,0.05)',
        float: '0 8px 24px rgba(31,27,22,0.06)',
        tile: '0 1px 0 rgba(31,27,22,0.10), 0 2px 4px rgba(31,27,22,0.08)',
      },
    },
  },
  plugins: [],
};
