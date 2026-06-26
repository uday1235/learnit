import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#1c2c4c",
        ink: "#1d1d1f",
        steel: "#27497e",
        gold: "#b0852a",
        goldline: "#c9a44c",
        cream: "#fbf3df",
        paper: "#fcfbf8",
      },
      fontFamily: {
        serif: ["Georgia", "Liberation Serif", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
