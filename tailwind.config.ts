import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8F4E7",
        surface: "#FFFDF6",
        ink: "#1B1D14",
        muted: "#6C6E60",
        line: "#E0DCC9",
        marker: {
          DEFAULT: "#F0E47A",
          soft: "#F8F1C2",
        },
        pen: "#B23E27",
        leaf: {
          DEFAULT: "#2F7D57",
          dark: "#236048",
          soft: "#DCF1E4",
        },
        sun: {
          DEFAULT: "#E9A63A",
          dark: "#C4831F",
          soft: "#FCEFD2",
        },
        sky: {
          DEFAULT: "#3B6EA8",
          soft: "#E4EDF8",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "74rem",
      },
      letterSpacing: {
        tighter: "-0.035em",
      },
      borderRadius: {
        sheet: "5px",
      },
      boxShadow: {
        lift: "0 2px 0 0 rgba(27, 29, 20, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
