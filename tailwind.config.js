/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './**/*.html'
  ],
  theme: {
    extend: {
      fontFamily: {
        'condensed': ['"Roboto Condensed"', 'sans-serif'],
      },
      colors: {
        'primary-blue': '#0c86c7',
        'primary-blue-dark': '#0a6da6',
        'gradient-start': '#0088CC',
        'gradient-end': '#2C3E50',
      }
    }
  },
  plugins: [],
}
