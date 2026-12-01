/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Qualrec Digital brand colours (Brand Guidelines v1.1)
      colors: {
        navy: "#142B4A", // Deep Navy – primary
        electric: "#2878F0", // Electric Blue – accents, large text
        action: "#1F66DB", // Action Blue – buttons, links
        teal: { DEFAULT: "#18B89A" }, // growth, key numbers (never text on white)
        sky: { DEFAULT: "#8FBBFF" }, // on navy only
        charcoal: "#222B36", // body text
        soft: "#F3F6FA", // Soft Grey backgrounds
        midgrey: "#8A94A6", // borders
      },
      fontFamily: {
        heading: ["var(--font-sora)", "Arial", "sans-serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #142B4A 0%, #1d4f99 60%, #2878F0 100%)",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(20, 43, 74, 0.18)",
      },
    },
  },
  plugins: [],
};
