/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {

      colors: {
        gold: "#D4AF37",
        softpink: "#F8D7DA",
      },

    },
  },

  plugins: [],
};