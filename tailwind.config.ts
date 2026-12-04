import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#000000",
          800: "#111111",
          700: "#1A1A1A",
          600: "#262626",
        },
        gold: {
          DEFAULT: "#D4AF37",
          300: "#E6CC73",
          400: "#DDBE4F",
          500: "#D4AF37",
          600: "#B8962B",
        },
        cream: "#F5F1E6",
      },

           brand: {
          DEFAULT: "#FE6601",
          400: "#FF8533",
          600: "#E05A00",
        },
          tint: {
          page: "#F5EEDC",
          orange: "#FFE8D6",
          gold: "#F8EEC6",
          black: "#E8E8E8",
        },
        fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
         blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
       caret: "blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;