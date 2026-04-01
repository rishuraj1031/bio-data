/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'royal-gold': '#d4af37',
        'royal-gold-light': '#f3e5ab',
        'royal-dark': '#0a0a0a',
        'royal-blue': '#0d1b2a',
        'blueprint': '#1e3a5f'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Cinzel', 'serif']
      }
    },
  },
  plugins: [],
}
