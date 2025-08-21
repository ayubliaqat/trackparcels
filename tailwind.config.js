/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        brand: {
          background: '#D7D7D7', // light gray background
          primary: '#447D9B',    // main brand color
          dark: '#273F4F',       // dark text color
          accent: '#FE7743',     // accent color (orange)
        },
        heading: '#273F4F',      // headings
        muted: '#6B7280',        // muted text
      },
    },
  },
  plugins: [],
}
