import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#4338ca", dark: "#3730a3", light: "#6366f1" }, ink: "#1a1a2e", peri: "#9bb3e6", accent: "#e8793a", sage: "#dfe9e4" },
      fontFamily: { serif: ["Fraunces", "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 10px 40px -12px rgba(30,30,90,.25)" },
    },
  },
  plugins: [],
} satisfies Config;
