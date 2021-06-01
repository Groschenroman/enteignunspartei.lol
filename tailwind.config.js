module.exports = {
  purge: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      screens: {
        "2lg": "1024px",
        x2l: "1440px",
      },
      colors: {
        primary: "#bb232a", // dark (black-ish)
        secondary: "#fab200", // orange
        gray: {
          light: "#e7e7e7",
          dark: "#32302e",
        },
      },
      fontFamily: {
        // sans: [
        //   "Kievit",
        //   "Ubuntu",
        //   "system-ui",
        //   "BlinkMacSystemFont",
        //   "-apple-system",
        //   "Segoe UI",
        //   "Roboto",
        //   "Oxygen",
        //   "Cantarell",
        //   "Fira Sans",
        //   "Droid Sans",
        //   "Helvetica Neue",
        //   "sans-serif",
        // ],
      },
      fontSize: {
        "2xs": "0.625rem", // 10px
      },
      margin: {
        "1:5": "0.375rem", // 6px
      },
      zIndex: {
        "-10": "-10",
      },
    },
  },
  variants: {},
  plugins: [],
};
