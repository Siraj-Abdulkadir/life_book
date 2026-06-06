/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // LifeBook brand palette
        midnight: {
          DEFAULT: "#1A1F2C", // Midnight Slate — app background
          800: "#222838",
          700: "#2A3142",
        },
        teal: {
          DEFAULT: "#385A6F", // Deep Teal — cards, nav, secondary buttons
          light: "#456B82",
          dark: "#2C4856",
        },
        gold: {
          DEFAULT: "#E9A332", // Memory Gold — primary CTAs, highlights
          light: "#F2B752",
          dark: "#CE8C1E",
        },
        alabaster: {
          DEFAULT: "#F8F9FA", // Alabaster Mist — body text, clean icons
          muted: "#C7CDD6",
          dim: "#8A93A3",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Merriweather", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        "spark-rotate": {
          "0%": { transform: "rotate(0deg) scale(1)" },
          "50%": { transform: "rotate(180deg) scale(0.8)" },
          "100%": { transform: "rotate(360deg) scale(1)" },
        },
        "spark-pulse": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "spark-rotate": "spark-rotate 2s ease-in-out infinite",
        "spark-pulse": "spark-pulse 1.6s ease-in-out infinite",
        shimmer: "shimmer 1.8s infinite",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
}
