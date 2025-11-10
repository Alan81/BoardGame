/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        Ivory_Cream: "#fefefe",
        Crimson_Derth: "#710014",
        Warm_Sand: "#b38f6f",
        Obsidian_Black: "#161616",
        Cherry_Red: "#B10100"
      },

      container: {
        center: true,
        margin: {
          default: "1rem",
          sm:"3rem",
        },
        padding: {
          sm: "2rem"
        }
        
      },
    },
  },
  plugins: [],
}

