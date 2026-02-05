/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"] ,
  theme: {
    extend: {
      colors: {
        midnight: "#0B1020",
        dusk: "#1C2541",
        mist: "#D9E2FF",
        glow: "#F7C978",
        mint: "#A7F3D0"
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Space Grotesk", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(6, 10, 23, 0.35)",
        insetGlow: "inset 0 0 0 1px rgba(255, 255, 255, 0.08)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" }
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1)", opacity: "0.2" },
          "100%": { transform: "scale(1.05)", opacity: "0" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseRing: "pulseRing 2.4s ease-out infinite"
      }
    }
  },
  plugins: []
};
