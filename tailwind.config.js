/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
      },
      colors: {
        duo: {
          green: '#58CC02',
          'green-dark': '#58A700',
          'green-light': '#D7FFB8',
          yellow: '#FFC800',
          'yellow-dark': '#E6A700',
          orange: '#FF9600',
          blue: '#1CB0F6',
          'blue-dark': '#0099D6',
          purple: '#CE82FF',
          'purple-dark': '#9B59B6',
          red: '#FF4B4B',
          dark: '#3C3C3C',
          gray: '#AFAFAF',
          border: '#E5E5E5',
          bg: '#F7F7F7',
        },
      },
    },
  },
  plugins: [],
}
