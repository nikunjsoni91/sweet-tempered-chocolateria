import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: "#170F0A",
          light: "#241A12",
          lighter: "#332419",
        },
        cream: {
          DEFAULT: "#F4EBDC",
          muted: "#C9BBA4",
          dim: "#8C7F6C",
        },
        copper: {
          DEFAULT: "#B9752F",
          light: "#D3944F",
          dark: "#8C5A22",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E1C25C",
        },
        burgundy: {
          DEFAULT: "#4E1622",
          light: "#6B2233",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(244,235,220,0.035) 1px, transparent 0)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        driftSwirl: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        driftSwirl: "driftSwirl 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
