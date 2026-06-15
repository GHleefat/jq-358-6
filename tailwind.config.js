/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: "#FFF0F3",
          100: "#FFE0E8",
          200: "#FFC2D1",
          300: "#FFA3BA",
          400: "#FF85A3",
          500: "#FF668C",
          600: "#FF4D75",
          700: "#FF335E",
          800: "#E61F4A",
          900: "#CC0F37",
        },
        cream: {
          50: "#FFFBF5",
          100: "#FFF5E6",
          200: "#FFE9CC",
          300: "#FFDDB3",
          400: "#FFD199",
          500: "#FFC580",
        },
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Microsoft YaHei"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(0, 0, 0, 0.08)",
        medium: "0 8px 30px rgba(0, 0, 0, 0.12)",
      },
      animation: {
        "bounce-soft": "bounce-soft 0.4s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
      },
      keyframes: {
        "bounce-soft": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
