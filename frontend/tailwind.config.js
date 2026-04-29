/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        reddit: {
          dark: '#030303',
          gray: '#1A1A1B',
          lightGray: '#272729',
          orange: '#FF4500',
        }
      }
    },
  },
  plugins: [],
}
