/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f44336',
          dark: '#d32f2f',
          light: '#ff5252',
        },
        secondary: {
          DEFAULT: '#12bead',
          dark: '#0e9688',
          light: '#26c6ba',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        jp: ['Noto Serif JP', 'serif'],
      },
    },
  },
  plugins: [],
}
