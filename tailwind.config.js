/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#07111f",
        command: "#0b2346",
        "command-light": "#183c75",
        badge: "#c9a45a",
        steel: "#d7dde8",
        ink: "#111827"
      },
      boxShadow: {
        badge: "0 18px 60px rgba(7, 17, 31, 0.25)"
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
