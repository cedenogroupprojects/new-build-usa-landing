import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        red: "#8B2D14",
        "red-light": "#A8351A",
        cream: "#D4C9B5",
        "off-white": "#F0EDE8",
        "near-black": "#0D0D0D",
        // keep gold aliases pointing to red for any leftover references
        gold: "#8B2D14",
        "gold-light": "#A8351A",
      },
      fontFamily: {
        bebas: ["var(--font-bebas)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
