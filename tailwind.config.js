/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fbf7ee',
        ink: '#1a1814',
        text: '#2d2a24',
        muted: '#6b6760',
        gold: '#c9a449',
        'gold-light': '#e6c068',
        'gold-soft': '#f5ead0',
        line: '#ece6d6',
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
