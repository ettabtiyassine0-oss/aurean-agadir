/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        turquoise: "#4ECDC4",
        ocean: "#1B6CA8",
        "deep-ocean": "#0E3A5F",
        sand: "#E8D5B0",
        "warm-sand": "#D4B483",
        sunset: "#E8956D",
        "sunset-deep": "#C4694A",
        palm: "#4A7C59",
        mist: "#F5F1EB",
        cream: "#FDFAF6",
        ink: "#1C2B3A",
        "ink-light": "#3D4E5C",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        organic: "60% 40% 70% 30% / 50% 60% 40% 50%",
        "organic-2": "40% 60% 30% 70% / 60% 40% 60% 40%",
        "organic-3": "70% 30% 50% 50% / 40% 70% 30% 60%",
      },
      keyframes: {
        morphBlob: {
          "0%, 100%": {
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
            transform: "scale(1) rotate(0deg)",
          },
          "33%": {
            borderRadius: "40% 60% 30% 70% / 60% 40% 60% 40%",
            transform: "scale(1.1) rotate(120deg)",
          },
          "66%": {
            borderRadius: "70% 30% 50% 50% / 40% 70% 30% 60%",
            transform: "scale(0.95) rotate(240deg)",
          },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-12px) rotate(3deg)" },
          "66%": { transform: "translateY(-6px) rotate(-2deg)" },
        },
        scrollPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(1.1)" },
        },
      },
      animation: {
        morphBlob: "morphBlob 18s ease-in-out infinite",
        floatSlow: "floatSlow 8s ease-in-out infinite",
        scrollPulse: "scrollPulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
