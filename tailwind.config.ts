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
        nova: {
          ink: "#0f172a",
          slate: "#334155",
          muted: "#64748b",
          line: "#e2e8f0",
          soft: "#f1f5f9",
          wash: "#e8eef5",
          paper: "#f7f8fa",
          surface: "#ffffff",
          accent: "#9a7b2f",
          "accent-deep": "#7a6226",
          brass: "#b8952a",
        },
        cauris: {
          black: "#000000",
          void: "#030304",
          space: "#050508",
          mist: "#0c0a12",
          gold: "#c9a227",
          ember: "#e8943a",
          flame: "#f4b042",
          dawn: "#fde68a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "nova-sm": "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06)",
        "nova-md": "0 2px 4px rgba(15, 23, 42, 0.04), 0 16px 40px rgba(15, 23, 42, 0.08)",
        "glow-gold": "0 0 40px rgba(244, 176, 66, 0.12), 0 0 100px rgba(232, 148, 58, 0.06)",
        "glow-gold-lg": "0 0 60px rgba(244, 176, 66, 0.18), 0 0 140px rgba(201, 162, 39, 0.08)",
        "cauris-inset-soft": "inset 0 1px 0 rgba(255, 255, 255, 0.07)",
        "cauris-elevate-sm":
          "inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 18px 44px rgba(0, 0, 0, 0.22), 0 0 1px rgba(0, 0, 0, 0.5)",
        "cauris-elevate-md":
          "inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 28px 64px rgba(0, 0, 0, 0.28), 0 0 1px rgba(0, 0, 0, 0.55)",
        "cauris-glow-floor": "0 0 80px rgba(244, 176, 66, 0.07), 0 32px 80px rgba(0, 0, 0, 0.35)",
      },
      borderRadius: {
        brand: "1rem",
        "brand-lg": "1.25rem",
        "brand-sm": "0.75rem",
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pulse-slow": "pulse-slow 5s ease-in-out infinite",
        twinkle: "twinkle 6s ease-in-out infinite",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.75" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.9" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
