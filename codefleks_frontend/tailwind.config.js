export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", surface: "var(--surface)", ink: "var(--ink)", muted: "var(--muted)",
        title: "var(--title)", link: "var(--link)", line: "var(--line)",
        brand: { red: "#BF0707", orange: "#FF4400", amber: "#FEB33E", blue: "#134F8E" },
      },
      fontFamily: { sans: ['"Segoe UI"', "Roboto", "system-ui", "sans-serif"] },
    },
  },
};
