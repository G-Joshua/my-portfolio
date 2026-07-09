import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071A2F",
          900: "#0A2039",
          850: "#0F2A4A"
        },
        electric: "#00BFFF",
        azure: "#3B82F6",
        glow: "#38BDF8",
        pearl: "#F8FBFF",
        mist: "#B8C7D9",
        coral: "#FF7A7A",
        mint: "#72F2B1"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "Space Grotesk", "Inter", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 36px rgba(0, 191, 255, 0.34)",
        soft: "0 18px 70px rgba(2, 8, 23, 0.4)"
      }
    }
  },
  plugins: []
};

export default config;
