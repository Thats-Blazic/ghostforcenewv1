import type { Config } from "tailwindcss";

/**
 * Ghost Force Studio — dizajn tokeni.
 * Glavni preliv: #60a5fa → #2563eb. Vrednosti žive u `app/globals.css` (:root).
 */
const config: Config = {
  theme: {
    extend: {
      colors: {
        ghost: {
          black: "var(--ghost-black)",
          night: "var(--ghost-night)",
          surface: "var(--ghost-surface)",
          raised: "var(--ghost-raised)",
          line: "var(--ghost-line)",
          "line-strong": "var(--ghost-line-strong)",
          sky: "var(--ghost-sky)",
          purple: "var(--ghost-purple)",
          fuchsia: "var(--ghost-fuchsia)",
          pink: "var(--ghost-pink)",
          "violet-deep": "var(--ghost-violet-deep)",
          muted: "var(--ghost-muted)",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "ghost-gradient": "var(--ghost-gradient)",
        "ghost-gradient-strong": "var(--ghost-gradient-strong)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(37, 99, 235, 0.45)",
        "glow-lg": "0 0 80px -16px rgba(37, 99, 235, 0.55)",
      },
    },
  },
};

export default config;
