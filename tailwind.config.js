/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        blow: { DEFAULT: '#3b82f6', light: '#93c5fd', dark: '#1e3a8a' },
        draw: { DEFAULT: '#f97316', light: '#fdba74', dark: '#7c2d12' },
        bend: { DEFAULT: '#a855f7', light: '#d8b4fe', dark: '#581c87' },
        over: { DEFAULT: '#ec4899', light: '#f9a8d4', dark: '#831843' }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Roboto', '"Segoe UI"', 'sans-serif'],
        mono: ['ui-monospace', '"Roboto Mono"', 'monospace']
      }
    }
  },
  plugins: []
};
