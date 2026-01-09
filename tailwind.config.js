/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        ubuntu: ['Ubuntu', 'sans-serif'],
        tektur: ['Tektur', 'sans-serif'],
        playwrite: ['Playwrite NO', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        titillium: ['Titillium Web', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

