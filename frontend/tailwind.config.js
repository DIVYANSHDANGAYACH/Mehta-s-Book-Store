/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0c0c0f",
        surface: "#141419",
        gold: "#d4af37",
        cream: "#f8f4e9"
      },
      fontFamily: {
        title: ["Playfair Display", "serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 24px rgba(212, 175, 55, 0.25)"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at 20% 20%, rgba(212,175,55,0.22), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 35%), linear-gradient(145deg, #0c0c0f 0%, #141419 45%, #0f1115 100%)"
      }
    }
  },
  plugins: []
};

