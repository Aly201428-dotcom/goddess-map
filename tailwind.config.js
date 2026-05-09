/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Noto Serif SC"', 'serif'],
        body: ['"Noto Sans SC"', 'sans-serif'],
      },
      colors: {
        dunhuang: {
          bg: '#F5E6D3',
          map: '#2C1810',
          gold: '#D4A843',
          amber: '#E8A838',
          darkred: '#8B3A3A',
          grey: '#6B6B6B',
          text: '#3C2415',
          accent: '#C17F3A',
          panel: 'rgba(44, 24, 16, 0.95)',
        },
        cosmic: {
          bg: '#0A0A1A',
          map: '#060612',
          gold: '#FFD700',
          amber: '#FFA500',
          darkred: '#DC143C',
          grey: '#555555',
          text: '#E0E0E0',
          accent: '#FFD700',
          panel: 'rgba(10, 10, 30, 0.95)',
        },
      },
    },
  },
  plugins: [],
}
