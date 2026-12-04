/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        hover: "var(--hover)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        action: "var(--action)",
        "action-hover": "var(--action-hover)",
        "action-pressed": "var(--action-pressed)",
        "on-action": "var(--on-action)",
        "action-text": "var(--action-text)",
        alert: "var(--alert)",
        success: "var(--success)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mark: ["Lato", "Inter", "sans-serif"],
      },
      borderRadius: {
        xl: "16px",
      },
      boxShadow: {
        card: "0 12px 40px #1118270f",
      },
    },
  },
  plugins: [],
}
