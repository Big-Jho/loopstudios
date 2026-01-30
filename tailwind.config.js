module.exports = {
  content: ["./*.html"],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
    },
    extend: {
      fontFamily: {
        sans: ["Josefin Sans", "sans-serif"],
        alata: ["Alata"],
      },

      letterSpacing: {
        widest: "0.4em",
      },

      duration: {
        5000: "5000ms",
      },

      colors: {
        // brightRed: "hsl(12, 88%, 59%)",
        // brightRedLight: "hsl(12, 88%, 69%)",
        // brightRedSupLight: "hsl(12, 88%, 95%)",
        // darkBlue: "hsl(228, 39%, 23%)",
        // darkGrayishBlue: "hsl(227, 12%, 61%)",
        // veryDarkBlue: "hsl(233, 12%, 13%)",
        // veryPaleRed: "hsl(13, 100%, 96%)",
        // veryLightGray: "hsl(0, 0%, 98%)",
      },

      backgroundImage: {
        heroDesktop: 'url("../images/desktop/image-hero.jpg")',
        heroMobile: 'url("../images/mobile/image-hero.jpg")',
      },
    },
  },
  plugins: [],
};
