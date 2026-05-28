/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        champagne: '#c4956a',
        'champagne-light': '#e8d5bf',
        'champagne-dark': '#9a7050',
        cream: '#faf8f5',
        'warm-dark': '#1c1915',
        'warm-mid': '#3d3530',
        'warm-muted': '#7a6e68',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

