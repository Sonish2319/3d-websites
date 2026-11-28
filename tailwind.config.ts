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
        mustang: {
          950: "#090707", // Deep obsidian
          900: "#130E0F", // Deep wine background
          850: "#1C1416", // Deep mountain cellar
          800: "#2B1B1E", // Dark burgundy
          700: "#441D24", // Rich vintage wine
          600: "#6B202D", // Himalayan ruby
          500: "#8D2838", // Vibrant wine
          gold: {
            light: "#F7E7CE",
            DEFAULT: "#D4AF37",
            dark: "#AA820A",
            muted: "#C5A059"
          },
          cream: {
            50: "#FAF7F2",
            100: "#F4EFE6",
            200: "#E8DEC8",
            300: "#D3C5AA",
            400: "#A39780"
          },
          stone: {
            900: "#171615",
            800: "#23211F",
            700: "#363330",
            500: "#6B6661",
            300: "#B8B3AC"
          }
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
