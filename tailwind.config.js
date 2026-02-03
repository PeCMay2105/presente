/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bluePastel: "#E6F0FA",
        yellowPastel: "#FFF4CC",
        pinkSoft: "#FADADD",
      },
    },
  },
  plugins: [],
};
