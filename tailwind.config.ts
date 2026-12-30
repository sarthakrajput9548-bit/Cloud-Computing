import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#141414",
          soft: "#2D2D2D",
          muted: "#6B7280",
        },
        canvas: "#FAF9F7",
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        pop: {
          coral: "#FF6A3D",
          amber: "#FBBF24",
          mint: "#34B87E",
          violet: "#A855F7",
          cobalt: "#3B82F6",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        soft: "0 12px 32px -12px rgba(20, 20, 20, 0.08)",
        float: "0 20px 44px -16px rgba(20, 20, 20, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
