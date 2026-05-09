import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0F1115",
          light: "#1a1e27",
          foreground: "#F5F5F0",
        },
        accent: {
          DEFAULT: "#D4AF37",
          light: "#e8c84a",
          dark: "#b8960f",
          foreground: "#0F1115",
        },
        "cmyk-c": "#00B5D8",
        "cmyk-m": "#E91E63",
        "cmyk-y": "#FFD60A",
        "cmyk-k": "#0F1115",
        background: "#FAFAF7",
        foreground: "#0F1115",
        muted: {
          DEFAULT: "#F0F0EB",
          foreground: "#6b7280",
        },
        border: "#E2E2DC",
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F1115",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        input: "#E2E2DC",
        ring: "#D4AF37",
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F1115",
        },
        primary: {
          DEFAULT: "#0F1115",
          foreground: "#F5F5F0",
        },
        secondary: {
          DEFAULT: "#F0F0EB",
          foreground: "#0F1115",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 2px 16px 0 rgba(15,17,21,0.08)",
        "card-hover": "0 8px 32px 0 rgba(15,17,21,0.14)",
        gold: "0 4px 24px 0 rgba(212,175,55,0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
