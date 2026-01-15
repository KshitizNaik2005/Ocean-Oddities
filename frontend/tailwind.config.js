/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        marine: {
          50: '#e6f7fb',
          100: '#cceff7',
          500: '#0077b6',
          700: '#005a8a',
        }
      }
    },
  },
  plugins: [],
}
