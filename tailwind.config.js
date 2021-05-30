module.exports = {
  purge: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      screens: {
        "md-down": { max: "768px" },
        lg: "900px",
        "lg-down": { min: "0px", max: "900px" },
        "2lg": "1024px",
      },
      colors: {
        primary: "#32302e", // dark (black-ish)
        secondary: "#fab200", // orange
        gray: {
          light: "#e7e7e7",
        },
        red: {
          DEFAULT: "#BB232A",
        },
      },
      fontFamily: {
        chivo: "Chivo, sans-serif",
      },
      fontSize: {
        "2xs": "0.625rem", // 10px
      },
      maxWidth: {
        "2xs": "17.5rem", // 280px
        xl: "1216px",
      },
      zIndex: {
        "-10": "-10",
      },
    },
  },
  variants: {
    extend: {
      order: ["responsive"],
      backgroundColor: ["responsive", "hover", "odd", "even"],
    },
  },
  plugins: [],
};
