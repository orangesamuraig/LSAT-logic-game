/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        clay: { 50: '#fbf3ef', 100: '#f6e4db', 200: '#eec8b7', 300: '#e5a88f', 400: '#de8f72', 500: '#d97757', 600: '#c4613f', 700: '#a24e33', 800: '#7f3e2b', 900: '#653325' },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(16 24 40 / 0.04), 0 1px 3px rgb(16 24 40 / 0.06)',
        lift: '0 12px 32px -12px rgb(16 24 40 / 0.25)',
      },
    },
  },
  plugins: [],
};
