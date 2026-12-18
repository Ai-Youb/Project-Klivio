/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        stark: {
          950: "#0A0E14",
          900: "#111823",
          800: "#1A2332",
        },
        ironred: "#B3121E",
        gold: "#FFC145",
        arc: "#3DE8FF",
        mute: "#A9B4C4",
      },
      fontFamily: {
        sans: ["Montserrat"],
      },
      boxShadow: {
        arc: "0 0 24px rgba(61,232,255,.35)",
        gold: "0 0 24px rgba(255,193,69,.35)",
        red: "0 0 24px rgba(179,18,30,.35)",
      },
      keyframes: {
        arcPulse: {
          "0%, 100%": { boxShadow: "0 0 16px rgba(61,232,255,.18)" },
          "50%": { boxShadow: "0 0 30px rgba(61,232,255,.4)" },
        },
      },
      animation: {
        arcPulse: "arcPulse 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}

