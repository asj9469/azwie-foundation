/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f3f8f3',
          100: '#e0ede0',
          200: '#c3dcc3',
          300: '#97c297',
          400: '#6aa56a',
          500: '#4a8c4a',
          600: '#3a7039',
          700: '#305a30',
          800: '#294829',
          900: '#233c23',
          950: '#0f200f',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d2d8c8',
          300: '#b3bda3',
          400: '#95a17e',
          500: '#798662',
          600: '#5e6a4c',
          700: '#4a533d',
          800: '#3d4434',
          900: '#353b2e',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f0',
          200: '#faf2de',
          300: '#f5e6c4',
          400: '#eed5a0',
          500: '#e5c07a',
        },
        bark: {
          100: '#f0e8df',
          200: '#e0d0be',
          300: '#c9ae8e',
          400: '#b59068',
          500: '#a67c52',
          600: '#8a6340',
          700: '#6d4e35',
          800: '#5a4030',
          900: '#4b362a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
