module.exports = {
  content: ["./pages/**/*.{html,js,tsx}", "./ui/**/*.{html,js,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        // Street-sign lettering for headings, buttons and nav.
        display: ["Bungee", "Inter", "sans-serif"],
        // Hand-written marker for notes and asides.
        marker: ['"Permanent Marker"', "cursive"],
      },
      colors: {
        paper: "#f3ede2",
        ink: "#151515",
        sticker: {
          yellow: "#ffd23f",
          pink: "#ff5d8f",
          mint: "#3bceac",
          blue: "#4d9de0",
          orange: "#ff8c42",
          rose: "#ffc2d4",
        },
        // Darker versions for text on the paper background, so it stays readable.
        marker: {
          pink: "#c2255c",
          blue: "#1f5fbf",
        },
      },
      boxShadow: {
        "hard-sm": "2px 2px 0 #151515",
        hard: "4px 4px 0 #151515",
        "hard-lg": "6px 6px 0 #151515",
        "hard-xl": "8px 8px 0 #151515",
      },
    },
  },
  plugins: [],
}
