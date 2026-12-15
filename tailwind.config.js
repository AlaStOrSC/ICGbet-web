/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lime': {
          400: '#C3FF00',
          500: '#B8FF00',
          600: '#A8F000',
        },
      },
    },
  },
  plugins: [],
}

