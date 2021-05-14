module.exports = {
  purge: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      screens: {
        "md-down": { max: "768px" },
        lg: "900px",
        "lg-down": { min: "0px", max: "900px" },
      },
      colors: {
        primary: "#F7A600",
        secondary: "#00B3CD",
      },
      fontFamily: {
        chivo: "Chivo, sans-serif",
      },
      maxWidth: {
        xl: "1216px",
      },
    },
  },
  variants: {
    extend: {
      order: ["responsive"],
    },
  },
  plugins: [],
};
