import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2C5E3A",
          50: "#EEF4F0",
          100: "#D4E6D9",
          200: "#A9CDB3",
          300: "#7EB48D",
          400: "#539B67",
          500: "#2C5E3A",
          600: "#234B2E",
          700: "#1A3822",
          800: "#112516",
          900: "#08120B",
        },
        accent: {
          DEFAULT: "#E2901F",
          50: "#FDF3E3",
          100: "#FAE3BB",
          200: "#F5C777",
          300: "#EFAB33",
          400: "#E2901F",
          500: "#B87319",
          600: "#8E5713",
          700: "#643A0D",
          800: "#3A2107",
          900: "#100901",
        },
        danger: {
          DEFAULT: "#B5392B",
          50: "#FAECEA",
          100: "#F2CECA",
          200: "#E59D95",
          300: "#D86C60",
          400: "#CB3B2B",
          500: "#B5392B",
          600: "#8F2D22",
          700: "#692119",
          800: "#431510",
          900: "#1D0907",
        },
        earth: {
          DEFAULT: "#9C6E3C",
          50: "#F6F0E8",
          100: "#EBDCCC",
          200: "#D7B999",
          300: "#C39666",
          400: "#AF7333",
          500: "#9C6E3C",
          600: "#7D5830",
          700: "#5E4224",
          800: "#3F2C18",
          900: "#1F160C",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Fraunces", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
