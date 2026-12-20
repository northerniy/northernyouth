/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#4B0082",
          "purple-dark": "#3B0062",
          gold: "#DAA520",
          "gold-dark": "#B8860B",
          light: "#f8f9fa",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "ui-sans-serif", "sans-serif"],
        raleway: ["var(--font-raleway)", "ui-sans-serif", "sans-serif"],
      },
    },
  },
  plugins: [],
};
